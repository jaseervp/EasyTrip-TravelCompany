"use client";
import { X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DestinationPreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DestinationPreviewDrawer({ isOpen, onClose }: DestinationPreviewDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-4xl bg-[#F8FAFC] shadow-2xl z-[110] overflow-y-auto flex flex-col border-l border-slate-200"
          >
            
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200 p-4 px-6 flex items-center justify-between z-20 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="font-bold text-slate-900 text-sm">Destination Preview</h3>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" /> Open Full
                </button>
                <button 
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Simulated Live Preview Content */}
            <div className="flex-1 bg-white pb-20">
              <div className="w-full h-[400px] relative">
                <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop" alt="Cover" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6 text-center">
                  <span className="uppercase tracking-widest text-sm font-bold mb-2">Japan</span>
                  <h1 className="text-5xl font-serif font-bold mb-4 drop-shadow-md">Tokyo Explorer</h1>
                  <p className="max-w-2xl text-lg opacity-90 drop-shadow-sm">Experience the best of Japan with carefully curated itineraries and expert local guides.</p>
                </div>
              </div>

              <div className="max-w-3xl mx-auto px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Best Time</div>
                    <div className="font-semibold text-slate-900">Mar-May</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Currency</div>
                    <div className="font-semibold text-slate-900">JPY</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Language</div>
                    <div className="font-semibold text-slate-900">Japanese</div>
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Key Highlights</h3>
                <div className="flex flex-wrap gap-2 mb-12">
                  {["Mount Fuji", "Tokyo", "Cherry Blossoms", "Sushi", "Anime Culture"].map(h => (
                    <span key={h} className="px-4 py-2 bg-blue-50 text-blue-700 font-semibold rounded-full text-sm">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Things To Do</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Explore ancient temples, wander through neon-lit streets, and savor world-class cuisine. From the bustling crossings of Shibuya to the serene gardens of Kyoto, Japan offers an unforgettable contrast of traditions and modernity.
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
