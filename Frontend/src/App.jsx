// src/App.jsx (UPDATE - add testing route)
import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { authStore } from './stores'
import { useAuth } from './hooks'

// Components
import { ToastProvider, ProtectedRoute } from './components/shared'

// Pages
import { LoginPage, RegisterPage, ForgotPage, VerifyEmailPage } from './pages/auth'
import { TestingPage } from './pages/admin'
import env from './config/env'

// Temporary placeholders
const DashboardPage = () => <div className="p-8">Dashboard (Coming Soon)</div>
const ProfilePage = () => <div className="p-8">Profile (Coming Soon)</div>

export default function App() {
  // const { checkSession } = useAuth()
  const { initialize } = authStore()

  // Initialize on app load
  useEffect(() => {
    initialize()
    // checkSession()
  }, [])

  return (
    <>
      <ToastProvider />
      <Routes>
        {/* Auth Routes */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/auth/forgot-password" element={<ForgotPage />} />
        <Route path="/auth/verify-email" element={<VerifyEmailPage />} />

        {/* Testing Route - Only in dev or with admin key */}
        {(env.isDevelopment || env.testingEnabled) && (
          <Route path="/admin/testing" element={<TestingPage />} />
        )}

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* Redirects */}
        <Route path="/" element={<Navigate to="/auth/login" replace />} />
        <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Routes>
    </>
  )
}
