"use client";
import { motion } from "framer-motion";

export default function MissionVision() {
  return (
    <section className="bg-[#FAFAFA]">
      <div className="container mx-auto px-6 md:px-12 max-w-[1280px]">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32 pb-24 border-b border-[#E5E7EB]">
          
          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase mb-4 block">
              Our Mission
            </span>
            <h3 className="text-3xl md:text-4xl text-[#0F172A] font-serif mb-6 leading-tight">
              To inspire exploration and foster deep connections.
            </h3>
            <p className="text-[#64748B] text-lg leading-relaxed font-light">
              We strive to open the world to our clients, breaking down barriers and curating experiences that foster genuine connections between travelers and the diverse cultures they visit. We believe travel is the ultimate catalyst for personal growth.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase mb-4 block">
              Our Vision
            </span>
            <h3 className="text-3xl md:text-4xl text-[#0F172A] font-serif mb-6 leading-tight">
              A world united through shared experiences and understanding.
            </h3>
            <p className="text-[#64748B] text-lg leading-relaxed font-light">
              We envision a future where responsible, immersive travel bridges cultural divides. By setting the standard for luxury and sustainability, we aim to be the most trusted name in transformative global travel experiences.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
