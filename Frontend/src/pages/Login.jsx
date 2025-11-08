import { useEffect, useState } from 'react'
import { Button } from '../components/shared/Button.jsx'
import { Input } from '../components/shared/Input.jsx'
import useAuth from '../store/useAuth.js'
import { useNavigate } from 'react-router-dom'


export default function Login(){
  const { login, socialLogin, completeSocialLogin, loading, error } = useAuth()
  const [formError, setFormError] = useState(null);
   const nav= useNavigate();
  //    const [path, navigate] = useNavigate();

  // // --- THIS IS THE KEY PART ---
  // // Use a useEffect hook to listen for changes in `isAuthed`
  // // and trigger the navigation from the component.
  // useEffect(() => {
  //   if (!isAuthed) {
  //     console.log('User is no longer authenticated. Redirecting...');
  //     navigate('/login');
  //   }
  // }, [isAuthed, navigate]); // The effect re-runs whenever isAuthed changes


  // handle OAuth callback: /login?token=...&name=...&email=...
  useEffect(()=>{
    //new words url parameters vs query parameters , if url is like ? something then it is query for that react as URLSearchParams
    const q = new URLSearchParams(location.search)
    const token = q.get('token')
    const name = q.get('name')
    const email = q.get('email')
    if (token) {
      completeSocialLogin(token, { name: name || 'User', email: email || 'user@example.com' })
    }
  }, [completeSocialLogin])

  async function onSubmit(e){
    e.preventDefault()
    setFormError(null)
    const f = new FormData(e.currentTarget)
    const email = f.get('email')?.trim()
    const password = f.get('password')?.trim()
    if (!email || !password) { setFormError('Email and password are required'); return }
    try {
      await login({ email, password });
      nav("/profile");
    } catch (e) {
         console.log(e);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-md border-[2px] border-border rounded-lg shadow-panel bg-panel">
        <div className="h-12 px-4 border-b-2 border-border flex items-center justify-between rounded-t-lg">
          <div className="flex items-center gap-3">
            <div className="retro-dots">
              <span className="retro-dot red"></span>
              <span className="retro-dot yellow"></span>
              <span className="retro-dot green"></span>
            </div>
            <div className="text-sm font-semibold">RetroChat — Sign in</div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="p-4 grid gap-4 ">
          {(formError || error) && (
            <div className="text-sm bg-[rgba(255,107,107,0.1)] border-[2px] border-coral text-[#8b0000] px-3 py-2 rounded-sm  ">
              {formError || error}
            </div>
          )}

          <Input name="email" type="email" label="Email" placeholder="you@example.com" required />
          <Input name="password" type="password" label="Password" placeholder="••••••••" required />

          <div className="flex items-center justify-between text-sm">
            <a className="text-sky hover:underline" href="/forgot">Forgot password?</a>
            <a className="text-sky hover:underline" href="/register">Create account</a>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in…' : 'Continue →'}
          </Button>

          <div className="flex items-center gap-2 text-xs text-subtle">
            <span className="flex-1 h-px bg-border"></span> or sign in with <span className="flex-1 h-px bg-border"></span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Button type="button" variant="secondary" disabled={loading} onClick={()=>socialLogin('google')}>Google</Button>
            <Button type="button" variant="secondary" disabled={loading} onClick={()=>socialLogin('discord')}>Discord</Button>
            <Button type="button" variant="secondary" disabled={loading} onClick={()=>socialLogin('facebook')}>Facebook</Button>
            <Button type="button" variant="secondary" disabled={loading} onClick={()=>socialLogin('github')}>Github</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

