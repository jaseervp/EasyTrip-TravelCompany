"use client";

import { motion } from "framer-motion";

export default function DestinationStory() {
  return (
    <section className="w-full">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        
        {/* Left Column: Immersive Image */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-5/12 relative"
        >
          <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop" 
              alt="Destination Culture"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          
          {/* Decorative floating element */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-sky-100 rounded-full -z-10 blur-3xl opacity-50" />
        </motion.div>

        {/* Right Column: Storytelling */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-7/12 flex flex-col justify-center pt-8 md:pt-16"
        >
          <span className="text-sky-600 font-bold text-sm tracking-widest uppercase mb-6 block">The Destination Story</span>
          
          <h2 className="text-4xl md:text-5xl font-medium text-slate-900 leading-[1.2] mb-8" style={{ fontFamily: "Georgia, serif" }}>
            A harmonious blend of ancient traditions and cutting-edge innovation.
          </h2>
          
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
            <p>
              Japan is a truly timeless destination where ancient gods and customs perfectly coexist with bleeding-edge technology. Step off a high-speed bullet train and you might find yourself wandering through a serene bamboo forest or participating in a centuries-old tea ceremony.
            </p>
            <p>
              From the neon-soaked streets of Tokyo, pulsing with energy and endless culinary delights, to the tranquil Zen gardens of Kyoto, every moment here feels like a scene from a beautifully crafted film. 
            </p>
          </div>

          {/* Decorative Quote */}
          <div className="mt-12 pl-8 border-l-4 border-sky-200">
            <p className="text-2xl text-slate-800 italic font-medium leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
              "To travel to Japan is to step into a different world—one that honors its past while eagerly embracing the future."
            </p>
            <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mt-6">EasyTrip Editorial Team</p>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
