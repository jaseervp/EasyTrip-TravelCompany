"use client";

import { motion } from "framer-motion";
import { Award, Users, MapPin, Heart, Star } from "lucide-react";

const MILESTONES = [
  {
    id: 1,
    number: "10+",
    label: "Years of Excellence",
    icon: <Star className="w-6 h-6 text-amber-500 fill-amber-500" />,
  },
  {
    id: 2,
    number: "1M+",
    label: "Happy Travelers",
    icon: <Users className="w-6 h-6 text-amber-500" />,
  },
  {
    id: 3,
    number: "1000+",
    label: "Destinations",
    icon: <MapPin className="w-6 h-6 text-amber-500" />,
  },
  {
    id: 4,
    number: "500+",
    label: "Travel Experts",
    icon: <Heart className="w-6 h-6 text-amber-500" />,
  },
  {
    id: 5,
    number: "50+",
    label: "Awards",
    icon: <Award className="w-6 h-6 text-amber-500" />,
  },
];

export default function Milestones() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[#0F172A]"
          >
            Milestones & Mastery: That Tell the Story of Success!
          </motion.h2>
        </div>

        {/* 5 Separated Cards matching the reference image layout */}
        <div className="flex flex-wrap justify-center gap-6">
          {MILESTONES.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-50 shadow-[0_15px_40px_-10px_rgba(15,23,42,0.08)] rounded-[24px] p-5 pr-8 flex items-center gap-5 hover:-translate-y-2 transition-transform duration-300 min-w-[240px]"
            >
              <div className="w-14 h-14 rounded-full bg-amber-50/80 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#0F172A] leading-tight">
                  {item.number}
                </span>
                <span className="text-slate-500 text-[11px] font-bold uppercase tracking-[0.15em] mt-0.5">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
