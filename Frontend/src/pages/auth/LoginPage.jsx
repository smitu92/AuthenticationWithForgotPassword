// src/pages/auth/LoginPage.jsx
import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { LoginForm } from '../../components/features/auth'
import { useAuth } from '../../hooks'
import { ROUTES } from '../../config/constants'

export const LoginPage = () => {
  const navigate = useNavigate()
  const { isAuthenticated, completeSocialLogin } = useAuth()
  const [searchParams] = useSearchParams()

  // Handle OAuth callback
  useEffect(() => {
    const token = searchParams.get('token')
    const user = searchParams.get('user')

    if (token) {
      try {
        const userData = user ? JSON.parse(decodeURIComponent(user)) : null
        completeSocialLogin(userData, token)
        navigate(ROUTES.DASHBOARD)
      } catch (error) {
        console.error('OAuth callback error:', error)
      }
    }
  }, [searchParams, completeSocialLogin, navigate])

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.DASHBOARD)
    }
  }, [isAuthenticated, navigate])

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your account">
      <LoginForm />
    </AuthLayout>
  )
}

export default LoginPage
