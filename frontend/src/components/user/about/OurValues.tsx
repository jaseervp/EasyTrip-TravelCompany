"use client";
import { motion } from "framer-motion";
import { Compass, Star, ShieldCheck, Heart, Map, Leaf } from "lucide-react";

const VALUES = [
  {
    icon: Compass,
    title: "Personalized Travel",
    description: "Every itinerary is crafted uniquely."
  },
  {
    icon: Star,
    title: "Luxury Comfort",
    description: "Only carefully selected hotels."
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    description: "Transparent pricing."
  },
  {
    icon: Heart,
    title: "Safety",
    description: "Your journey comes first."
  },
  {
    icon: Map,
    title: "Local Expertise",
    description: "Authentic local experiences."
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Responsible tourism."
  }
];

export default function OurValues() {
  return (
    <section className="py-[120px] bg-[#FAFAFA]">
      <div className="container mx-auto px-6 md:px-12 max-w-[1280px]">
        
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold tracking-widest text-[#64748B] uppercase mb-4 block">
            Our Core Values
          </span>
          <h2 className="text-4xl text-[#0F172A] font-serif font-medium">
            The principles that guide every journey we curate.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VALUES.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
              className="group bg-[#FFFFFF] border border-[#E5E7EB] rounded-[18px] p-[32px] transition-colors duration-300 hover:border-[#2563EB] flex items-start gap-6"
            >
              <div className="w-12 h-12 rounded-full bg-[#FAFAFA] flex items-center justify-center shrink-0 border border-[#E5E7EB] group-hover:border-[#2563EB]/30 transition-colors duration-300">
                <value.icon className="w-5 h-5 text-[#0F172A]" strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-[#0F172A] mb-2">{value.title}</h4>
                <p className="text-[#64748B] text-base">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
