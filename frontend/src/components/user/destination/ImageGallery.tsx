"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CATEGORIES = ["All", "Nature", "Culture", "Cityscape", "Food"];

const IMAGES = [
  { id: 1, url: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop", category: "Nature", span: "md:col-span-2 md:row-span-2 h-[300px] md:h-auto" },
  { id: 2, url: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=800&auto=format&fit=crop", category: "Culture", span: "md:col-span-1 md:row-span-1 h-[250px] md:h-auto" },
  { id: 3, url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop", category: "Cityscape", span: "md:col-span-1 md:row-span-1 h-[250px] md:h-auto" },
  { id: 4, url: "https://images.unsplash.com/photo-1558865869-c93f6f8482af?q=80&w=800&auto=format&fit=crop", category: "Culture", span: "md:col-span-1 md:row-span-2 h-[300px] md:h-auto" },
  { id: 5, url: "https://images.unsplash.com/photo-1580404396594-c7849e8fa2db?q=80&w=800&auto=format&fit=crop", category: "Food", span: "md:col-span-1 md:row-span-1 h-[250px] md:h-auto" },
  { id: 6, url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop", category: "Nature", span: "md:col-span-1 md:row-span-1 h-[250px] md:h-auto" },
];

export default function ImageGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? IMAGES 
    : IMAGES.filter(img => img.category === activeCategory);

  return (
    <section className="w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "Georgia, serif" }}>
            Visual Journey
          </h2>
          <p className="text-slate-600 text-lg font-light">Get a glimpse of what awaits you.</p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                activeCategory === cat 
                  ? "bg-[#07111F] text-white" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry-like Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[250px]">
        <AnimatePresence>
          {filteredImages.map((img) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={img.id}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${img.span}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${img.url})` }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              
              {/* Category Tag on Hover */}
              <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <span className="bg-white/95 backdrop-blur-sm text-slate-900 px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
