// src/pages/auth/ForgotPage.jsx
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { ForgotForm } from '../../components/features/auth'
import { useAuth } from '../../hooks'
import { ROUTES } from '../../config/constants'

export const ForgotPage = () => {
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
      title="Reset Password"
      subtitle="We'll help you get back in"
    >
      <ForgotForm />
    </AuthLayout>
  )
}

export default ForgotPage
