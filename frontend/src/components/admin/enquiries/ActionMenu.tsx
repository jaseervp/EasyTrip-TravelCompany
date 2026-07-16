import { Eye, Edit, Check, Trash2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ActionMenuProps {
  onView: () => void;
  onEdit: () => void;
  onApprove: () => void;
  onDelete: () => void;
}

export function ActionMenu({ onView, onEdit, onApprove, onDelete }: ActionMenuProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      <div className="relative group">
        <button
          onClick={(e) => { e.stopPropagation(); onView(); }}
          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-primary hover:bg-blue-50 transition-all duration-200"
          aria-label="View Enquiry"
        >
          <Eye className="w-4 h-4" />
        </button>
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-sm">
          View
        </div>
      </div>

      <div className="relative group">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all duration-200"
          aria-label="Edit Enquiry"
        >
          <Edit className="w-4 h-4" />
        </button>
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-sm">
          Edit
        </div>
      </div>

      <div className="relative group">
        <button
          onClick={(e) => { e.stopPropagation(); onApprove(); }}
          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-200"
          aria-label="Approve Enquiry"
        >
          <Check className="w-4 h-4" />
        </button>
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-sm">
          Approve
        </div>
      </div>

      <div className="relative group">
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
          aria-label="Delete Enquiry"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-sm">
          Delete
        </div>
      </div>
    </div>
  );
}
