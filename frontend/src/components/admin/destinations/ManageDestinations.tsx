"use client";
import { useState } from "react";
import { Search, Filter, GripVertical, Star, Edit2, Eye, Trash2, Calendar, Globe2, ChevronLeft, ChevronRight, List, ChevronDown, ChevronUp } from "lucide-react";
import { Country } from "./CountryManagement";

interface ManageDestinationsProps {
  countries: Country[];
  isExpanded: boolean;
  onExpand: () => void;
}

// Mock destinations
const MOCK_DESTINATIONS = [
  { id: 1, name: "Japan Explorer", country: "Japan", countryCode: "JP", status: "Published", featured: true, image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80", bestTime: "Mar-May", currency: "JPY" },
  { id: 2, name: "Swiss Alps Adventure", country: "Switzerland", countryCode: "CH", status: "Published", featured: false, image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80", bestTime: "Jun-Aug", currency: "CHF" },
  { id: 3, name: "Bali Paradise", country: "Indonesia", countryCode: "ID", status: "Draft", featured: false, image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80", bestTime: "Apr-Oct", currency: "IDR" },
];

export function ManageDestinations({ countries, isExpanded, onExpand }: ManageDestinationsProps) {
  const [destinations, setDestinations] = useState(MOCK_DESTINATIONS);

  const toggleFeatured = (id: number) => {
    setDestinations(dests => dests.map(d => d.id === id ? { ...d, featured: !d.featured } : d));
  };

  const removeDest = (id: number) => {
    setDestinations(dests => dests.filter(d => d.id !== id));
  };

  return (
    <div id="manage" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300 mb-12">
      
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
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Manage Destinations</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">{destinations.length} active destinations</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">Drag to reorder on website and manage existing destinations.</p>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search destinations..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-slate-900 outline-none transition-colors"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
            <Filter className="w-4 h-4" /> Country
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
            <Filter className="w-4 h-4" /> Status
          </button>
        </div>
      </div>

      {/* Destination List */}
      <div className="space-y-4 mb-8">
        {destinations.map((dest) => (
          <div key={dest.id} className="group flex flex-col lg:flex-row items-start lg:items-center gap-6 p-4 bg-white border border-slate-200 rounded-[20px] hover:border-slate-300 hover:shadow-md transition-all duration-300">
            
            <div className="flex items-center gap-4 w-full lg:w-auto">
              <button className="text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing shrink-0">
                <GripVertical className="w-5 h-5" />
              </button>
              <div className="w-24 h-24 md:w-32 md:h-24 shrink-0 rounded-xl overflow-hidden border border-slate-100 relative">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                {dest.status === 'Draft' && (
                  <div className="absolute top-1 right-1 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-wider">
                    Draft
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-1.5 w-full">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 truncate">{dest.name}</h3>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider rounded-md border border-slate-200">
                  {dest.country}
                </span>
              </div>
              <p className="text-sm text-slate-500 truncate">
                Experience the best of {dest.country} with carefully curated itineraries and expert local guides.
              </p>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <Calendar className="w-3.5 h-3.5" /> {dest.bestTime}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <Globe2 className="w-3.5 h-3.5" /> {dest.currency}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 w-full lg:w-auto mt-4 lg:mt-0 pt-4 lg:pt-0 border-t border-slate-100 lg:border-none">
              <button 
                onClick={() => toggleFeatured(dest.id)}
                className={`p-2.5 rounded-xl border transition-colors ${dest.featured ? 'bg-amber-50 border-amber-200 text-amber-500 hover:bg-amber-100' : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-amber-500 hover:bg-white'}`}
                title="Toggle Featured"
              >
                <Star className={`w-4 h-4 ${dest.featured ? 'fill-current' : ''}`} />
              </button>
              <div className="w-px h-8 bg-slate-200 mx-1"></div>
              <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-200" title="Edit">
                <Edit2 className="w-4 h-4" />
              </button>
              <button className="p-2.5 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-xl transition-colors border border-transparent hover:border-blue-100" title="Preview">
                <Eye className="w-4 h-4" />
              </button>
              <button onClick={() => removeDest(dest.id)} className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors border border-transparent hover:border-red-100" title="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-6">
        <span className="text-sm font-semibold text-slate-500">Showing 1–10 of 48 Destinations</span>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-900 text-white font-semibold text-sm">1</button>
          <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent hover:bg-slate-50 text-slate-600 font-semibold text-sm transition-colors">2</button>
          <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent hover:bg-slate-50 text-slate-600 font-semibold text-sm transition-colors">3</button>
          <span className="text-slate-400 px-1">...</span>
          <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      </div>
      )}
    </div>
  );
}
