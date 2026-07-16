"use client";

import { useState, useEffect } from "react";
import { Check, AlertCircle } from "lucide-react";

interface StickyActionBarProps {
  isDirty: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
  onDiscard: () => void;
}

export function StickyActionBar({ isDirty, onSaveDraft, onPublish, onDiscard }: StickyActionBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-6 left-0 right-0 lg:left-64 z-50 transition-all duration-300 pointer-events-none px-6">
      <div className={`max-w-5xl mx-auto pointer-events-auto bg-white/90 backdrop-blur-md border border-slate-200 p-4 px-6 flex items-center justify-between rounded-[24px] shadow-lg transition-transform ${isScrolled ? 'translate-y-0' : 'translate-y-2'}`}>
      {/* Status */}
      <div className="flex items-center gap-3">
        {isDirty ? (
          <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full text-xs font-medium border border-amber-100">
            <AlertCircle className="w-4 h-4" />
            Unsaved Changes
          </div>
        ) : (
          <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full text-xs font-medium border border-emerald-100">
            <Check className="w-4 h-4" />
            Saved (Auto-saved 2m ago)
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {isDirty && (
          <button 
            onClick={onDiscard}
            className="px-4 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            Discard
          </button>
        )}
        <button 
          onClick={onSaveDraft}
          className="px-4 py-2.5 text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl transition-all active:scale-95"
        >
          Save Draft
        </button>
        <button 
          onClick={onPublish}
          className="px-6 py-2.5 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-xl shadow-sm shadow-blue-500/20 transition-all active:scale-95 flex items-center gap-2"
        >
          Publish Website
        </button>
      </div>
      </div>
    </div>
  );
}
