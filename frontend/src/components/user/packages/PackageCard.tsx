"use client";
import { Star, Clock, Calendar, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface PackageCardProps {
  destination: any; // We'll reuse the same mock data structure for now
}

export function PackageCard({ destination }: PackageCardProps) {
  return (
    <div className="group bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col h-full">
      
      {/* Cover Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img 
          src={destination.image} 
          alt={destination.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Country Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-900 shadow-sm flex items-center gap-2">
          <span className="w-4 h-4 rounded-full overflow-hidden block">
             <img src={`https://flagcdn.com/w20/${destination.countryCode?.toLowerCase() || 'jp'}.png`} alt={destination.country} className="w-full h-full object-cover" />
          </span>
          {destination.country}
        </div>

        {/* Floating Heart / Save (Optional) */}
        <button className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-sm z-10">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-900 line-clamp-1 group-hover:text-primary transition-colors font-serif">
            {destination.title}
          </h3>
          <div className="flex items-center gap-1 text-sm font-semibold text-slate-900 shrink-0 bg-slate-50 px-2 py-1 rounded-md">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
            {destination.rating}
            <span className="text-slate-400 text-xs font-normal">({destination.reviewCount || 120})</span>
          </div>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
          {destination.description}
        </p>

        {/* Quick Stats */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {destination.duration || "7 Days"}
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-300" />
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {destination.bestTime || "All Year"}
          </div>
        </div>

        {/* Highlights Chips */}
        {destination.highlights && (
          <div className="flex flex-wrap gap-2 mb-6">
            {destination.highlights.slice(0, 3).map((highlight: string, idx: number) => (
              <span key={idx} className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-white border border-slate-200 px-2 py-1 rounded-md flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" /> {highlight}
              </span>
            ))}
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
          <div>
            <span className="text-xs font-medium text-slate-500 block mb-0.5">Starting from</span>
            <span className="text-lg font-bold text-slate-900">${destination.price || 1499}</span>
          </div>
          <div className="flex gap-2">
            <Link href={`/destinations/${destination.slug || 'japan'}`} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold rounded-lg transition-colors">
              View Details
            </Link>
            <button className="px-4 py-2 bg-primary hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm">
              Book Now
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
