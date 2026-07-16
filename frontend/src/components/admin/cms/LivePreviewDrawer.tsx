"use client";
import { X, Play } from "lucide-react";

interface LivePreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LivePreviewDrawer({ isOpen, onClose }: LivePreviewDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[600px] xl:w-[800px] bg-slate-100 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shadow-sm z-10 shrink-0">
          <div className="flex items-center gap-2 text-blue-600">
            <Play className="w-5 h-5 fill-current" />
            <h2 className="text-lg font-bold tracking-tight text-slate-900">Live Preview</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content (Mock Preview) */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          
          {/* Mock Dynamic Hero Preview (using Gallery Images) */}
          <div className="w-full aspect-[21/9] bg-slate-900 rounded-3xl mb-12 relative overflow-hidden flex flex-col items-center justify-center text-center p-8 text-white shadow-xl group">
            {/* The image here simulates the first image in the gallery that has showOnHomepage = true */}
            <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2070&q=80" alt="Hero" className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105" />
            
            <div className="relative z-10 space-y-4">
              <span className="text-xs font-bold tracking-widest uppercase bg-black/30 px-3 py-1 rounded-full backdrop-blur-md">DYNAMIC HERO (FROM GALLERY)</span>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Paris Sunset</h1>
            </div>

            {/* Slider Dots Mock */}
            <div className="absolute bottom-6 flex items-center gap-2 z-10">
              <div className="w-8 h-1.5 bg-white rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>
            </div>
          </div>

          {/* Mock Stats Preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { num: "10+", label: "Years Experience" },
              { num: "1500+", label: "Happy Travelers" },
              { num: "250+", label: "Destinations" },
              { num: "99%", label: "Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-[20px] p-6 text-center shadow-sm">
                <div className="text-3xl font-extrabold text-slate-900 mb-1">{stat.num}</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Mock CTA Preview */}
          <div className="w-full aspect-[4/1] bg-blue-600 rounded-3xl mb-12 relative overflow-hidden flex flex-col items-center justify-center text-center p-8 text-white shadow-xl">
             <div className="relative z-10 space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Ready for an Unforgettable Journey?</h2>
              <button className="px-6 py-3 bg-white text-slate-900 rounded-full font-bold text-sm mt-4 hover:scale-105 transition-transform shadow-sm">Start Planning</button>
            </div>
          </div>

          {/* Additional space for scrolling */}
          <div className="pb-32"></div>
        </div>
      </div>
    </>
  );
}
