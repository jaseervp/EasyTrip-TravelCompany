"use client";
import { X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import OurStory from "@/components/user/about/OurStory";
import MissionVision from "@/components/user/about/MissionVision";
import OurValues from "@/components/user/about/OurValues";
import AboutQuoteImage from "@/components/user/about/AboutQuoteImage";
import AboutCTA from "@/components/user/about/AboutCTA";

interface LivePreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: any; // The global state data
}

export function LivePreviewDrawer({ isOpen, onClose, data }: LivePreviewDrawerProps) {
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
            className="fixed top-0 right-0 bottom-0 w-full max-w-5xl bg-[#F8FAFC] shadow-2xl z-[110] overflow-y-auto flex flex-col border-l border-slate-200"
          >
            
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200 p-4 px-6 flex items-center justify-between z-20 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="font-bold text-slate-900 text-sm">Live Preview</h3>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" /> Full Window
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
            {/* Note: We would ideally pass `data` down to these components. For now, we render the layout. */}
            <div className="flex-1 overflow-x-hidden transform origin-top pointer-events-none pb-20">
              <OurStory />
              <MissionVision />
              <OurValues />
              <AboutQuoteImage />
              <AboutCTA />
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
