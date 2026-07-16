"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Headphones, Star, PlaneTakeoff } from "lucide-react";

const TRUST_FEATURES = [
  {
    id: 1,
    title: "Best Price Guarantee",
    description: "We ensure the best rates for our luxury travel packages without compromising on quality.",
    icon: ShieldCheck,
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: 2,
    title: "Premium Luxury Hotels",
    description: "Handpicked 5-star accommodations ensuring world-class comfort and elegance.",
    icon: Star,
    color: "bg-amber-50 text-amber-500",
  },
  {
    id: 3,
    title: "24/7 Concierge Support",
    description: "Our dedicated travel experts are available around the clock to assist you anywhere.",
    icon: Headphones,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    id: 4,
    title: "Seamless Experiences",
    description: "From flights to private tours, every detail is expertly curated for a flawless trip.",
    icon: PlaneTakeoff,
    color: "bg-purple-50 text-purple-600",
  },
];

export default function TrustBadges() {
  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Choose EasyTrip?
          </h2>
          <p className="text-slate-500 text-lg">
            Book with absolute confidence. We deliver unmatched luxury and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${feature.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Premium Trust Seals */}
        <div className="mt-20 pt-10 border-t border-slate-100 flex flex-wrap justify-center gap-6 md:gap-8 items-center">
          <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-slate-200 text-slate-700">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span className="font-semibold text-sm">Secure Booking</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-slate-200 text-slate-700">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <span className="font-semibold text-sm">5-Star Rated</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-slate-200 text-slate-700">
            <PlaneTakeoff className="w-5 h-5 text-blue-500" />
            <span className="font-semibold text-sm">IATA Certified</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-slate-200 text-slate-700">
            <Headphones className="w-5 h-5 text-purple-500" />
            <span className="font-semibold text-sm">24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
