// src/components/shared/DevToolsButton.jsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import env from '../../config/env'

export const DevToolsButton = () => {
  const navigate = useNavigate()
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Show in development only
    setShow(env.isDevelopment || env.testingEnabled)
  }, [])

  if (!show) return null

  return (
    <button
      onClick={() => navigate('/admin/testing')}
      className="fixed bottom-4 right-4 w-12 h-12 rounded-full bg-[#FFB84D] hover:bg-[#FF9D1F] text-[#3B2A00] font-bold shadow-lg hover:shadow-xl transition-all"
      title="Testing Panel (Dev Only)"
    >
      🧪
    </button>
  )
}

export default DevToolsButton
