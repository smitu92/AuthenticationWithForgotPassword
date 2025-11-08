// src/utils/validators.js

export const validators = {
  isEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  },

  isPassword(password) {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
    return password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password)
  },

  isUsername(username) {
    // 3-20 chars, alphanumeric + underscore
    return /^[a-zA-Z0-9_]{3,20}$/.test(username)
  },

  // ✅ UPDATED: firstName/lastName instead of name
  isFirstName(firstName) {
    // At least 2 chars, no numbers
    return firstName.length >= 2 && !/[0-9]/.test(firstName)
  },

  isLastName(lastName) {
    // At least 2 chars, no numbers
    return lastName.length >= 2 && !/[0-9]/.test(lastName)
  },

  validateEmail(email) {
    if (!email) return 'Email is required'
    if (!this.isEmail(email)) return 'Invalid email format'
    return null
  },

  validatePassword(password) {
    if (!password) return 'Password is required'
    if (password.length < 8) return 'Password must be at least 8 characters'
    if (!/[A-Z]/.test(password)) return 'Password must contain an uppercase letter'
    if (!/[a-z]/.test(password)) return 'Password must contain a lowercase letter'
    if (!/[0-9]/.test(password)) return 'Password must contain a number'
    return null
  },

  validateUsername(username) {
    if (!username) return 'Username is required'
    if (!this.isUsername(username)) return 'Username must be 3-20 alphanumeric characters'
    return null
  },

  // ✅ UPDATED: firstName/lastName validation
  validateFirstName(firstName) {
    if (!firstName) return 'First name is required'
    if (!this.isFirstName(firstName)) return 'First name must be at least 2 characters and contain no numbers'
    return null
  },

  validateLastName(lastName) {
    if (!lastName) return 'Last name is required'
    if (!this.isLastName(lastName)) return 'Last name must be at least 2 characters and contain no numbers'
    return null
  },
}

export default validators
