"use client";

import { motion } from "framer-motion";
import { MessageSquare, Package, MapPin, Users, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

const data1 = [{ v: 4 }, { v: 6 }, { v: 5 }, { v: 8 }, { v: 7 }, { v: 10 }, { v: 12 }];
const data2 = [{ v: 2 }, { v: 3 }, { v: 4 }, { v: 4 }, { v: 5 }, { v: 6 }, { v: 7 }];
const data3 = [{ v: 10 }, { v: 8 }, { v: 12 }, { v: 9 }, { v: 13 }, { v: 11 }, { v: 15 }];
const data4 = [{ v: 100 }, { v: 120 }, { v: 110 }, { v: 140 }, { v: 130 }, { v: 160 }, { v: 180 }];

const KPIS = [
  { 
    title: "Total Enquiries", 
    value: "1,284", 
    change: "+12.5%", 
    isPositive: true, 
    icon: MessageSquare, 
    color: "blue",
    data: data1 
  },
  { 
    title: "Total Packages", 
    value: "45", 
    change: "+2.1%", 
    isPositive: true, 
    icon: Package, 
    color: "orange",
    data: data2 
  },
  { 
    title: "Total Destinations", 
    value: "24", 
    change: "-1.4%", 
    isPositive: false, 
    icon: MapPin, 
    color: "emerald",
    data: data3 
  },
  { 
    title: "Website Visitors", 
    value: "45.2K", 
    change: "+24.8%", 
    isPositive: true, 
    icon: Users, 
    color: "sky",
    data: data4 
  },
];

const colorMap: Record<string, { bg: string, text: string, stroke: string }> = {
  blue: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-600 dark:text-blue-400", stroke: "#2563EB" },
  orange: { bg: "bg-orange-100 dark:bg-orange-900/30", text: "text-orange-600 dark:text-orange-400", stroke: "#F97316" },
  emerald: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-600 dark:text-emerald-400", stroke: "#10B981" },
  sky: { bg: "bg-sky-100 dark:bg-sky-900/30", text: "text-sky-600 dark:text-sky-400", stroke: "#38BDF8" },
};

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {KPIS.map((kpi, index) => {
        const theme = colorMap[kpi.color];
        
        return (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-[16px] ${theme.bg} flex items-center justify-center`}>
                <kpi.icon className={`w-6 h-6 ${theme.text}`} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-lg ${
                kpi.isPositive 
                  ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400" 
                  : "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
              }`}>
                {kpi.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{kpi.change}</span>
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-1 tracking-tight">
                {kpi.value}
              </h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {kpi.title}
              </p>
            </div>

            <div className="h-12 mt-4 w-full opacity-50 group-hover:opacity-100 transition-opacity duration-300">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={kpi.data}>
                  <Line 
                    type="monotone" 
                    dataKey="v" 
                    stroke={theme.stroke} 
                    strokeWidth={2} 
                    dot={false}
                    isAnimationActive={true}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
