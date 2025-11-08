// src/constants/messages.js
export const AUTH_MESSAGES = {
  // Success
  SIGNUP_SUCCESS: 'Verification email sent! Please verify your email.',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logged out successfully',
  EMAIL_VERIFIED: 'Email verified successfully',
  PASSWORD_RESET_EMAIL_SENT: 'Password reset email sent',
  PASSWORD_RESET_SUCCESS: 'Password reset successfully',

  // Errors
  INVALID_EMAIL: 'Please enter a valid email address',
  EMAIL_ALREADY_EXISTS: 'Email already registered',
  USERNAME_TAKEN: 'Username is already taken',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_NOT_FOUND: 'User not found',
  TOKEN_EXPIRED: 'Token has expired',
  INVALID_TOKEN: 'Invalid token',
  MISSING_FIELDS: 'Missing required fields',
  EMAIL_NOT_VERIFIED: 'Please verify your email first',
};

export const WEBHOOK_MESSAGES = {
  WEBHOOK_SENT: 'Webhook sent successfully',
  WEBHOOK_FAILED: 'Webhook failed',
  WEBHOOK_TIMEOUT: 'Webhook timeout',
};

export const VALIDATION_MESSAGES = {
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORD_WEAK: 'Password must contain uppercase, lowercase, numbers and special characters',
  INVALID_STATE: 'State parameter is invalid or expired',
};
