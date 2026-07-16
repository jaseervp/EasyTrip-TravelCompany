"use client";

import { motion } from "framer-motion";
import { Plus, Edit, Settings, Search, CheckCircle, Package, MapPin } from "lucide-react";
import Link from "next/link";

const ACTIONS = [
  { name: "Add Package", icon: Package, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30", path: "/admin/packages/new" },
  { name: "Add Destination", icon: MapPin, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30", path: "/admin/destinations/new" },
  { name: "Edit Home Page", icon: Edit, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30", path: "/admin/home" },
  { name: "Manage About Page", icon: Settings, color: "text-slate-500", bg: "bg-slate-100 dark:bg-slate-800", path: "/admin/about" },
  { name: "Approve Reviews", icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30", path: "/admin/reviews" },
  { name: "View Enquiries", icon: Search, color: "text-sky-500", bg: "bg-sky-100 dark:bg-sky-900/30", path: "/admin/enquiries" },
];

export default function QuickActions() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-[24px] p-6 shadow-sm border border-slate-100 dark:border-slate-800 h-full flex flex-col">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
        {ACTIONS.map((action, i) => (
          <Link key={action.name} href={action.path}>
            <motion.div
              whileHover={{ scale: 0.98, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center justify-center p-4 rounded-[20px] bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all cursor-pointer h-full gap-3 text-center group"
            >
              <div className={`w-12 h-12 rounded-[16px] ${action.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className={`w-5 h-5 ${action.color}`} />
              </div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {action.name}
              </span>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
