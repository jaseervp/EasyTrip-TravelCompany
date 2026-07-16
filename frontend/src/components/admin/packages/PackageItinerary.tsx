"use client";
import { useState } from "react";
import { Map, Plus, Trash2, GripVertical, ChevronDown, ChevronUp } from "lucide-react";

export function PackageItinerary() {
  const [days, setDays] = useState([
    { id: "1", title: "Arrival & Welcome", description: "Arrive at the destination and transfer to your luxury hotel. Evening at leisure.", isExpanded: true },
    { id: "2", title: "City Tour & Sightseeing", description: "Full day guided tour of the city's main attractions including museum visits.", isExpanded: false },
  ]);

  const addDay = () => {
    setDays([...days, { 
      id: Date.now().toString(), 
      title: "", 
      description: "",
      isExpanded: true
    }]);
  };

  const removeDay = (id: string) => {
    setDays(days.filter(d => d.id !== id));
  };

  const updateDay = (id: string, field: 'title' | 'description', value: string) => {
    setDays(days.map(d => d.id === id ? { ...d, [field]: value } : d));
  };

  const toggleExpand = (id: string) => {
    setDays(days.map(d => d.id === id ? { ...d, isExpanded: !d.isExpanded } : d));
  };

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 p-8 space-y-6 mt-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Map className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Itinerary</h2>
            <p className="text-sm text-slate-500">Day by day travel schedule.</p>
          </div>
        </div>
        <button 
          onClick={addDay}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Day
        </button>
      </div>

      <div className="space-y-4">
        {days.map((day, index) => (
          <div key={day.id} className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-all">
            {/* Header / Collapse Toggle */}
            <div className="flex items-center justify-between p-4 bg-white border-b border-slate-100 group">
              <div className="flex items-center gap-4 flex-1">
                <div className="p-1 text-slate-300 cursor-grab hover:text-slate-500 transition-colors">
                  <GripVertical className="w-5 h-5" />
                </div>
                <div className="w-16 text-sm font-bold text-slate-400 uppercase tracking-wider">
                  Day {index + 1}
                </div>
                <input 
                  type="text" 
                  value={day.title}
                  onChange={(e) => updateDay(day.id, 'title', e.target.value)}
                  placeholder="e.g. Arrival & Welcome"
                  className="flex-1 bg-transparent outline-none text-sm font-semibold text-slate-900 placeholder:text-slate-400 placeholder:font-normal"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => removeDay(day.id)}
                  className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => toggleExpand(day.id)}
                  className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  {day.isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Expanded Content */}
            {day.isExpanded && (
              <div className="p-4 pl-[88px]">
                <textarea 
                  value={day.description}
                  onChange={(e) => updateDay(day.id, 'description', e.target.value)}
                  placeholder="Describe the day's activities..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm resize-none bg-white"
                />
              </div>
            )}
          </div>
        ))}

        {days.length === 0 && (
          <div className="text-center py-6 text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            No itinerary added yet. Click "Add Day" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
