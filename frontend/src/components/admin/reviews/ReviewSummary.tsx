"use client";
import { MessageSquare, Clock, CheckCircle, Star } from "lucide-react";

export function ReviewSummary() {
  const stats = [
    { label: "Total Reviews", value: "1,248", icon: MessageSquare, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Pending Reviews", value: "34", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Approved Reviews", value: "1,180", icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Featured Reviews", value: "24", icon: Star, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-200/60 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{stat.value}</h3>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
