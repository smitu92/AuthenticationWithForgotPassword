// src/services/auth/oauthService.js
import axios from 'axios';
import User from '../../models/User.js';
import { TokenService } from './tokenService.js';
import { AuthenticationError, NotFoundError } from '../../utils/errors.js';
import { logger } from '../../utils/logger.js';
import { config } from '../../config/environment.js';

export class OAuthService {
  /**
   * Handle GitHub OAuth callback
   */
  static async handleGitHubCallback(code, state) {
    try {
      // Exchange code for access token
      const tokenResponse = await axios.post(
        'https://github.com/login/oauth/access_token',
        {
          client_id: config.oauth.github.clientId,
          client_secret: config.oauth.github.clientSecret,
          code,
        },
        {
          headers: { Accept: 'application/json' },
        }
      );

      if (tokenResponse.data.error) {
        throw new AuthenticationError('Failed to get GitHub access token');
      }

      const { access_token } = tokenResponse.data;

      // Get user profile from GitHub
      const userResponse = await axios.get('https://api.github.com/user', {
        headers: {
          Authorization: `Bearer ${access_token}`,
          Accept: 'application/json',
        },
      });

      const githubUser = userResponse.data;

      // Get email if not in profile
      let email = githubUser.email;
      if (!email) {
        const emailResponse = await axios.get('https://api.github.com/user/emails', {
          headers: {
            Authorization: `Bearer ${access_token}`,
            Accept: 'application/json',
          },
        });

        const primaryEmail = emailResponse.data.find((e) => e.primary);
        email = primaryEmail?.email || githubUser.login + '@github.local';
      }

      // Find or create user
      let user = await User.findOne({ authProviderId: githubUser.id.toString() });

      if (!user) {
        // Check if user exists by email
        user = await User.findOne({ email });

        if (user) {
          // Link GitHub account to existing user
          user.authProvider = 'github';
          user.authProviderId = githubUser.id.toString();
        } else {
          // Create new user
          user = await User.create({
            email,
            username: githubUser.login,
            authProvider: 'github',
            authProviderId: githubUser.id.toString(),
            emailVerified: true,
            emailVerifiedAt: new Date(),
            profile: {
              firstName: githubUser.name?.split(' ')[0] || '',
              lastName: githubUser.name?.split(' ')[1] || '',
              avatar: githubUser.avatar_url,
            },
          });

          logger.info(`✅ New user created via GitHub: ${email}`);
        }
      }

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      // Generate tokens
      const accessToken = TokenService.signAccessToken(user);
      const { token: refreshToken } = await TokenService.signRefreshToken(user._id);

      logger.info(`✅ User logged in via GitHub: ${email}`);

      return {
        user: {
          _id: user._id,
          email: user.email,
          username: user.username,
        },
        accessToken,
        refreshToken,
      };
    } catch (error) {
      logger.error('GitHub OAuth error:', error.message);
      throw new AuthenticationError('GitHub authentication failed');
    }
  }
}
