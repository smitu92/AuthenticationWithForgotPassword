// src/routes/auth.routes.js
import express from 'express';
import { asyncHandler } from '../middleware/validation.middleware.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { AuthController } from '../controllers/auth/authController.js';
import {
  validateRegister,
  validateLogin,
  validateResetPassword,
} from '../middleware/validation.middleware.js';

const router = express.Router();

// ✅ Public Routes - NO COLONS

router.post(
  '/register',
  asyncHandler(validateRegister),
  asyncHandler((req, res, next) => AuthController.register(req, res, next))
);

router.get(
  '/verify',
  asyncHandler((req, res, next) => AuthController.verifyEmail(req, res, next))
);

router.post(
  '/login',
  asyncHandler(validateLogin),
  asyncHandler((req, res, next) => AuthController.login(req, res, next))
);

router.post(
  '/refresh',
  asyncHandler((req, res, next) => AuthController.refreshAccessToken(req, res, next))
);

router.post(
  '/forgot-password',
  asyncHandler((req, res, next) => AuthController.forgotPassword(req, res, next))
);

router.post(
  '/reset-password',
  asyncHandler(validateResetPassword),
  asyncHandler((req, res, next) => AuthController.resetPassword(req, res, next))
);

// ✅ Protected Route
router.post(
  '/logout',
  authMiddleware,
  asyncHandler((req, res, next) => AuthController.logout(req, res, next))
);

export default router;
