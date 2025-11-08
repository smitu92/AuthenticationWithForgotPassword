// src/middleware/validation.middleware.js
import { ValidationError } from '../utils/errors.js';

/**
 * Validate registration input
 */
export function validateRegister(req, res, next) {
  const { email, password, username } = req.body;

  if (!email || !password || !username) {
    throw new ValidationError('Email, password, and username are required');
  }

  // Email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new ValidationError('Invalid email format');
  }

  // Password strength
  if (password.length < 8) {
    throw new ValidationError('Password must be at least 8 characters');
  }

  if (!/[A-Z]/.test(password)) {
    throw new ValidationError('Password must contain uppercase letters');
  }

  if (!/[a-z]/.test(password)) {
    throw new ValidationError('Password must contain lowercase letters');
  }

  if (!/[0-9]/.test(password)) {
    throw new ValidationError('Password must contain numbers');
  }

  // Username
  if (username.length < 3) {
    throw new ValidationError('Username must be at least 3 characters');
  }

  next();
}

/**
 * Validate login input
 */
export function validateLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ValidationError('Email and password are required');
  }

  next();
}

/**
 * Validate reset password input
 */
export function validateResetPassword(req, res, next) {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    throw new ValidationError('Token and new password are required');
  }

  if (newPassword.length < 8) {
    throw new ValidationError('Password must be at least 8 characters');
  }

  next();
}

/**
 * Validate profile update
 */
export function validateProfileUpdate(req, res, next) {
  const { firstName, lastName, bio, phone } = req.body;

  if (phone && !/^[0-9\-\+\(\)\s]{10,}$/.test(phone)) {
    throw new ValidationError('Invalid phone number');
  }

  if (bio && bio.length > 500) {
    throw new ValidationError('Bio must be less than 500 characters');
  }

  next();
}

/**
 * Wrapper for async middleware
 */
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
