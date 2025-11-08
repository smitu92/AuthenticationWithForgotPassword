// src/routes/user.routes.js
import express from 'express';
import { asyncHandler } from '../middleware/validation.middleware.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { validateProfileUpdate } from '../middleware/validation.middleware.js';
import { UserController } from '../controllers/user/userController.js';

const router = express.Router();

// ✅ All Protected Routes with proper paths (NO TRAILING COLONS)

router.get(
  '/profile',
  authMiddleware,
  asyncHandler((req, res, next) => UserController.getProfile(req, res, next))
);

router.put(
  '/profile',
  authMiddleware,
  asyncHandler(validateProfileUpdate),
  asyncHandler((req, res, next) => UserController.updateProfile(req, res, next))
);

router.put(
  '/email',
  authMiddleware,
  asyncHandler((req, res, next) => UserController.updateEmail(req, res, next))
);

router.delete(
  '/account',
  authMiddleware,
  asyncHandler((req, res, next) => UserController.deleteAccount(req, res, next))
);

export default router;
