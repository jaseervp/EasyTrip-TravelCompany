"use client";
import { X, Mail, Phone, MapPin, Calendar, Star, Check, Trash2, Send } from "lucide-react";
import { RatingStars } from "./RatingStars";
import { StatusBadge } from "./StatusBadge";

interface ReviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  review: any;
}

export function ReviewDrawer({ isOpen, onClose, review }: ReviewDrawerProps) {
  if (!isOpen || !review) return null;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      <div className={`fixed inset-y-0 right-0 w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Review Details</h2>
            <StatusBadge status={review.status} />
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Customer Profile */}
          <div className="flex items-start gap-4">
            <img src={review.avatar} alt={review.customer} className="w-14 h-14 rounded-full object-cover border border-slate-200 shadow-sm" />
            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">{review.customer}</h3>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Mail className="w-3.5 h-3.5" /> customer@example.com
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Phone className="w-3.5 h-3.5" /> +1 234 567 8900
              </div>
            </div>
          </div>

          {/* Trip Info */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2"><MapPin className="w-4 h-4" /> Destination</span>
              <span className="font-semibold text-slate-900">{review.destination}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2"><Star className="w-4 h-4" /> Package</span>
              <span className="font-semibold text-blue-600">{review.package}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2"><Calendar className="w-4 h-4" /> Travel Date</span>
              <span className="font-semibold text-slate-900">{review.date}</span>
            </div>
          </div>

          {/* The Review */}
          <div className="space-y-3">
            <RatingStars rating={review.rating} />
            <h4 className="text-lg font-bold text-slate-900">{review.title}</h4>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {review.comment}
              {/* Adding mock extra text to show un-truncated view */}
              <br/><br/>
              The itinerary was perfectly paced, giving us enough time to relax but also seeing all the major highlights. I highly recommend this package to anyone looking for a seamless travel experience!
            </p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 grid grid-cols-2 gap-3 mt-auto">
          {review.status === 'Pending' ? (
            <>
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl text-sm font-semibold transition-colors">
                <Check className="w-4 h-4" /> Approve
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 text-red-700 hover:bg-red-100 rounded-xl text-sm font-semibold transition-colors">
                <X className="w-4 h-4" /> Reject
              </button>
            </>
          ) : (
            <>
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-semibold transition-colors shadow-sm">
                Mark as Pending
              </button>
              <button className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm ${review.isFeatured ? 'bg-amber-100 text-amber-800 border-none' : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200'}`}>
                <Star className={`w-4 h-4 ${review.isFeatured ? 'fill-current' : ''}`} /> 
                {review.isFeatured ? 'Featured' : 'Feature'}
              </button>
            </>
          )}
          <button className="col-span-2 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-xl text-sm font-semibold transition-colors shadow-sm mt-2">
            <Trash2 className="w-4 h-4" /> Delete Review
          </button>
        </div>

      </div>
    </>
  );
}
