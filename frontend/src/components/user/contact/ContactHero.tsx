"use client";

import { motion } from "framer-motion";
import { MessageCircle, Plane, Globe, Briefcase, MapPin } from "lucide-react";

export default function ContactHero() {
  return (
    <div className="relative w-full min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden pt-20 bg-slate-900">
      
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-c6a4d14effd0?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07111F]/80 via-[#07111F]/50 to-[#F8FAFC] z-0" />

      {/* Floating Travel Icons */}
      <motion.div 
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] z-0 text-white/20"
      >
        <Plane className="w-16 h-16" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[30%] right-[15%] z-0 text-white/20"
      >
        <Globe className="w-24 h-24" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[20%] left-[20%] z-0 text-white/20"
      >
        <Briefcase className="w-12 h-12" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 25, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-[30%] right-[25%] z-0 text-white/20"
      >
        <MapPin className="w-10 h-10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-bold tracking-widest uppercase mb-8 shadow-sm"
        >
          <MapPin className="w-4 h-4 text-[#0B5FFF]" />
          Get In Touch
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight max-w-4xl drop-shadow-xl"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Let's Plan Your Journey
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-200 font-light max-w-xl mb-12 drop-shadow-md"
        >
          Connect with our experts to curate your perfect luxury experience.
        </motion.p>

      </div>
    </div>
  );
}
