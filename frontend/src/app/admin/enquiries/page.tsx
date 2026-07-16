"use client";

import { useState, useMemo } from "react";
import { Download, Bell, Plus } from "lucide-react";
import { EnquiryStats } from "@/components/admin/enquiries/EnquiryStats";
import { EnquiryFilters } from "@/components/admin/enquiries/EnquiryFilters";
import { EnquiryTable } from "@/components/admin/enquiries/EnquiryTable";
import { Pagination } from "@/components/admin/enquiries/Pagination";
import { ViewEnquiryDrawer, EnquiryData } from "@/components/admin/enquiries/ViewEnquiryDrawer";
import { EmptyState } from "@/components/admin/enquiries/EmptyState";
import { EnquiryStatus } from "@/components/admin/enquiries/StatusBadge";

// Mock Data
const MOCK_ENQUIRIES: EnquiryData[] = Array.from({ length: 156 }, (_, i) => ({
  id: i + 1,
  customerName: ["Sarah Jenkins", "Michael Chen", "Emma Watson", "David Miller", "Sophia Martinez"][i % 5],
  email: ["sarah.j@example.com", "m.chen@example.com", "emma.w@example.com", "d.miller@example.com", "s.martinez@example.com"][i % 5],
  phone: ["+1 234 567 890", "+44 7700 900077", "+61 400 000 000", "+1 555 123 4567", "+34 600 123 456"][i % 5],
  avatar: `https://i.pravatar.cc/150?u=${i + 1}`,
  package: ["Maldives Escape", "Swiss Alps Group", "Japan Tour", "Greece Honeymoon"][i % 4],
  packageType: ["Luxury", "Adventure", "Cultural", "Romantic"][i % 4],
  destination: ["Maldives", "Switzerland", "Japan", "Greece"][i % 4],
  travelDate: "24 Jul 2026",
  enquiryDate: ["2 hours ago", "Yesterday", "3 days ago", "1 week ago"][i % 4],
  adults: (i % 4) + 1,
  children: i % 3,
  budget: ["$5,000", "$12,000", "$3,500", "$8,000"][i % 4],
  specialRequests: "We would like a room with a sea view and vegetarian meals during the tour.",
  status: ["New", "Pending", "Confirmed", "Cancelled", "Completed"][i % 5] as EnquiryStatus,
}));

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryData[]>(MOCK_ENQUIRIES);
  
  // Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [packageFilter, setPackageFilter] = useState("");
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Drawer state
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryData | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Derived state (Filtering)
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter(enq => {
      const matchesSearch = 
        enq.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
        enq.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter ? enq.status === statusFilter : true;
      const matchesPackage = packageFilter ? enq.package.includes(packageFilter) : true;
      return matchesSearch && matchesStatus && matchesPackage;
    });
  }, [enquiries, searchTerm, statusFilter, packageFilter]);

  // Derived state (Pagination)
  const totalItems = filteredEnquiries.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  const currentEnquiries = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEnquiries.slice(start, start + itemsPerPage);
  }, [filteredEnquiries, currentPage, itemsPerPage]);

  // Stats calculation
  const stats = useMemo(() => {
    return {
      total: enquiries.length,
      today: enquiries.filter(e => e.enquiryDate === "2 hours ago").length, // Mock today logic
      pending: enquiries.filter(e => e.status === "Pending").length,
      confirmed: enquiries.filter(e => e.status === "Confirmed").length,
    };
  }, [enquiries]);

  // Handlers
  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("");
    setPackageFilter("");
    setCurrentPage(1);
  };

  const handleStatusChange = (id: number, newStatus: EnquiryStatus) => {
    setEnquiries(prev => prev.map(enq => enq.id === id ? { ...enq, status: newStatus } : enq));
    if (selectedEnquiry?.id === id) {
      setSelectedEnquiry(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handleDelete = (id: number) => {
    setEnquiries(prev => prev.filter(enq => enq.id !== id));
  };

  const openDrawer = (enquiry: EnquiryData) => {
    setSelectedEnquiry(enquiry);
    setIsDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-12 font-inter">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Enquiries</h1>
            <p className="text-sm text-slate-500 mt-1.5 font-medium">
              Manage customer travel enquiries and booking requests.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2.5 text-slate-400 hover:text-slate-700 bg-white border border-slate-200 rounded-lg shadow-sm transition-all hover:shadow">
              <Bell className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium shadow-sm hover:bg-slate-50 transition-all hover:shadow">
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-medium shadow-sm shadow-primary/20 hover:bg-blue-700 transition-all">
              <Plus className="w-4 h-4" />
              <span>New Enquiry</span>
            </button>
            <div className="h-10 w-10 ml-2 rounded-full border-2 border-white shadow-sm overflow-hidden bg-slate-100">
              <img src="https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Stats Section */}
        <EnquiryStats {...stats} />

        {/* Filters */}
        <EnquiryFilters 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          packageFilter={packageFilter}
          onPackageFilterChange={setPackageFilter}
          onReset={handleResetFilters}
        />

        {/* Table & Pagination */}
        <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          {currentEnquiries.length > 0 ? (
            <>
              <EnquiryTable 
                enquiries={currentEnquiries}
                onView={openDrawer}
                onEdit={(enquiry) => console.log('Edit', enquiry.id)}
                onApprove={(id) => handleStatusChange(id, 'Confirmed')}
                onDelete={handleDelete}
              />
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
                onPageSizeChange={(size) => { setItemsPerPage(size); setCurrentPage(1); }}
              />
            </>
          ) : (
            <EmptyState onRefresh={handleResetFilters} />
          )}
        </div>

      </div>

      {/* Drawer */}
      <ViewEnquiryDrawer 
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        enquiry={selectedEnquiry}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}
