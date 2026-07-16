"use client";

import DashboardHero from "@/components/admin/dashboard/DashboardHero";
import KPICards from "@/components/admin/dashboard/KPICards";
import QuickActions from "@/components/admin/dashboard/QuickActions";
import MainAnalytics from "@/components/admin/dashboard/MainAnalytics";
import { RecentEnquiriesWidget, PendingTasksWidget, PopularPackagesWidget } from "@/components/admin/dashboard/Widgets";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Hero Welcome Section */}
      <DashboardHero />

      {/* KPI Cards Grid */}
      <KPICards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Analytics Area (spanning 2 columns on lg) */}
        <MainAnalytics />
        
        {/* Quick Actions (1 column) */}
        <QuickActions />

      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <RecentEnquiriesWidget />
        <PendingTasksWidget />
        <PopularPackagesWidget />
      </div>

    </div>
  );
}
