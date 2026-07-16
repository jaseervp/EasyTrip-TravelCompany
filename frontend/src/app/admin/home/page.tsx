"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { SectionNavigation } from "@/components/admin/cms/SectionNavigation";
import { StickyActionBar } from "@/components/admin/cms/StickyActionBar";
import { GalleryCard } from "@/components/admin/cms/GalleryCard";
import { StatisticsEditor } from "@/components/admin/cms/StatisticsEditor";
import { CTAEditor } from "@/components/admin/cms/CTAEditor";
import { WhyChooseUsEditor } from "@/components/admin/cms/WhyChooseUsEditor";
import { LivePreviewDrawer } from "@/components/admin/cms/LivePreviewDrawer";

export default function HomePageCMS() {
  const [isDirty, setIsDirty] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("gallery");

  return (
    <div className="space-y-6 pb-32 font-inter">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Home Page CMS</h1>
          <p className="text-sm text-slate-500 mt-1">Manage homepage content.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-slate-400 mr-2 hidden sm:inline-block">Last Updated: Today at 2:45 PM</span>
          <button 
            onClick={() => setIsPreviewOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-[16px] text-sm font-medium hover:bg-slate-800 transition-all shadow-sm hover:shadow-md"
          >
            <Play className="w-4 h-4 fill-current" />
            Live Preview
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex gap-10">
          {/* Sticky Sidebar Navigation */}
          <SectionNavigation activeSection={activeSection} setActiveSection={setActiveSection} />

          {/* CMS Forms Area (Accordion Style) */}
          <div className="flex-1 max-w-4xl space-y-4">
            <GalleryCard 
              isExpanded={activeSection === "gallery"} 
              onExpand={() => setActiveSection("gallery")} 
            />
            <StatisticsEditor 
              isExpanded={activeSection === "statistics"} 
              onExpand={() => setActiveSection("statistics")} 
            />
            <WhyChooseUsEditor 
              isExpanded={activeSection === "why-choose-us"} 
              onExpand={() => setActiveSection("why-choose-us")} 
            />
            <CTAEditor 
              isExpanded={activeSection === "cta"} 
              onExpand={() => setActiveSection("cta")} 
            />
          </div>
        </div>

      {/* Sticky Bottom Bar */}
      <StickyActionBar 
        isDirty={isDirty} 
        onSaveDraft={() => setIsDirty(false)}
        onPublish={() => setIsDirty(false)}
        onDiscard={() => setIsDirty(false)}
      />

      {/* Live Preview Drawer */}
      <LivePreviewDrawer 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
      />
    </div>
  );
}
