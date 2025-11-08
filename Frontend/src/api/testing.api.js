// src/api/testing.api.js
import { authClient } from './client'

export const testingAPI = {
  /**
   * Verify admin key with backend
   */
  async verifyAdmin(adminKey) {
    const response = await authClient.post('/api/auth/test/verify-admin', {
      adminKey,
    })
    return response
  },

  /**
   * Generate test users
   */
  async generateTestUsers(count = 5, prefix = 'testuser_') {
    const response = await authClient.post('/api/auth/test/generate-user', {
      count,
      prefix,
    })
    return response
  },

  /**
   * Get auth server stats
   */
  async getAuthStats() {
    const response = await authClient.get('/api/auth/test/stats')
    return response
  },

  /**
   * Get app server stats
   */
  async getAppStats() {
    const response = await authClient.get('/api/test/stats')
    return response
  },

  /**
   * List test users (from app server)
   */
  async listTestUsers() {
    const response = await authClient.get('/api/test/users')
    return response
  },

  /**
   * Delete test user
   */
  async deleteTestUser(userId) {
    // Delete from auth server
    await authClient.delete(`/api/auth/test/user/${userId}`)
    // Delete from app server
    await authClient.delete(`/api/test/user/${userId}`)
  },

  /**
   * Cleanup all test users
   */
  async cleanupTestUsers() {
    const response = await authClient.delete('/api/auth/test/cleanup')
    return response
  },

  /**
   * Check if testing is enabled
   */
  isTestingEnabled() {
    return import.meta.env.VITE_TESTING_ENABLED === 'true' || import.meta.env.DEV
  },
}

export default testingAPI
