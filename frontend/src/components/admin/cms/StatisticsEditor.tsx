"use client";
import { useState } from "react";
import { GripVertical, Trash2, Edit2, Plus, BarChart, ChevronDown, ChevronUp, Briefcase, Smile, Award, Map } from "lucide-react";

interface StatisticsEditorProps {
  isExpanded: boolean;
  onExpand: () => void;
}

export function StatisticsEditor({ isExpanded, onExpand }: StatisticsEditorProps) {
  const [stats, setStats] = useState([
    { id: "1", number: "10+", label: "Years Experience", icon: Briefcase },
    { id: "2", number: "500+", label: "Happy Travelers", icon: Smile },
    { id: "3", number: "120+", label: "Tour Packages", icon: Award },
    { id: "4", number: "50+", label: "Destinations", icon: Map },
  ]);

  return (
    <div id="statistics" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <BarChart className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Statistics</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">{stats.length} active cards</p>}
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
            <p className="text-sm text-slate-500">Manage visual statistic cards displayed on the homepage.</p>
            <button 
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
              disabled={stats.length >= 6}
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.id} className="relative group bg-slate-50 rounded-[20px] p-6 text-center border border-slate-200/50 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col items-center justify-center min-h-[140px]">
                
                {/* Hover Actions Menu */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-white rounded-md transition-colors">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                
                <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-1.5 text-slate-400 cursor-grab active:cursor-grabbing hover:bg-white rounded-md transition-colors">
                    <GripVertical className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="text-3xl font-extrabold text-slate-900 mb-1">{stat.number}</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
