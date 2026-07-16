"use client";
import { useState } from "react";
import { Plus, X, Globe, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface Country {
  id: string;
  name: string;
  code: string;
  destinationCount: number;
}

interface CountryManagementProps {
  countries: Country[];
  onAddCountry: (name: string) => void;
  onRemoveCountry: (id: string) => void;
  isExpanded: boolean;
  onExpand: () => void;
}

export function CountryManagement({ countries, onAddCountry, onRemoveCountry, isExpanded, onExpand }: CountryManagementProps) {
  const [newCountry, setNewCountry] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCountry.trim()) {
      onAddCountry(newCountry.trim());
      setNewCountry("");
    }
  };

  return (
    <div id="country" className="bg-white rounded-[24px] shadow-sm border border-slate-200 overflow-hidden scroll-mt-28 transition-all duration-300">
      
      {/* Accordion Header */}
      <div 
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={onExpand}
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-xl ${isExpanded ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">Manage Countries</h2>
            {!isExpanded && <p className="text-xs text-slate-500 mt-0.5">{countries.length} active countries</p>}
          </div>
        </div>
        <div>
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-6">Create countries that can be selected while adding destinations.</p>

      {/* Add Form */}
      <form onSubmit={handleAdd} className="flex gap-4 mb-8 max-w-lg">
        <div className="relative flex-1">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            value={newCountry}
            onChange={(e) => setNewCountry(e.target.value)}
            placeholder="Enter Country Name (e.g. Japan)"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none transition-all"
          />
        </div>
        <button 
          type="submit"
          disabled={!newCountry.trim()}
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Add Country
        </button>
      </form>

      {/* Country List */}
      <div>
        <label className="block text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">
          Active Countries ({countries.length})
        </label>
        
        {countries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed text-center">
            <Globe className="w-10 h-10 text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-500">No countries created yet.</p>
            <p className="text-xs text-slate-400 mt-1">Add a country above to get started.</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <AnimatePresence>
              {countries.map((country) => (
                <motion.div 
                  key={country.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-2 bg-slate-50 border border-slate-200 pl-4 pr-1 py-1.5 rounded-full group hover:border-slate-300 hover:bg-white transition-all shadow-sm hover:shadow"
                >
                  <span className="text-sm font-semibold text-slate-800">{country.name}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-600 rounded-full">
                    {country.destinationCount}
                  </span>
                  
                  <div className="w-px h-4 bg-slate-200 mx-1"></div>
                  
                  <button 
                    onClick={() => onRemoveCountry(country.id)}
                    className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove Country"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
      </div>
      )}
    </div>
  );
}
