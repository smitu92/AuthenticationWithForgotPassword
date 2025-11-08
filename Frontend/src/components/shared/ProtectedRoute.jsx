// src/components/shared/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom'
import { authStore } from '../../stores'

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = authStore()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#F6F1E6]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#FFB84D]"></div>
          <p className="mt-4 text-[#2A2A2A]">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />
  }

  return children
}

export default ProtectedRoute
