"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="bg-[#FAFAFA] pb-[120px]">
      <div className="container mx-auto px-6 md:px-12 max-w-[1280px]">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[32px] py-24 px-6 md:px-12 text-center"
        >
          <div className="max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-serif text-[#0F172A] font-medium mb-6">
              Ready for Your Next Journey?
            </h2>
            <p className="text-lg text-[#64748B] font-light mb-10 leading-relaxed">
              Let us curate a personalized itinerary that aligns with your passions, ensuring every moment of your travel is unforgettable.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link 
                href="/packages"
                className="px-8 py-4 bg-[#0F172A] text-white font-medium rounded-full hover:bg-[#1E293B] transition-colors duration-300 w-full sm:w-auto"
              >
                Explore Packages
              </Link>
              <Link 
                href="/contact"
                className="px-8 py-4 bg-white text-[#0F172A] font-medium rounded-full border border-[#E5E7EB] hover:border-[#CBD5E1] transition-colors duration-300 w-full sm:w-auto"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
