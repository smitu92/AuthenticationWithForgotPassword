// src/controllers/auth/oauthController.js
import { OAuthService } from '../../services/auth/oauthService.js';
import { WebhookService } from '../../services/webhook/webhookService.js';
import { logger } from '../../utils/logger.js';

export class OAuthController {
  /**
   * GET /api/oauth/github/callback
   * GitHub OAuth callback
   */
  static async gitHubCallback(req, res, next) {
    try {
      const { code, state } = req.query;

      if (!code || !state) {
        return res.status(400).json({
          ok: false,
          message: 'Missing authorization code or state',
        });
      }

      const result = await OAuthService.handleGitHubCallback(code, state);

      // Send webhook
      await WebhookService.sendWebhook(result.user._id, 'user.created', {
        username: result.user.username,
        _id: result.user._id,
        email: result.user.email,
        authProvider: 'github',
        timestamp: new Date().toISOString(),
      });

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: '/',
      });

      // Redirect to frontend with access token
      const frontendUrl = new URL(process.env.FRONTEND_URL || 'http://localhost:5173');
      frontendUrl.searchParams.set('accessToken', result.accessToken);
      frontendUrl.searchParams.set('user', JSON.stringify(result.user));

      return res.redirect(frontendUrl.toString());
    } catch (error) {
      logger.error('GitHub callback error:', error);
      // Redirect to login with error
      return res.redirect(
        `${process.env.FRONTEND_URL}/login?error=authentication_failed`
      );
    }
  }
}
