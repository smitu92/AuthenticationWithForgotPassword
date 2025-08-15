// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login.jsx";     // NOTE: match filename case
import Register from "./pages/Register.jsx";
import Forgot from "./pages/Forgot.jsx";
import Verify from "./pages/Verify.jsx";
import BVerify from "./pages/bverify.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import Profile from "./pages/Profile/profile.jsx";
import { useEffect } from "react";
import { setAccessToken } from "./libs/api.js";
export default function App() {
  useEffect(() => {
    console.log("hello");
  (async () => {
    const r = await fetch('http://localhost:2000/auth/refresh', {
      method: 'POST',
      credentials: 'include', // send refresh cookie
    })
    // console.log(await r.json())
    if (r.ok) {
      const { accessToken} = await r.json();
      console.log(accessToken);
      setAccessToken(accessToken)
     
    }
  })()
}, [])

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot" element={<Forgot />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/auth/verify" element={<BVerify />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<div className="p-6">Not Found</div>} />
    </Routes>
  );
}
