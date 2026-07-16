"use client";
import { X, MapPin, Clock, Star, CheckCircle2, Map } from "lucide-react";

interface PackageDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pkg: any;
}

export function PackageDrawer({ isOpen, onClose, pkg }: PackageDrawerProps) {
  if (!isOpen || !pkg) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-[600px] bg-white shadow-2xl z-50 flex flex-col transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Package Details</h2>
            <p className="text-sm text-slate-500">Previewing selected package data.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Gallery Mock */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Cover Image</h3>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/60 shadow-sm relative">
              <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-amber-400 text-amber-950 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-current" /> {pkg.featured ? "Featured Package" : "Standard Package"}
              </div>
            </div>
          </div>

          {/* Basic Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
                {pkg.category}
              </span>
              <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
                {pkg.status}
              </span>
            </div>
            
            <h1 className="text-2xl font-extrabold text-slate-900">{pkg.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                <MapPin className="w-4 h-4 text-slate-400" /> {pkg.destination}
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                <Clock className="w-4 h-4 text-slate-400" /> {pkg.duration}
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-slate-900 font-bold">
                ₹{pkg.price.toLocaleString()}
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
              {pkg.description}
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Included Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {["Hotel Included", "Airport Pickup", "Breakfast Included", "Tour Guide"].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Itinerary */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Itinerary Preview</h3>
            <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[19px] before:w-px before:bg-slate-200">
              {[1, 2, 3].map((day) => (
                <div key={day} className="relative flex gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-white border-2 border-indigo-100 flex items-center justify-center relative z-10 shadow-sm text-indigo-600">
                    <Map className="w-4 h-4" />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-sm font-bold text-slate-900">Day {day} - Activity Overview</h4>
                    <p className="text-xs text-slate-500 mt-1">Brief description of the day's events will be displayed here in full.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 rounded-bl-3xl">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-all shadow-sm"
          >
            Close
          </button>
          <button className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-sm">
            Edit Package
          </button>
        </div>

      </div>
    </>
  );
}
