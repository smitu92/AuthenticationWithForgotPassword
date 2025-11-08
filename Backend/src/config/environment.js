// src/config/environment.js
import dotenv from 'dotenv';

dotenv.config();

const required = [
  'MONGODB_URI',
  'JWT_SECRET',
  'WEBHOOK_SECRET',
  'EMAIL_USER',
  'EMAIL_PASSWORD',
   'FRONTEND_URL'
];

const missing = required.filter(env => !process.env[env]);

if (missing.length > 0) {
  throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
}

export const config = {
  // Database
  mongodb: {
    uri: process.env.MONGODB_URI,
  },
  
  //appServerUrl:
  appServerUrl: process.env.APP_SERVER_URL || 'http://localhost:2001',

  //testing
    testing: {
    adminKey: process.env.ADMIN_KEY || 'dev-admin-key-12345',
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET,
    accessTokenExpiry: '15m',
    refreshTokenExpiry: '7d',
  },

  // Webhook
  webhook: {
    secret: process.env.WEBHOOK_SECRET,
    kid: process.env.WEBHOOK_KID || 'key-2025-07',
    url: process.env.CHAT_WEBHOOK_URL,
    timeout: 10000,
    maxRetries: 3,
  },

  // Email
  email: {
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASSWORD,
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
  },

  // OAuth
  oauth: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: process.env.GITHUB_CALLBACK_URL,
    },
  },

  // Server
  server: {
    port: process.env.PORT || 2000,
    nodeEnv: process.env.NODE_ENV || 'development',
    allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:5173'],
  },
};
