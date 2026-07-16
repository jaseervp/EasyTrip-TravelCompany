"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: Phone,
    title: "Call Us",
    content: "+91 XXXXX XXXXX",
    description: "Available every day from 9:00 AM to 8:00 PM",
    button: "Call Now",
    color: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-500"
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support",
    content: "Quick response within minutes",
    description: "Chat directly with our agents for instant help.",
    button: "Chat Now",
    buttonColor: "bg-[#25D366] hover:bg-[#128C7E]",
    color: "from-green-500/10 to-emerald-500/10",
    iconColor: "text-[#25D366]"
  },
  {
    icon: Mail,
    title: "Email Address",
    content: "info@easytrip.com",
    description: "We reply within 24 hours.",
    button: "Send Email",
    color: "from-purple-500/10 to-pink-500/10",
    iconColor: "text-purple-500"
  },
  {
    icon: MapPin,
    title: "Visit Our Office",
    content: "123 Luxury Avenue, Suite 500",
    description: "New York, NY 10001",
    button: "Open Maps",
    color: "from-orange-500/10 to-red-500/10",
    iconColor: "text-orange-500"
  }
];

export default function ContactInfoCards() {
  return (
    <section className="py-20 bg-slate-50 relative z-20 -mt-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CONTACT_INFO.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white/70 backdrop-blur-xl rounded-[24px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col h-full"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className={`w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`w-8 h-8 ${item.iconColor}`} />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-lg font-semibold text-slate-800 mb-2">{item.content}</p>
                <p className="text-sm text-slate-500 mb-8 flex-grow">{item.description}</p>
                
                <button className={`w-full py-3 rounded-xl font-bold text-sm tracking-widest uppercase transition-all shadow-sm ${item.buttonColor ? `${item.buttonColor} text-white` : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                  {item.button}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
