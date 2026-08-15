"use client";

import { useState } from "react";
import Link from "next/link";
import api from "../../services/api";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);

    try {
      const response = await api.post("/register", {
        name,
        email,
        password,
        phone_number: phoneNumber,
      });

      alert(response.data.message);

      window.location.href = "/login";
    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex items-center justify-center px-6">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2563eb22,transparent_60%)]"></div>

      <div className="relative bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl w-full max-w-md p-10">

        <div className="text-center">

          <div className="text-6xl mb-4">
            🏠
          </div>

          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-slate-300 mt-3">
            Join Aria AI Real Estate Assistant
          </p>

        </div>

        <div className="mt-10 space-y-6">

          <div className="relative">

            <User
              className="absolute left-4 top-4 text-slate-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900/70 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-blue-500"
            />

          </div>

          <div className="relative">

            <Mail
              className="absolute left-4 top-4 text-slate-400"
              size={20}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-900/70 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-blue-500"
            />

          </div>
<div className="relative">

  <Phone
    className="absolute left-4 top-4 text-slate-400"
    size={20}
  />

  <input
    type="tel"
    placeholder="Phone Number (+91xxxxxxxxxx)"
    value={phoneNumber}
    onChange={(e) => setPhoneNumber(e.target.value)}
    className="w-full bg-slate-900/70 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-blue-500"
  />

</div>
          <div className="relative">

            <Lock
              className="absolute left-4 top-4 text-slate-400"
              size={20}
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900/70 border border-slate-700 rounded-xl py-4 pl-12 pr-12 text-white outline-none focus:border-blue-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-slate-400"
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 transition rounded-xl py-4 font-bold text-lg"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

          <p className="text-center text-slate-300">

            Already have an account?

            <Link
              href="/login"
              className="text-blue-400 ml-2 hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}