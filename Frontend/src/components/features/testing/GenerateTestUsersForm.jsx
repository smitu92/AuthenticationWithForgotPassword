// src/components/features/testing/GenerateTestUsersForm.jsx
import { useState } from 'react'
import { useTestUsers } from '../../../hooks'
import { Input, Button } from '../../shared'
import { toast } from 'sonner'

export const GenerateTestUsersForm = ({ onSuccess }) => {
  const { generateTestUsers, loading } = useTestUsers()
  const [count, setCount] = useState(5)
  const [prefix, setPrefix] = useState('testuser_')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (count < 1 || count > 50) {
      toast.error('Count must be between 1 and 50')
      return
    }

    try {
      const response = await generateTestUsers(count, prefix)
      toast.success(`Generated ${count} test users!`)
      onSuccess?.(response)
    } catch (error) {
      // Error already shown via toast
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-6">
        <h3 className="font-bold text-[#2A2A2A] mb-4">Generate Test Users</h3>

        <div className="space-y-4">
          <Input
            label="Number of Users"
            type="number"
            min="1"
            max="50"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            placeholder="5"
          />

          <Input
            label="Email Prefix"
            type="text"
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="testuser_"
          />

          <p className="text-xs text-[#6C6C6C] bg-[#F6F1E6] p-3 rounded">
            📝 Users will be created as: <strong>{prefix}1@test.com</strong>, {prefix}
            2@test.com, etc.
          </p>

          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={loading}
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Generating...' : 'Generate Users'}
          </Button>
        </div>
      </div>
    </form>
  )
}

export default GenerateTestUsersForm
