"use client";
import { useState } from "react";
import { ListChecks, Plus, Trash2, GripVertical, CheckCircle2 } from "lucide-react";

export function PackageFeatures() {
  const [features, setFeatures] = useState([
    { id: "1", text: "Hotel Included" },
    { id: "2", text: "Airport Pickup" },
    { id: "3", text: "Breakfast Included" },
  ]);

  const addFeature = () => {
    setFeatures([...features, { id: Date.now().toString(), text: "" }]);
  };

  const removeFeature = (id: string) => {
    setFeatures(features.filter(f => f.id !== id));
  };

  const updateFeature = (id: string, text: string) => {
    setFeatures(features.map(f => f.id === id ? { ...f, text } : f));
  };

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 p-8 space-y-6 mt-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
            <ListChecks className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Package Features</h2>
            <p className="text-sm text-slate-500">Key highlights and inclusions.</p>
          </div>
        </div>
        <button 
          onClick={addFeature}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Feature
        </button>
      </div>

      <div className="space-y-3">
        {features.map((feature) => (
          <div key={feature.id} className="flex items-center gap-3 group">
            <div className="p-2 text-slate-400 cursor-grab hover:text-slate-600 transition-colors">
              <GripVertical className="w-5 h-5" />
            </div>
            <div className="relative flex-1">
              <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
              <input 
                type="text" 
                value={feature.text}
                onChange={(e) => updateFeature(feature.id, e.target.value)}
                placeholder="e.g. Free Cancellation"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm"
              />
            </div>
            <button 
              onClick={() => removeFeature(feature.id)}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}

        {features.length === 0 && (
          <div className="text-center py-6 text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            No features added yet. Click "Add Feature" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
