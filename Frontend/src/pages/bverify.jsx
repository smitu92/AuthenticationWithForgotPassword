// routes/Verify.jsx
import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function BVerify() {
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const [state, setState] = useState('loading'); // 'loading'|'ok'|'error'

  useEffect(() => {
    const token = sp.get('token');
    if (!token) { setState('error'); return; }
    (async () => {
      try {
        const r = await fetch(`http://localhost:2000/auth/verify?token=${encodeURIComponent(token)}`, {
          credentials: 'include'
        });
        if (!r.ok) throw new Error('bad');
        setTimeout(()=>setState('ok'),10000);
        
        setTimeout(() => nav('/onboarding'), 800); // tiny pause, then go
      } catch {
        setState('error');
      }
    })();
  }, []);

  return (
    <div className="grid place-items-center min-h-screen p-6">
      <div className="bg-panel border-2 border-border rounded-lg p-6 shadow-panel w-full max-w-md text-center">
        {state === 'loading' && (
          <>
            <div className="text-lg font-bold mb-2">Verifying your email…</div>
            <p className="text-subtle mb-4">Hang tight while we activate your account.</p>
            <BlinkDog />
          </>
        )}
        {state === 'ok' && (
          <div className="text-green-600 font-medium">Email verified! Redirecting…</div>
        )}
        {state === 'error' && (
          <>
            <div className="text-red-600 font-medium mb-1">Verification failed</div>
            <p className="text-subtle">The link is invalid or expired. Try registering again.</p>
          </>
        )}
      </div>
    </div>
  );
}

function BlinkDog() {
  // We fake a “blink” by overlaying eyelids over the image area with CSS
  return (
    <div className="relative mx-auto w-40 h-40">
      <img
        alt="loading dog"
        className="w-full h-full object-contain select-none"
        src="https://png.pngtree.com/png-clipart/20190925/original/pngtree-cute-pet-shiba-inu-dog-animal-png-image_4977785.jpg"
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="blink-eyelids" />
      </div>
      <style>
        {`
        .blink-eyelids {
          position:absolute;
          left:50%; top:42%;
          width:60px; height:24px; transform:translate(-50%, -50%);
          border-radius:999px;
          background: rgba(0,0,0,0.25);
          animation: dogblink 2.2s infinite;
        }
        @keyframes dogblink {
          0%, 92%, 100% { height:0; opacity:0; }
          94% { height:24px; opacity:1; }
          96% { height:0; opacity:0; }
        }
        `}
      </style>
    </div>
  );
}
