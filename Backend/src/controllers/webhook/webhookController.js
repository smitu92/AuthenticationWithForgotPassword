// src/controllers/webhook/webhookController.js
import crypto from 'crypto';
import { config } from '../../config/environment.js';
import { logger } from '../../utils/logger.js';

export class WebhookController {
  /**
   * POST /api/webhooks/receive
   * Receive webhook from main app (for verification)
   */
  static async receiveWebhook(req, res, next) {
    try {
      const signature = req.headers['x-webhook-signature'];
      const timestamp = req.headers['x-webhook-timestamp'];
      const webhookId = req.headers['x-webhook-id'];
      const body = req.rawBody; // Requires custom middleware to set rawBody

      if (!signature || !timestamp || !webhookId) {
        return res.status(400).json({
          ok: false,
          message: 'Missing webhook headers',
        });
      }

      // Verify signature
      const message = `${timestamp}.${body}`;
      const expectedSignature = crypto
        .createHmac('sha256', config.webhook.secret)
        .update(message)
        .digest('hex');

      if (signature !== expectedSignature) {
        logger.warn(`❌ Invalid webhook signature for ID: ${webhookId}`);
        return res.status(401).json({
          ok: false,
          message: 'Invalid signature',
        });
      }

      logger.info(`✅ Webhook received and verified: ${webhookId}`);

      // Process webhook
      const data = JSON.parse(body);
      logger.info(`Webhook data:`, data);

      return res.json({
        ok: true,
        message: 'Webhook received',
        webhookId,
      });
    } catch (error) {
      next(error);
    }
  }
}
