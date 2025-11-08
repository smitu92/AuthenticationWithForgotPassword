// src/services/auth/tokenService.js
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { config } from '../../config/environment.js';
import RefreshToken from '../../models/RefreshToken.js';
import { logger } from '../../utils/logger.js';

export class TokenService {
  /**
   * Sign access token (short-lived)
   */
  static signAccessToken(user) {
    const payload = {
      sub: user._id.toString(),
      email: user.email,
      username: user.username,
    };

    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.accessTokenExpiry,
      issuer: 'auth-service',
    });
  }

  /**
   * Sign refresh token (long-lived)
   */
  static async signRefreshToken(userId) {
    const jti = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    // Store JTI in database for rotation/revocation
    await RefreshToken.create({
      jti,
      userId,
      expiresAt,
    });

    const payload = {
      sub: userId.toString(),
      jti,
    };

    const token = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.refreshTokenExpiry,
      issuer: 'auth-service',
    });

    return { token, jti, expiresAt };
  }

  /**
   * Verify access token
   */
  static verifyAccessToken(token) {
    try {
      return jwt.verify(token, config.jwt.secret);
    } catch (error) {
      logger.error('Access token verification failed:', error.message);
      throw error;
    }
  }

  /**
   * Verify refresh token
   */
  static async verifyRefreshToken(token) {
    try {
      const payload = jwt.verify(token, config.jwt.secret);

      // Check if token is revoked
      const refreshToken = await RefreshToken.findOne({ jti: payload.jti });

      if (!refreshToken || refreshToken.isRevoked) {
        throw new Error('Token has been revoked');
      }

      return payload;
    } catch (error) {
      logger.error('Refresh token verification failed:', error.message);
      throw error;
    }
  }

  /**
   * Revoke refresh token
   */
  static async revokeRefreshToken(jti) {
    await RefreshToken.updateOne(
      { jti },
      {
        isRevoked: true,
        revokedAt: new Date(),
      }
    );
  }

  /**
   * Rotate refresh token
   */
  static async rotateRefreshToken(oldJti) {
    // Revoke old token
    await this.revokeRefreshToken(oldJti);

    // Generate new token (will be created via signRefreshToken)
    const userId = (await RefreshToken.findOne({ jti: oldJti }))?.userId;
    if (!userId) throw new Error('Invalid refresh token');

    return this.signRefreshToken(userId);
  }
}
