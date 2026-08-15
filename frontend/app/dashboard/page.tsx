"use client";
import FloatingAria from "@/components/FloatingAria";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Building2,
  CalendarDays,
  Heart,
  Bot,
  Search,
  ArrowRight,
  Sparkles,
  MapPinned,
  Star,
} from "lucide-react";

export default function DashboardPage() {
  const [username, setUsername] = useState<string>("User");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setUsername(localStorage.getItem("name") || "User");
    }
  }, []);

  const cards = [
    {
      title: "Properties",
      description: "Browse premium listings curated for you.",
      href: "/properties",
      icon: Building2,
    },
    {
      title: "Appointments",
      description: "Track and manage your scheduled visits.",
      href: "/appointments",
      icon: CalendarDays,
    },
    {
      title: "Favorites",
      description: "Access all your saved dream homes.",
      href: "/favorites",
      icon: Heart,
    },
    {
      title: "Aria AI Assistant",
      description: "Get smart recommendations instantly.",
      href: "/assistant",
      icon: Bot,
    },
  ];

  const quickActions = [
    {
      title: "Explore Properties",
      href: "/properties",
      icon: Search,
    },
    {
      title: "Appointment",
      href: "/appointments",
      icon: CalendarDays,
    },
    {
      title: "Saved Homes",
      href: "/favorites",
      icon: Star,
    },
    {
      title: "Talk to Aria",
      href: "/assistant",
      icon: Sparkles,
    },
  ];

  return (
   <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">

      <main className="max-w-7xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white p-10 shadow-2xl">
          <div>
           
            <h1 className="text-5xl font-extrabold text-white">
              Welcome back, {username} 👋
            </h1>

          <p className="mt-4 text-xl text-blue-100 max-w-3xl leading-8">
            Search premium properties, schedule site visits and let Aria help you find your perfect home.
          </p>
            
          </div>

          
        </div>

        
        {/* Feature Cards */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Link key={card.title} href={card.href}>
                <div className="group h-full rounded-3xl border border-white/30 bg-white shadow-xl border border-blue-100 p-8 backdrop-blur-xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:bg-white/70 hover:-translate-y-2
hover:scale-[1.02]
hover:shadow-2xl
transition-all
duration-300">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-slate-900">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-slate-600">
                    {card.description}
                  </p>

                  <div className="text-blue-600 font-semibold group-hover:text-purple-600">
                    Open
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <section className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Premium Quick Actions
              </h2>

              <p className="mt-2 text-slate-500">
                Access everything you need with one click.
              </p>
            </div>

            <Search className="text-slate-400" size={30} />
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="group rounded-2xl border border-white/40 bg-white/60 p-6 backdrop-blur-xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-slate-900">
                    {action.title}
                  </h3>

                  <div className="mt-4 flex items-center gap-2 text-blue-600 font-semibold">
                    Go Now
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Bottom Banner */}
        <div className="mt-12 rounded-3xl border border-indigo-200 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 p-8 shadow-lg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-indigo-100 p-4">
                <MapPinned className="text-indigo-600" size={28} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">
                  Ready to find your dream home?
                </h3>

                <p className="mt-2 text-blue-100">
                  Explore verified listings or let Aria AI guide your property
                  search with personalized recommendations.
                </p>
              </div>
            </div>

            <Link
              href="/properties"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-7 py-4 font-semibold text-white transition hover:scale-105"
            >
              Browse Properties
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <FloatingAria />
      </main>
    </div>
  );
}