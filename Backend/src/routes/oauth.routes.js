// src/routes/oauth.routes.js
import express from 'express';
import { asyncHandler } from '../middleware/validation.middleware.js';
import { OAuthController } from '../controllers/auth/oauthController.js';
import passport from 'passport';

const router = express.Router();

/**
 * GitHub OAuth Flow
 */

// Initiate GitHub login
router.get(
  '/github/authorize',
  passport.authenticate('github', { scope: ['user:email'] })
);

// GitHub callback
router.get(
  '/github/callback',
  asyncHandler((req, res, next) => OAuthController.gitHubCallback(req, res, next))
);

export default router;
