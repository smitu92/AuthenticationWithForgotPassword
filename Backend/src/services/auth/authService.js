// src/services/auth/authService.js
import bcrypt from 'bcrypt';
import User from '../../models/User.js';
import TempUser from '../../models/TempUser.js';
import { TokenService } from './tokenService.js';
import { EmailService } from '../email/emailService.js';
import { ValidationError, ConflictError, AuthenticationError, NotFoundError } from '../../utils/errors.js';
import { logger } from '../../utils/logger.js';
import jwt from 'jsonwebtoken';
import { config } from '../../config/environment.js';
import WebhookService from '../webhook/webhookService.js';

export class AuthService {
  /**
   * Register new user (create temp user)
   */
  static async register(email, password, username) {
    // Validation
    if (!email || !password || !username) {
      throw new ValidationError('Email, password, and username are required');
    }

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }] 
    });

    if (existingUser) {
      throw new ConflictError('Email or username already registered');
    }

    // Check if temp user exists
    const existingTempUser = await TempUser.findOne({
      $or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }],
    });

    if (existingTempUser) {
      throw new ConflictError('Registration pending. Please verify your email');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate verification token
    const verificationToken = jwt.sign(
      { email: email.toLowerCase() },
      config.jwt.secret,
      { expiresIn: '24h' }
    );

    // Create temp user
    const tempUser = await TempUser.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      username: username.toLowerCase(),
      verificationToken,
      tokenExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    logger.info(`✅ Temp user created: ${email}`);

    // Send verification email
    await EmailService.sendVerificationEmail(email, verificationToken);

    return {
      message: 'Registration successful. Please verify your email.',
      email,
    };
  }

  /**
   * Verify email and create permanent user
   */
static async verifyEmail(token) {
  let payload
  try {
    payload = jwt.verify(token, config.jwt.secret)
  } catch (error) {
    throw new AuthenticationError('Invalid or expired verification token')
  }

  const { email } = payload

  // Find temp user
  const tempUser = await TempUser.findOne({
    email: email.toLowerCase(),
    verificationToken: token,
  })

  if (!tempUser) {
    throw new NotFoundError('Verification record not found or already used')
  }

  // Create permanent user
  const user = await User.create({
    email: tempUser.email,
    username: tempUser.username,
    password: tempUser.password,
    authProvider: tempUser.authProvider || 'local',
    authProviderId: tempUser.authProviderId,
    emailVerified: true,
    emailVerifiedAt: new Date(),
  })

  // Delete temp user
  await TempUser.deleteOne({ _id: tempUser._id })

  logger.info(`✅ Email verified for user: ${email}`)

  // ✅ SEND WEBHOOK TO APP SERVER
  logger.info('📤 Sending webhook to App Server...')
  const webhookResult = await WebhookService.sendUserVerifiedWebhook(user)

  if (!webhookResult.success) {
    logger.warn(`⚠️ Webhook failed: ${webhookResult.error}`)
  }

  // Generate tokens
  const accessToken = TokenService.signAccessToken(user)
  const { token: refreshToken, jti } = await TokenService.signRefreshToken(user._id)

  return {
    user: {
      _id: user._id,
      email: user.email,
      username: user.username,
    },
    accessToken,
    refreshToken,
  }
}

  /**
   * Local login
   */
  static async login(email, password) {
    // Find user
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      throw new AuthenticationError('Invalid email or password');
    }

    // Check email verification
    if (!user.emailVerified) {
      throw new AuthenticationError('Please verify your email before logging in');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new AuthenticationError('Invalid email or password');
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate tokens
    const accessToken = TokenService.signAccessToken(user);
    const { token: refreshToken } = await TokenService.signRefreshToken(user._id);

    logger.info(`✅ User logged in: ${email}`);

    return {
      user: {
        _id: user._id,
        email: user.email,
        username: user.username,
      },
      accessToken,
      refreshToken,
    };
  }

  /**
   * Refresh access token
   */
  static async refreshAccessToken(refreshToken) {
    const payload = await TokenService.verifyRefreshToken(refreshToken);

    // Get user
    const user = await User.findById(payload.sub);

    if (!user || !user.isActive) {
      throw new AuthenticationError('User not found or inactive');
    }

    // Generate new access token
    const newAccessToken = TokenService.signAccessToken(user);

    return { accessToken: newAccessToken };
  }

  /**
   * Logout (revoke refresh token)
   */
  static async logout(jti) {
    await TokenService.revokeRefreshToken(jti);
    logger.info('✅ User logged out');
  }

  /**
   * Initiate forgot password
   */
  static async forgotPassword(email) {
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      throw new NotFoundError('User with this email not found');
    }

    // Generate reset token
    const resetToken = jwt.sign(
      { email: user.email },
      config.jwt.secret,
      { expiresIn: '15m' }
    );

    // Send reset email
    await EmailService.sendPasswordResetEmail(user.email, resetToken);

    logger.info(`✅ Password reset email sent to: ${email}`);

    return { message: 'Password reset email sent' };
  }

  /**
   * Reset password
   */
  static async resetPassword(token, newPassword) {
    let payload;
    try {
      payload = jwt.verify(token, config.jwt.secret);
    } catch (error) {
      throw new AuthenticationError('Invalid or expired reset token');
    }

    const { email } = payload;

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    user.password = hashedPassword;
    await user.save();

    logger.info(`✅ Password reset for user: ${email}`);

    return { message: 'Password reset successfully' };
  }
}
