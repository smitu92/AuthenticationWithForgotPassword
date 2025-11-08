// Backend/src/routes/testing.routes.js
import express from 'express'
import { asyncHandler } from '../middleware/validation.middleware.js'
import { TestingController } from '../controllers/testing/testingController.js'

const router = express.Router()

router.post(
  '/verify-admin',
  asyncHandler((req, res, next) => TestingController.verifyAdmin(req, res, next))
)
// Generate test users
router.post(
  '/generate-user',
  asyncHandler((req, res, next) => TestingController.generateTestUsers(req, res, next))
)

// Get auth stats
router.get(
  '/stats',
  asyncHandler((req, res, next) => TestingController.getAuthStats(req, res, next))
)

// Delete specific test user
router.delete(
  '/user/:userId',
  asyncHandler((req, res, next) => TestingController.deleteTestUser(req, res, next))
)

// Cleanup all test users
router.delete(
  '/cleanup',
  asyncHandler((req, res, next) => TestingController.cleanupTestUsers(req, res, next))
)

export default router
