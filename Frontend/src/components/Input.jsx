export function Input({ label, className = '', ...props }) {
  return (
    <label className="grid gap-1 text-sm">
      {label && <span>{label}</span>}
      <input
        className={`px-3 py-2 border-2 border-border rounded-sm bg-panel text-ink focus:outline-none focus:border-accent ${className}`}
        {...props}
      />
    </label>
  )
}
