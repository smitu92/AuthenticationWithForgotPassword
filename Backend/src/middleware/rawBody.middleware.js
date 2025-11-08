// src/middleware/rawBody.middleware.js
import express from 'express';

/**
 * Capture raw body before JSON parsing (for webhook signature verification)
 */
export function rawBodyMiddleware(req, res, next) {
  req.rawBody = '';

  req.on('data', (chunk) => {
    req.rawBody += chunk.toString();
  });

  req.on('end', () => {
    next();
  });
}

// Or use this express.raw() option for specific routes:
export const rawBodyParser = express.raw({ type: 'application/json' });
