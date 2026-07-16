"use client";

import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

const DESTINATIONS = [
  { 
    id: 1, 
    name: "Turkey", 
    flag: "🇹🇷",
    hotels: "1,991",
    packages: "42",
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=600&auto=format&fit=crop", 
    glowColor: "rgba(30, 58, 138, 0.6)" // Deep blue/slate glow
  },
  { 
    id: 2, 
    name: "Indonesia", 
    flag: "🇮🇩",
    hotels: "1,345",
    packages: "24",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop", 
    glowColor: "rgba(6, 78, 59, 0.6)" // Deep emerald green glow
  },
  { 
    id: 3, 
    name: "Dubai", 
    flag: "🇦🇪",
    hotels: "2,345",
    packages: "54",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop",
    glowColor: "rgba(88, 28, 135, 0.6)" // Deep purple glow
  },
  { 
    id: 4, 
    name: "Vietnam", 
    flag: "🇻🇳",
    hotels: "2,178",
    packages: "32",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=600&auto=format&fit=crop",
    glowColor: "rgba(6, 95, 70, 0.6)" // Dark green glow
  },
  { 
    id: 5, 
    name: "Swiss Alps", 
    flag: "🇨🇭",
    hotels: "890",
    packages: "15",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=600&auto=format&fit=crop",
    glowColor: "rgba(15, 23, 42, 0.6)" // Slate glow
  },
  { 
    id: 6, 
    name: "Japan", 
    flag: "🇯🇵",
    hotels: "3,450",
    packages: "89",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop",
    glowColor: "rgba(153, 27, 27, 0.6)" // Deep red glow
  },
];

export default function DestinationSlider() {
  return (
    <section className="py-20 bg-white overflow-x-clip overflow-y-visible" id="destinations">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col mb-12 gap-2">
          <h2 className="text-[36px] font-bold text-[#0F172A] mb-2">
            Explore Destinations
          </h2>
          <p className="text-[#64748B] text-lg">Find your next perfect getaway.</p>
        </div>

        {/* Slider */}
        <div className="relative w-full">
          <Swiper
            modules={[Autoplay]}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            spaceBetween={32}
            slidesPerView="auto"
            breakpoints={{
              320: { slidesPerView: 1.2, spaceBetween: 20 },
              640: { slidesPerView: 2.2, spaceBetween: 24 },
              768: { slidesPerView: 2.5, spaceBetween: 28 },
              1024: { slidesPerView: 3.5, spaceBetween: 32 },
              1280: { slidesPerView: 4.2, spaceBetween: 32 },
            }}
            className="w-full !pb-12 !pt-6 !overflow-visible"
          >
            {DESTINATIONS.map((dest) => (
              <SwiperSlide key={dest.id} className="!w-[260px] md:!w-[280px]">
                <motion.div 
                  className="relative group cursor-pointer"
                  whileHover={{ y: -12 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Card Container */}
                  <div 
                    className="relative w-full h-[420px] rounded-[32px] overflow-hidden flex flex-col justify-end p-6 transition-all duration-300 z-10"
                  >
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${dest.image})` }}
                    />
                    
                    {/* Gradient Overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Content Over Overlay */}
                    <div className="relative z-20 flex flex-col w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-2xl font-bold text-white tracking-wide">{dest.name}</h3>
                        <span className="text-xl">{dest.flag}</span>
                      </div>
                      
                      <p className="text-white/80 text-[13px] font-medium mb-4">
                        {dest.hotels} Hotels • {dest.packages} Packages
                      </p>

                      <div className="w-full h-[48px] rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-between px-5 text-white group-hover:bg-white/20 transition-colors">
                        <span className="text-sm font-semibold">Explore Now</span>
                        <ChevronRightIcon className="w-4 h-4 text-white/70" />
                      </div>
                    </div>
                  </div>

                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
