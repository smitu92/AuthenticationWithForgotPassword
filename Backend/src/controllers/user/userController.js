// src/controllers/user/userController.js
import User from '../../models/User.js';
import { NotFoundError, ValidationError } from '../../utils/errors.js';
import { WebhookService } from '../../services/webhook/webhookService.js';
import { logger } from '../../utils/logger.js';

export class UserController {
  /**
   * GET /api/user/profile
   * Get current user profile
   */
  static async getProfile(req, res, next) {
    try {
      const userId = req.userId; // From auth middleware

      const user = await User.findById(userId);

      if (!user) {
        throw new NotFoundError('User not found');
      }

      return res.json({
        ok: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/user/profile
   * Update user profile
   */
  static async updateProfile(req, res, next) {
    try {
      const userId = req.userId;
      const { firstName, lastName, avatar, bio, phone } = req.body;

      const user = await User.findByIdAndUpdate(
        userId,
        {
          $set: {
            'profile.firstName': firstName,
            'profile.lastName': lastName,
            'profile.avatar': avatar,
            'profile.bio': bio,
            'profile.phone': phone,
          },
        },
        { new: true, runValidators: true }
      );

      if (!user) {
        throw new NotFoundError('User not found');
      }

      // Send webhook for profile update
      await WebhookService.sendWebhook(user._id, 'user.updated', {
        _id: user._id,
        email: user.email,
        profile: user.profile,
        timestamp: new Date().toISOString(),
      });

      return res.json({
        ok: true,
        message: 'Profile updated successfully',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/user/email
   * Update email
   */
  static async updateEmail(req, res, next) {
    try {
      const userId = req.userId;
      const { newEmail } = req.body;

      if (!newEmail) {
        throw new ValidationError('New email is required');
      }

      // Check if email already exists
      const existingUser = await User.findOne({ email: newEmail.toLowerCase() });

      if (existingUser && existingUser._id.toString() !== userId) {
        throw new ValidationError('Email already in use');
      }

      const user = await User.findByIdAndUpdate(
        userId,
        { email: newEmail.toLowerCase(), emailVerified: false },
        { new: true }
      );

      // TODO: Send verification email for new email

      return res.json({
        ok: true,
        message: 'Email updated. Please verify your new email.',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/user/account
   * Delete user account
   */
  static async deleteAccount(req, res, next) {
    try {
      const userId = req.userId;

      const user = await User.findByIdAndDelete(userId);

      if (!user) {
        throw new NotFoundError('User not found');
      }

      // Send webhook for account deletion
      await WebhookService.sendWebhook(userId, 'user.deleted', {
        _id: userId,
        email: user.email,
        timestamp: new Date().toISOString(),
      });

      res.clearCookie('refreshToken', { path: '/' });

      return res.json({
        ok: true,
        message: 'Account deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
