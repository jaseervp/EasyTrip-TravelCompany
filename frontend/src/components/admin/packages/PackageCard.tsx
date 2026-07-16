"use client";
import { GripVertical, MoreHorizontal, Eye, Edit2, Copy, Trash2, MapPin, Clock } from "lucide-react";

interface PackageCardProps {
  pkg: {
    id: number;
    title: string;
    destination: string;
    price: number;
    duration: string;
    description: string;
    category: string;
    featured: boolean;
    popular: boolean;
    status: string;
    image: string;
  };
  onView: () => void;
}

export function PackageCard({ pkg, onView }: PackageCardProps) {
  return (
    <div className="group bg-white rounded-[20px] border border-slate-200/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 p-4 flex flex-col sm:flex-row gap-6 items-center">
      {/* Drag Handle & Image */}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="text-slate-300 cursor-grab hover:text-slate-500 hidden sm:block">
          <GripVertical className="w-5 h-5" />
        </div>
        <div className="w-full sm:w-48 h-32 rounded-xl overflow-hidden shrink-0 relative bg-slate-100">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute top-2 left-2 flex gap-1 flex-col items-start">
            {pkg.featured && (
              <span className="bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide shadow-sm">
                Featured
              </span>
            )}
            {pkg.popular && (
              <span className="bg-pink-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide shadow-sm">
                Popular
              </span>
            )}
            {pkg.status === "Draft" && (
              <span className="bg-slate-800 text-white px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide shadow-sm">
                Draft
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-center min-w-0 w-full">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase">
            {pkg.category}
          </span>
          <div className="flex items-center text-slate-500 text-xs font-medium gap-1">
            <MapPin className="w-3 h-3" /> {pkg.destination}
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 truncate mb-1">{pkg.title}</h3>
        <p className="text-sm text-slate-500 line-clamp-1 mb-3">{pkg.description}</p>
        
        <div className="flex items-center gap-4">
          <div className="font-bold text-slate-900">₹{pkg.price.toLocaleString()}</div>
          <div className="w-1 h-1 rounded-full bg-slate-300"></div>
          <div className="flex items-center text-slate-500 text-xs font-medium gap-1.5">
            <Clock className="w-3.5 h-3.5" /> {pkg.duration}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
        <button 
          onClick={onView}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-semibold transition-colors"
        >
          <Eye className="w-4 h-4" /> <span className="sm:hidden">View</span>
        </button>
        <div className="flex gap-2">
          <button className="flex-1 sm:flex-none p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors flex justify-center items-center">
            <Edit2 className="w-4 h-4" />
          </button>
          <button className="flex-1 sm:flex-none p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors flex justify-center items-center">
            <Copy className="w-4 h-4" />
          </button>
          <button className="flex-1 sm:flex-none p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors flex justify-center items-center">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
