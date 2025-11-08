// src/api/user.api.js
import { appClient } from './client'

export const userAPI = {
  // Get user profile
  async getProfile() {
    const response = await appClient.get('/api/user/profile')
    return response
  },

  // ✅ Update profile with correct backend schema
  async updateProfile(data) {
    // Transform frontend data to backend schema
    const backendPayload = {
      username: data.username,
      profile: {
        firstName: data.firstName,
        lastName: data.lastName,
        bio: data.bio,
        avatar: data.avatar,
        phone: data.phone,
      },
    }
    
    const response = await appClient.put('/api/user/profile', backendPayload)
    return response
  },

  // Upload profile picture
  async uploadProfilePicture(file) {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${appClient.baseURL}/api/user/profile-picture`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        Authorization: `Bearer ${appClient.accessToken}`,
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Upload failed')
    }

    return await response.json()
  },

  // Get user by ID
  async getUserById(userId) {
    const response = await appClient.get(`/api/user/${userId}`)
    return response
  },
}

export default userAPI
