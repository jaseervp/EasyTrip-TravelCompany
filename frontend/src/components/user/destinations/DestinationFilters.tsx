"use client";
import { Search } from "lucide-react";

export function DestinationFilters() {
  return (
    <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 mb-8 shadow-sm transition-all">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-[500px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search destinations..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-full shadow-sm text-sm font-medium focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:font-normal"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto hide-scrollbar">
            <select className="px-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 outline-none hover:border-slate-300 focus:border-primary cursor-pointer shrink-0">
              <option value="">All Countries</option>
              <option value="japan">Japan</option>
              <option value="greece">Greece</option>
              <option value="peru">Peru</option>
              <option value="switzerland">Switzerland</option>
            </select>
            
            <select className="px-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 outline-none hover:border-slate-300 focus:border-primary cursor-pointer shrink-0">
              <option value="a-z">Sort A-Z</option>
              <option value="z-a">Sort Z-A</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          
        </div>
      </div>
    </div>
  );
}
