// src/hooks/useAuth.js
import { useCallback, useState, useEffect } from 'react'
import { authAPI } from '../api/auth.api'
import { authStore } from '../stores/authStore'
import { toast } from 'sonner'
import { SUCCESS_MESSAGES } from '../config/constants'

export const useAuth = () => {
  const {
    user,
    accessToken,
    isAuthenticated,
    loading: storeLoading,
    error: storeError,
    setUser,
    setAccessToken,
    setAuthenticated,
    setLoading,
    setError,
    clearError,
    onLoginSuccess,
    onLogout,
    initialize,
  } = authStore()

  const [localLoading, setLocalLoading] = useState(false)
  const [localError, setLocalError] = useState(null)

  // Initialize from storage on mount
  useEffect(() => {
    initialize()
    // checkSession()
  }, [])

  // Login
  const login = useCallback(
    async (email, password) => {
      setLocalLoading(true)
      setLocalError(null)
      clearError()

      try {
        const response = await authAPI.login(email, password)

        if (response.user && response.accessToken) {
          onLoginSuccess(response.user, response.accessToken)
          toast.success(SUCCESS_MESSAGES.LOGIN_SUCCESS)
          return response
        } else {
          throw new Error('Invalid response from server')
        }
      } catch (error) {
        const errorMsg = error.message || 'Login failed'
        setLocalError(errorMsg)
        setError(errorMsg)
        toast.error(errorMsg)
        throw error
      } finally {
        setLocalLoading(false)
      }
    },
    [onLoginSuccess, clearError, setError]
  )

  // Register
  const signup = useCallback(
    async (payload) => {
      setLocalLoading(true)
      setLocalError(null)
      clearError()

      try {
        const response = await authAPI.signup(payload)
        toast.success(SUCCESS_MESSAGES.SIGNUP_SUCCESS)
        return response
      } catch (error) {
        const errorMsg = error.message || 'Signup failed'
        setLocalError(errorMsg)
        setError(errorMsg)
        toast.error(errorMsg)
        throw error
      } finally {
        setLocalLoading(false)
      }
    },
    [clearError, setError]
  )

  // Verify Email
  const verifyEmail = useCallback(
    async (token) => {
      setLocalLoading(true)
      setLocalError(null)
      clearError()

      try {
        const response = await authAPI.verifyEmail(token)

        if (response.user && response.accessToken) {
          onLoginSuccess(response.user, response.accessToken)
          toast.success('Email verified successfully!')
          return response
        }
        return response
      } catch (error) {
        const errorMsg = error.message || 'Email verification failed'
        setLocalError(errorMsg)
        setError(errorMsg)
        toast.error(errorMsg)
        throw error
      } finally {
        setLocalLoading(false)
      }
    },
    [onLoginSuccess, clearError, setError]
  )

  // Forgot Password
  const forgotPassword = useCallback(
    async (email) => {
      setLocalLoading(true)
      setLocalError(null)
      clearError()

      try {
        const response = await authAPI.forgotPassword(email)
        toast.success(SUCCESS_MESSAGES.PASSWORD_RESET_SENT)
        return response
      } catch (error) {
        const errorMsg = error.message || 'Failed to send reset email'
        setLocalError(errorMsg)
        setError(errorMsg)
        toast.error(errorMsg)
        throw error
      } finally {
        setLocalLoading(false)
      }
    },
    [clearError, setError]
  )

  // Reset Password
  const resetPassword = useCallback(
    async (token, password) => {
      setLocalLoading(true)
      setLocalError(null)
      clearError()

      try {
        const response = await authAPI.resetPassword(token, password)
        toast.success(SUCCESS_MESSAGES.PASSWORD_RESET_SUCCESS)
        return response
      } catch (error) {
        const errorMsg = error.message || 'Password reset failed'
        setLocalError(errorMsg)
        setError(errorMsg)
        toast.error(errorMsg)
        throw error
      } finally {
        setLocalLoading(false)
      }
    },
    [clearError, setError]
  )

  // Social Login
  const socialLogin = useCallback((provider) => {
    authAPI.socialLogin(provider)
  }, [])

  // Complete Social Login (called after OAuth redirect)
  const completeSocialLogin = useCallback(
    (user, token) => {
      onLoginSuccess(user, token)
      toast.success(SUCCESS_MESSAGES.LOGIN_SUCCESS)
    },
    [onLoginSuccess]
  )

  // Check Session
  const checkSession = useCallback(async () => {
    try {
      const response = await authAPI.checkSession()
      if (response.user) {
        setUser(response.user)
        setAuthenticated(true)
        if (response.accessToken) {
          setAccessToken(response.accessToken)
        }
      }
    } catch (error) {
      console.error('Session check failed:', error)
      setAuthenticated(false)
    }
  }, [setUser, setAuthenticated, setAccessToken])

  // Logout
  const logout = useCallback(async () => {
    try {
      await authAPI.logout()
      onLogout()
      toast.success('Logged out successfully')
    } catch (error) {
      console.error('Logout error:', error)
      onLogout() // Clear local state even if API fails
    }
  }, [onLogout])

  return {
    // State
    user,
    accessToken,
    isAuthenticated,
    loading: localLoading || storeLoading,
    error: localError || storeError,

    // Methods
    login,
    signup,
    verifyEmail,
    forgotPassword,
    resetPassword,
    socialLogin,
    completeSocialLogin,
    checkSession,
    logout,
  }
}

export default useAuth
