import { useState, useContext } from "react"
import API from "../api/axios";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await API.post("/auth/login", { email, password });
    login(data);
    navigate("/");
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <form className="w-96 p-6 border rounded">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <input className="w-full border p-2 mb-3" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full border p-2 mb-3" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleSubmit} className="w-full bg-blue-500 text-white py-2 rounded">Login</button>
      </form>
    </div>
  );
}
