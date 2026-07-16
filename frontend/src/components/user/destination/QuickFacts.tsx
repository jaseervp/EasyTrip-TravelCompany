"use client";

import { motion } from "framer-motion";
import { MessageSquare, Coins, BookOpen, Sun, Thermometer, Users, Clock, Plane } from "lucide-react";

const FACTS = [
  { icon: MessageSquare, title: "Language", value: "Japanese" },
  { icon: Coins, title: "Currency", value: "Yen (¥)" },
  { icon: BookOpen, title: "Visa", value: "Not Required (90 Days)" },
  { icon: Sun, title: "Best Season", value: "Spring / Autumn" },
  { icon: Thermometer, title: "Avg Temp", value: "15°C - 25°C" },
  { icon: Users, title: "Population", value: "125 Million" },
  { icon: Clock, title: "Time Zone", value: "GMT+9" },
  { icon: Plane, title: "Flight Time", value: "~12 Hours" }
];

export default function QuickFacts() {
  return (
    <section className="w-full bg-slate-50 rounded-[3rem] p-10 md:p-16 border border-slate-100">
      <div className="mb-16 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "Georgia, serif" }}>
          Quick Facts
        </h2>
        <p className="text-slate-500 text-lg font-light">
          Essential information to help you plan your journey seamlessly.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {FACTS.map((fact, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-400 mb-5 transition-all duration-300 group-hover:bg-sky-50 group-hover:text-sky-600 group-hover:shadow-md group-hover:-translate-y-1 border border-slate-100 group-hover:border-sky-100">
              <fact.icon className="w-6 h-6" />
            </div>
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-1.5">
              {fact.title}
            </h4>
            <p className="text-slate-900 font-bold">
              {fact.value}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
