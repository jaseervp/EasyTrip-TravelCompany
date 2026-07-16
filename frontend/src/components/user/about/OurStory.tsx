"use client";
import { motion } from "framer-motion";

export default function OurStory() {
  return (
    <section className="py-[120px] bg-[#FAFAFA]">
      <div className="container mx-auto px-6 md:px-12 max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full aspect-[4/5] lg:aspect-square relative rounded-[32px] overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop" 
              alt="Travelers exploring" 
              className="w-full h-full object-cover"
            />
            {/* Subtle floating effect overlay (optional, but requested "subtle floating effect" - we can achieve this with Framer motion on the div, which we did with the y:40 -> 0 transition) */}
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col"
          >
            <span className="text-sm font-bold tracking-widest text-[#64748B] uppercase mb-4 block">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#0F172A] font-serif leading-[1.1] mb-8 font-medium">
              Creating Meaningful Journeys Around The World
            </h2>
            
            <div className="text-[#64748B] text-lg leading-relaxed space-y-6 mb-16 font-light">
              <p>
                We believe that travel is more than just a destination—it is a deeply personal journey of discovery, connection, and transformation. For over a decade, we have been crafting bespoke itineraries that go beyond the ordinary.
              </p>
              <p>
                Our meticulous attention to detail ensures that every moment of your trip is perfectly curated. From securing reservations at hidden culinary gems to arranging private tours with local historians, we handle the complexities so you can immerse yourself in the experience.
              </p>
            </div>

            {/* Stats - Minimalist Row */}
            <div className="grid grid-cols-3 gap-8 border-t border-[#E5E7EB] pt-8">
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#0F172A] mb-2">10+</div>
                <div className="text-sm text-[#64748B] font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#0F172A] mb-2">100+</div>
                <div className="text-sm text-[#64748B] font-medium">Destinations</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-[#0F172A] mb-2">5000+</div>
                <div className="text-sm text-[#64748B] font-medium">Happy Travelers</div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
