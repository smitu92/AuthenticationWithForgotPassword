// src/routes/Profile.jsx
import { useEffect, useState } from 'react'
import { api } from '../../libs/api'
import { Button } from '../../components/shared/Button'
import useAuth from '../../store/useAuth'
import { useNavigate } from 'react-router-dom'
// if you used my api wrapper:


export default function Profile() {
  const [state, setState] = useState({ loading: true, error: null, user: null })
  const logout=useAuth((state)=>state.logout);
  const isAuthed=useAuth((state)=>state.isAuthed);
  const nav=useNavigate();
  useEffect(() => {
    (async () => {
      try {
        const res = await api('/user/me')
        if (!res.ok) throw new Error('Unauthorized')
        setState({ loading: false, error: null, user: res.user })
      } catch (e) {
        setState({ loading: false, error: e.message || 'Error', user: null })
      }
    })()
  }, [])
//   useEffect(()=>{
//     console.log(isAuthed);
//             if (!isAuthed) {
//                 nav("/login");
//             }
//   },[isAuthed])

  if (state.loading) return <ProfileSkeleton />
  if (state.error) return <ErrorCard message={state.error} />

  const u = state.user || {}
  const p = u.profile || {}
  const displayName =
    p.displayName ||
    u.username ||
    (u.email ? u.email.split('@')[0] : 'User')
  const avatarUrl = p.avatarUrl || ''
  const joined =
    u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'
  const verified = !!u.emailVerifiedAt
  const bio = p.bio || 'No bio yet.'
  const age = p.age ?? '—'
  const fullName =
    [p.firstName, p.lastName].filter(Boolean).join(' ') || '—'

  return (
    <div className="grid place-items-center min-h-screen p-6">
      <div className="bg-panel border-2 border-border rounded-lg p-6 shadow-panel w-full max-w-md">
        <header className="flex flex-col items-center text-center">
          <Avatar src={avatarUrl} fallbackText={displayName} />
          <h1 className="text-xl font-bold mt-3 text-ink">{displayName}</h1>
          <p className="text-subtle text-sm">{u.email}</p>

          <div className="mt-3 flex items-center gap-2">
            <Chip
              kind={verified ? 'ok' : 'warn'}
              label={verified ? 'Verified' : 'Not verified'}
            />
            <Chip kind="info" label={`Joined ${joined}`} />
          </div>
        </header>

        <section className="mt-6 grid gap-3 text-sm">
          <Field label="Full name" value={fullName} />
          <Field label="Age" value={age} />
          <Field label="Bio" value={bio} multiline />
        </section>

        <div className="mt-6 flex justify-between">
          <a className="text-sky hover:underline" href="/onboarding">
            Edit profile
          </a>
          {/* <a className="text-sky hover:underline" href="/app">
            Go to app
          </a> */}
          <Button type="button" variant="secondary"  onClick={()=>logout()}></Button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, multiline = false }) {
  return (
    <div>
      <div className="text-subtle">{label}</div>
      {multiline ? (
        <p className="text-ink whitespace-pre-wrap">{String(value || '—')}</p>
      ) : (
        <div className="text-ink">{String(value || '—')}</div>
      )}
    </div>
  )
}

function Avatar({ src, fallbackText }) {
  const [err, setErr] = useState(false)
  const initials = getInitials(fallbackText)

  if (!src || err) {
    return (
      <div className="w-24 h-24 rounded-full bg-border/40 grid place-items-center text-ink border-2 border-border">
        <span className="text-xl font-semibold">{initials}</span>
      </div>
    )
  }
  return (
    <img
      src={src}
      onError={() => setErr(true)}
      alt="avatar"
      className="w-24 h-24 rounded-full object-cover border-2 border-border"
    />
  )
}

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map(s => s[0]?.toUpperCase() || '').join('') || 'U'
}

function Chip({ kind = 'info', label }) {
  const styles = {
    ok: 'bg-accent text-accentInk border-accent',
    warn: 'bg-panel text-ink border-border',
    info: 'bg-panel text-ink border-border',
  }[kind]
  return (
    <span className={`text-xs px-2 py-1 rounded-sm border ${styles}`}>
      {label}
    </span>
  )
}

function ProfileSkeleton() {
  return (
    <div className="grid place-items-center min-h-screen p-6">
      <div className="bg-panel border-2 border-border rounded-lg p-6 shadow-panel w-full max-w-md">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-border/40 animate-pulse" />
          <div className="h-4 w-40 bg-border/50 rounded mt-4 animate-pulse" />
          <div className="h-3 w-56 bg-border/40 rounded mt-2 animate-pulse" />
        </div>
        <div className="mt-6 grid gap-3">
          <div className="h-4 w-full bg-border/40 rounded animate-pulse" />
          <div className="h-4 w-4/5 bg-border/40 rounded animate-pulse" />
          <div className="h-16 w-full bg-border/30 rounded animate-pulse" />
        </div>
      </div>
    </div>
  )
}

function ErrorCard({ message }) {
  return (
    <div className="grid place-items-center min-h-screen p-6">
      <div className="bg-panel border-2 border-border rounded-lg p-6 shadow-panel w-full max-w-md text-center">
        <div className="text-lg font-bold mb-2 text-ink">Unable to load profile</div>
        <p className="text-subtle">{message || 'Please sign in again.'}</p>
        <a className="text-sky hover:underline mt-3 inline-block" href="/login">
          Back to sign in
        </a>
      </div>
    </div>
  )
}
