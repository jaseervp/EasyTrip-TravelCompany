"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { SectionNavigation } from "@/components/admin/about/SectionNavigation";
import { StickyActionBar } from "@/components/admin/about/StickyActionBar";
import { LivePreviewDrawer } from "@/components/admin/about/LivePreviewDrawer";
import { StatisticsEditor } from "@/components/admin/about/StatisticsEditor";
import { CTAEditor } from "@/components/admin/about/CTAEditor";

export default function AboutCMSPage() {
  const [activeSection, setActiveSection] = useState("statistics");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  
  // Global CMS Data State
  const [cmsData, setCmsData] = useState<any>({
    stats: [],
    ctaImage: "",
    ctaOpacity: 0
  });

  const handleDataChange = (key: string, value: any) => {
    setCmsData((prev: any) => ({ ...prev, [key]: value }));
    setHasUnsavedChanges(true);
  };

  const handleSaveDraft = () => {
    setHasUnsavedChanges(false);
  };

  const handlePublish = () => {
    setHasUnsavedChanges(false);
    alert("Successfully published About page changes!");
  };

  const handleDiscard = () => {
    setHasUnsavedChanges(false);
  };

  return (
    <div className="space-y-6 pb-32 font-inter">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">About Page CMS</h1>
          <p className="text-sm text-slate-500 mt-1">Manage about page content.</p>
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
          <StatisticsEditor 
            data={cmsData} 
            onChange={handleDataChange}
            isExpanded={activeSection === "statistics"}
            onExpand={() => setActiveSection("statistics")}
          />
          <CTAEditor 
            data={cmsData} 
            onChange={handleDataChange}
            isExpanded={activeSection === "cta"}
            onExpand={() => setActiveSection("cta")}
          />
        </div>

      </div>

      {/* Sticky Bottom Bar */}
      <StickyActionBar 
        hasUnsavedChanges={hasUnsavedChanges}
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublish}
        onDiscard={handleDiscard}
      />

      {/* Live Preview Drawer */}
      <LivePreviewDrawer 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
        data={cmsData} 
      />

    </div>
  );
}
