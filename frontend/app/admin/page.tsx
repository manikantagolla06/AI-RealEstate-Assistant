"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    properties: 0,
    favorites: 0,
    appointments: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/admin/dashboard"
      );

      const data = await response.json();

      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-5xl font-bold mb-10">
        👨‍💼 Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white p-8 rounded-3xl shadow-lg">
          <div className="text-5xl mb-4">👤</div>

          <h2 className="text-xl font-semibold">
            Total Users
          </h2>

          <p className="text-4xl font-bold text-blue-600 mt-3">
            {stats.users}
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg">
          <div className="text-5xl mb-4">🏠</div>

          <h2 className="text-xl font-semibold">
            Properties
          </h2>

          <p className="text-4xl font-bold text-green-600 mt-3">
            {stats.properties}
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg">
          <div className="text-5xl mb-4">❤️</div>

          <h2 className="text-xl font-semibold">
            Favorites
          </h2>

          <p className="text-4xl font-bold text-red-500 mt-3">
            {stats.favorites}
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg">
          <div className="text-5xl mb-4">📅</div>

          <h2 className="text-xl font-semibold">
            Appointments
          </h2>

          <p className="text-4xl font-bold text-purple-600 mt-3">
            {stats.appointments}
          </p>
        </div>

      </div>
    </div>
  );
}