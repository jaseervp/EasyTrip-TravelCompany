import { X, Calendar, MapPin, Users, DollarSign, MessageSquare, Phone, Mail, CheckCircle, Trash2 } from "lucide-react";
import { EnquiryStatus, StatusBadge } from "./StatusBadge";
import { useEffect, useState } from "react";

export interface EnquiryData {
  id: number;
  customerName: string;
  email: string;
  phone: string;
  avatar: string;
  package: string;
  packageType: string;
  destination: string;
  travelDate: string;
  enquiryDate: string;
  adults: number;
  children: number;
  budget: string;
  specialRequests: string;
  status: EnquiryStatus;
}

interface ViewEnquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  enquiry: EnquiryData | null;
  onStatusChange: (id: number, status: EnquiryStatus) => void;
  onDelete: (id: number) => void;
}

export function ViewEnquiryDrawer({ isOpen, onClose, enquiry, onStatusChange, onDelete }: ViewEnquiryDrawerProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">Enquiry Details</h2>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {enquiry ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Customer Info */}
            <div className="flex items-center gap-4">
              <img src={enquiry.avatar} alt={enquiry.customerName} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
              <div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">{enquiry.customerName}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <StatusBadge status={enquiry.status} />
                  <span className="text-xs text-slate-500 font-medium">{enquiry.enquiryDate}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition-colors">
                <MessageSquare className="w-4 h-4" /> WhatsApp
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                <Mail className="w-4 h-4" /> Email
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors">
                <Phone className="w-4 h-4" /> Call
              </button>
            </div>

            <hr className="border-slate-100" />

            {/* Trip Details */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Trip Details</h4>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{enquiry.destination}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Destination</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold">PKG</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-900">{enquiry.package}</p>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">{enquiry.packageType}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">Selected Package</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{enquiry.travelDate}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Planned Travel Date</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Users className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{enquiry.adults} Adults • {enquiry.children} Children</p>
                    <p className="text-xs text-slate-500 mt-0.5">Travelers</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <DollarSign className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{enquiry.budget}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Estimated Budget</p>
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Special Requests */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Special Requests</h4>
              <div className="bg-amber-50/50 rounded-lg p-4 text-sm text-slate-700 leading-relaxed border border-amber-100/50">
                {enquiry.specialRequests || "No special requests provided."}
              </div>
            </div>

            <div className="pb-8"></div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500">
            No enquiry selected.
          </div>
        )}

        {/* Footer Actions */}
        {enquiry && (
          <div className="border-t border-slate-100 p-4 bg-slate-50 flex items-center justify-between gap-3">
            <div className="relative group flex-1">
              <select 
                value={enquiry.status}
                onChange={(e) => onStatusChange(enquiry.id, e.target.value as EnquiryStatus)}
                className="w-full appearance-none px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:border-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer transition-all"
              >
                <option value="New">Status: New</option>
                <option value="Pending">Status: Pending</option>
                <option value="Confirmed">Status: Confirmed</option>
                <option value="Cancelled">Status: Cancelled</option>
                <option value="Completed">Status: Completed</option>
              </select>
            </div>
            
            {enquiry.status !== 'Confirmed' && (
              <button 
                onClick={() => onStatusChange(enquiry.id, 'Confirmed')}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4" /> Approve
              </button>
            )}

            <button 
              onClick={() => {
                onDelete(enquiry.id);
                onClose();
              }}
              className="p-2.5 bg-white border border-slate-200 hover:border-red-200 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors"
              title="Delete Enquiry"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
