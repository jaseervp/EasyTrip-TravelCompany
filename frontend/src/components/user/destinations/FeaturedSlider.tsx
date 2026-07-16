"use client";
import { motion } from "framer-motion";
import { DestinationCard } from "./DestinationCard";
import { ChevronRight } from "lucide-react";

interface FeaturedSliderProps {
  destinations: any[];
}

export function FeaturedSlider({ destinations }: FeaturedSliderProps) {
  if (!destinations || destinations.length === 0) return null;

  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight font-serif mb-2">Featured Destinations</h2>
          <p className="text-slate-500">Handpicked premium locations for your next adventure.</p>
        </div>
        <button className="hidden sm:flex items-center gap-1 text-primary font-semibold hover:text-blue-700 transition-colors">
          View all featured <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="flex gap-6 overflow-x-auto pb-8 pt-4 hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory">
          {destinations.map((dest, i) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="min-w-[320px] md:min-w-[400px] snap-center shrink-0"
            >
              <DestinationCard destination={dest} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
