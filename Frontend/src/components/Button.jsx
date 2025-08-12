export function Button({ children, className = '', variant = 'primary', ...props }) {
  const base = 'px-4 py-2 font-medium rounded-sm border-2 transition-colors'
  const variants = {
    primary: 'bg-accent border-accent text-accentInk hover:bg-accent/90',
    secondary: 'bg-panel border-border text-ink hover:bg-border/50',
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
