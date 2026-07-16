"use client";
import { useState } from "react";
import { Megaphone, ChevronDown, ChevronUp, Image as ImageIcon, Trash2, Edit3 } from "lucide-react";

interface CTAEditorProps {
  isExpanded: boolean;
  onExpand: () => void;
}

export function CTAEditor({ isExpanded, onExpand }: CTAEditorProps) {
  const [data, setData] = useState({
    heading: "Ready for an Unforgettable Journey?",
    description: "Book your dream vacation today and get exclusive early bird discounts on premium packages.",
    buttonText: "Start Planning",
    buttonLink: "/contact",
    bgImage: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=2000&q=80",
  });

  return (
    <div id="cta" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">CTA Banner</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">Bottom call-to-action banner</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">Visually edit the Call To Action banner below. Click elements to edit.</p>
          
          <div className="relative w-full aspect-[21/9] md:aspect-[32/9] rounded-[20px] overflow-hidden group border border-slate-200">
            {/* Background Image */}
            <img 
              src={data.bgImage} 
              alt="CTA Background" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-slate-900/60 transition-colors group-hover:bg-slate-900/70"></div>

            {/* Visual Editor Overlay Actions */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 z-20">
              <button className="flex items-center gap-2 px-3 py-2 bg-white/90 hover:bg-white text-slate-700 rounded-lg text-xs font-semibold backdrop-blur-sm shadow-sm transition-colors">
                <ImageIcon className="w-3.5 h-3.5" /> Replace Image
              </button>
              <button className="p-2 bg-white/90 hover:bg-red-50 hover:text-red-600 text-slate-700 rounded-lg backdrop-blur-sm shadow-sm transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Content (Inline Editable Mocks) */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-8 text-white space-y-6">
              
              <div className="relative group/edit max-w-2xl w-full">
                <input 
                  type="text" 
                  value={data.heading} 
                  onChange={(e) => setData({...data, heading: e.target.value})}
                  className="w-full text-center text-3xl md:text-4xl font-extrabold tracking-tight bg-transparent border border-transparent hover:border-white/30 focus:border-white/50 focus:bg-black/20 rounded-lg p-2 outline-none transition-all"
                />
                <Edit3 className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 opacity-0 group-hover/edit:opacity-100 transition-opacity pointer-events-none" />
              </div>

              <div className="relative group/edit max-w-xl w-full">
                <textarea 
                  value={data.description} 
                  onChange={(e) => setData({...data, description: e.target.value})}
                  className="w-full text-center text-sm md:text-base text-slate-200 bg-transparent border border-transparent hover:border-white/30 focus:border-white/50 focus:bg-black/20 rounded-lg p-2 outline-none transition-all resize-none overflow-hidden h-[60px]"
                />
                <Edit3 className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 opacity-0 group-hover/edit:opacity-100 transition-opacity pointer-events-none" />
              </div>

              <div className="relative group/edit inline-block">
                <input 
                  type="text" 
                  value={data.buttonText} 
                  onChange={(e) => setData({...data, buttonText: e.target.value})}
                  className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-900 rounded-full font-bold text-sm text-center border-none outline-none focus:ring-4 focus:ring-white/20 transition-all min-w-[160px] cursor-text"
                />
              </div>

            </div>
          </div>

        </div>
      )}
    </div>
  );
}
