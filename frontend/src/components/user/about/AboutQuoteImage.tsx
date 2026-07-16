"use client";
import { motion } from "framer-motion";

export default function AboutQuoteImage() {
  return (
    <section className="bg-[#FAFAFA] pb-[120px]">
      <div className="container mx-auto px-6 md:px-12 max-w-[1280px]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full h-[500px] md:h-[700px] rounded-[32px] overflow-hidden group"
        >
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" 
            alt="Beautiful travel landscape" 
            className="w-full h-full object-cover transition-transform duration-[10s] ease-linear group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/40" />
          
          <div className="absolute inset-0 flex items-center justify-center text-center px-6">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white max-w-4xl leading-tight font-medium drop-shadow-lg">
              "We don't simply plan vacations.<br/>We create stories worth remembering."
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
