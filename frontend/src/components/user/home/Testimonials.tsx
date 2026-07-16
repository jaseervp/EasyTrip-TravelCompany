"use client";

import { motion } from "framer-motion";
import { Star, User } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const REVIEWS = [
  {
    id: 1,
    name: "Sarah & James",
    date: "12/08/2025",
    text: "\"From our arrival in Dubai to the desert safari, everything was perfectly organized. The team captured every detail and the luxury hotel was simply breathtaking. Thank you for giving us memories that will last forever.\"",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael T.",
    date: "05/06/2025",
    text: "\"The trip to the Swiss Alps exceeded all my expectations. The concierge service was flawless, and the private tours were incredible. Highly recommended for anyone looking for a premium travel experience.\"",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena & Marcus",
    date: "22/09/2025",
    text: "\"Our honeymoon in the Maldives was an absolute dream. The overwater villa, the seamless transfers, and the incredible attention to detail made this the best vacation we've ever had. Truly exceptional service!\"",
    rating: 5,
  },
  {
    id: 4,
    name: "David W.",
    date: "14/07/2025",
    text: "\"I travel frequently for business, but booking my personal vacation to Japan through EasyTrip was a revelation. Unmatched luxury and zero stress. They handled absolutely everything with utmost professionalism.\"",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#64748B] font-semibold text-sm tracking-[0.2em] uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
            Words From Our Travelers
          </h2>
        </div>

        <div className="relative w-full pb-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletActiveClass: "swiper-pagination-bullet-active !bg-[#2563EB]",
            }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="w-full !pb-16"
          >
            {REVIEWS.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <motion.div 
                  className="bg-white h-full rounded-[24px] p-6 md:p-8 shadow-[0_10px_40px_rgba(15,23,42,0.04)] flex flex-col justify-between"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-[#475569] text-sm md:text-[15px] leading-relaxed mb-6 font-medium">
                    {review.text}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-5 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <User className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[#0F172A] font-bold text-xs uppercase tracking-wide">
                          {review.name}
                        </span>
                        <span className="text-[#94A3B8] text-[10px] mt-0.5">
                          {review.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
