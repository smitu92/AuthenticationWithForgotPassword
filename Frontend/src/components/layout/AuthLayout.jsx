// src/components/layout/AuthLayout.jsx
export const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-[#F6F1E6] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-[#FFF9EC] rounded-lg shadow-lg p-8 border-2 border-[#E5DAC7]">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#2A2A2A] mb-2">{title}</h1>
            {subtitle && <p className="text-[#6C6C6C] text-sm">{subtitle}</p>}
          </div>

          {/* Content */}
          {children}

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-[#E5DAC7] text-center">
            <p className="text-xs text-[#6C6C6C]">
              By signing in, you agree to our{' '}
              <a href="#" className="text-[#FFB84D] hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-[#FFB84D] hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
