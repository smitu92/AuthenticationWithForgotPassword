// src/middleware/auth.middleware.js
import { TokenService } from '../services/auth/tokenService.js';
import { AuthenticationError } from '../utils/errors.js';
import { logger } from '../utils/logger.js';

/**
 * Verify JWT and extract user info
 */
export async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('Missing or invalid authorization header');
    }

    const token = authHeader.substring(7); // Remove 'Bearer '

    const payload = TokenService.verifyAccessToken(token);

    req.userId = payload.sub;
    req.user = payload;

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        ok: false,
        message: 'Access token expired',
        code: 'TOKEN_EXPIRED',
      });
    }

    next(error);
  }
}

/**
 * Optional auth - doesn't fail if no token
 */
export function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const payload = TokenService.verifyAccessToken(token);
      req.userId = payload.sub;
      req.user = payload;
    }

    next();
  } catch (error) {
    // Log but don't fail
    logger.debug('Optional auth failed, continuing unauthenticated');
    next();
  }
}
