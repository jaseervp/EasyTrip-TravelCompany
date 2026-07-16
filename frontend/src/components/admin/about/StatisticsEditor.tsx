"use client";
import { GripVertical, Plus, Trash2, Users, Map, Globe, Award, Heart, ChevronDown, ChevronUp, BarChart } from "lucide-react";

interface StatisticsEditorProps {
  data: any;
  onChange: (key: string, value: any) => void;
  isExpanded: boolean;
  onExpand: () => void;
}

const AVAILABLE_ICONS = [
  { id: "users", component: Users },
  { id: "map", component: Map },
  { id: "globe", component: Globe },
  { id: "award", component: Award },
  { id: "heart", component: Heart },
];

export function StatisticsEditor({ data, onChange, isExpanded, onExpand }: StatisticsEditorProps) {
  const stats = data.stats || [];

  const handleAdd = () => {
    if (stats.length >= 6) return;
    onChange("stats", [...stats, { id: Date.now(), icon: "users", number: "", label: "" }]);
  };

  const handleRemove = (id: number) => {
    onChange("stats", stats.filter((v: any) => v.id !== id));
  };

  const handleChange = (id: number, field: string, val: string) => {
    onChange("stats", stats.map((v: any) => v.id === id ? { ...v, [field]: val } : v));
  };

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
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">{stats.length} active stats</p>}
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
            <p className="text-sm text-slate-500">Manage visual statistic cards displayed on the About page.</p>
            <button 
              onClick={handleAdd}
              disabled={stats.length >= 6}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>

          <div className="space-y-4">
            {stats.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-sm border-2 border-dashed border-slate-100 rounded-xl">
                No statistics added yet.
              </div>
            ) : (
              stats.map((v: any) => (
                <div key={v.id} className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-200 rounded-[20px] group hover:border-slate-300 transition-colors">
                  <button className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing">
                    <GripVertical className="w-5 h-5" />
                  </button>
                  
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-500 mb-1">Icon</label>
                      <select 
                        value={v.icon}
                        onChange={(e) => handleChange(v.id, "icon", e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      >
                        {AVAILABLE_ICONS.map(icon => (
                          <option key={icon.id} value={icon.id}>{icon.id}</option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-4">
                      <label className="block text-xs font-semibold text-slate-500 mb-1">Number</label>
                      <input 
                        type="text" 
                        value={v.number}
                        onChange={(e) => handleChange(v.id, "number", e.target.value)}
                        placeholder="e.g. 10+"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-serif font-bold focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div className="md:col-span-6">
                      <label className="block text-xs font-semibold text-slate-500 mb-1">Label</label>
                      <input 
                        type="text" 
                        value={v.label}
                        onChange={(e) => handleChange(v.id, "label", e.target.value)}
                        placeholder="e.g. Years Experience"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={() => handleRemove(v.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
