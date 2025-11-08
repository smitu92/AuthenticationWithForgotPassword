// src/pages/Forgot.jsx
import { useState } from 'react'
import { Button } from '../components/shared/Button.jsx'
import { Input } from '../components/shared/Input.jsx'
import useAuth from '../store/useAuth.js'

export default function Forgot(){
  const { forgotPassword, loading, error } = useAuth()
  const [sent, setSent] = useState(false)
  async function onSubmit(e){
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')
    try {
      await forgotPassword(email)
      setSent(true)
    } catch(e) {
        console.log(e);
        
    }
  }
  return sent ? (
    <div className="grid place-items-center min-h-screen p-6">
      <div className="bg-panel border-[2px] border-border rounded-lg p-6 shadow-panel w-full max-w-md">
        <div className="text-lg font-bold mb-2">Check your email</div>
        <p className="text-subtle">If an account exists, we’ve sent a reset link.</p>
        <a className="text-sky hover:underline text-sm mt-3 inline-block" href="/login">Back to sign in</a>
      </div>
    </div>
  ) : (
    <div className="grid place-items-center min-h-screen p-6">
      <form onSubmit={onSubmit} className="bg-panel border-[2px] border-border rounded-lg p-6 shadow-panel w-full max-w-md grid gap-4">
        {error && <div className="text-sm bg-[rgba(255,107,107,0.1)] border-[2px] border-coral text-[#8b0000] px-3 py-2 rounded-sm">{error}</div>}
        <div className="text-lg font-bold">Forgot password</div>
        <Input name="email" type="email" label="Email" required />
        <Button type="submit" disabled={loading}>{loading ? 'Sending…' : 'Send reset link'}</Button>
        <a className="text-sky hover:underline text-sm" href="/login">Back</a>
      </form>
    </div>
  )
}
