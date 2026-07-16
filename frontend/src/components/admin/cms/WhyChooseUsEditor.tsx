"use client";
import { useState } from "react";
import { GripVertical, Trash2, Edit2, Plus, ShieldCheck, ChevronDown, ChevronUp, Clock, Star } from "lucide-react";

interface WhyChooseUsEditorProps {
  isExpanded: boolean;
  onExpand: () => void;
}

export function WhyChooseUsEditor({ isExpanded, onExpand }: WhyChooseUsEditorProps) {
  const [features, setFeatures] = useState([
    { id: "1", title: "Premium Packages", description: "Curated experiences that ensure luxury and comfort.", icon: Star },
    { id: "2", title: "24/7 Support", description: "Our team is always available to help you anywhere in the world.", icon: Clock },
    { id: "3", title: "Best Price", description: "We match any verified price for identical travel packages.", icon: ShieldCheck },
  ]);

  return (
    <div id="why-choose-us" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Why Choose Us</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">{features.length} feature cards</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-slate-500">Manage visual feature cards displayed on the homepage.</p>
            <button 
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
              disabled={features.length >= 6}
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => (
              <div key={feature.id} className="relative group bg-slate-50 rounded-[20px] p-6 text-left border border-slate-200/50 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col items-start min-h-[160px]">
                
                {/* Hover Actions Menu */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-white/80 backdrop-blur-sm rounded-lg p-0.5 shadow-sm border border-slate-100">
                  <div className="p-1.5 text-slate-400 cursor-grab active:cursor-grabbing hover:bg-slate-50 rounded-md transition-colors">
                    <GripVertical className="w-3.5 h-3.5" />
                  </div>
                  <div className="w-px h-4 bg-slate-200 my-auto"></div>
                  <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-md transition-colors">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-xs font-medium text-slate-500 leading-relaxed line-clamp-3">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
