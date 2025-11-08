// src/components/features/auth/RegisterForm.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../../hooks'
import { Input, Button } from '../../shared'
import { validators } from '../../../utils/validators'
import { ROUTES } from '../../../config/constants'

export const RegisterForm = () => {
  const navigate = useNavigate()
  const { signup, loading } = useAuth()
  
  // ✅ Updated form data to match backend schema
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  
  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    username: false,
    email: false,
    password: false,
    confirmPassword: false,
  })
  
  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  // Validate single field
  const validateField = (name, value) => {
    let error = ''

    if (name === 'firstName') {
      error = validators.validateFirstName(value)
    } else if (name === 'lastName') {
      error = validators.validateLastName(value)
    } else if (name === 'username') {
      error = validators.validateUsername(value)
    } else if (name === 'email') {
      error = validators.validateEmail(value)
    } else if (name === 'password') {
      error = validators.validatePassword(value)
    } else if (name === 'confirmPassword') {
      if (value !== formData.password) {
        error = 'Passwords do not match'
      }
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
    const newErrors = {
      firstName: validators.validateFirstName(formData.firstName),
      lastName: validators.validateLastName(formData.lastName),
      username: validators.validateUsername(formData.username),
      email: validators.validateEmail(formData.email),
      password: validators.validatePassword(formData.password),
      confirmPassword:
        formData.confirmPassword !== formData.password
          ? 'Passwords do not match'
          : '',
    }

    if (Object.values(newErrors).some((err) => err)) {
      setErrors(newErrors)
      setTouched({
        firstName: true,
        lastName: true,
        username: true,
        email: true,
        password: true,
        confirmPassword: true,
      })
      return
    }

    try {
      // ✅ Send correct field names to backend
      await signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.username,
        email: formData.email,
        password: formData.password,
      })
      navigate(ROUTES.VERIFY_EMAIL)
    } catch (error) {
      // Error already shown via toast
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* ✅ New fields: firstName, lastName, username */}
      <Input
        label="First Name"
        type="text"
        name="firstName"
        placeholder="John"
        value={formData.firstName}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.firstName}
        touched={touched.firstName}
        required
      />

      <Input
        label="Last Name"
        type="text"
        name="lastName"
        placeholder="Doe"
        value={formData.lastName}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.lastName}
        touched={touched.lastName}
        required
      />

      <Input
        label="Username"
        type="text"
        name="username"
        placeholder="johndoe"
        value={formData.username}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.username}
        touched={touched.username}
        required
      />

      <Input
        label="Email"
        type="email"
        name="email"
        placeholder="john@example.com"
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
        placeholder="Min 8 chars, 1 uppercase, 1 lowercase, 1 number"
        value={formData.password}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.password}
        touched={touched.password}
        required
      />

      <Input
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        placeholder="Confirm your password"
        value={formData.confirmPassword}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.confirmPassword}
        touched={touched.confirmPassword}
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
        {loading ? 'Creating account...' : 'Create Account'}
      </Button>

      <p className="text-center text-sm text-[#6C6C6C]">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-[#FFB84D] hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </form>
  )
}

export default RegisterForm
