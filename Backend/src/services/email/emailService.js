// src/services/email/emailService.js
import nodemailer from 'nodemailer';
import { config } from '../../config/environment.js';
import { logger } from '../../utils/logger.js';

export class EmailService {
  static transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: config.email.user,
      pass: config.email.password,
    },
  });

  /**
   * Send verification email
   */
  static async sendVerificationEmail(email, token, state = '') {
    const verificationUrl = `${process.env.FRONTEND_URL}/auth/verify?token=${encodeURIComponent(
      token
    )}&state=${encodeURIComponent(state)}`;

    const htmlContent = `
      <h2>Verify Your Email</h2>
      <p>Click the link below to verify your email:</p>
      <a href="${verificationUrl}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
        Verify Email
      </a>
      <p>Or copy this link: ${verificationUrl}</p>
      <p>This link expires in 24 hours.</p>
    `;

    await this.sendEmail(email, 'Verify Your Email', htmlContent);
    logger.info(`📧 Verification email sent to: ${email}`);
  }

  /**
   * Send password reset email
   */
  static async sendPasswordResetEmail(email, token) {
    const resetUrl = `${process.env.FRONTEND_URL}/auth/reset-password?token=${encodeURIComponent(
      token
    )}`;

    const htmlContent = `
      <h2>Reset Your Password</h2>
      <p>Click the link below to reset your password:</p>
      <a href="${resetUrl}" style="background-color: #28a745; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
        Reset Password
      </a>
      <p>Or copy this link: ${resetUrl}</p>
      <p>This link expires in 15 minutes.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `;

    await this.sendEmail(email, 'Reset Your Password', htmlContent);
    logger.info(`📧 Password reset email sent to: ${email}`);
  }

  /**
   * Generic email sender
   */
  static async sendEmail(to, subject, htmlContent) {
    try {
      await this.transporter.sendMail({
        from: config.email.from,
        to,
        subject,
        html: htmlContent,
      });
    } catch (error) {
      logger.error(`❌ Failed to send email to ${to}:`, error.message);
      throw error;
    }
  }
}
