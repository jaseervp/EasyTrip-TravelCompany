"use client";

import { motion } from "framer-motion";
import { Star, Clock, MapPin, Heart, ArrowRight } from "lucide-react";

const POPULAR_DESTINATIONS = [
  {
    id: 1,
    title: "Santorini Island",
    subtitle: "Experience the Greek Magic",
    location: "Greece",
    rating: 4.9,
    reviews: 1240,
    duration: "7 Days",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop",
    isPopular: true,
  },
  {
    id: 2,
    title: "Machu Picchu",
    subtitle: "Explore the Lost City of Incas",
    location: "Peru",
    rating: 4.8,
    reviews: 980,
    duration: "5 Days",
    price: "$890",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800&auto=format&fit=crop",
    isPopular: false,
  },
  {
    id: 3,
    title: "Bora Bora",
    subtitle: "Tropical Island Paradise",
    location: "French Polynesia",
    rating: 5.0,
    reviews: 2100,
    duration: "10 Days",
    price: "$2,400",
    image: "https://images.unsplash.com/photo-1580845347209-fa9831ce2a61?q=80&w=800&auto=format&fit=crop",
    isPopular: true,
  },
  {
    id: 4,
    title: "Kyoto Temples",
    subtitle: "Journey Through Ancient Japan",
    location: "Japan",
    rating: 4.7,
    reviews: 1450,
    duration: "8 Days",
    price: "$1,500",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
    isPopular: false,
  },
];

export default function PopularDestinations() {
  return (
    <section className="pt-8 pb-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#07111F] font-bold text-sm tracking-wider uppercase mb-3 block">
            Top Rated
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#07111F] mb-6">
            Popular Destinations
          </h2>
          <p className="text-slate-600 text-lg">
            Discover our highly-rated travel packages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
          {POPULAR_DESTINATIONS.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative w-full max-w-[320px] h-[480px] rounded-[24px] overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] bg-[#07111F] flex flex-col justify-end"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url(${dest.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-[#07111F]/70 to-transparent" />
              
              {/* Top Badges */}
              <div className="absolute top-5 w-full px-5 flex justify-between items-start z-20">
                {dest.isPopular ? (
                  <div className="bg-[#10B981] text-white font-semibold text-xs px-4 py-2 rounded-full shadow-lg backdrop-blur-md">
                    Best Seller
                  </div>
                ) : (
                  <div /> // Placeholder for spacing
                )}
                
                <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors shadow-lg">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              {/* Card Content Overlay */}
              <div className="relative z-20 px-5 pb-5 w-full flex flex-col">
                {/* Location */}
                <div className="flex items-center gap-1.5 text-white/90 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-xs font-medium uppercase tracking-wider">{dest.location}</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white leading-tight tracking-tight mb-1">
                  {dest.title}
                </h3>

                {/* Subtitle */}
                <p className="text-sm font-medium text-white/80 mb-4 line-clamp-1">
                  {dest.subtitle}
                </p>

                {/* Info Chips */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 px-3 rounded-full bg-white/10 backdrop-blur-md flex items-center gap-1.5 border border-white/5">
                    <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                    <span className="text-white text-xs font-medium">{dest.rating}</span>
                    <span className="text-white/60 text-xs">({dest.reviews})</span>
                  </div>
                  <div className="h-8 px-3 rounded-full bg-white/10 backdrop-blur-md flex items-center gap-1.5 border border-white/5">
                    <Clock className="w-3.5 h-3.5 text-white" />
                    <span className="text-white text-xs font-medium">{dest.duration}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-white/15 mb-4" />

                {/* Bottom Section */}
                <div className="flex items-end justify-between w-full">
                  <div className="flex flex-col">
                    <span className="text-[#CBD5E1] text-[10px] font-medium mb-0.5 uppercase tracking-wider">From</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-white leading-none">{dest.price}</span>
                      <span className="text-[#CBD5E1] text-[10px] font-medium">/ person</span>
                    </div>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-11 px-5 rounded-xl bg-white text-[#07111F] text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors hover:bg-gray-50 whitespace-nowrap"
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
