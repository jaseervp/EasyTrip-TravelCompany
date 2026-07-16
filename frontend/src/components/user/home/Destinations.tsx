"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Star, Clock } from "lucide-react";

const DESTINATIONS = [
  {
    id: 1,
    location: "PERU",
    title: "Machu Picchu",
    subtitle: "Explore the Lost City of Incas",
    rating: "4.8",
    reviews: "980",
    duration: "5 Days",
    price: "$890",
    image: "https://images.unsplash.com/photo-1547333590-b74c431d102e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    location: "MALDIVES",
    title: "Oasis Mirage",
    subtitle: "Experience tropical paradise",
    rating: "4.9",
    reviews: "1.2k",
    duration: "7 Days",
    price: "$1,250",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    location: "MOROCCO",
    title: "Crimson Dunes",
    subtitle: "Journey through the Sahara",
    rating: "4.7",
    reviews: "850",
    duration: "4 Days",
    price: "$640",
    image: "https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Destinations() {
  return (
    <section className="pt-8 pb-24 bg-white" id="packages">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-2"
          >
            <h2 className="text-[36px] font-bold text-[#0F172A] mb-2">
              Explore Packages
            </h2>
            <p className="text-[#64748B] text-lg">Find your perfect travel package.</p>
          </motion.div>
          
          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 px-6 py-3 rounded-full border border-gray-200 text-slate-900 font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            See All Packages
            <span className="w-8 h-8 rounded-full bg-[#0F1C2E] text-white flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${dest.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
              </div>

              {/* Top Right Arrow Button */}
              <div className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <ArrowUpRight className="w-5 h-5" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end z-10">
                
                {/* Location */}
                <div className="flex items-center gap-2 text-white/90 font-semibold text-[10px] tracking-[0.25em] uppercase mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{dest.location}</span>
                </div>
                
                {/* Title & Subtitle */}
                <h3 className="text-white text-3xl md:text-4xl font-medium tracking-wide mb-2" style={{ fontFamily: "Georgia, serif" }}>
                  {dest.title}
                </h3>
                <p className="text-white/80 font-light text-sm italic mb-6">
                  {dest.subtitle}
                </p>

                {/* Info Chips */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-white font-medium text-xs">
                      {dest.rating} <span className="font-light opacity-80">({dest.reviews})</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30">
                    <Clock className="w-3.5 h-3.5 text-white" />
                    <span className="text-white font-medium text-xs">{dest.duration}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-white/40 to-transparent mb-6" />

                {/* Bottom Bar: Price & Button */}
                <div className="flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="text-white/70 text-[10px] font-medium tracking-[0.2em] uppercase mb-1">
                      Starting From
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-white text-3xl font-semibold tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
                        {dest.price}
                      </span>
                      <span className="text-white/70 text-xs font-light">/ person</span>
                    </div>
                  </div>
                  <button className="bg-white/10 backdrop-blur-sm border border-white/50 text-white px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase hover:bg-white hover:text-slate-900 transition-all duration-500">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Arrows */}
        <div className="flex justify-center items-center gap-4 mt-12">
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-slate-900 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-slate-900 transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
