/* eslint-disable no-unused-vars */
// src/components/features/auth/LoginForm.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../../hooks'
import { Input, Button } from '../../shared'
import { validators } from '../../../utils/validators'
import { ROUTES } from '../../../config/constants'

export const LoginForm = () => {
  const navigate = useNavigate()
  const { login, socialLogin, loading } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [touched, setTouched] = useState({ email: false, password: false })
  const [errors, setErrors] = useState({ email: '', password: '' })

  // Validate single field
  const validateField = (name, value) => {
    let error = ''

    if (name === 'email') {
      error = validators.validateEmail(value)
    } else if (name === 'password') {
      if (!value) error = 'Password is required'
    }

    return error
  }

  // Handle change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Real-time validation
    if (touched[name]) {
      const error = validateField(name, value)
      setErrors((prev) => ({ ...prev, [name]: error }))
    }
  }

  // Handle blur
  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const error = validateField(name, value)
    setErrors((prev) => ({ ...prev, [name]: error }))
  }

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate all fields
    const emailError = validators.validateEmail(formData.email)
    const passwordError = !formData.password ? 'Password is required' : ''

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError })
      setTouched({ email: true, password: true })
      return
    }

    try {
      await login(formData.email, formData.password)
      navigate(ROUTES.DASHBOARD)
    } catch (error) {
      // Error already shown via toast
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email"
        type="email"
        name="email"
        placeholder="smit@example.com"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.email}
        touched={touched.email}
        required
      />

      <Input
        label="Password"
        type="password"
        name="password"
        placeholder="Enter your password"
        value={formData.password}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.password}
        touched={touched.password}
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
        {loading ? 'Signing in...' : 'Sign In'}
      </Button>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t-2 border-[#E5DAC7]"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-[#F6F1E6] text-[#6C6C6C]">or continue with</span>
        </div>
      </div>

      <Button
        type="button"
        variant="secondary"
        size="md"
        onClick={() => socialLogin('google')}
        className="w-full"
        disabled={loading}
      >
        🔍 Google
      </Button>

      <div className="text-center space-y-2">
        <Link to={ROUTES.FORGOT_PASSWORD} className="text-sm text-[#FFB84D] hover:underline block">
          Forgot password?
        </Link>
        <p className="text-sm text-[#6C6C6C]">
          Don't have an account?{' '}
          <Link to={ROUTES.REGISTER} className="text-[#FFB84D] hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  )
}

export default LoginForm
