"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  MessageCircle,
  Phone,
  Mic,
  X,
  ArrowRight,
} from "lucide-react";
import { startAICall } from "@/services/callService";

export default function FloatingAria() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl hover:shadow-blue-400/40 hover:scale-110 transition-all duration-300 flex items-center justify-center z-50"
      >
        {open ? <X size={28} /> : <Sparkles size={28} />}
      </button>

      {/* Popup */}
      {open && (
        <div className="fixed bottom-28 right-8 w-80 rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in zoom-in duration-300">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-6">

            <div className="flex items-center gap-3">

              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                <Sparkles size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  Aria AI
                </h2>

                <p className="text-blue-100 text-sm">
                  Your Personal Real Estate Assistant
                </p>
              </div>

            </div>

            <div className="mt-5 flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
              <span>Online • Ready to help</span>
            </div>

          </div>

          {/* Content */}
          <div className="p-5 space-y-4">

            <Link href="/assistant">

              <div className="group cursor-pointer rounded-2xl border border-slate-200 p-4 hover:border-blue-500 hover:bg-blue-50 transition">

                <div className="flex justify-between items-center">

                  <div className="flex gap-4">

                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                      <MessageCircle className="text-blue-600" size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Start Chat
                      </h3>

                      <p className="text-sm text-slate-500">
                        Ask anything about properties
                      </p>
                    </div>

                  </div>

                  <ArrowRight className="group-hover:translate-x-1 transition" />

                </div>

              </div>

            </Link>

            <Link href="/assistant">

              <div className="group cursor-pointer rounded-2xl border border-slate-200 p-4 hover:border-purple-500 hover:bg-purple-50 transition">

                <div className="flex justify-between items-center">

                  <div className="flex gap-4">

                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                      <Mic className="text-purple-600" size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Voice Assistant
                      </h3>

                      <p className="text-sm text-slate-500">
                        Talk naturally with Aria
                      </p>
                    </div>

                  </div>

                  <ArrowRight className="group-hover:translate-x-1 transition" />

                </div>

              </div>

            </Link>

            <div
              onClick={async () => {
                await startAICall();
              }}
              className="group cursor-pointer rounded-2xl border border-slate-200 p-4 hover:border-green-500 hover:bg-green-50 transition"
            >

              <div className="flex justify-between items-center">

                <div className="flex gap-4">

                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <Phone className="text-green-600" size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      AI Phone Call
                    </h3>

                    <p className="text-sm text-slate-500">
                      Receive a real-time AI phone call
                    </p>
                  </div>

                </div>

                <ArrowRight className="group-hover:translate-x-1 transition" />

              </div>

            </div>

          </div>

          {/* Footer */}
          
        </div>
      )}
    </>
  );
}