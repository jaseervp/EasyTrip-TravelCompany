"use client";

interface StatusBadgeProps {
  status: "Pending" | "Approved" | "Rejected" | "Featured";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  let styles = "";
  
  switch (status) {
    case "Pending":
      styles = "bg-orange-100 text-orange-800 border-orange-200";
      break;
    case "Approved":
      styles = "bg-emerald-100 text-emerald-800 border-emerald-200";
      break;
    case "Rejected":
      styles = "bg-red-100 text-red-800 border-red-200";
      break;
    case "Featured":
      styles = "bg-blue-100 text-blue-800 border-blue-200";
      break;
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase border ${styles} shadow-sm`}>
      {status}
    </span>
  );
}
