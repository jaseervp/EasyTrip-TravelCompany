"use client";

import { CheckCircle, Clock, Star, MapPin, MoreHorizontal, ArrowRight, Activity, Users, Monitor, Smartphone, MessageSquare } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function RecentEnquiriesWidget() {
  const enquiries = [
    { name: "John Doe", dest: "Paris, France", time: "2h ago", status: "New", color: "text-blue-500 bg-blue-50" },
    { name: "Sarah Smith", dest: "Bali, Indonesia", time: "5h ago", status: "Contacted", color: "text-emerald-500 bg-emerald-50" },
    { name: "Mike Johnson", dest: "Tokyo, Japan", time: "1d ago", status: "Closed", color: "text-slate-500 bg-slate-100" },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[24px] p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Enquiries</h3>
        <Link href="/admin/enquiries" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">View all</Link>
      </div>
      <div className="space-y-4 flex-1">
        {enquiries.map((enq, i) => (
          <div key={i} className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex-shrink-0 overflow-hidden">
               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${enq.name}`} alt={enq.name} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{enq.name}</p>
              <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{enq.dest}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${enq.color}`}>{enq.status}</span>
              <span className="text-[10px] text-slate-400">{enq.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PendingTasksWidget() {
  const tasks = [
    { title: "Approve 3 new reviews", type: "Review", icon: Star, color: "text-orange-500", bg: "bg-orange-50" },
    { title: "Respond to 12 enquiries", type: "Enquiry", icon: MessageSquare, color: "text-blue-500", bg: "bg-blue-50" },
    { title: "Update Home Page Banner", type: "Content", icon: Activity, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[24px] p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col h-full">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Pending Tasks</h3>
      <div className="space-y-3 flex-1">
        {tasks.map((task, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-[16px] bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-600">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${task.bg} ${task.color}`}>
              <task.icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{task.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{task.type}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PopularPackagesWidget() {
  const packages = [
    { name: "Maldives Paradise", bookings: 124, revenue: "$145k", rating: 4.9 },
    { name: "Swiss Alps Adventure", bookings: 98, revenue: "$112k", rating: 4.8 },
    { name: "Dubai Luxury Stay", bookings: 76, revenue: "$89k", rating: 4.7 },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[24px] p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col h-full">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Popular Packages</h3>
      <div className="space-y-4 flex-1">
        {packages.map((pkg, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-[16px] bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-emerald-400 opacity-80"></div>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{pkg.name}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1 text-orange-500"><Star className="w-3 h-3 fill-current" /> {pkg.rating}</span>
                  <span>•</span>
                  <span>{pkg.bookings} bookings</span>
                </div>
              </div>
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">{pkg.revenue}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
