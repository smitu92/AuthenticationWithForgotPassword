/* eslint-disable no-unused-vars */
// src/pages/auth/VerifyEmailPage.jsx
import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { Button } from '../../components/shared'
import { useAuth } from '../../hooks'
import { ROUTES } from '../../config/constants'

export const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { verifyEmail, loading } = useAuth()
  const [state, setState] = useState('loading') // 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('')

  useEffect(() => {
    const token = searchParams.get('token')

    if (!token) {
      setState('error')
      setMessage('Verification link is invalid or missing.')
      return
    }

    const verify = async () => {
      try {
        await verifyEmail(token)
        setState('success')
        setMessage('Your email has been verified successfully!')
        setTimeout(() => {
          navigate(ROUTES.ONBOARDING)
        }, 2000)
      } catch (error) {
        setState('error')
        setMessage('The verification link has expired or is invalid.')
      }
    }

    verify()
  }, [searchParams, verifyEmail, navigate])

  if (state === 'loading') {
    return (
      <AuthLayout title="Verifying Email" subtitle="Please wait...">
        <div className="text-center space-y-4">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FFB84D]"></div>
          <p className="text-[#6C6C6C]">Verifying your email address...</p>
        </div>
      </AuthLayout>
    )
  }

  if (state === 'success') {
    return (
      <AuthLayout title="Email Verified!" subtitle="Redirecting...">
        <div className="text-center space-y-4">
          <div className="text-5xl">✅</div>
          <p className="text-[#2A2A2A]">{message}</p>
          <p className="text-sm text-[#6C6C6C]">Redirecting to complete your profile...</p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Verification Failed" subtitle="Something went wrong">
      <div className="text-center space-y-4">
        <div className="text-5xl">❌</div>
        <p className="text-[#FF6B6B]">{message}</p>
        <Button
          variant="primary"
          size="md"
          onClick={() => navigate(ROUTES.REGISTER)}
          className="w-full"
        >
          Try Signing Up Again
        </Button>
        <Button
          variant="secondary"
          size="md"
          onClick={() => navigate(ROUTES.LOGIN)}
          className="w-full"
        >
          Back to Sign In
        </Button>
      </div>
    </AuthLayout>
  )
}

export default VerifyEmailPage
