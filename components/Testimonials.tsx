"use client";

import { Star, User, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Malhotra",
    role: "Director, Apex Logistics",
    text: "The structural integrity of the PEB shed they built for us is phenomenal. Delivered on time and within budget.",
    rating: 5,
  },
  {
    id: 2,
    name: "Vikram Singh",
    role: "Plant Manager, Tata Steel",
    text: "We switched to Master Roofing's color-coated sheets and the temperature difference inside the factory is noticeable.",
    rating: 5,
  },
  {
    id: 3,
    name: "Anjali Desai",
    role: "Lead Architect",
    text: "Professional team. The skylights have reduced our electricity bill by 15%. Highly recommended.",
    rating: 4,
  },
  {
    id: 4,
    name: "Suresh Reddy",
    role: "Owner, Reddy Warehousing",
    text: "Excellent service and top-notch quality. The team was very professional and completed the project ahead of schedule.",
    rating: 5,
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "Operations Head, Green Valley Farms",
    text: "The polycarbonate sheets are durable and provide great natural light. Very happy with the installation.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [items, setItems] = useState(testimonials);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-slide effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [items, isAutoPlaying]);

  const nextSlide = () => {
    setItems((prev) => {
      const newItems = [...prev];
      const first = newItems.shift();
      if (first) newItems.push(first);
      return newItems;
    });
  };

  const prevSlide = () => {
    setItems((prev) => {
      const newItems = [...prev];
      const last = newItems.pop();
      if (last) newItems.unshift(last);
      return newItems;
    });
  };

  return (
    <section className="bg-slate-900 py-24 text-white overflow-hidden relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-2 block">
            Testimonials
          </span>
          <h2 className="text-4xl font-bold text-white">
            Trusted by Industry Leaders
          </h2>
        </div>

        <div
          className="relative px-12 md:px-16"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-blue-900 transition-all duration-300 group"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-blue-900 transition-all duration-300 group"
          >
            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Cards Container */}
          <div className="flex gap-6 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.slice(0, 3).map((t) => (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="flex-1 min-w-[100%] md:min-w-[calc(33.333%-16px)] bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl relative group hover:bg-white/10 transition-colors duration-300"
                >
                  <div className="flex gap-1 mb-6 text-yellow-400">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={18}
                        fill={j < t.rating ? "currentColor" : "none"}
                        className={j < t.rating ? "text-yellow-400" : "text-gray-600"}
                      />
                    ))}
                  </div>
                  <p className="text-lg italic text-slate-300 mb-8 leading-relaxed">
                    "{t.text}"
                  </p>
                  <div>
                    <h4 className="font-bold text-white text-lg">{t.name}</h4>
                    <p className="text-slate-400 text-sm">{t.role}</p>
                  </div>

                  {/* User Icon */}
                  <div className="absolute bottom-6 right-6 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <User size={24} fill="white" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
