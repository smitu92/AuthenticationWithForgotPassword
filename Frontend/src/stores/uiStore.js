// src/stores/uiStore.js
import { create } from 'zustand'

export const uiStore = create((set) => ({
  // State
  sidebarOpen: true,
  theme: 'light', // 'light' or 'dark'
  notifications: [], // { id, type, message }
  modalOpen: null, // null or modal name

  // Actions
  toggleSidebar() {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }))
  },

  setSidebarOpen(open) {
    set({ sidebarOpen: open })
  },

  setTheme(theme) {
    set({ theme })
    localStorage.setItem('theme', theme)
  },

  toggleTheme() {
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', newTheme)
      return { theme: newTheme }
    })
  },

  addNotification(notification) {
    set((state) => ({
      notifications: [...state.notifications, { ...notification, id: Date.now() }],
    }))
  },

  removeNotification(id) {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }))
  },

  clearNotifications() {
    set({ notifications: [] })
  },

  setModalOpen(modalName) {
    set({ modalOpen: modalName })
  },

  closeModal() {
    set({ modalOpen: null })
  },

  // Initialize from storage
  initialize() {
    const savedTheme = localStorage.getItem('theme') || 'light'
    set({ theme: savedTheme })
  },
}))

export default uiStore
