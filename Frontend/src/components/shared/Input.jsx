// src/components/shared/Input.jsx
import { useState } from 'react'

export const Input = ({
  label,
  error,
  touched,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  disabled = false,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false)

  const hasError = error && touched

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-[#2A2A2A] mb-2">
          {label}
          {props.required && <span className="text-red-500">*</span>}
        </label>
      )}

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={(e) => {
          setIsFocused(false)
          onBlur?.(e)
        }}
        onFocus={() => setIsFocused(true)}
        disabled={disabled}
        className={`
          w-full px-4 py-2 rounded border-2 transition-all
          ${hasError ? 'border-[#FF6B6B] bg-[#FFF9EC]' : 'border-[#E5DAC7]'}
          ${isFocused ? 'border-[#FFB84D] shadow-lg' : ''}
          ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-50' : 'bg-white'}
          text-[#2A2A2A] placeholder-[#6C6C6C]
          focus:outline-none
          ${className}
        `}
        {...props}
      />

      {hasError && (
        <p className="mt-1 text-sm text-[#FF6B6B] font-medium">{error}</p>
      )}
    </div>
  )
}

export default Input
