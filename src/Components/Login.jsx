import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const navigate=useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const API = import.meta.env.VITE_BACKEND_URL;
      const res = await fetch(`${API}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Login Successfully!!!");
        navigate("/home"); 
      }
      else alert("Login Failed");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-4">
      <div className="bg-white/10 backdrop-blur-lg shadow-xl rounded-3xl p-8 w-full max-w-md border border-white/20">
        <h1 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
          Welcome Back 👋
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <label className="text-white font-medium mb-1">Email</label>
          <input
            onChange={(e) => setemail(e.target.value)}
            type="text"
            placeholder="Enter your email"
            className="w-full mb-4 p-3 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/60 transition"
          />

          <label className="text-white font-medium mb-1">Password</label>
          <input
            onChange={(e) => setpassword(e.target.value)}
            type="password"
            placeholder="Enter your password"
            className="w-full mb-6 p-3 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/60 transition"
          />

          <button
            type="submit"
            className="w-full bg-white text-indigo-700 font-bold p-3 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-white mt-6 text-sm">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-400 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
