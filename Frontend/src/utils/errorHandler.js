// src/utils/errorHandler.js
import { toast } from 'sonner'
import { ERROR_MESSAGES } from '../config/constants'

export const errorHandler = {
  handle(error, context = '') {
    console.error(`[${context}]`, error)

    let message = ERROR_MESSAGES.SERVER_ERROR

    if (error instanceof TypeError && error.message.includes('fetch')) {
      message = ERROR_MESSAGES.NETWORK_ERROR
    } else if (error.message) {
      message = error.message
    }

    // Show toast
    toast.error(message)

    return message
  },

  handleAsync(error, context = '') {
    this.handle(error, context)
  },
}

export default errorHandler
