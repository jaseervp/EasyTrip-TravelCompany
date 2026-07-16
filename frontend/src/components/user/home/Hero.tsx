"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Camera, Map, Compass, Navigation } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0A192F]">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=3540&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-transparent to-[#001A4B]"></div>
      </div>

      {/* Giant Background Text */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-full text-center pointer-events-none select-none">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[12vw] font-black text-white leading-none tracking-tighter mix-blend-overlay opacity-80"
        >
          EASYTRIP
        </motion.h1>
      </div>

      {/* Main Content */}
      <div className="container relative z-10 mx-auto px-6 md:px-12 mt-20 flex flex-col items-start justify-center h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full mt-auto mb-16">
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Uncover the World&apos;s <br /> Natural Wonders.
            </h2>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-8">
              <div className="text-white/90 text-sm font-semibold max-w-[150px]">
                300+ Iconic Spots Included
              </div>
              <div className="flex items-center gap-2">
                {[Camera, Map, Compass, Navigation].map((Icon, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white">
                    <Icon className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column / Search Bar Area */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-end"
          >
            {/* Search Bar */}
            <div className="bg-white rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2 shadow-2xl mb-8 w-full max-w-2xl lg:ml-auto">
              <div className="flex-1 flex items-center px-4 py-3 gap-3 border-b md:border-b-0 md:border-r border-gray-100 w-full">
                <MapPin className="text-gray-400 w-5 h-5" />
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-medium">Location</span>
                  <input type="text" placeholder="Bali, Indonesia" className="outline-none text-sm font-semibold text-slate-800 bg-transparent w-full" />
                </div>
              </div>
              <div className="flex-1 flex items-center px-4 py-3 gap-3 border-b md:border-b-0 md:border-r border-gray-100 w-full">
                <Calendar className="text-gray-400 w-5 h-5" />
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500 font-medium">Date</span>
                  <input type="text" placeholder="Sunday, 15 Aug 2024" className="outline-none text-sm font-semibold text-slate-800 bg-transparent w-full" />
                </div>
              </div>
              <div className="flex-1 flex items-center px-4 py-3 gap-3 w-full">
                <Users className="text-gray-400 w-5 h-5" />
                <div className="flex flex-col flex-1">
                  <span className="text-xs text-gray-500 font-medium">Guest</span>
                  <select className="outline-none text-sm font-semibold text-slate-800 bg-transparent w-full cursor-pointer appearance-none">
                    <option>2 People</option>
                    <option>3 People</option>
                    <option>4 People</option>
                  </select>
                </div>
              </div>
              <button className="bg-[#0F1C2E] text-white px-8 py-4 rounded-xl font-semibold text-sm hover:bg-slate-800 transition-colors w-full md:w-auto whitespace-nowrap">
                Book schedule
              </button>
            </div>

            <p className="text-white/70 text-sm leading-relaxed max-w-md lg:ml-auto border-l border-white/20 pl-4">
              Discover Nature&apos;s Finest Places, breathtaking landscapes, untouched beauty, and nature at its purest.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
