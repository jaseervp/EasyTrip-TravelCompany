"use client";
import { Search, RotateCcw } from "lucide-react";

export function ReviewFilters() {
  return (
    <div className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-200/60 flex flex-col xl:flex-row gap-4 items-center justify-between mb-6">
      
      {/* Search Inputs */}
      <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto flex-1">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search reviews..." 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium"
          />
        </div>
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search customer..." 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium"
          />
        </div>
      </div>

      {/* Selects and Reset */}
      <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
        <select className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-blue-500 flex-1 sm:flex-none min-w-[120px] transition-all">
          <option value="">Rating (All)</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>

        <select className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-blue-500 flex-1 sm:flex-none min-w-[130px] transition-all">
          <option value="">Status (All)</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <select className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-blue-500 flex-1 sm:flex-none min-w-[150px] transition-all">
          <option value="">Package (All)</option>
          <option value="kyoto">Kyoto Tour</option>
          <option value="swiss">Swiss Alps</option>
        </select>

        <button className="flex items-center justify-center p-2.5 border border-slate-200 text-slate-500 rounded-xl hover:bg-slate-50 transition-colors shrink-0 tooltip" title="Reset Filters">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
