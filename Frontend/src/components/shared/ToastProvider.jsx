// src/components/shared/ToastProvider.jsx
import { Toaster } from 'sonner'

export const ToastProvider = () => {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      expand={false}
      duration={3000}
      theme="light"
      style={{
        fontSize: '14px',
      }}
    />
  )
}

export default ToastProvider
