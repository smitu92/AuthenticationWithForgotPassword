// src/hooks/useTestUsers.js
import { useCallback, useState } from 'react'
import { testingAPI } from '../api/testing.api'
import { toast } from 'sonner'

export const useTestUsers = () => {
  const [testUsers, setTestUsers] = useState([])
  const [authStats, setAuthStats] = useState(null)
  const [appStats, setAppStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const isEnabled = useCallback(() => {
    return testingAPI.isTestingEnabled()
  }, [])

  const generateTestUsers = useCallback(async (count = 5, prefix = 'testuser_') => {
    if (!isEnabled()) {
      toast.error('Testing is not enabled in this environment')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await testingAPI.generateTestUsers(count, prefix)
      setTestUsers((prev) => [...prev, ...(response.users || [])])
      toast.success(`Generated ${count} test users!`)
      return response
    } catch (err) {
      const errorMsg = err.message || 'Failed to generate test users'
      setError(errorMsg)
      toast.error(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [isEnabled])

  const getAuthStats = useCallback(async () => {
    if (!isEnabled()) return

    setLoading(true)
    setError(null)

    try {
      const response = await testingAPI.getAuthStats()
      setAuthStats(response)
      return response
    } catch (err) {
      const errorMsg = err.message || 'Failed to fetch auth stats'
      setError(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [isEnabled])

  const getAppStats = useCallback(async () => {
    if (!isEnabled()) return

    setLoading(true)
    setError(null)

    try {
      const response = await testingAPI.getAppStats()
      setAppStats(response)
      return response
    } catch (err) {
      const errorMsg = err.message || 'Failed to fetch app stats'
      setError(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [isEnabled])

  const listTestUsers = useCallback(async () => {
    if (!isEnabled()) return

    setLoading(true)
    setError(null)

    try {
      const response = await testingAPI.listTestUsers()
      setTestUsers(response.users || [])
      return response
    } catch (err) {
      const errorMsg = err.message || 'Failed to fetch test users'
      setError(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [isEnabled])

  const deleteTestUser = useCallback(async (userId) => {
    if (!isEnabled()) return

    setLoading(true)
    setError(null)

    try {
      await testingAPI.deleteTestUser(userId)
      setTestUsers((prev) => prev.filter((u) => u.userId !== userId))
      toast.success('Test user deleted!')
      return true
    } catch (err) {
      const errorMsg = err.message || 'Failed to delete test user'
      setError(errorMsg)
      toast.error(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [isEnabled])

  const cleanupAllTestUsers = useCallback(async () => {
    if (!isEnabled()) return

    setLoading(true)
    setError(null)

    try {
      await testingAPI.cleanupTestUsers()
      setTestUsers([])
      toast.success('All test users cleaned up!')
      return true
    } catch (err) {
      const errorMsg = err.message || 'Failed to cleanup test users'
      setError(errorMsg)
      toast.error(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [isEnabled])

  return {
    testUsers,
    authStats,
    appStats,
    loading,
    error,
    isEnabled,
    generateTestUsers,
    getAuthStats,
    getAppStats,
    listTestUsers,
    deleteTestUser,
    cleanupAllTestUsers,
  }
}

export default useTestUsers
