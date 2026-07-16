"use client";
import { Search, RotateCcw } from "lucide-react";

export function PackageFilters() {
  return (
    <div className="bg-white p-4 rounded-[20px] shadow-sm border border-slate-200/60 flex flex-col lg:flex-row gap-4 items-center justify-between mt-8 mb-6">
      <div className="relative w-full lg:w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search packages..." 
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-medium"
        />
      </div>

      <div className="flex items-center gap-3 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
        <select className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-blue-500 min-w-[140px] transition-all">
          <option value="">Category (All)</option>
          <option value="international">International</option>
          <option value="domestic">Domestic</option>
        </select>

        <select className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-blue-500 min-w-[150px] transition-all">
          <option value="">Destination (All)</option>
          <option value="japan">Japan</option>
          <option value="greece">Greece</option>
        </select>

        <select className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-blue-500 min-w-[130px] transition-all">
          <option value="">Status (All)</option>
          <option value="publish">Publish</option>
          <option value="draft">Draft</option>
        </select>

        <button className="flex items-center justify-center p-2.5 border border-slate-200 text-slate-500 rounded-xl hover:bg-slate-50 transition-colors shrink-0">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
