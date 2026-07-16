"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  MessageSquareMore,
  House,
  MapPinned,
  BriefcaseBusiness,
  Info,
  Star,
  Settings,
  LogOut,
  Menu,
  X,
  Search
} from "lucide-react";
import SidebarItem from "./SidebarItem";
import LogoutModal from "./LogoutModal";

const MENU_ITEMS = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Enquiries", path: "/admin/enquiries", icon: MessageSquareMore, badge: "12 New" },
  { name: "Home Page", path: "/admin/home", icon: House },
  { name: "Destinations", path: "/admin/destinations", icon: MapPinned },
  { name: "Packages", path: "/admin/packages", icon: BriefcaseBusiness },
  { name: "About Page", path: "/admin/about", icon: Info },
  { name: "Reviews", path: "/admin/reviews", icon: Star },
  { name: "Settings", path: "/admin/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLogoutModalOpen, setLogoutModalOpen] = useState(false);

  // Close mobile sidebar on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [pathname]);

  const sidebarContent = (
    <>
      {/* Logo Area */}
      <div className="h-20 flex items-center justify-between px-6">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <span className="text-xl">🌍</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                NextTrip
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Travel Agency CMS
              </span>
            </div>
          </motion.div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors mx-auto"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Search Box */}
      {!collapsed && (
        <div className="px-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search menu..."
              className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm rounded-[16px] pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-700 dark:text-slate-200"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 pb-4 flex flex-col gap-1 custom-scrollbar">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.path || (item.path !== "/admin" && pathname.startsWith(item.path));
          return (
            <SidebarItem
              key={item.name}
              name={item.name}
              path={item.path}
              icon={item.icon}
              isActive={isActive}
              isCollapsed={collapsed}
              badge={item.badge}
              onClick={() => setMobileOpen(false)}
            />
          );
        })}
      </nav>

      {/* Bottom Profile Area */}
      <div className="p-4 mt-auto">
        {!collapsed && <hr className="border-slate-200 dark:border-slate-800 mb-4" />}
        
        <div className={`flex items-center gap-3 mb-4 ${collapsed ? "justify-center" : "px-2"}`}>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden border border-slate-300 dark:border-slate-600">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
          </div>
          {!collapsed && (
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">Admin User</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Administrator</span>
            </div>
          )}
        </div>

        <button
          onClick={() => setLogoutModalOpen(true)}
          className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-[16px] text-red-600 dark:text-red-500 font-medium border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-300 dark:hover:border-red-800 transition-all ${collapsed ? "px-0" : "px-4"}`}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-40 bg-white dark:bg-slate-900 p-2 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800">
        <button onClick={() => setMobileOpen(true)} className="text-slate-700 dark:text-slate-200">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Desktop & Mobile Sidebar */}
      <motion.aside
        animate={{
          width: collapsed ? 80 : 280,
        }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className={`fixed md:relative z-50 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        style={{ width: collapsed ? 80 : 280 }} // Fallback style
      >
        {sidebarContent}
      </motion.aside>

      <LogoutModal isOpen={isLogoutModalOpen} onClose={() => setLogoutModalOpen(false)} />
    </>
  );
}
