// src/api/auth.api.js
import { authClient } from './client'

export const authAPI = {
  // Login
  async login(email, password) {
    const response = await authClient.post('/api/auth/login', {
      email,
      password,
    })
    
    if (response.accessToken) {
      authClient.setAccessToken(response.accessToken)
    }
    
    return response
  },

  // ✅ Register with correct backend schema
  async signup(payload) {
    // Transform frontend data to backend schema
    const backendPayload = {
      username: payload.username,
      email: payload.email,
      password: payload.password,
      profile: {
        firstName: payload.firstName,
        lastName: payload.lastName,
      },
    }
    
    const response = await authClient.post('/api/auth/register', backendPayload)
    return response
  },

  // Verify Email
  async verifyEmail(token) {
    const response = await authClient.get(`/api/auth/verify?token=${encodeURIComponent(token)}`)
    
    if (response.accessToken) {
      authClient.setAccessToken(response.accessToken)
    }
    
    return response
  },

  // Forgot Password
  async forgotPassword(email) {
    const response = await authClient.post('/api/auth/forgot-password', { email })
    return response
  },

  // Reset Password
  async resetPassword(token, password) {
    const response = await authClient.post('/api/auth/reset-password', {
      token,
      password,
    })
    return response
  },

  // Social Login (OAuth)
  socialLogin(provider) {
    window.location.href = `${authClient.baseURL}/api/oauth/${provider}/authorize`
  },

  // Refresh Token
  async refreshToken() {
    const response = await authClient.post('/api/auth/refresh', {})
    
    if (response.accessToken) {
      authClient.setAccessToken(response.accessToken)
    }
    
    return response
  },

  // Check Session
  async checkSession() {
    const response = await authClient.get('/api/auth/me')
    return response
  },

  // Logout
  async logout() {
    try {
      await authClient.post('/api/auth/logout', {})
    } finally {
      authClient.clearAccessToken()
    }
  },

  setToken(token) {
    authClient.setAccessToken(token)
  },

  clearToken() {
    authClient.clearAccessToken()
  },
}

export default authAPI
