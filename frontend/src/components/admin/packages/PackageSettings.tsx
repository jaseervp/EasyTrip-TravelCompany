"use client";
import { useState } from "react";
import { Settings2, Check, X } from "lucide-react";

export function PackageSettings() {
  const [settings, setSettings] = useState({
    featured: true,
    popular: false,
    active: true,
    homepage: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const Switch = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
    <button 
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${checked ? 'bg-blue-600' : 'bg-slate-200'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 p-8 space-y-6 mt-6">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
          <Settings2 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Package Settings</h2>
          <p className="text-sm text-slate-500">Visibility and display options.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200/60">
          <div>
            <div className="text-sm font-bold text-slate-900">Featured Package</div>
            <div className="text-xs text-slate-500 mt-0.5">Show in featured sliders.</div>
          </div>
          <Switch checked={settings.featured} onChange={() => toggleSetting('featured')} />
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200/60">
          <div>
            <div className="text-sm font-bold text-slate-900">Popular Package</div>
            <div className="text-xs text-slate-500 mt-0.5">Add 'Popular' badge.</div>
          </div>
          <Switch checked={settings.popular} onChange={() => toggleSetting('popular')} />
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200/60">
          <div>
            <div className="text-sm font-bold text-slate-900">Active Status</div>
            <div className="text-xs text-slate-500 mt-0.5">Package is bookable.</div>
          </div>
          <Switch checked={settings.active} onChange={() => toggleSetting('active')} />
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200/60">
          <div>
            <div className="text-sm font-bold text-slate-900">Homepage Display</div>
            <div className="text-xs text-slate-500 mt-0.5">Show on the main homepage.</div>
          </div>
          <Switch checked={settings.homepage} onChange={() => toggleSetting('homepage')} />
        </div>

      </div>
    </div>
  );
}
