// src/api/client.js

import env from '../config/env'

// Separate clients for Auth Server and App Server
class APIClient {
  constructor(baseURL, name) {
    this.baseURL = baseURL
    this.name = name
    this.accessToken = null
  }

  setAccessToken(token) {
    this.accessToken = token
  }

  clearAccessToken() {
    this.accessToken = null
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const method = options.method || 'GET'
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    // Add JWT token if available
    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`
    }

    const config = {
      method,
      headers,
      credentials: 'include', // Send cookies (for refresh token)
      ...options,
    }

    // Convert body to JSON if it's an object
    if (config.body && typeof config.body !== 'string') {
      config.body = JSON.stringify(config.body)
    }

    try {
      const response = await fetch(url, config)

      // Handle 401 - try refresh token
      if (response.status === 401 && this.name === 'authClient') {
        return this.handleUnauthorized(endpoint, options)
      }

      const data = await this.parseResponse(response)

      if (!response.ok) {
        throw new Error(data?.message || `HTTP ${response.status}`)
      }

      return data
    } catch (error) {
      console.error(`[${this.name}] Error:`, error.message)
      throw error
    }
  }

  async handleUnauthorized(endpoint, options) {
    // Try to refresh token
    try {
      const refreshResponse = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      })

      if (!refreshResponse.ok) {
        throw new Error('Refresh failed')
      }

      const { accessToken } = await refreshResponse.json()
      this.setAccessToken(accessToken)

      // Retry original request with new token
      return this.request(endpoint, options)
    } catch (error) {
      console.error('Token refresh failed:', error)
      this.clearAccessToken()
      throw new Error('Session expired. Please login again.')
    }
  }

  async parseResponse(response) {
    try {
      return await response.json()
    } catch {
      return {}
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' })
  }

  post(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'POST', body })
  }

  put(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'PUT', body })
  }

  patch(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'PATCH', body })
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' })
  }
}

// Create clients for both servers
export const authClient = new APIClient(env.authServerUrl, 'authClient')
export const appClient = new APIClient(env.appServerUrl, 'appClient')

export default { authClient, appClient }
