// Backend/src/services/webhook/webhookService.js
import axios from 'axios'
import crypto from 'crypto'
import { config } from '../../config/environment.js'
import { logger } from '../../utils/logger.js'

export class WebhookService {
  /**
   * Send user.verified webhook to App Server
   */
  static async sendUserVerifiedWebhook(user, additionalData = {}) {
    const webhookId = `${user._id}_${Date.now()}`
    const timestamp = Date.now().toString()

    try {
      const webhookPayload = {
        event: 'user.verified',
        data: {
          id: user._id.toString(),
          username: user.username,
          email: user.email,
          firstName: additionalData.firstName || user.profile?.firstName || '',
          lastName: additionalData.lastName || user.profile?.lastName || '',
          avatar: additionalData.avatar || user.profile?.avatar || null,
          bio: additionalData.bio || user.profile?.bio || '',
          isTestUser: additionalData.isTestUser || false,
        },
        timestamp: parseInt(timestamp),
      }

      // Sign payload
      const payload = `${timestamp}.${JSON.stringify(webhookPayload)}`
      const signature = crypto
        .createHmac('sha256', config.webhook.secret)
        .update(payload)
        .digest('hex')

      const webhookUrl = `${config.appServerUrl}/api/webhooks/receive`
      const maxRetries = 3

      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          logger.info(
            `📤 [Webhook] Attempt ${attempt}/${maxRetries} - Sending to ${webhookUrl}`
          )

          const response = await axios.post(webhookUrl, webhookPayload, {
            headers: {
              'Content-Type': 'application/json',
              'x-webhook-signature': `sha256=${signature}`,
              'x-webhook-timestamp': timestamp,
              'x-webhook-id': webhookId,
            },
            timeout: 10000,
          })

          logger.info(
            `✅ [Webhook] Success! User ${user.username} synced to App Server`
          )
          return { success: true, data: response.data }
        } catch (error) {
          logger.warn(
            `⚠️ [Webhook] Attempt ${attempt} failed: ${error.message}`
          )

          if (attempt < maxRetries) {
            const delay = attempt * 2000 // 2s, 4s, 6s
            logger.info(`⏳ [Webhook] Retrying in ${delay / 1000}s...`)
            await new Promise((resolve) => setTimeout(resolve, delay))
          }
        }
      }

      logger.error(`❌ [Webhook] All ${maxRetries} attempts failed for user ${user.username}`)
      return { success: false, error: 'All retry attempts failed' }
    } catch (error) {
      logger.error(`❌ [Webhook] Error: ${error.message}`)
      return { success: false, error: error.message }
    }
  }
}

export default WebhookService
