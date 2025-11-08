// src/components/shared/Button.jsx
export const Button = ({
  children,
  variant = 'primary', // 'primary', 'secondary', 'danger'
  size = 'md', // 'sm', 'md', 'lg'
  loading = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-medium rounded transition-all focus:outline-none font-semibold'

  const variants = {
    primary: 'bg-[#FFB84D] text-[#3B2A00] hover:bg-[#FF9D1F] active:scale-95 shadow-md hover:shadow-lg',
    secondary: 'bg-[#E5DAC7] text-[#2A2A2A] hover:bg-[#D4C9B5] active:scale-95 border-2 border-[#E5DAC7]',
    danger: 'bg-[#FF6B6B] text-white hover:bg-[#FF5252] active:scale-95 shadow-md hover:shadow-lg',
  }

  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-current"></span>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  )
}

export default Button
