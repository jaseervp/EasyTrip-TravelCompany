"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface SidebarItemProps {
  name: string;
  path: string;
  icon: LucideIcon;
  isActive: boolean;
  isCollapsed: boolean;
  badge?: string;
  onClick?: () => void;
}

export default function SidebarItem({
  name,
  path,
  icon: Icon,
  isActive,
  isCollapsed,
  badge,
  onClick
}: SidebarItemProps) {
  return (
    <Link href={path} onClick={onClick} className="relative group block w-full outline-none">
      <motion.div
        whileHover={{ scale: 0.98 }}
        whileTap={{ scale: 0.95 }}
        className={`relative flex items-center h-12 px-3 rounded-[20px] transition-all duration-300 ${
          isActive 
            ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30" 
            : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 hover:text-slate-900"
        }`}
      >
        {/* Active Indicator Bar */}
        {isActive && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-white rounded-r-full"
            initial={false}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}

        <div className="flex items-center gap-3 w-full pl-2 overflow-hidden">
          <Icon className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? "text-white" : ""}`} />
          
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-medium whitespace-nowrap flex-1 text-sm tracking-wide"
            >
              {name}
            </motion.span>
          )}

          {!isCollapsed && badge && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isActive 
                  ? "bg-white/20 text-white" 
                  : "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
              }`}
            >
              {badge}
            </motion.span>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
