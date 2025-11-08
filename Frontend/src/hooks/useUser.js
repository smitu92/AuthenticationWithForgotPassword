// src/hooks/useUser.js
import { useCallback, useState } from 'react'
import { userAPI } from '../api/user.api'
import { authStore } from '../stores/authStore'
import { toast } from 'sonner'
import { SUCCESS_MESSAGES } from '../config/constants'

export const useUser = () => {
  const { user: currentUser, setUser } = authStore()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Get user profile
  const getProfile = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await userAPI.getProfile()
      // ✅ Response matches backend schema: { username, email, profile: { firstName, lastName, ... } }
      setProfile(response)
      return response
    } catch (error) {
      const errorMsg = error.message || 'Failed to fetch profile'
      setError(errorMsg)
      toast.error(errorMsg)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  // Update user profile
  const updateProfile = useCallback(async (data) => {
    setLoading(true)
    setError(null)

    try {
      // ✅ Send data with backend schema
      const response = await userAPI.updateProfile(data)
      setProfile(response)
      setUser(response)
      toast.success(SUCCESS_MESSAGES.PROFILE_UPDATED)
      return response
    } catch (error) {
      const errorMsg = error.message || 'Failed to update profile'
      setError(errorMsg)
      toast.error(errorMsg)
      throw error
    } finally {
      setLoading(false)
    }
  }, [setUser])

  // Upload profile picture
  const uploadProfilePicture = useCallback(async (file) => {
    setLoading(true)
    setError(null)

    try {
      const response = await userAPI.uploadProfilePicture(file)
      setProfile((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          avatar: response.url,
        },
      }))
      toast.success('Profile picture uploaded!')
      return response
    } catch (error) {
      const errorMsg = error.message || 'Failed to upload profile picture'
      setError(errorMsg)
      toast.error(errorMsg)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  // Get user by ID
  const getUserById = useCallback(async (userId) => {
    setLoading(true)
    setError(null)

    try {
      const response = await userAPI.getUserById(userId)
      return response
    } catch (error) {
      const errorMsg = error.message || 'Failed to fetch user'
      setError(errorMsg)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    profile,
    currentUser,
    loading,
    error,
    getProfile,
    updateProfile,
    uploadProfilePicture,
    getUserById,
  }
}

export default useUser
