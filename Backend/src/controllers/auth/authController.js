// src/controllers/auth/authController.js
import { AuthService } from '../../services/auth/authService.js';
import { TokenService } from '../../services/auth/tokenService.js';
import { WebhookService } from '../../services/webhook/webhookService.js';
import { AUTH_MESSAGES } from '../../constants/messages.js';
import { logger } from '../../utils/logger.js';

export class AuthController {
  /**
   * POST /api/auth/register
   * Register new user
   */
  static async register(req, res, next) {
    try {
      const { email, password, username } = req.body;
      console.log(req.body);

      const result = await AuthService.register(email, password, username);

      return res.status(201).json({
        ok: true,
        message: AUTH_MESSAGES.SIGNUP_SUCCESS,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/auth/verify?token=xxx
   * Verify email
   */
  static async verifyEmail(req, res, next) {
    try {
      const { token } = req.query;

      if (!token) {
        return res.status(400).json({
          ok: false,
          message: 'Verification token is required',
        });
      }

      const result = await AuthService.verifyEmail(token);

      // Send webhook after successful email verification
      await WebhookService.sendWebhook(result.user._id, 'user.created', {
        username: result.user.username,
        _id: result.user._id,
        email: result.user.email,
        timestamp: new Date().toISOString(),
      });

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        path: '/',
      });

      return res.json({
        ok: true,
        message: AUTH_MESSAGES.EMAIL_VERIFIED,
        data: {
          user: result.user,
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/auth/login
   * Local login
   */
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          ok: false,
          message: AUTH_MESSAGES.MISSING_FIELDS,
        });
      }

      const result = await AuthService.login(email, password);

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: '/',
      });

      return res.json({
        ok: true,
        message: AUTH_MESSAGES.LOGIN_SUCCESS,
        data: {
          user: result.user,
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/auth/refresh
   * Refresh access token
   */
  static async refreshAccessToken(req, res, next) {
    try {
      const refreshToken = req.cookies?.refreshToken;

      if (!refreshToken) {
        return res.status(401).json({
          ok: false,
          message: 'Refresh token not found',
        });
      }

      const result = await AuthService.refreshAccessToken(refreshToken);

      return res.json({
        ok: true,
        data: { accessToken: result.accessToken },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/auth/logout
   * Logout user
   */
  static async logout(req, res, next) {
    try {
      const { jti } = req.body;

      await AuthService.logout(jti);

      res.clearCookie('refreshToken', { path: '/' });

      return res.json({
        ok: true,
        message: AUTH_MESSAGES.LOGOUT_SUCCESS,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/auth/forgot-password
   * Request password reset
   */
  static async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          ok: false,
          message: AUTH_MESSAGES.MISSING_FIELDS,
        });
      }

      const result = await AuthService.forgotPassword(email);

      return res.json({
        ok: true,
        message: AUTH_MESSAGES.PASSWORD_RESET_EMAIL_SENT,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/auth/reset-password
   * Reset password with token
   */
  static async resetPassword(req, res, next) {
    try {
      const { token, newPassword } = req.body;

      if (!token || !newPassword) {
        return res.status(400).json({
          ok: false,
          message: AUTH_MESSAGES.MISSING_FIELDS,
        });
      }

      const result = await AuthService.resetPassword(token, newPassword);

      return res.json({
        ok: true,
        message: AUTH_MESSAGES.PASSWORD_RESET_SUCCESS,
      });
    } catch (error) {
      next(error);
    }
  }
}
