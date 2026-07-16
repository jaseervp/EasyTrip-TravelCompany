import { Search, Filter, Calendar as CalendarIcon, X } from "lucide-react";

interface EnquiryFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  packageFilter: string;
  onPackageFilterChange: (value: string) => void;
  onReset: () => void;
}

export function EnquiryFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  packageFilter,
  onPackageFilterChange,
  onReset,
}: EnquiryFiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between w-full">
        {/* Search Input */}
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by customer or email..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400 text-slate-900"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Status Dropdown */}
          <div className="relative group min-w-[140px] flex-1 lg:flex-none">
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="w-full appearance-none pl-4 pr-10 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-white hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="New">New</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Completed">Completed</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Package Dropdown */}
          <div className="relative group min-w-[160px] flex-1 lg:flex-none">
            <select
              value={packageFilter}
              onChange={(e) => onPackageFilterChange(e.target.value)}
              className="w-full appearance-none pl-4 pr-10 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-white hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
            >
              <option value="">All Packages</option>
              <option value="Maldives Escape">Maldives Escape</option>
              <option value="Swiss Alps Group">Swiss Alps Group</option>
              <option value="Japan Tour">Japan Tour</option>
              <option value="Greece Honeymoon">Greece Honeymoon</option>
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Date Picker (Mock) */}
          <button className="flex-1 lg:flex-none flex items-center justify-between gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm bg-white hover:bg-slate-50 transition-colors whitespace-nowrap">
            <span className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-slate-400" />
              Date Range
            </span>
          </button>

          {/* Reset Filters */}
          <button
            onClick={onReset}
            className="flex items-center justify-center gap-1.5 px-3 py-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
            title="Reset Filters"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
