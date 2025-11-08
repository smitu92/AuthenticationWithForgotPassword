// /* eslint-disable no-unused-vars */
// // src/pages/admin/TestingPage.jsx
// import { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useTestUsers } from '../../hooks'
// import { Button } from '../../components/shared'
// import { TestStats } from '../../components/features/testing/TestStats'
// import { GenerateTestUsersForm } from '../../components/features/testing/GenerateTestUsersForm'
// import { TestUsersList } from '../../components/features/testing/TestUsersList'
// import { toast } from 'sonner'
// import env from '../../config/env.js'

// export const TestingPage = () => {
//   const navigate = useNavigate()
// //   const { isEnabled, cleanupAllTestUsers, loading } = useTestUsers()
//   const [refreshTrigger, setRefreshTrigger] = useState(0)
//   const [adminKey, setAdminKey] = useState('')
//   const [isAuthenticated, setIsAuthenticated] = useState(false)
//   const [loading, setLoading] = useState(false)

//   // Check if testing is enabled
//   useEffect(() => {
//     if (!isEnabled()) {
//       toast.error('Testing is not enabled in this environment')
//       navigate('/')
//     }
//   }, [isEnabled, navigate])

//   // Check admin key
// const handleAuthenticateAdmin = async () => {
//     if (!adminKey) {
//       toast.error('Please enter admin key')
//       return
//     }

//     setLoading(true)

//     try {
//       const response = await testingAPI.verifyAdmin(adminKey)

//       if (response.authenticated) {
//         setIsAuthenticated(true)
//         toast.success('Admin authenticated!')
//       } else {
//         toast.error('Invalid admin key')
//       }
//     } catch (error) {
//       toast.error(error.message || 'Authentication failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleCleanup = async () => {
//     if (
//       !window.confirm(
//         '⚠️ This will DELETE ALL test users. Are you absolutely sure?'
//       )
//     ) {
//       return
//     }

//     try {
//       await cleanupAllTestUsers()
//       setRefreshTrigger((prev) => prev + 1)
//     } catch (error) {
//       // Error already shown via toast
//     }
//   }

//   if (!isAuthenticated) {
//     return (
//       <div className="min-h-screen bg-[#F6F1E6] flex items-center justify-center p-4">
//         <div className="w-full max-w-md bg-[#FFF9EC] rounded-lg shadow-lg p-8 border-2 border-[#E5DAC7]">
//           <h1 className="text-3xl font-bold text-[#2A2A2A] mb-2 text-center">
//             Testing Panel
//           </h1>
//           <p className="text-center text-[#6C6C6C] mb-6">
//             Admin key required
//           </p>

//           <div className="space-y-4">
//             <input
//               type="password"
//               placeholder="Enter admin key"
//               value={adminKey}
//               onChange={(e) => setAdminKey(e.target.value)}
//               className="w-full px-4 py-2 border-2 border-[#E5DAC7] rounded text-[#2A2A2A] placeholder-[#6C6C6C] focus:outline-none focus:border-[#FFB84D]"
//               onKeyPress={(e) => {
//                 if (e.key === 'Enter') {
//                   handleAuthenticateAdmin()
//                 }
//               }}
//             />

//             <Button
//               variant="primary"
//               size="md"
//               onClick={handleAuthenticateAdmin}
//               className="w-full"
//             >
//               Authenticate
//             </Button>

//             {env.isDevelopment && (
//               <p className="text-xs text-center text-[#6C6C6C] bg-[#F6F1E6] p-3 rounded">
//                 💡 Dev hint: Check your .env for VITE_ADMIN_KEY
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-[#F6F1E6] p-6">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between mb-4">
//             <h1 className="text-4xl font-bold text-[#2A2A2A]">Testing Dashboard</h1>
//             <Button
//               type="button"
//               variant="secondary"
//               size="md"
//               onClick={() => setIsAuthenticated(false)}
//             >
//               Logout
//             </Button>
//           </div>
//           <p className="text-[#6C6C6C]">
//             🧪 Manage test users and monitor authentication
//           </p>
//         </div>

//         {/* Environment Info */}
//         <div className="mb-8 bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-4">
//           <p className="text-sm text-[#6C6C6C]">
//             <strong>Environment:</strong> {env.isDevelopment ? '🔴 Development' : '🟢 Production'}
//             &nbsp;&nbsp;|&nbsp;&nbsp;
//             <strong>Auth Server:</strong> {env.authServerUrl}
//             &nbsp;&nbsp;|&nbsp;&nbsp;
//             <strong>App Server:</strong> {env.appServerUrl}
//           </p>
//         </div>

//         {/* Stats */}
//         <div className="mb-8">
//           <h2 className="text-2xl font-bold text-[#2A2A2A] mb-4">Statistics</h2>
//           <TestStats />
//         </div>

//         {/* Generate Users */}
//         <div className="mb-8">
//           <h2 className="text-2xl font-bold text-[#2A2A2A] mb-4">Create Test Users</h2>
//           <GenerateTestUsersForm onSuccess={() => setRefreshTrigger((prev) => prev + 1)} />
//         </div>

//         {/* Test Users List */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between mb-4">
//             <h2 className="text-2xl font-bold text-[#2A2A2A]">Test Users</h2>
//             <Button
//               type="button"
//               variant="danger"
//               size="sm"
//               loading={loading}
//               onClick={handleCleanup}
//             >
//               Clean All
//             </Button>
//           </div>
//           <TestUsersList refreshTrigger={refreshTrigger} />
//         </div>

//         {/* Footer */}
//         <div className="bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-6 text-center">
//           <p className="text-sm text-[#6C6C6C] mb-4">
//             ⚠️ This panel is for development and testing only. Test data will be
//             completely removed before production deployment.
//           </p>
//           <Button
//             type="button"
//             variant="secondary"
//             size="md"
//             onClick={() => navigate('/')}
//             className="w-full md:w-auto"
//           >
//             Back to App
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }


// src/pages/admin/TestingPage.jsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { testingAPI } from '../../api/testing.api'
import { Button } from '../../components/shared'
import { TestStats } from '../../components/features/testing/TestStats'
import { GenerateTestUsersForm } from '../../components/features/testing/GenerateTestUsersForm'
import { TestUsersList } from '../../components/features/testing/TestUsersList'
import { toast } from 'sonner'
import env from '../../config/env'

export const TestingPage = () => {
  const navigate = useNavigate()
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [adminKey, setAdminKey] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(false)

  // Check if testing is enabled
  useEffect(() => {
    if (!testingAPI.isTestingEnabled()) {
      toast.error('Testing is not enabled in this environment')
      navigate('/')
    }
  }, [navigate])

  // ✅ Verify admin key with BACKEND
  const handleAuthenticateAdmin = async () => {
    if (!adminKey) {
      toast.error('Please enter admin key')
      return
    }

    setLoading(true)

    try {
      const response = await testingAPI.verifyAdmin(adminKey)

      if (response.authenticated) {
        setIsAuthenticated(true)
        toast.success('Admin authenticated!')
      } else {
        toast.error('Invalid admin key')
      }
    } catch (error) {
      toast.error(error.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  const handleCleanup = async () => {
    if (
      !window.confirm(
        '⚠️ This will DELETE ALL test users. Are you absolutely sure?'
      )
    ) {
      return
    }

    try {
      await testingAPI.cleanupTestUsers()
      toast.success('All test users deleted')
      setRefreshTrigger((prev) => prev + 1)
    } catch (error) {
      toast.error(error.message || 'Cleanup failed')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F6F1E6] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#FFF9EC] rounded-lg shadow-lg p-8 border-2 border-[#E5DAC7]">
          <h1 className="text-3xl font-bold text-[#2A2A2A] mb-2 text-center">
            Testing Panel
          </h1>
          <p className="text-center text-[#6C6C6C] mb-6">
            Admin key required (verified on backend)
          </p>

          <div className="space-y-4">
            <input
              type="password"
              placeholder="Enter admin key"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              className="w-full px-4 py-2 border-2 border-[#E5DAC7] rounded text-[#2A2A2A] placeholder-[#6C6C6C] focus:outline-none focus:border-[#FFB84D]"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAuthenticateAdmin()
                }
              }}
              disabled={loading}
            />

            <Button
              variant="primary"
              size="md"
              onClick={handleAuthenticateAdmin}
              className="w-full"
              loading={loading}
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Authenticate'}
            </Button>

            <p className="text-xs text-center text-[#6C6C6C] bg-[#F6F1E6] p-3 rounded">
              🔒 Admin key is verified on backend (secure)
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F6F1E6] p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold text-[#2A2A2A]">Testing Dashboard</h1>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => setIsAuthenticated(false)}
            >
              Logout
            </Button>
          </div>
          <p className="text-[#6C6C6C]">
            🧪 Manage test users and monitor authentication
          </p>
        </div>

        {/* Environment Info */}
        <div className="mb-8 bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-4">
          <p className="text-sm text-[#6C6C6C]">
            <strong>Environment:</strong> {env.isDevelopment ? '🔴 Development' : '🟢 Production'}
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Auth Server:</strong> {env.authServerUrl}
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>App Server:</strong> {env.appServerUrl}
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#2A2A2A] mb-4">Statistics</h2>
          <TestStats />
        </div>

        {/* Generate Users */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#2A2A2A] mb-4">Create Test Users</h2>
          <GenerateTestUsersForm onSuccess={() => setRefreshTrigger((prev) => prev + 1)} />
        </div>

        {/* Test Users List */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-[#2A2A2A]">Test Users</h2>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={handleCleanup}
            >
              Clean All
            </Button>
          </div>
          <TestUsersList refreshTrigger={refreshTrigger} />
        </div>

        {/* Footer */}
        <div className="bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-6 text-center">
          <p className="text-sm text-[#6C6C6C] mb-4">
            ⚠️ This panel is for development and testing only. Test data will be
            completely removed before production deployment.
          </p>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => navigate('/')}
            className="w-full md:w-auto"
          >
            Back to App
          </Button>
        </div>
      </div>
    </div>
  )
}

export default TestingPage
