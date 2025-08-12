// src/pages/Verify.jsx (static)
export default function Verify(){
  return (
    <div className="grid place-items-center min-h-screen p-6">
      <div className="bg-panel border-[2px] border-border rounded-lg p-6 shadow-panel w-full max-w-md">
        <div className="text-lg font-bold mb-2">Verify your email</div>
        <p className="text-subtle">We sent a verification link to your inbox. Click it to activate your account, then sign in.</p>
        <a className="text-sky hover:underline text-sm mt-3 inline-block" href="/login">Back to sign in</a>
      </div>
    </div>
  )
}

