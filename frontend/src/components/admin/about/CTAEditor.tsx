"use client";
import { Upload, X, Image as ImageIcon, ChevronDown, ChevronUp, Megaphone } from "lucide-react";

interface CTAEditorProps {
  data: any;
  onChange: (key: string, value: any) => void;
  isExpanded: boolean;
  onExpand: () => void;
}

export function CTAEditor({ data, onChange, isExpanded, onExpand }: CTAEditorProps) {
  return (
    <div id="cta" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">CTA Image</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">Bottom call-to-action background image</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">Manage the background image for the Call to Action section.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {data.ctaImage ? (
              <div className="relative w-full aspect-[2/1] rounded-xl overflow-hidden border border-slate-200 group">
                <img src={data.ctaImage} alt="CTA Bg" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button className="px-4 py-2 bg-white text-slate-900 text-xs font-bold rounded-lg shadow-sm hover:scale-105 transition-transform flex items-center gap-2">
                    <Upload className="w-3.5 h-3.5" /> Replace
                  </button>
                  <button 
                    onClick={() => onChange("ctaImage", "")}
                    className="w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center hover:scale-105 transition-transform shadow-sm"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button className="w-full aspect-[2/1] border-2 border-dashed border-slate-200 rounded-[20px] bg-slate-50 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-100 hover:border-slate-300 transition-colors">
                <ImageIcon className="w-8 h-8 mb-2 text-slate-400" />
                <span className="text-sm font-medium">Click to upload background</span>
              </button>
            )}
            
            <div className="bg-slate-50 p-6 rounded-[20px] border border-slate-200">
              <label className="block text-sm font-semibold text-slate-700 mb-4">Overlay Opacity</label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={data.ctaOpacity || 0}
                  onChange={(e) => onChange("ctaOpacity", Number(e.target.value))}
                  className="w-full accent-slate-900"
                />
                <span className="text-sm font-bold text-slate-900 w-12">{data.ctaOpacity || 0}%</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">Adjust darkness over the background image to ensure text is readable.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
