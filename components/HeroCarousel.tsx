"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/slide1.jpg",
    title: "Engineered for",
    highlight: "Permamance",
    desc: "Advanced roofing systems designed to withstand the toughest industrial environments.",
    cta1: "Explore Solutions",
    cta2: "Contact Us",
  },
  {
    id: 2,
    image: "/images/slide2.jpg",
    title: "Future-Ready",
    highlight: "Infrastructure",
    desc: "Turnkey industrial sheds that optimize space, light, and operational efficiency.",
    cta1: "View Projects",
    cta2: "Get Quote",
  },
  {
    id: 3,
    image: "/images/slide3.jpg",
    title: "Sustainable",
    highlight: "Innovations",
    desc: "Eco-friendly roofing solutions that reduce energy costs and environmental impact.",
    cta1: "Learn More",
    cta2: "Contact Us",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={slides[current].image}
              alt="Hero Background"
              fill
              className="object-cover"
              priority
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 to-black/60" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center px-6 md:px-12 pt-24">
            <div className="max-w-3xl">
              <motion.h1
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight text-left"
              >
                {slides[current].title}{" "}
                <span className="text-orange-500 block">{slides[current].highlight}</span>
              </motion.h1>

              <motion.p
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl text-slate-200 mb-10 font-light max-w-xl text-left"
              >
                {slides[current].desc}
              </motion.p>

              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-start"
              >
                <a href="#products" className="btn-primary !py-4 !px-10 !text-base">
                  {slides[current].cta1}
                </a>
                <a href="#contact" className="btn-secondary !py-4 !px-10 !text-base !bg-transparent !text-white !border-white hover:!bg-white hover:!text-blue-900">
                  {slides[current].cta2}
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-12 right-12 z-20 flex gap-4">
        <button
          onClick={prevSlide}
          className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-blue-900 transition-all duration-300"
        >
          <ArrowLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-blue-900 transition-all duration-300"
        >
          <ArrowRight size={24} />
        </button>
      </div>
    </section>
  );
}
