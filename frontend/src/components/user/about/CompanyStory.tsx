"use client";

import { motion } from "framer-motion";

export default function CompanyStory() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Column: Image & Badges */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop" 
                alt="Our Story"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -left-4 md:-left-8 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100"
            >
              <div className="w-14 h-14 bg-[#0B5FFF]/10 rounded-full flex items-center justify-center text-[#0B5FFF] font-bold text-xl">
                10+
              </div>
              <div>
                <p className="text-slate-900 font-bold text-lg leading-tight">Years of</p>
                <p className="text-slate-500 font-medium text-sm">Excellence</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Content & Timeline */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6" style={{ fontFamily: "Georgia, serif" }}>
                Our Story
              </h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-6">
                Founded in 2015, EasyTrip began with a simple belief: travel should be more than just visiting a place—it should be a transformative experience. We set out to redefine luxury travel by focusing on personalization, exclusivity, and profound cultural connections.
              </p>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-12">
                Today, we are proud to be a globally recognized, award-winning agency, helping thousands of travelers discover the world's most extraordinary destinations with unparalleled service.
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-slate-200">
              
              {[
                { year: "2015", title: "Company Founded", align: "right" },
                { year: "2017", title: "10,000 Travelers", align: "left" },
                { year: "2020", title: "International Expansion", align: "right" },
                { year: "2023", title: "Award-Winning Agency", align: "left" },
                { year: "2026", title: "100+ Global Destinations", align: "right" },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex items-center justify-between md:justify-normal ${item.align === 'left' ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className={`flex items-center justify-center w-5 h-5 rounded-full border-[3px] border-white bg-[#0B5FFF] shadow shrink-0 z-10 md:absolute md:left-1/2 md:-ml-2.5`} />
                  <div className={`w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-5 rounded-2xl shadow-sm bg-white border border-slate-100 hover:shadow-md transition-shadow ${item.align === 'left' ? 'md:ml-auto md:mr-0' : 'md:mr-auto md:ml-0'}`}>
                    <span className="text-[#0B5FFF] font-bold text-xs tracking-widest uppercase mb-1.5 block">{item.year}</span>
                    <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
                  </div>
                </motion.div>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
