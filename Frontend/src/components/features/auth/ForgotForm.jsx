/* eslint-disable no-unused-vars */
// src/components/features/auth/ForgotForm.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../hooks'
import { Input, Button } from '../../shared'
import { validators } from '../../../utils/validators'
import { ROUTES } from '../../../config/constants'

export const ForgotForm = () => {
  const { forgotPassword, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setEmail(e.target.value)
    if (touched) {
      setError(validators.validateEmail(e.target.value))
    }
  }

  const handleBlur = () => {
    setTouched(true)
    setError(validators.validateEmail(email))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const emailError = validators.validateEmail(email)
    if (emailError) {
      setError(emailError)
      setTouched(true)
      return
    }

    try {
      await forgotPassword(email)
      setSent(true)
    } catch (error) {
      // Error already shown via toast
    }
  }

  if (sent) {
    return (
      <div className="text-center space-y-4">
        <div className="text-4xl">📧</div>
        <h2 className="text-2xl font-bold text-[#2A2A2A]">Check your email</h2>
        <p className="text-[#6C6C6C]">
          If an account exists with <strong>{email}</strong>, we've sent a password reset link.
        </p>
        <Link
          to={ROUTES.LOGIN}
          className="inline-block text-[#FFB84D] hover:underline font-medium"
        >
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-[#6C6C6C] text-sm mb-6">
        Enter your email address and we'll send you a link to reset your password.
      </p>

      <Input
        label="Email"
        type="email"
        placeholder="smit@example.com"
        value={email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={error}
        touched={touched}
        required
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={loading}
        disabled={loading}
        className="w-full"
      >
        {loading ? 'Sending...' : 'Send Reset Link'}
      </Button>

      <Link
        to={ROUTES.LOGIN}
        className="block text-center text-sm text-[#FFB84D] hover:underline"
      >
        Remember your password? Sign in
      </Link>
    </form>
  )
}

export default ForgotForm
