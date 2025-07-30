import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/forgotPass", { email });
    alert(res.data.message);
    if (res.data.userId) navigate(`/change-password/${res.data.userId}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Forgot Password</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">Verify</button>
    </form>
  );
}
