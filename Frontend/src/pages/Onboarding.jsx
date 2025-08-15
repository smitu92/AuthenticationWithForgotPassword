// routes/Onboarding.jsx
import { useState } from 'react';

export default function Onboarding() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', displayName: '', age: '', bio: '', avatarUrl: ''
  });

  async function submit(e) {
    e.preventDefault();
    await fetch('http://localhost:2000/user/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(form),
    });
    // go to app home
    // navigate('/app');
  }

  return (
    <div className="grid place-items-center min-h-screen p-6">
      <div className="bg-panel border-[2px] border-border rounded-lg p-6 shadow-panel w-full max-w-md">
        <div className="text-lg font-bold mb-2">Complete your profile (optional)</div>
        <p className="text-subtle mb-4">You can skip this now and update later.</p>

        <form className="grid gap-3" onSubmit={submit}>
          <Input label="Display name" value={form.displayName} onChange={e => setForm(f => ({...f, displayName:e.target.value}))}/>
          <div className="grid grid-cols-2 gap-3">
            <Input label="First name" value={form.firstName} onChange={e => setForm(f => ({...f, firstName:e.target.value}))}/>
            <Input label="Last name (optional)" value={form.lastName} onChange={e => setForm(f => ({...f, lastName:e.target.value}))}/>
          </div>
          <Input label="Age (optional)" type="number" value={form.age} onChange={e => setForm(f => ({...f, age:e.target.value}))}/>
          <Input label="Avatar URL (optional)" value={form.avatarUrl} onChange={e => setForm(f => ({...f, avatarUrl:e.target.value}))}/>
          <TextArea label="Bio (optional)" value={form.bio} onChange={e => setForm(f => ({...f, bio:e.target.value}))}/>
          <div className="flex items-center gap-3 mt-2">
            <button className="px-4 py-2 bg-accent text-accentInk border-2 border-accent rounded-sm hover:bg-accent/90">Save</button>
            <a className="text-sky hover:underline" href="/app">Skip for now</a>
          </div>
        </form>
      </div>
    </div>
  );
}

function Input({label, className='', ...props}) {
  return (
    <label className="grid gap-1 text-sm">
      {label && <span>{label}</span>}
      <input className={`px-3 py-2 border-2 border-border rounded-sm bg-panel text-ink focus:outline-none focus:border-accent ${className}`} {...props}/>
    </label>
  );
}
function TextArea({label, className='', ...props}) {
  return (
    <label className="grid gap-1 text-sm">
      {label && <span>{label}</span>}
      <textarea rows="4" className={`px-3 py-2 border-2 border-border rounded-sm bg-panel text-ink focus:outline-none focus:border-accent ${className}`} {...props}/>
    </label>
  );
}
