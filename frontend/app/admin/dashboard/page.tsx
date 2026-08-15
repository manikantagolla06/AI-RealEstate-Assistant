"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AdminSidebar from "@/components/AdminSidebar";
import LocationChart from "@/components/admin/LocationChart";
import AppointmentTrendChart from "@/components/admin/AppointmentTrendChart";

import {
  Users,
  Building2,
  Heart,
  CalendarDays,
  Sparkles,
  Activity,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface DashboardStats {
  users: number;
  properties: number;
  favorites: number;
  appointments: number;

  recent_users: any[];
  recent_appointments: any[];
  recent_properties: any[];
}

export default function AdminDashboard() {
  const router = useRouter();

 const [stats, setStats] = useState<DashboardStats>({
  users: 0,
  properties: 0,
  favorites: 0,
  appointments: 0,

  recent_users: [],
  recent_appointments: [],
  recent_properties: [],
});

  const [locationData, setLocationData] = useState<any[]>([]);
  const [appointmentData, setAppointmentData] = useState<any[]>([]);

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      router.push("/dashboard");
      return;
    }

    fetchDashboard();
    fetchLocationStats();
    fetchAppointmentTrends();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/admin/dashboard"
      );

      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLocationStats = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/admin/location-stats"
      );

      const data = await response.json();
      setLocationData(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAppointmentTrends = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/admin/appointment-trends"
      );

      const data = await response.json();
      setAppointmentData(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <AdminSidebar />

      <main className="flex-1 p-10 text-white">

        {/* Header */}

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-10">

          <div>

            <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold">
              Admin Dashboard
            </span>

            <h1 className="text-5xl font-bold mt-2">
              👋 Welcome Admin
            </h1>

            <p className="text-slate-400 mt-3 text-lg">
              Manage users, properties and AI insights from one place.
            </p>

          </div>

          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6 shadow-2xl">

            <div className="flex items-center gap-3">

              <ShieldCheck className="text-green-300" />

              <div>

                <p className="text-sm text-slate-200">
                  Platform Status
                </p>

                <h2 className="text-2xl font-bold">
                  🟢 Online
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* Stats */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {/* Users */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 p-8 shadow-xl hover:border-blue-500 transition"
          >
            <div className="flex justify-between items-center">

              <h2 className="text-slate-400">
                Total Users
              </h2>

              <div className="p-3 rounded-2xl bg-blue-500/20">
                <Users className="text-blue-400" />
              </div>

            </div>

            <h3 className="text-5xl font-bold mt-5">
              {stats.users}
            </h3>

            <p className="text-green-400 mt-4 text-sm">
              +12% this month
            </p>
          </motion.div>

          {/* Properties */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 p-8 shadow-xl hover:border-green-500 transition"
          >
            <div className="flex justify-between items-center">

              <h2 className="text-slate-400">
                Properties
              </h2>

              <div className="p-3 rounded-2xl bg-green-500/20">
                <Building2 className="text-green-400" />
              </div>

            </div>

            <h3 className="text-5xl font-bold mt-5">
              {stats.properties}
            </h3>

            <p className="text-green-400 mt-4 text-sm">
              Active Listings
            </p>
          </motion.div>

          {/* Favorites */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 p-8 shadow-xl hover:border-pink-500 transition"
          >
            <div className="flex justify-between items-center">

              <h2 className="text-slate-400">
                Favorites
              </h2>

              <div className="p-3 rounded-2xl bg-pink-500/20">
                <Heart className="text-pink-400" />
              </div>

            </div>

            <h3 className="text-5xl font-bold mt-5">
              {stats.favorites}
            </h3>

            <p className="text-pink-400 mt-4 text-sm">
              Saved by users
            </p>
          </motion.div>

          {/* Appointments */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 p-8 shadow-xl hover:border-yellow-500 transition"
          >
            <div className="flex justify-between items-center">

              <h2 className="text-slate-400">
                Appointments
              </h2>

              <div className="p-3 rounded-2xl bg-yellow-500/20">
                <CalendarDays className="text-yellow-400" />
              </div>

            </div>

            <h3 className="text-5xl font-bold mt-5">
              {stats.appointments}
            </h3>

            <p className="text-yellow-400 mt-4 text-sm">
              Scheduled Visits
            </p>
          </motion.div>

        </div>
      <div className="grid xl:grid-cols-2 gap-8 mt-12">

  {/* Recent Users */}

  <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">

    <h2 className="text-2xl font-bold mb-6">
      👤 Recent Users
    </h2>

    <div className="space-y-5">

      {stats.recent_users?.map((user, index) => (

        <div
          key={index}
          className="flex justify-between items-center border-b border-slate-800 pb-4"
        >

          <div>

            <h3 className="font-semibold">
              {user.name}
            </h3>

            <p className="text-slate-400 text-sm">
              {user.email}
            </p>

          </div>

          <span className="text-blue-400">
            {user.phone}
          </span>

        </div>

      ))}

    </div>

  </div>

  {/* Recent Appointments */}

  <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">

    <h2 className="text-2xl font-bold mb-6">
      📅 Recent Appointments
    </h2>

    <div className="space-y-5">

      {stats.recent_appointments?.map((appointment, index) => (

        <div
          key={index}
          className="border-b border-slate-800 pb-4"
        >

          <h3 className="font-semibold">

            {appointment.user}

          </h3>

          <p className="text-slate-400">

            {appointment.property}

          </p>

          <div className="flex justify-between mt-2">

            <span>

              {new Date(
                appointment.date
              ).toLocaleDateString()}

            </span>

            <span className="text-green-400">

              {appointment.status}

            </span>

          </div>

        </div>

      ))}

    </div>

  </div>

</div>
        {/* AI Banner */}

        <div className="mt-12 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 p-8 shadow-2xl">

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

            <div>

              <div className="flex items-center gap-2 mb-3">

                <Sparkles className="text-yellow-300" />

                <span className="uppercase tracking-wider text-sm">
                  Aria AI
                </span>

              </div>

              <h2 className="text-3xl font-bold">
                AI Powered Real Estate Intelligence
              </h2>

              <p className="mt-3 text-slate-200 max-w-2xl">
                Monitor platform analytics, discover user behavior,
                and manage intelligent recommendations using Aria AI.
              </p>

            </div>

            <Link
              href="/assistant"
              className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-2xl flex items-center gap-2 hover:scale-105 transition"
            >
              Open Aria AI
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      <div className="mt-12">

<h2 className="text-3xl font-bold mb-8">

🏠 Recently Added Properties

</h2>

<div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6">

{stats.recent_properties?.map((property,index)=>(

<div
key={index}
className="rounded-3xl bg-slate-900 overflow-hidden border border-slate-800 hover:scale-105 transition"
>

<img
src={
property.image ||
"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800"
}
className="w-full h-40 object-cover"
/>

<div className="p-5">

<h3 className="font-bold">

{property.title}

</h3>

<p className="text-slate-400 mt-2">

📍 {property.location}

</p>

<p className="mt-4 text-green-400 font-bold">

₹{property.price?.toLocaleString()}

</p>

</div>

</div>

))}

</div>

</div>
                {/* Charts */}

        <div className="grid xl:grid-cols-2 gap-8 mt-12">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-blue-400" />
              <h2 className="text-2xl font-bold">
                📍 Location Analytics
              </h2>
            </div>

            <LocationChart data={locationData} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <CalendarDays className="text-green-400" />
              <h2 className="text-2xl font-bold">
                📈 Appointment Trends
              </h2>
            </div>

            <AppointmentTrendChart
              data={appointmentData}
            />
          </motion.div>

        </div>

        {/* Quick Actions */}

        <div className="mt-14">

          <h2 className="text-3xl font-bold mb-8">
            ⚡ Quick Actions
          </h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

            <Link
              href="/admin/add-property"
              className="group rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-6 hover:scale-105 transition shadow-xl"
            >
              <Building2
                size={34}
                className="mb-5"
              />

              <h3 className="text-xl font-bold">
                Add Property
              </h3>

              <p className="mt-2 text-blue-100">
                Create a new property listing.
              </p>
            </Link>

            <Link
              href="/admin/properties"
              className="group rounded-3xl bg-gradient-to-r from-green-600 to-emerald-600 p-6 hover:scale-105 transition shadow-xl"
            >
              <Building2
                size={34}
                className="mb-5"
              />

              <h3 className="text-xl font-bold">
                Manage Properties
              </h3>

              <p className="mt-2 text-green-100">
                Edit or remove listings.
              </p>
            </Link>

            <Link
              href="/assistant"
              className="group rounded-3xl bg-gradient-to-r from-purple-600 to-pink-600 p-6 hover:scale-105 transition shadow-xl"
            >
              <Sparkles
                size={34}
                className="mb-5"
              />

              <h3 className="text-xl font-bold">
                Aria AI
              </h3>

              <p className="mt-2 text-purple-100">
                Open the AI assistant.
              </p>
            </Link>

            <Link
              href="/admin/appointments"
              className="group rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-6 hover:scale-105 transition shadow-xl"
            >
              <CalendarDays
                size={34}
                className="mb-5"
              />

              <h3 className="text-xl font-bold">
                Appointments
              </h3>
          
              <p className="mt-2 text-orange-100">
                View scheduled visits.
              </p>
            </Link>
<Link
href="/admin/leads"
className="group rounded-3xl bg-gradient-to-r from-pink-600 to-rose-600 p-6 hover:scale-105 transition shadow-xl"
>

<Users
size={34}
className="mb-5"
/>

<h3 className="text-xl font-bold">

Users

</h3>

<p className="mt-2 text-pink-100">

Manage registered users.

</p>

</Link>
          </div>

        </div>

        {/* Footer */}

        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col lg:flex-row justify-between items-center">

          <div>

            <h3 className="text-xl font-semibold">
              Aria AI Real Estate Platform
            </h3>

            <p className="text-slate-400 mt-2">
              Intelligent Real Estate Management Dashboard
            </p>

          </div>

          <div className="mt-6 lg:mt-0 text-slate-500 text-sm">
            © {new Date().getFullYear()} Aria AI. All rights reserved.
          </div>

        </div>

      </main>

    </div>

  );
}