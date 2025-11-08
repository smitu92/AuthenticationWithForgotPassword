// src/utils/formatters.js

export const formatters = {
  // Format date
  formatDate(date) {
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  },

  // Format datetime
  formatDateTime(date) {
    if (!date) return ''
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  },

  // Format time ago
  formatTimeAgo(date) {
    if (!date) return ''
    const seconds = Math.floor((new Date() - new Date(date)) / 1000)

    if (seconds < 60) return 'Just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  },

  // Format phone number
  formatPhoneNumber(phone) {
    if (!phone) return ''
    const cleaned = phone.replace(/\D/g, '')
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')
  },

  // Capitalize first letter
  capitalize(str) {
    if (!str) return ''
    return str.charAt(0).toUpperCase() + str.slice(1)
  },

  // Truncate text
  truncate(text, maxLength = 100) {
    if (!text) return ''
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text
  },

  // Format file size
  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  },
}

export default formatters
