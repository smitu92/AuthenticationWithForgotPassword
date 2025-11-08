// src/pages/auth/RegisterPage.jsx
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { RegisterForm } from '../../components/features/auth'
import { useAuth } from '../../hooks'
import { ROUTES } from '../../config/constants'

export const RegisterPage = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.DASHBOARD)
    }
  }, [isAuthenticated, navigate])

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join our community today"
    >
      <RegisterForm />
    </AuthLayout>
  )
}

export default RegisterPage
