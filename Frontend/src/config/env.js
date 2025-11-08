// src/config/env.js
export const env = {
  nodeEnv: import.meta.env.VITE_NODE_ENV || 'development',
  authServerUrl: import.meta.env.VITE_AUTH_SERVER_URL || 'http://localhost:2000',
  appServerUrl: import.meta.env.VITE_APP_SERVER_URL || 'http://localhost:5001',
  adminKey: import.meta.env.VITE_ADMIN_KEY || '',
  testingEnabled: import.meta.env.VITE_TESTING_ENABLED ||'true',
  isDevelopment: import.meta.env.VITE_NODE_ENV || 'development',
  isProduction: import.meta.env.VITE_NODE_ENV === 'production',
}

// Validate critical env vars
if (!env.authServerUrl) {
  console.error('❌ VITE_AUTH_SERVER_URL is not set in .env')
}

if (!env.appServerUrl) {
  console.error('❌ VITE_APP_SERVER_URL is not set in .env')
}

export default env
