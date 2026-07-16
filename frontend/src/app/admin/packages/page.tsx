"use client";

import { useState } from "react";
import { ExternalLink, Download } from "lucide-react";
import { CreatePackageForm } from "@/components/admin/packages/CreatePackageForm";
import { ManagePackages } from "@/components/admin/packages/ManagePackages";
import { SectionNavigation } from "@/components/admin/packages/SectionNavigation";
import { StickyActionBar } from "@/components/admin/packages/StickyActionBar";

export default function AdminPackagesPage() {
  const [activeSection, setActiveSection] = useState("create");

  return (
    <div className="space-y-6 pb-32 font-inter">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Our Packages</h1>
          <p className="text-sm text-slate-500 mt-1">Create, manage and organize travel packages displayed on the website.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-xl text-sm font-semibold transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline-block">Export Packages</span>
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-sm font-semibold transition-colors shadow-sm">
            <ExternalLink className="w-4 h-4" />
            <span className="hidden sm:inline-block">Preview Website</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex gap-10 mt-8">
        {/* Sticky Sidebar Navigation */}
        <SectionNavigation activeSection={activeSection} setActiveSection={setActiveSection} />

        {/* CMS Forms Area (Accordion Style) */}
        <div className="flex-1 max-w-4xl space-y-4">
          <CreatePackageForm 
            isExpanded={activeSection === "create"}
            onExpand={() => setActiveSection("create")}
          />
          <ManagePackages 
            isExpanded={activeSection === "manage"}
            onExpand={() => setActiveSection("manage")}
          />
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <StickyActionBar 
        onCancel={() => {}} 
        onSaveDraft={() => {}} 
        onPublish={() => alert("Package Published!")} 
      />
    </div>
  );
}
