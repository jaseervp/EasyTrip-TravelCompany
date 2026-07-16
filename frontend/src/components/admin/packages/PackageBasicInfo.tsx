"use client";
import { Info } from "lucide-react";

export function PackageBasicInfo() {
  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 p-8 space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
          <Info className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Basic Information</h2>
          <p className="text-sm text-slate-500">Essential details about the travel package.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold text-slate-700">Package Name</label>
          <input 
            type="text" 
            placeholder="e.g. Maldives Luxury Escape"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Destination</label>
          <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm bg-white">
            <option value="">Select Destination</option>
            <option value="japan">Japan</option>
            <option value="greece">Greece</option>
            <option value="peru">Peru</option>
            <option value="switzerland">Switzerland</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Duration</label>
          <input 
            type="text" 
            placeholder="e.g. 5 Days / 4 Nights"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Price</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">₹</span>
            <input 
              type="text" 
              placeholder="24,999"
              className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Discount Price <span className="text-slate-400 font-normal">(Optional)</span></label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">₹</span>
            <input 
              type="text" 
              placeholder="21,999"
              className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold text-slate-700">Package Category</label>
          <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm bg-white">
            <option value="">Select Category</option>
            <option value="domestic">Domestic</option>
            <option value="international">International</option>
            <option value="adventure">Adventure</option>
            <option value="family">Family</option>
            <option value="honeymoon">Honeymoon</option>
            <option value="luxury">Luxury</option>
            <option value="pilgrimage">Pilgrimage</option>
          </select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700">Short Description</label>
            <span className="text-xs text-slate-400">Max 150 characters</span>
          </div>
          <textarea 
            rows={2}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm resize-none"
            placeholder="Briefly describe the package..."
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold text-slate-700">Detailed Description (Rich Text)</label>
          {/* Mocking rich text editor for now */}
          <div className="w-full min-h-[160px] rounded-xl border border-slate-200 p-4 bg-slate-50 flex items-center justify-center text-slate-400 text-sm border-dashed">
            Rich Text Editor Component Here
          </div>
        </div>
      </div>
    </div>
  );
}
