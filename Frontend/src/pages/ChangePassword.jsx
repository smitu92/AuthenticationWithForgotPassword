import { useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

export default function ChangePassword() {
  const [password, setPassword] = useState("");
  const { userId } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post(`/auth/change/Pass/${userId}`, password);
    alert(res.data.message);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Enter Old Password to Confirm</h2>
      <input
        type="password"
        placeholder="Old Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
