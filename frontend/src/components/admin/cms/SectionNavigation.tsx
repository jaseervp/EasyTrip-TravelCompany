"use client";

import { BarChart, ImageIcon, ShieldCheck, Megaphone } from "lucide-react";

const SECTIONS = [
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "statistics", label: "Statistics", icon: BarChart },
  { id: "why-choose-us", label: "Why Choose Us", icon: ShieldCheck },
  { id: "cta", label: "CTA Banner", icon: Megaphone },
];

interface SectionNavigationProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
}

export function SectionNavigation({ activeSection, setActiveSection }: SectionNavigationProps) {
  
  const handleSelect = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-24 space-y-1 bg-white p-4 rounded-[24px] border border-slate-200 shadow-sm">
        <div className="px-3 py-2 text-[12px] font-bold tracking-wider text-slate-400 uppercase mb-2">
          Sections
        </div>
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => handleSelect(section.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive 
                  ? "bg-slate-900 text-white shadow-sm" 
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
              {section.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
