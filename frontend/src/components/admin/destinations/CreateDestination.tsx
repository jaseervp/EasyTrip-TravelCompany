"use client";
import { useState } from "react";
import { Upload, X, MapPin, AlignLeft, Calendar, DollarSign, Globe2, Sun, FileText, Plus, GripVertical, ChevronDown, ChevronUp, PlusCircle } from "lucide-react";
import { Country } from "./CountryManagement";

interface CreateDestinationProps {
  countries: Country[];
  isExpanded: boolean;
  onExpand: () => void;
}

const DEFAULT_QUICK_INFO = [
  { id: "bestTime", label: "Best Time to Visit", icon: Calendar, value: "" },
  { id: "language", label: "Language", icon: Globe2, value: "" },
  { id: "currency", label: "Currency", icon: DollarSign, value: "" },
  { id: "timezone", label: "Time Zone", icon: Globe2, value: "" },
  { id: "climate", label: "Climate", icon: Sun, value: "" },
  { id: "visa", label: "Visa Information", icon: FileText, value: "" },
];

const DEFAULT_TRAVEL_INFO = [
  { id: "thingsToDo", title: "Things To Do", content: "" },
  { id: "transport", title: "Transportation", content: "" },
  { id: "food", title: "Food & Cuisine", content: "" },
  { id: "shopping", title: "Shopping", content: "" },
  { id: "tips", title: "Travel Tips", content: "" },
  { id: "safety", title: "Safety Information", content: "" },
];

export function CreateDestination({ countries, isExpanded, onExpand }: CreateDestinationProps) {
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [richDesc, setRichDesc] = useState("");
  const [image, setImage] = useState("");
  
  const [quickInfo, setQuickInfo] = useState(DEFAULT_QUICK_INFO);
  
  const [highlights, setHighlights] = useState<{id: number, text: string}[]>([]);
  const [newHighlight, setNewHighlight] = useState("");

  const [travelInfo, setTravelInfo] = useState(DEFAULT_TRAVEL_INFO);
  const [activeTravelAccordion, setActiveTravelAccordion] = useState<string | null>("thingsToDo");

  const handleAddHighlight = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newHighlight.trim()) {
      e.preventDefault();
      if (highlights.length >= 10) return;
      setHighlights([...highlights, { id: Date.now(), text: newHighlight.trim() }]);
      setNewHighlight("");
    }
  };

  const removeHighlight = (id: number) => {
    setHighlights(highlights.filter(h => h.id !== id));
  };

  const updateQuickInfo = (id: string, value: string) => {
    setQuickInfo(quickInfo.map(q => q.id === id ? { ...q, value } : q));
  };

  const updateTravelInfo = (id: string, content: string) => {
    setTravelInfo(travelInfo.map(t => t.id === id ? { ...t, content } : t));
  };

  return (
    <div id="create" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Create Destination</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">Add a new destination</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">Add destination information and media.</p>

      <div className="space-y-12">
        
        {/* ROW 1: Name & Country */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Destination Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="E.g. Tokyo"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Country</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={countryId}
                onChange={(e) => setCountryId(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>Select Country</option>
                {countries.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* ROW 2: Descriptions */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Short Description</label>
            <input 
              type="text" 
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              placeholder="A brief summary for the destination card..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <AlignLeft className="w-4 h-4 text-slate-400" /> Rich Description
            </label>
            <textarea 
              rows={5}
              value={richDesc}
              onChange={(e) => setRichDesc(e.target.value)}
              placeholder="Detailed description of the destination..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all resize-y"
            />
          </div>
        </div>

        {/* ROW 3: Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Destination Cover Image</label>
          {image ? (
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden border border-slate-200 group">
              <img src={image} alt="Cover" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button className="px-4 py-2 bg-white text-slate-900 text-xs font-bold rounded-lg shadow-sm hover:scale-105 transition-transform">
                  Replace Image
                </button>
                <button 
                  onClick={() => setImage("")}
                  className="w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div 
              className="w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 transition-colors flex flex-col items-center justify-center cursor-pointer"
              onClick={() => setImage("https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop")}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                <Upload className="w-5 h-5 text-slate-500" />
              </div>
              <p className="text-sm font-bold text-slate-700">Click or drag image to upload</p>
              <p className="text-xs text-slate-400 mt-1">Recommended size: 1920x1080 (16:9)</p>
            </div>
          )}
        </div>

        {/* ROW 4: Quick Information */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-4">Quick Information</label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickInfo.map((info) => (
              <div key={info.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink-0">
                  <info.icon className="w-5 h-5 text-slate-500" />
                </div>
                <div className="flex-1">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">{info.label}</label>
                  <input 
                    type="text" 
                    value={info.value}
                    onChange={(e) => updateQuickInfo(info.id, e.target.value)}
                    placeholder="Enter details..."
                    className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 5: Key Highlights */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-semibold text-slate-700">Key Highlights</label>
            <span className="text-xs font-semibold text-slate-400">{highlights.length}/10 max</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 min-h-[100px]">
            <div className="flex flex-wrap gap-2 mb-3">
              {highlights.map(h => (
                <div key={h.id} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm group">
                  <GripVertical className="w-3.5 h-3.5 text-slate-300 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity" />
                  {h.text}
                  <button onClick={() => removeHighlight(h.id)} className="text-slate-400 hover:text-red-500 transition-colors ml-1">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            {highlights.length < 10 && (
              <div className="relative max-w-xs">
                <input 
                  type="text" 
                  value={newHighlight}
                  onChange={(e) => setNewHighlight(e.target.value)}
                  onKeyDown={handleAddHighlight}
                  placeholder="Type highlight and press Enter..."
                  className="w-full px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:border-slate-900 outline-none transition-colors"
                />
              </div>
            )}
          </div>
        </div>

        {/* ROW 6: Travel Information (Accordion) */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-4">Travel Information</label>
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
            {travelInfo.map((section, idx) => {
              const isOpen = activeTravelAccordion === section.id;
              return (
                <div key={section.id} className={`${idx !== travelInfo.length - 1 ? "border-b border-slate-100" : ""}`}>
                  <button 
                    onClick={() => setActiveTravelAccordion(isOpen ? null : section.id)}
                    className={`w-full flex items-center justify-between px-6 py-4 text-left transition-colors ${isOpen ? 'bg-slate-50' : 'hover:bg-slate-50'}`}
                  >
                    <span className="font-semibold text-slate-900 text-sm">{section.title}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>
                  {isOpen && (
                    <div className="p-6 pt-0 bg-slate-50">
                      <textarea 
                        rows={4}
                        value={section.content}
                        onChange={(e) => updateTravelInfo(section.id, e.target.value)}
                        placeholder={`Enter details about ${section.title.toLowerCase()}...`}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:border-slate-900 outline-none transition-colors resize-y"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      </div>
      )}
    </div>
  );
}
