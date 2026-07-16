"use client";

import { useState } from "react";
import { PackageCard } from "./PackageCard";
import { PackageFilters } from "./PackageFilters";
import { Pagination } from "./Pagination";
import { PackageDrawer } from "./PackageDrawer";
import { List, ChevronDown, ChevronUp } from "lucide-react";

const MOCK_PACKAGES = [
  { 
    id: 1, 
    title: "Kyoto Cherry Blossoms", 
    destination: "Japan", 
    category: "Domestic",
    price: 2499, 
    duration: "7 Days / 6 Nights", 
    description: "Experience the magic of spring in Japan with guided tours through historic temples and breathtaking cherry blossom gardens.",
    status: "Publish", 
    featured: true,
    popular: true,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
  },
  { 
    id: 2, 
    title: "Santorini Getaway", 
    destination: "Greece", 
    category: "Honeymoon",
    price: 1899, 
    duration: "5 Days / 4 Nights", 
    description: "Relax in luxury cliffside villas overlooking the Aegean Sea. Perfect for couples seeking a romantic escape.",
    status: "Publish", 
    featured: false,
    popular: true,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac542?auto=format&fit=crop&w=600&q=80"
  },
  { 
    id: 3, 
    title: "Inca Trail Adventure", 
    destination: "Peru", 
    category: "Adventure",
    price: 1599, 
    duration: "10 Days / 9 Nights", 
    description: "Hike the ancient paths of the Incas to the breathtaking ruins of Machu Picchu. An unforgettable adventure.",
    status: "Draft", 
    featured: true,
    popular: false,
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=600&q=80"
  },
  { 
    id: 4, 
    title: "Swiss Alps Ski Trip", 
    destination: "Switzerland", 
    category: "Luxury",
    price: 3299, 
    duration: "8 Days / 7 Nights", 
    description: "Experience world-class skiing, luxury chalets, and stunning alpine scenery in the heart of Switzerland.",
    status: "Publish", 
    featured: false,
    popular: false,
    image: "https://images.unsplash.com/photo-1533282960533-51328aa26625?auto=format&fit=crop&w=600&q=80"
  },
];

interface ManagePackagesProps {
  isExpanded: boolean;
  onExpand: () => void;
}

export function ManagePackages({ isExpanded, onExpand }: ManagePackagesProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPkg, setSelectedPkg] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleView = (pkg: any) => {
    setSelectedPkg(pkg);
    setIsDrawerOpen(true);
  };

  return (
    <div id="manage" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <List className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Manage Packages</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">{MOCK_PACKAGES.length} active packages</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">View, edit, and organize your existing travel packages.</p>

          <PackageFilters />

          <div className="space-y-4">
            {MOCK_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onView={() => handleView(pkg)} />
            ))}
          </div>

          <Pagination 
            totalItems={84} 
            itemsPerPage={10} 
            currentPage={currentPage} 
            onPageChange={setCurrentPage} 
          />

          <PackageDrawer 
            isOpen={isDrawerOpen} 
            onClose={() => setIsDrawerOpen(false)} 
            pkg={selectedPkg} 
          />
        </div>
      )}
    </div>
  );
}
