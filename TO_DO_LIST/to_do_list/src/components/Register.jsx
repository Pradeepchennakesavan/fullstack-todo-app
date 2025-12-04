// src/pages/Register.js
import { useState, useContext } from "react";
import {AuthContext} from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(form.username, form.email, form.password);
    alert("Registration successful! Please login.");
    navigate("/token");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
    <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/30">
      <h1 className="text-3xl font-bold text-white text-center mb-6">
        Create Account
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 border border-white/40 outline-none focus:ring-2 focus:ring-white"
          placeholder="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 border border-white/40 outline-none focus:ring-2 focus:ring-white"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="w-full p-3 rounded-lg bg-white/30 text-white placeholder-white/70 border border-white/40 outline-none focus:ring-2 focus:ring-white"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full bg-white text-indigo-700 font-semibold p-3 rounded-lg hover:bg-gray-100 transition">
          Register
        </button>
      </form>

      <p className="text-center text-white mt-4">
        Already have an account?{" "}
        <button
          onClick={() => navigate("/token")}
          className="underline font-semibold hover:text-gray-200"
        >
          Login
        </button>
      </p>
    </div>
  </div>
  );
}
