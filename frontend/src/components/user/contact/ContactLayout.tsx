"use client";

import { motion } from "framer-motion";
import { Check, Globe, Clock, AlertCircle, Phone, Mail, Link as LinkIcon, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ContactLayout() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section className="py-20 md:py-32 bg-white relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Column: Massive Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[65%]"
          >
            <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-slate-100 relative overflow-hidden">
              
              {/* Success Overlay */}
              {isSuccess && (
                <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-center p-8">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6"
                  >
                    <Check className="w-12 h-12" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4" style={{ fontFamily: "Georgia, serif" }}>Thank You!</h3>
                  <p className="text-lg text-slate-600 mb-8 max-w-md">Our travel consultant will contact you shortly to begin planning your extraordinary journey.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="px-8 py-3 bg-[#0B5FFF] text-white rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#4DA8FF] transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              )}

              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Send Us a Message
                </h2>
                <p className="text-lg text-slate-600">
                  Fill in the form below and our travel consultant will contact you shortly.
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Full Name <span className="text-red-500">*</span></label>
                    <input type="text" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" placeholder="John Doe" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Email Address <span className="text-red-500">*</span></label>
                    <input type="email" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Phone Number <span className="text-red-500">*</span></label>
                    <input type="tel" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">WhatsApp Number</label>
                    <input type="tel" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 transition-all text-slate-900" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Country</label>
                    <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" placeholder="United States" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">City</label>
                    <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" placeholder="New York" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Destination</label>
                    <input type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" placeholder="E.g. Japan, Maldives..." />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Travel Date</label>
                    <input type="date" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Return Date</label>
                    <input type="date" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Adults</label>
                    <input type="number" min="1" defaultValue="2" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Children</label>
                    <input type="number" min="0" defaultValue="0" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Budget Range</label>
                    <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900 appearance-none">
                      <option>$1,000 - $3,000</option>
                      <option>$3,000 - $5,000</option>
                      <option>$5,000 - $10,000</option>
                      <option>$10,000+</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Travel Type</label>
                  <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all text-slate-900 appearance-none">
                    <option>Luxury Tour</option>
                    <option>International Tour</option>
                    <option>Domestic Tour</option>
                    <option>Honeymoon</option>
                    <option>Family Tour</option>
                    <option>Group Tour</option>
                    <option>Corporate Tour</option>
                    <option>Pilgrimage</option>
                    <option>Adventure Tour</option>
                    <option>Visa Service</option>
                    <option>Passport Assistance</option>
                    <option>Flight Booking</option>
                    <option>Hotel Booking</option>
                    <option>Cruise</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Your Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B5FFF] focus:ring-2 focus:ring-[#0B5FFF]/20 transition-all resize-none text-slate-900"
                    placeholder="Tell us about your dream destination..."
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input type="checkbox" required id="privacy" className="mt-1 w-5 h-5 rounded border-slate-300 text-[#0B5FFF] focus:ring-[#0B5FFF]" />
                  <label htmlFor="privacy" className="text-sm text-slate-600">
                    I agree to the <Link href="/privacy" className="text-[#0B5FFF] hover:underline">Privacy Policy</Link> and consent to being contacted regarding my enquiry.
                  </label>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-[#0B5FFF] text-white rounded-2xl font-bold tracking-widest uppercase hover:bg-[#4DA8FF] hover:shadow-lg transition-all duration-300 mt-4 disabled:opacity-70 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Enquiry"
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right Column: Company Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-[35%]"
          >
            <div className="bg-[#07111F] rounded-[32px] p-8 md:p-10 text-white sticky top-32 shadow-[0_20px_60px_rgba(7,17,31,0.2)]">
              
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-10 h-10 text-[#0B5FFF]" />
                <h3 className="text-3xl font-bold tracking-tight" style={{ fontFamily: "Georgia, serif" }}>EasyTrip<span className="text-[#0B5FFF]">.</span></h3>
              </div>
              
              <p className="text-slate-400 font-light leading-relaxed mb-10 pb-10 border-b border-white/10">
                EasyTrip is a premium luxury travel agency dedicated to curating bespoke, unforgettable experiences around the globe.
              </p>

              <div className="space-y-8 mb-10 pb-10 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-3 mb-3 text-[#0B5FFF]">
                    <Clock className="w-5 h-5" />
                    <h4 className="font-bold uppercase tracking-widest text-xs text-white">Working Hours</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-slate-400">
                    <div>
                      <span className="block text-white mb-1">Mon - Sat</span>
                      9:00 AM - 8:00 PM
                    </div>
                    <div>
                      <span className="block text-white mb-1">Sunday</span>
                      10:00 AM - 5:00 PM
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3 text-red-400">
                    <AlertCircle className="w-5 h-5" />
                    <h4 className="font-bold uppercase tracking-widest text-xs text-white">Emergency Contact</h4>
                  </div>
                  <p className="text-sm text-slate-400">24/7 Support: <span className="text-white">+91 99999 00000</span></p>
                </div>
              </div>

              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <span className="text-sm">+91 88888 77777 (WhatsApp)</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#0B5FFF] transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-sm">+91 1800 123 456</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#0B5FFF] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-sm">support@easytrip.com</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#0B5FFF] transition-colors">
                    <LinkIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm">www.easytrip.com</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0B5FFF] hover:text-white transition-all hover:scale-110">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E1306C] hover:text-white transition-all hover:scale-110">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF0000] hover:text-white transition-all hover:scale-110">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#0077B5] hover:text-white transition-all hover:scale-110">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
