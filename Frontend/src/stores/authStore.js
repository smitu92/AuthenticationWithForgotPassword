// src/stores/authStore.js
import { create } from 'zustand'
import { TOKEN_STORAGE_KEY } from '../config/constants'

export const authStore = create((set, get) => ({
  // ✅ Updated user state to match backend schema
  user: null, // { id, username, email, profile: { firstName, lastName, avatar, bio }, ... }
  accessToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  setUser(user) {
    set({ user })
  },

  setAccessToken(token) {
    set({ accessToken: token })
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  },

  setAuthenticated(isAuthenticated) {
    set({ isAuthenticated })
  },

  setLoading(loading) {
    set({ loading })
  },

  setError(error) {
    set({ error })
  },

  clearError() {
    set({ error: null })
  },

  onLoginSuccess(user, token) {
    set({
      user,
      accessToken: token,
      isAuthenticated: true,
      error: null,
      loading: false,
    })
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
  },

  onLogout() {
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      error: null,
    })
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  },

  initialize() {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY)
    if (token) {
      set({ accessToken: token })
    }
  },
}))

export default authStore
