import { Inbox, RefreshCw } from "lucide-react";

interface EmptyStateProps {
  onRefresh: () => void;
}

export function EmptyState({ onRefresh }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-4">
      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
        <Inbox className="w-10 h-10 text-slate-300" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2 tracking-tight">No enquiries found</h3>
      <p className="text-slate-500 text-sm max-w-sm mb-8">
        Customer enquiries will appear here. There are currently no requests matching your criteria.
      </p>
      <button 
        onClick={onRefresh}
        className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 shadow-sm rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-slate-200"
      >
        <RefreshCw className="w-4 h-4" />
        Refresh
      </button>
    </div>
  );
}
