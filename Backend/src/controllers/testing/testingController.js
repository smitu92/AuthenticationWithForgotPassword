// Backend/src/controllers/testing/testingController.js
import { faker } from '@faker-js/faker'
import bcrypt from 'bcrypt'
import User from '../../models/User.js'
import { TokenService } from '../../services/auth/tokenService.js'
import { WebhookService } from '../../services/webhook/webhookService.js'
import { logger } from '../../utils/logger.js'
import { config } from '../../config/environment.js'

export class TestingController {

    /**
 * Verify admin key
 * POST /api/auth/test/verify-admin
 */
static async verifyAdmin(req, res, next) {
  try {
    const { adminKey } = req.body

    if (!adminKey) {
      return res.status(400).json({
        ok: false,
        message: 'Admin key required',
      })
    }

    // Check against backend environment variable
    if (adminKey === config.testing.adminKey) {
      return res.json({
        ok: true,
        message: 'Admin verified',
        authenticated: true,
      })
    }

    return res.status(403).json({
      ok: false,
      message: 'Invalid admin key',
      authenticated: false,
    })
  } catch (error) {
    next(error)
  }
}


  /**
   * Generate test users
   * POST /api/auth/test/generate-user
   */
  static async generateTestUsers(req, res, next) {
    try {
      // Security check
      const isLocalhost = req.ip === '127.0.0.1' || req.ip === '::1'
      const hasAdminKey = req.headers['x-admin-key'] === config.testing.adminKey

      if (!isLocalhost && !hasAdminKey) {
        return res.status(403).json({
          ok: false,
          message: 'Forbidden: Testing endpoints require admin key or localhost',
        })
      }

      const { count = 5, prefix = 'testuser_' } = req.body

      if (count < 1 || count > 50) {
        return res.status(400).json({
          ok: false,
          message: 'Count must be between 1 and 50',
        })
      }

      const users = []
      const hashedPassword = await bcrypt.hash('Test123!@#', 10)

      logger.info(`🧪 [Testing] Generating ${count} test users...`)

      for (let i = 1; i <= count; i++) {
        const username = `${prefix}${i}`
        const email = `${prefix}${i}@test.com`
        const firstName = faker.person.firstName()
        const lastName = faker.person.lastName()
        const avatar = faker.image.avatar()
        const bio = faker.person.bio()
        const loginCode = faker.string.alphanumeric(6).toUpperCase()

        // Check if user exists
        const existingUser = await User.findOne({
          $or: [{ email }, { username }],
        })

        if (existingUser) {
          logger.warn(`⚠️ [Testing] User ${username} already exists, skipping`)
          continue
        }

        // Create user
        const user = await User.create({
          username,
          email,
          password: hashedPassword,
          profile: {
            firstName,
            lastName,
            avatar,
            bio,
          },
          emailVerified: true,
          emailVerifiedAt: new Date(),
          authProvider: 'local',
          isTestUser: true, // Mark as test user
        })

        logger.info(`✅ [Testing] Created test user: ${username}`)

        // Send webhook to App Server
        const webhookResult = await WebhookService.sendUserVerifiedWebhook(user, {
          firstName,
          lastName,
          avatar,
          bio,
          isTestUser: true,
        })

        if (!webhookResult.success) {
          logger.warn(`⚠️ [Testing] Webhook failed for ${username}`)
        }

        users.push({
          userId: user._id.toString(),
          email,
          username,
          password: 'Test123!@#',
          loginCode,
          firstName,
          lastName,
          avatar,
          bio,
        })
      }

      logger.info(`✅ [Testing] Generated ${users.length} test users`)

      res.json({
        ok: true,
        message: `Generated ${users.length} test users`,
        users,
        createdCount: users.length,
        addedToAppServer: users.length,
      })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Get auth server stats
   * GET /api/auth/test/stats
   */
  static async getAuthStats(req, res, next) {
    try {
      const isLocalhost = req.ip === '127.0.0.1' || req.ip === '::1'
      const hasAdminKey = req.headers['x-admin-key'] === config.testing.adminKey

      if (!isLocalhost && !hasAdminKey) {
        return res.status(403).json({
          ok: false,
          message: 'Forbidden',
        })
      }

      const totalUsers = await User.countDocuments()
      const totalTestUsers = await User.countDocuments({ isTestUser: true })
      const realUsers = totalUsers - totalTestUsers

      const today = new Date()
      today.setHours(0, 0, 0, 0)

      const registeredToday = await User.countDocuments({
        createdAt: { $gte: today },
      })

      const testUsersToday = await User.countDocuments({
        isTestUser: true,
        createdAt: { $gte: today },
      })

      res.json({
        ok: true,
        totalUsers,
        realUsers,
        totalTestUsers,
        registeredToday,
        testUsersCreatedToday: testUsersToday,
      })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Delete specific test user
   * DELETE /api/auth/test/user/:userId
   */
  static async deleteTestUser(req, res, next) {
    try {
      const isLocalhost = req.ip === '127.0.0.1' || req.ip === '::1'
      const hasAdminKey = req.headers['x-admin-key'] === config.testing.adminKey

      if (!isLocalhost && !hasAdminKey) {
        return res.status(403).json({
          ok: false,
          message: 'Forbidden',
        })
      }

      const { userId } = req.params

      const user = await User.findById(userId)

      if (!user) {
        return res.status(404).json({
          ok: false,
          message: 'User not found',
        })
      }

      if (!user.isTestUser) {
        return res.status(400).json({
          ok: false,
          message: 'Cannot delete non-test user',
        })
      }

      await User.deleteOne({ _id: userId })

      logger.info(`🗑️ [Testing] Deleted test user: ${user.username}`)

      res.json({
        ok: true,
        message: 'Test user deleted',
        deletedUserId: userId,
      })
    } catch (error) {
      next(error)
    }
  }

  /**
   * Cleanup all test users
   * DELETE /api/auth/test/cleanup
   */
  static async cleanupTestUsers(req, res, next) {
    try {
      const isLocalhost = req.ip === '127.0.0.1' || req.ip === '::1'
      const hasAdminKey = req.headers['x-admin-key'] === config.testing.adminKey

      if (!isLocalhost && !hasAdminKey) {
        return res.status(403).json({
          ok: false,
          message: 'Forbidden',
        })
      }

      const result = await User.deleteMany({ isTestUser: true })

      logger.info(`🗑️ [Testing] Cleaned up ${result.deletedCount} test users`)

      res.json({
        ok: true,
        message: 'All test users deleted',
        deletedCount: result.deletedCount,
      })
    } catch (error) {
      next(error)
    }
  }
}

export default TestingController
