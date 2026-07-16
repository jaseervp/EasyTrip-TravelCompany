"use client";

import { motion } from "framer-motion";
import { Calendar, Wallet, FileText, Globe, Clock, ShieldCheck } from "lucide-react";

const OVERVIEW_DATA = [
  { icon: Calendar, label: "Best Time", value: "Mar - May (Spring)" },
  { icon: Wallet, label: "Budget", value: "$$ - $$$" },
  { icon: FileText, label: "Visa", value: "Required (E-Visa)" },
  { icon: Globe, label: "Language", value: "Japanese" },
  { icon: Clock, label: "Time Zone", value: "GMT+9 (JST)" },
  { icon: ShieldCheck, label: "Safety", value: "Very High (9.8/10)" },
];

export default function QuickOverview() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="w-full bg-white/80 backdrop-blur-xl border border-white rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-between overflow-x-auto no-scrollbar gap-8"
    >
      {OVERVIEW_DATA.map((item, index) => (
        <div key={index} className="flex items-center gap-4 min-w-max">
          <div className="w-12 h-12 rounded-full bg-sky-50 flex items-center justify-center border border-sky-100">
            <item.icon className="w-5 h-5 text-sky-600" />
          </div>
          <div className="flex flex-col mr-4 md:mr-0">
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">{item.label}</span>
            <span className="text-slate-900 font-bold text-sm">{item.value}</span>
          </div>
          
          {/* Vertical Divider (skip for last item) */}
          {index !== OVERVIEW_DATA.length - 1 && (
            <div className="hidden lg:block w-px h-10 bg-slate-200 ml-4" />
          )}
        </div>
      ))}
    </motion.div>
  );
}
