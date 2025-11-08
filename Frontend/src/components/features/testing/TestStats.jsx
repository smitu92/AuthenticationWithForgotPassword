// src/components/features/testing/TestStats.jsx
import { useEffect } from 'react'
import { useTestUsers } from '../../../hooks'

export const TestStats = () => {
  const { authStats, appStats, getAuthStats, getAppStats, loading } = useTestUsers()

  useEffect(() => {
    getAuthStats()
    getAppStats()
  }, [])

  if (loading) {
    return <div className="text-center text-[#6C6C6C]">Loading stats...</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Auth Server Stats */}
      <div className="bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-6">
        <h3 className="font-bold text-[#2A2A2A] mb-4">Auth Server</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6C6C6C]">Total Users:</span>
            <span className="font-semibold text-[#2A2A2A]">{authStats?.totalUsers || 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6C6C6C]">Test Users:</span>
            <span className="font-semibold text-[#FFB84D]">{authStats?.totalTestUsers || 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6C6C6C]">Registered Today:</span>
            <span className="font-semibold text-[#2A2A2A]">{authStats?.registeredToday || 0}</span>
          </div>
        </div>
      </div>

      {/* App Server Stats */}
      <div className="bg-[#FFF9EC] border-2 border-[#E5DAC7] rounded-lg p-6">
        <h3 className="font-bold text-[#2A2A2A] mb-4">App Server</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6C6C6C]">Test Users:</span>
            <span className="font-semibold text-[#FFB84D]">{appStats?.totalTestUsers || 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6C6C6C]">Online Now:</span>
            <span className="font-semibold text-[#2CCB6F]">{appStats?.onlineNow || 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6C6C6C]">Offline:</span>
            <span className="font-semibold text-[#FF6B6B]">{appStats?.offlineNow || 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6C6C6C]">Avg Chats/User:</span>
            <span className="font-semibold text-[#2A2A2A]">
              {appStats?.averageChatsPerUser?.toFixed(2) || 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestStats
