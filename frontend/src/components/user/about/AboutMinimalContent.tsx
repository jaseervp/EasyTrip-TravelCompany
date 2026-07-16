"use client";

import { motion } from "framer-motion";
import { Compass, Star, Shield } from "lucide-react";

const VALUES = [
  {
    icon: Compass,
    title: "Curated Journeys",
    description: "Every itinerary is meticulously crafted to ensure a unique, unforgettable experience."
  },
  {
    icon: Star,
    title: "Uncompromising Luxury",
    description: "We partner only with the world's finest hotels and service providers."
  },
  {
    icon: Shield,
    title: "Trusted Expertise",
    description: "With over a decade of experience, your journey is in the safest hands."
  }
];

export default function AboutMinimalContent() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Mission & Vision (Minimal) */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-[#0B5FFF] font-bold tracking-widest uppercase text-sm mb-4">Our Mission</h3>
            <p className="text-2xl md:text-3xl text-slate-900 font-medium leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
              To inspire and transform travelers through impeccably designed, luxury journeys that connect them deeply with the world's most beautiful destinations.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-[#0B5FFF] font-bold tracking-widest uppercase text-sm mb-4">Our Vision</h3>
            <p className="text-2xl md:text-3xl text-slate-900 font-medium leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
              To be the globally recognized gold standard in bespoke travel, where every trip we plan becomes a benchmark for extraordinary service and discovery.
            </p>
          </motion.div>
        </div>

        {/* Minimal Values */}
        <div className="grid md:grid-cols-3 gap-12 text-center">
          {VALUES.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-[#0B5FFF] mb-6">
                <value.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
              <p className="text-slate-600 font-light leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
