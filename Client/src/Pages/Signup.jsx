import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    await API.post("/auth/signup", form);
    navigate("/login");
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-50">
      <form onSubmit={handleSubmit} className="w-96 bg-white p-6 rounded border">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>
        <input name="username" placeholder="Username" className="w-full border p-2 mb-3" onChange={handleChange} />
        <input name="email" placeholder="Email" className="w-full border p-2 mb-3" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" className="w-full border p-2 mb-4" onChange={handleChange} />
        <button className="w-full bg-blue-500 text-white py-2 rounded">Sign Up</button>
        <p className="text-center mt-3 text-sm">Already have an account? <Link to="/login" className="text-blue-500 font-semibold">Login</Link></p>
      </form>
    </div>
  );
}
