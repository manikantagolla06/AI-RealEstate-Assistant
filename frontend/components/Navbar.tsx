"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Home,
  Building2,
  CalendarDays,
  Heart,
  MessageCircle,
  LogOut,
  LayoutDashboard,
  User,
} from "lucide-react";

export default function Navbar() {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(localStorage.getItem("role"));
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        <Link
          href={role === "admin" ? "/admin/dashboard" : "/"}
          className="text-2xl font-bold text-blue-600"
        >
          🏠 AI Real Estate
        </Link>

        <div className="flex items-center gap-8">

          {/* CUSTOMER */}

          {role === "customer" && (
            <>
              <Link href="/dashboard">
                Home
              </Link>

              <Link href="/properties">
                Properties
              </Link>

              <Link href="/favorites">
                Favorites
              </Link>

              <Link href="/appointments">
                Appointments
              </Link>

              <Link
                href="/profile"
                className="flex items-center gap-2 hover:text-blue-600 transition"
              >
                <User size={18} />
                Profile
              </Link>

              <Link href="/consultant">
                AI Consultant
              </Link>
            
            <Link href="/assistant">
              Voice Assistant
            </Link>
            </>
          )}

          {/* ADMIN */}

          {role === "admin" && (
            <>
              <Link href="/admin/dashboard">
                Dashboard
              </Link>

              <Link href="/admin/properties">
                Properties
              </Link>

              <Link href="/admin/leads">
                Leads
              </Link>
            </>
          )}

          {/* NOT LOGGED IN */}

          {!role && (
            <>
              <Link href="/">
                Home
              </Link>

              <Link href="/properties">
                Properties
              </Link>

              <Link href="/login">
                Login
              </Link>

              <Link href="/register">
                Register
              </Link>
            </>
          )}

          {/* Logout */}

          {role && (
            <button
              onClick={logout}
              className="text-red-500 font-semibold"
            >
              Logout
            </button>
          )}

        </div>

      </div>
    </nav>
  );
}