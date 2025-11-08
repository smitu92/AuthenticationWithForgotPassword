// src/components/features/testing/TestUsersList.jsx
import { useEffect, useState } from 'react'
import { useTestUsers } from '../../../hooks'
import { Button } from '../../shared'
import { formatters } from '../../../utils/formatters'
import { toast } from 'sonner'

export const TestUsersList = ({ refreshTrigger }) => {
  const { testUsers, listTestUsers, deleteTestUser, loading } = useTestUsers()
  const [copiedId, setCopiedId] = useState(null)

  useEffect(() => {
    listTestUsers()
  }, [refreshTrigger])

  const handleCopyCredentials = (user) => {
    const credentials = `Email: ${user.email}\nPassword: ${user.password}\nLogin Code: ${user.loginCode}`
    navigator.clipboard.writeText(credentials)
    setCopiedId(user.userId)
    toast.success('Credentials copied to clipboard!')
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this test user?')) {
      return
    }

    try {
      await deleteTestUser(userId)
      listTestUsers() // Refresh list
    } catch (error) {
      // Error already shown via toast
    }
  }

  if (testUsers.length === 0) {
    return (
      <div className="text-center py-8 text-[#6C6C6C]">
        <p>No test users yet. Generate some above!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {testUsers.map((user) => (
        <div
          key={user.userId}
          className="bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <strong className="text-[#2A2A2A]">{user.username}</strong>
                {user.isOnline && (
                  <span className="inline-block w-2 h-2 rounded-full bg-[#2CCB6F]"></span>
                )}
              </div>
              <p className="text-sm text-[#6C6C6C] mb-2">{user.email}</p>
              <div className="text-xs text-[#6C6C6C] space-y-1">
                <div>
                  <strong>Login Code:</strong> <code className="bg-[#F6F1E6] px-2 py-1 rounded">{user.loginCode}</code>
                </div>
                <div>
                  <strong>Chats:</strong> {user.chatsCount || 0}
                </div>
              </div>
            </div>

            <div className="flex gap-2 flex-col">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => handleCopyCredentials(user)}
              >
                {copiedId === user.userId ? '✓ Copied' : 'Copy'}
              </Button>
              <Button
                type="button"
                variant="danger"
                size="sm"
                loading={loading}
                onClick={() => handleDelete(user.userId)}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TestUsersList
