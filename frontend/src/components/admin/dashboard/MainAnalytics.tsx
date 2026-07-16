"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const dataSets: Record<string, { name: string; value: number }[]> = {
  "Enquiries": [
    { name: "Jan", value: 400 },
    { name: "Feb", value: 300 },
    { name: "Mar", value: 500 },
    { name: "Apr", value: 700 },
    { name: "May", value: 600 },
    { name: "Jun", value: 800 },
    { name: "Jul", value: 1000 }
  ],
  "Visitors": [
    { name: "Jan", value: 2400 },
    { name: "Feb", value: 1398 },
    { name: "Mar", value: 9800 },
    { name: "Apr", value: 3908 },
    { name: "May", value: 4800 },
    { name: "Jun", value: 3800 },
    { name: "Jul", value: 4300 }
  ],
  "Reviews": [
    { name: "Jan", value: 20 },
    { name: "Feb", value: 45 },
    { name: "Mar", value: 30 },
    { name: "Apr", value: 60 },
    { name: "May", value: 55 },
    { name: "Jun", value: 80 },
    { name: "Jul", value: 95 }
  ],
  "Growth": [
    { name: "Jan", value: 5 },
    { name: "Feb", value: 8 },
    { name: "Mar", value: 12 },
    { name: "Apr", value: 15 },
    { name: "May", value: 14 },
    { name: "Jun", value: 20 },
    { name: "Jul", value: 25 }
  ]
};

const tabs = ["Enquiries", "Visitors", "Reviews", "Growth"];

export default function MainAnalytics() {
  const [activeTab, setActiveTab] = useState("Enquiries");

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-[24px] shadow-sm border border-slate-100 dark:border-slate-800 lg:col-span-2 h-[450px] flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Analytics Overview</h3>
        
        {/* Animated Tabs */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-[14px]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-1.5 text-sm font-medium rounded-[10px] transition-colors ${
                activeTab === tab ? "text-blue-700 dark:text-blue-400" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="analyticsTab"
                  className="absolute inset-0 bg-white dark:bg-slate-900 shadow-sm rounded-[10px]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dataSets[activeTab]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
              itemStyle={{ color: '#0F172A', fontWeight: 600 }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#2563EB" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              activeDot={{ r: 6, strokeWidth: 0, fill: '#2563EB' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
