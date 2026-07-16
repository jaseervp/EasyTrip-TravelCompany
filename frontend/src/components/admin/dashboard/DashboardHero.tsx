"use client";

import { MapPin, MessageSquare, Plus } from "lucide-react";

export default function DashboardHero() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 p-8 text-white shadow-lg shadow-blue-500/20">
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-blue-100 font-medium mb-1">{today}</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            👋 Welcome back, Admin!
          </h1>
          <p className="text-blue-50 max-w-lg">
            Here&apos;s what&apos;s happening with NextTrip today. You have 12 new enquiries and 3 pending reviews to approve.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-blue-600 font-semibold rounded-xl hover:bg-slate-50 transition-colors shadow-sm active:scale-95">
            <Plus className="w-4 h-4" />
            <span>Package</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-700/50 hover:bg-blue-700/70 backdrop-blur-md text-white font-semibold rounded-xl border border-blue-400/30 transition-colors shadow-sm active:scale-95">
            <MapPin className="w-4 h-4" />
            <span>Destination</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-700/50 hover:bg-blue-700/70 backdrop-blur-md text-white font-semibold rounded-xl border border-blue-400/30 transition-colors shadow-sm active:scale-95">
            <MessageSquare className="w-4 h-4" />
            <span>Enquiries</span>
          </button>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-48 h-48 bg-sky-300 opacity-20 rounded-full blur-2xl pointer-events-none"></div>
    </div>
  );
}
