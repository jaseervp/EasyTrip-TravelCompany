"use client";
import { Star, Calendar } from "lucide-react";

interface DestinationCardProps {
  destination: any;
  onViewDetails?: (dest: any) => void;
}

export function DestinationCard({ destination, onViewDetails }: DestinationCardProps) {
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
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-slate-900 line-clamp-1 group-hover:text-primary transition-colors font-serif">
            {destination.title}
          </h3>
          <div className="flex items-center gap-1 text-sm font-semibold text-slate-900 shrink-0 bg-slate-50 px-2 py-1 rounded-md">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
            {destination.rating}
          </div>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1 leading-relaxed">
          {destination.description}
        </p>

        {/* Best Time */}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
          <Calendar className="w-4 h-4 text-slate-400" />
          Best Time to Visit: <span className="font-bold text-slate-900">{destination.bestTime}</span>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 mt-auto">
          <button 
            onClick={() => onViewDetails && onViewDetails(destination)}
            className="w-full text-center block px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-900 text-sm font-bold rounded-xl transition-colors"
          >
            View Details
          </button>
        </div>
      </div>

    </div>
  );
}
