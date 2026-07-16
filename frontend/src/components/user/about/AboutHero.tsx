"use client";

import { motion } from "framer-motion";
import { Plane, Compass, Cloud } from "lucide-react";

export default function AboutHero() {
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2400&auto=format&fit=crop)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-[#07111F]/60 to-[#07111F]/30 opacity-90" />

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-32 left-[10%] text-white/20"
      >
        <Cloud className="w-24 h-24" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 right-[15%] text-white/10"
      >
        <Compass className="w-32 h-32" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
        className="absolute top-40 right-[20%] text-white/20"
      >
        <Plane className="w-16 h-16 transform rotate-45" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-bold tracking-widest uppercase mb-8"
        >
          About Us
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight max-w-4xl"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Extraordinary Travel Experiences
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-300 font-light max-w-xl mb-12"
        >
          Curating bespoke luxury journeys that transform how you see the world.
        </motion.p>
      </div>
    </div>
  );
}
