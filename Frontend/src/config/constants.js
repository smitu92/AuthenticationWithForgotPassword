// src/config/constants.js

export const API_TIMEOUT = 30000 // 30 seconds

export const TOAST_DURATION = 3000 // 3 seconds

export const TOKEN_STORAGE_KEY = 'accessToken'

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Unauthorized. Please login again.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'Resource not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
}

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Logged in successfully!',
  SIGNUP_SUCCESS: 'Account created! Check your email to verify.',
  PASSWORD_RESET_SENT: 'Password reset link sent to your email.',
  PASSWORD_RESET_SUCCESS: 'Password reset successful! Please login.',
  PROFILE_UPDATED: 'Profile updated successfully!',
}

// src/config/constants.js (UPDATE)
export const ROUTES = {
  // Auth routes
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  VERIFY_EMAIL: '/auth/verify-email',
  ONBOARDING: '/auth/onboarding',

  // App routes
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',

  // Admin routes
  TESTING: '/admin/testing',
}


export const OAUTH_PROVIDERS = {
  GOOGLE: 'google',
  GITHUB: 'github',
}

export default {
  API_TIMEOUT,
  TOAST_DURATION,
  TOKEN_STORAGE_KEY,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  ROUTES,
  OAUTH_PROVIDERS,
}
