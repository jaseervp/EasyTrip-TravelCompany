"use client";

import { motion } from "framer-motion";
import { Star, CloudSun, MapPin, ChevronDown } from "lucide-react";

export default function DestinationHero() {
  return (
    <div className="relative w-full h-[70vh] md:h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2400&auto=format&fit=crop)' }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-[#07111F]/40 to-transparent opacity-90" />

      {/* Floating Weather Widget */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute top-28 right-6 md:right-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center gap-4 text-white shadow-2xl z-20"
      >
        <CloudSun className="w-8 h-8 text-amber-300" />
        <div>
          <p className="text-2xl font-bold leading-none">22°C</p>
          <p className="text-xs font-medium text-white/80 uppercase tracking-widest mt-1">Spring</p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-12">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6"
        >
          <MapPin className="w-4 h-4 text-white" />
          <span className="text-white text-sm font-semibold tracking-widest uppercase">Kyoto, Japan</span>
          <span className="text-base leading-none">🇯🇵</span>
        </motion.div>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-6xl md:text-8xl font-medium text-white tracking-tight mb-4"
          style={{ fontFamily: "Georgia, serif" }}
        >
          The Land of the <br className="hidden md:block" /> Rising Sun
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg md:text-xl text-white/80 font-light italic max-w-2xl mb-8"
        >
          Immerse yourself in a world where ancient traditions seamlessly blend with futuristic innovation.
        </motion.p>

        {/* Rating & Reviews */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-12"
        >
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="text-white font-bold text-lg">4.9</span>
            <span className="text-white/60 text-sm">(12.4k Reviews)</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/20" />
          <div className="flex items-baseline gap-1.5">
            <span className="text-white/60 text-xs font-bold uppercase tracking-widest">From</span>
            <span className="text-white text-2xl font-bold" style={{ fontFamily: "Georgia, serif" }}>$1,850</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-[#07111F] rounded-full font-bold text-sm tracking-wider uppercase hover:bg-gray-100 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            Explore Packages
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-sm tracking-wider uppercase hover:bg-white hover:text-[#07111F] transition-all duration-300">
            Customize Trip
          </button>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-white/50 text-xs font-bold tracking-widest uppercase">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-white/50" />
        </motion.div>
      </motion.div>

    </div>
  );
}
