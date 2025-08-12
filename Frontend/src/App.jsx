// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login.jsx";     // NOTE: match filename case
import Register from "./pages/Register.jsx";
import Forgot from "./pages/Forgot.jsx";
import Verify from "./pages/Verify.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot" element={<Forgot />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="*" element={<div className="p-6">Not Found</div>} />
    </Routes>
  );
}
