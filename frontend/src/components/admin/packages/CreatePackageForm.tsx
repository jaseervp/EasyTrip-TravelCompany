"use client";

import { PackageBasicInfo } from "./PackageBasicInfo";
import { PackageFeatures } from "./PackageFeatures";
import { PackageItinerary } from "./PackageItinerary";
import { PackageImageUploader } from "./PackageImageUploader";
import { PackageSettings } from "./PackageSettings";
import { PlusCircle, ChevronDown, ChevronUp } from "lucide-react";

interface CreatePackageFormProps {
  isExpanded: boolean;
  onExpand: () => void;
}

export function CreatePackageForm({ isExpanded, onExpand }: CreatePackageFormProps) {
  return (
    <div id="create" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Create Travel Package</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">Fill in package details below</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">Fill in package details below.</p>

          <div className="max-w-5xl">
            <PackageBasicInfo />
            <PackageFeatures />
            <PackageItinerary />
            <PackageImageUploader />
            <PackageSettings />
          </div>
        </div>
      )}
    </div>
  );
}
