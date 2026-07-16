import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type EnquiryStatus = 'New' | 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';

interface StatusBadgeProps {
  status: EnquiryStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles: Record<EnquiryStatus, string> = {
    New: "bg-blue-100 text-blue-800",
    Pending: "bg-amber-100 text-amber-800",
    Confirmed: "bg-emerald-100 text-emerald-800",
    Cancelled: "bg-red-100 text-red-800",
    Completed: "bg-purple-100 text-purple-800",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors",
        styles[status],
        className
      )}
    >
      {status}
    </span>
  );
}
