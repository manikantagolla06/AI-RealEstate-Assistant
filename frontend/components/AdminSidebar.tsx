"use client";

import Link from "next/link";

export default function AdminSidebar() {
  return (
    <div className="w-72 min-h-screen bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-6 shadow-2xl flex flex-col">

      <h1 className="text-3xl font-bold mb-12">
        🏠 Real Estate AI
      </h1>

      <div className="space-y-3 flex-1">

        <Link href="/admin/dashboard">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            📊 Dashboard
          </div>
        </Link>

        <Link href="/admin/properties">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            🏢 Properties
          </div>
        </Link>
        <Link href="/admin/leads">
  <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
    👥 Leads
  </div>
</Link>
        <Link href="/admin/add-property">
          <div className="p-4 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
            ➕ Add Property
          </div>
        </Link>

      </div>

      <div className="mt-auto pt-10">
        <p className="text-sm text-white/70">
          AI Powered Real Estate Platform
        </p>
      </div>

    </div>
  );
}