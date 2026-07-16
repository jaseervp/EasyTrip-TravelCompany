"use client";
import { Check, AlertCircle } from "lucide-react";

interface StickyActionBarProps {
  hasUnsavedChanges: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
  onDiscard: () => void;
}

export function StickyActionBar({ hasUnsavedChanges, onSaveDraft, onPublish, onDiscard }: StickyActionBarProps) {
  return (
    <div className="fixed bottom-0 left-0 lg:left-64 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 p-4 px-6 md:px-10 z-40 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] flex items-center justify-between">
      
      <div className="flex items-center gap-2">
        {hasUnsavedChanges ? (
          <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full text-xs font-semibold border border-amber-100">
            <AlertCircle className="w-4 h-4" />
            Unsaved Changes
          </div>
        ) : (
          <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full text-xs font-semibold border border-emerald-100">
            <Check className="w-4 h-4" />
            Auto Saved
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {hasUnsavedChanges && (
          <button 
            onClick={onDiscard}
            className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            Discard
          </button>
        )}
        <button 
          onClick={onSaveDraft}
          className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors shadow-sm"
        >
          Save Draft
        </button>
        <button 
          onClick={onPublish}
          className="px-6 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors shadow-sm"
        >
          Publish
        </button>
      </div>

    </div>
  );
}
