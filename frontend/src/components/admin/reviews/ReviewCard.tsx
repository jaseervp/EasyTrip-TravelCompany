"use client";
import { RatingStars } from "./RatingStars";
import { StatusBadge } from "./StatusBadge";
import { Check, X, Star, MessageCircle, Eye, Trash2 } from "lucide-react";

interface ReviewCardProps {
  review: any;
  onView: () => void;
}

export function ReviewCard({ review, onView }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 p-6 flex flex-col xl:flex-row gap-6">
      
      {/* Left: Customer & Context */}
      <div className="flex gap-4 xl:w-72 shrink-0">
        <img 
          src={review.avatar} 
          alt={review.customer} 
          className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-sm shrink-0" 
        />
        <div>
          <h3 className="font-bold text-slate-900">{review.customer}</h3>
          <div className="text-xs font-medium text-slate-500 mb-2">{review.country}</div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md inline-block w-fit uppercase tracking-wide">
              {review.package}
            </span>
            <div className="text-xs text-slate-400 font-medium">Visited: {review.destination}</div>
            <div className="text-xs text-slate-400">{review.date}</div>
          </div>
        </div>
      </div>

      {/* Center: Review Content */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="mb-2">
          <RatingStars rating={review.rating} />
        </div>
        <h4 className="text-sm font-bold text-slate-900 mb-1">{review.title}</h4>
        <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed mb-3">
          "{review.comment}"
        </p>
        
        <button onClick={onView} className="text-sm font-semibold text-blue-600 hover:text-blue-700 w-fit transition-colors">
          Read Full Review &rarr;
        </button>
      </div>

      {/* Right: Actions */}
      <div className="xl:w-48 shrink-0 flex flex-row xl:flex-col justify-between items-end gap-4 border-t xl:border-t-0 xl:border-l border-slate-100 pt-4 xl:pt-0 xl:pl-6">
        <div className="w-full flex justify-between xl:justify-end items-center xl:items-start gap-2">
          <StatusBadge status={review.status} />
        </div>
        
        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          {review.status === 'Pending' && (
            <>
              <button className="p-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors tooltip" title="Approve">
                <Check className="w-4 h-4" />
              </button>
              <button className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors tooltip" title="Reject">
                <X className="w-4 h-4" />
              </button>
            </>
          )}
          <button className={`p-2 rounded-xl transition-colors tooltip ${review.isFeatured ? 'text-amber-500 bg-amber-50 hover:bg-amber-100' : 'text-slate-400 bg-slate-50 hover:bg-slate-100 hover:text-amber-500'}`} title="Toggle Feature">
            <Star className={`w-4 h-4 ${review.isFeatured ? 'fill-current' : ''}`} />
          </button>
          <button onClick={onView} className="p-2 text-slate-400 bg-slate-50 hover:bg-slate-100 hover:text-slate-700 rounded-xl transition-colors tooltip" title="View">
            <Eye className="w-4 h-4" />
          </button>
          <button className="p-2 text-slate-400 bg-slate-50 hover:bg-red-50 hover:text-red-500 rounded-xl transition-colors tooltip" title="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
