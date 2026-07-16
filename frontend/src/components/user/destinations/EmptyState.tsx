"use client";
import { SearchX, SlidersHorizontal } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
        <SearchX className="w-10 h-10 text-slate-300" />
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-2 font-serif">No Destinations Found</h3>
      <p className="text-slate-500 max-w-md mb-8">
        We couldn't find any destinations matching your current filters. Try adjusting your search criteria to discover more amazing places.
      </p>
      <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-full transition-colors shadow-sm">
        <SlidersHorizontal className="w-4 h-4" />
        Clear All Filters
      </button>
    </div>
  );
}
