// src/utils/logger.js
const LOG_LEVELS = {
  error: '❌',
  warn: '⚠️',
  info: 'ℹ️',
  debug: '🔧',
};

export const logger = {
  error: (message, error = '') => console.error(`${LOG_LEVELS.error} ERROR:`, message, error),
  warn: (message) => console.warn(`${LOG_LEVELS.warn} WARN:`, message),
  info: (message) => console.log(`${LOG_LEVELS.info} INFO:`, message),
  debug: (message) => console.log(`${LOG_LEVELS.debug} DEBUG:`, message),
};
