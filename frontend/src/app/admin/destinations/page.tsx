"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { CountryManagement, Country } from "@/components/admin/destinations/CountryManagement";
import { CreateDestination } from "@/components/admin/destinations/CreateDestination";
import { ManageDestinations } from "@/components/admin/destinations/ManageDestinations";
import { DestinationPreviewDrawer } from "@/components/admin/destinations/DestinationPreviewDrawer";
import { StickyActionBar } from "@/components/admin/destinations/StickyActionBar";
import { SectionNavigation } from "@/components/admin/destinations/SectionNavigation";

const MOCK_COUNTRIES = [
  { id: "1", name: "Japan", code: "JP", destinationCount: 12 },
  { id: "2", name: "India", code: "IN", destinationCount: 8 },
  { id: "3", name: "Thailand", code: "TH", destinationCount: 5 },
];

export default function DestinationsCMSPage() {
  const [countries, setCountries] = useState<Country[]>(MOCK_COUNTRIES);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("country");

  const handleAddCountry = (name: string) => {
    const newCountry = {
      id: Date.now().toString(),
      name,
      code: name.substring(0, 2).toUpperCase(),
      destinationCount: 0
    };
    setCountries([...countries, newCountry]);
  };

  const handleRemoveCountry = (id: string) => {
    setCountries(countries.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6 pb-32 font-inter">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Destination Management</h1>
          <p className="text-sm text-slate-500 mt-1">Create countries and destinations that automatically appear on the public website.</p>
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
          <CountryManagement 
            countries={countries} 
            onAddCountry={handleAddCountry} 
            onRemoveCountry={handleRemoveCountry}
            isExpanded={activeSection === "country"}
            onExpand={() => setActiveSection("country")}
          />
          <CreateDestination 
            countries={countries} 
            isExpanded={activeSection === "create"}
            onExpand={() => setActiveSection("create")}
          />
          <ManageDestinations 
            countries={countries} 
            isExpanded={activeSection === "manage"}
            onExpand={() => setActiveSection("manage")}
          />
        </div>

      </div>

      {/* Sticky Bottom Action Bar */}
      <StickyActionBar 
        onCancel={() => {}} 
        onSaveDraft={() => {}} 
        onPublish={() => alert("Destination Published!")} 
      />

      {/* Live Preview Drawer */}
      <DestinationPreviewDrawer 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
      />

    </div>
  );
}
