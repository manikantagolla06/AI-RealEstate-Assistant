"use client";

import Link from "next/link";

export default function UserSidebar() {
  return (
    <div className="w-72 min-h-screen bg-gradient-to-b from-blue-600 to-cyan-700 text-white p-6 shadow-2xl flex flex-col">

      <h1 className="text-3xl font-bold mb-12">
        🏠 Real Estate AI
      </h1>

      <div className="space-y-3 flex-1">

        <Link href="/dashboard">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            🏠 Dashboard
          </div>
        </Link>

        <Link href="/properties">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            🏢 Properties
          </div>
        </Link>

        <Link href="/favorites">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            ❤️ Favorites
          </div>
        </Link>

        <Link href="/appointments">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            📅 Appointments
          </div>
        </Link>

        <Link href="/consultant">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            🤖 AI Consultant
          </div>
        </Link>
        <Link href="/assistant">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            🎤 Voice Assistant
          </div>
        </Link>
      </div>

      <div className="mt-auto pt-10">
        <p className="text-sm text-white/70">
          Welcome Back
        </p>
      </div>

    </div>
  );
}