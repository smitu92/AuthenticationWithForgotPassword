import { useState } from 'react'
import { Button } from '../components/shared/Button.jsx'
import { Input } from '../components/shared/Input.jsx'
import useAuth from '../store/useAuth.js'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const { register, loading, error } = useAuth()
  const [formError, setFormError] = useState(null)
  const nav = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setFormError(null)
    const f = new FormData(e.currentTarget)
    const name = f.get('name')?.trim()
    const email = f.get('email')?.trim()
    const password = f.get('password')?.trim()
    const confirm = f.get('confirm')?.trim()
    if (!name || !email || !password) return setFormError('All fields are required')
    if (password !== confirm) return setFormError('Passwords do not match')

    try {
      await register({ name, email, password })
      nav('/Verify')
    } catch (e) {
        console.log(e);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-md border-[2px] border-border rounded-lg shadow-panel bg-panel">
        <div className="h-12 px-4 border-b-2 border-border flex items-center gap-3 rounded-t-lg">
          <div className="retro-dots">
            <span className="retro-dot red"></span>
            <span className="retro-dot yellow"></span>
            <span className="retro-dot green"></span>
          </div>
          <div className="text-sm font-semibold ">RetroChat — Create account</div>
        </div>

        <form onSubmit={onSubmit} className="p-4 grid gap-4">
          {(formError || error) && (
            <div className="text-sm bg-[rgba(255,107,107,0.1)] border-[2px] border-coral text-[#8b0000] px-3 py-2 rounded-sm">
              {formError || error}
            </div>
          )}

          <Input name="name" label="Display name" placeholder="Your name" required />
          <Input name="email" type="email" label="Email" placeholder="you@example.com" required />
          <Input name="password" type="password" label="Password" placeholder="••••••••" required />
          <Input name="confirm" type="password" label="Confirm password" placeholder="••••••••" required />

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating…' : 'Create account'}
          </Button>
          <div className="text-sm mt-1 "><a className="text-sky hover:underline" href="/login">Back to sign in</a></div>
        </form>
      </div>
    </div>
  )
}
