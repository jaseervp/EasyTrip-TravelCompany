import { Mail, Phone, MapPin, Users } from "lucide-react";
import { EnquiryData } from "./ViewEnquiryDrawer";
import { StatusBadge } from "./StatusBadge";
import { ActionMenu } from "./ActionMenu";

interface EnquiryRowProps {
  enquiry: EnquiryData;
  onView: (enquiry: EnquiryData) => void;
  onEdit: (enquiry: EnquiryData) => void;
  onApprove: (id: number) => void;
  onDelete: (id: number) => void;
}

export function EnquiryRow({ enquiry, onView, onEdit, onApprove, onDelete }: EnquiryRowProps) {
  return (
    <tr 
      onClick={() => onView(enquiry)}
      className="group hover:bg-[#F8FAFC] transition-all duration-150 cursor-pointer border-l-2 border-transparent hover:border-primary relative"
    >
      {/* Customer */}
      <td className="px-6 py-4 align-top">
        <div className="flex items-start gap-3">
          <img 
            src={enquiry.avatar} 
            alt={enquiry.customerName} 
            className="w-10 h-10 rounded-full object-cover shrink-0 mt-0.5" 
          />
          <div className="min-w-0">
            <h4 className="text-sm font-semibold text-slate-900 truncate">{enquiry.customerName}</h4>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
              <Mail className="w-3.5 h-3.5" /> 
              <span className="truncate">{enquiry.email}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
              <Phone className="w-3.5 h-3.5" /> 
              <span className="truncate">{enquiry.phone}</span>
            </div>
          </div>
        </div>
      </td>

      {/* Package */}
      <td className="px-6 py-4 align-top hidden md:table-cell">
        <p className="text-sm font-medium text-slate-900">{enquiry.package}</p>
        <span className="inline-block mt-1 text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
          {enquiry.packageType}
        </span>
      </td>

      {/* Destination */}
      <td className="px-6 py-4 align-top hidden lg:table-cell">
        <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
          <MapPin className="w-4 h-4 text-slate-400" />
          {enquiry.destination}
        </div>
      </td>

      {/* Dates */}
      <td className="px-6 py-4 align-top hidden lg:table-cell">
        <p className="text-sm font-medium text-slate-900">{enquiry.travelDate}</p>
      </td>

      {/* Enquiry Date */}
      <td className="px-6 py-4 align-top">
        <p className="text-sm text-slate-600">{enquiry.enquiryDate}</p>
      </td>

      {/* People */}
      <td className="px-6 py-4 align-top hidden xl:table-cell">
        <div className="flex flex-col gap-1 text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>{enquiry.adults} Adults</span>
          </div>
          {enquiry.children > 0 && (
            <div className="flex items-center gap-1.5 text-xs pl-5">
              <span>{enquiry.children} Child{enquiry.children > 1 ? 'ren' : ''}</span>
            </div>
          )}
        </div>
      </td>

      {/* Status */}
      <td className="px-6 py-4 align-top">
        <StatusBadge status={enquiry.status} />
      </td>

      {/* Actions */}
      <td className="px-6 py-4 align-top text-right">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <ActionMenu 
            onView={() => onView(enquiry)}
            onEdit={() => onEdit(enquiry)}
            onApprove={() => onApprove(enquiry.id)}
            onDelete={() => onDelete(enquiry.id)}
          />
        </div>
        {/* Mobile view action menu visible always */}
        <div className="lg:hidden flex justify-end mt-2 group-hover:hidden">
          <ActionMenu 
            onView={() => onView(enquiry)}
            onEdit={() => onEdit(enquiry)}
            onApprove={() => onApprove(enquiry.id)}
            onDelete={() => onDelete(enquiry.id)}
          />
        </div>
      </td>
    </tr>
  );
}
