"use client";

import { motion } from "framer-motion";
import { Train, Utensils, Mountain, Landmark } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Train,
    title: "Bullet Trains",
    description: "Travel at 320km/h across the country in absolute comfort and punctuality.",
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Utensils,
    title: "Culinary Capital",
    description: "From Michelin-starred sushi to incredible street food in Osaka.",
    image: "https://images.unsplash.com/photo-1580404396594-c7849e8fa2db?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Mountain,
    title: "Mount Fuji",
    description: "Witness the breathtaking views of Japan's most iconic and sacred peak.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Landmark,
    title: "Ancient Shrines",
    description: "Discover thousands of beautiful shrines and temples steeped in history.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop"
  }
];

export default function TravelHighlights() {
  return (
    <section className="w-full">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "Georgia, serif" }}>
          Unmissable Experiences
        </h2>
        <p className="text-slate-600 text-lg font-light">
          The absolute best things to see and do during your luxury stay.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {HIGHLIGHTS.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative rounded-[2rem] overflow-hidden bg-white shadow-sm border border-slate-100 flex flex-col h-[420px] hover:shadow-xl transition-shadow duration-500"
          >
            {/* Top Half Image */}
            <div className="relative h-[55%] w-full overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Bottom Half Content */}
            <div className="relative h-[45%] bg-white p-6 flex flex-col rounded-b-[2rem]">
              {/* Floating Icon */}
              <div className="absolute -top-7 right-6 w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-sky-600 border border-slate-50 transition-transform duration-500 group-hover:-translate-y-2">
                <item.icon className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 mt-2">{item.title}</h3>
              <p className="text-sm text-slate-500 font-light leading-relaxed mb-auto">
                {item.description}
              </p>
              
              <button className="text-sky-600 text-[11px] font-bold tracking-widest uppercase mt-4 text-left hover:text-sky-800 transition-colors">
                Learn More →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
