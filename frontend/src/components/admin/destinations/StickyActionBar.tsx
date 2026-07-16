"use client";

interface StickyActionBarProps {
  onCancel: () => void;
  onSaveDraft: () => void;
  onPublish: () => void;
}

export function StickyActionBar({ onCancel, onSaveDraft, onPublish }: StickyActionBarProps) {
  return (
    <div className="fixed bottom-0 left-0 lg:left-64 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 p-4 px-6 md:px-10 z-40 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] flex items-center justify-between">
      
      <div className="text-sm font-semibold text-slate-500 hidden sm:block">
        Destination Editor
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button 
          onClick={onCancel}
          className="flex-1 sm:flex-none px-4 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={onSaveDraft}
          className="flex-1 sm:flex-none px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-colors shadow-sm"
        >
          Save Draft
        </button>
        <button 
          onClick={onPublish}
          className="flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors shadow-sm"
        >
          Publish
        </button>
      </div>

    </div>
  );
}
