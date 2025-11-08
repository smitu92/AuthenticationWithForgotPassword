// src/routes/webhook.routes.js
import express from 'express';
import { asyncHandler } from '../middleware/validation.middleware.js';
import { rawBodyParser } from '../middleware/rawBody.middleware.js';
import { WebhookController } from '../controllers/webhook/webhookController.js';

const router = express.Router();

// ✅ Public webhook endpoint (NO COLONS)

router.post(
  '/receive',
  rawBodyParser,
  asyncHandler((req, res, next) => WebhookController.receiveWebhook(req, res, next))
);

export default router;
