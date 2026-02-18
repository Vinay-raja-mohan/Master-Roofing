"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="section bg-white">
      <div className="container-custom grid md:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <Image
            src="/images/warehouse1.png"
            alt="Factory Interior"
            width={600}
            height={500}
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
          />

          <div className="absolute bottom-6 left-6 bg-white p-6 rounded-2xl shadow-xl border-l-4 border-orange-500 animate-fade-in-up">
            <p className="text-4xl font-extrabold text-blue-900 leading-none">15+</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Years of Excellence</p>
          </div>
        </motion.div>

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-2 block">Who We Are</span>
          <h2 className="text-4xl font-bold mb-6 text-slate-900 leading-tight">Engineering the Skyline of Tomorrow</h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            We don't just build roofs; we engineer protection. With over a decade of expertise in metallurgy and structural engineering, Master Roofing delivers industrial solutions that define reliability.
          </p>

          <ul className="space-y-4 mb-8">
            {["IS:2062 Grade Steel Assurance", "Precision Roll-Forming Technology", "End-to-End Project Management"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                <CheckCircle2 className="text-orange-500" size={20} />
                {item}
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn-primary">
            Read Our Story
          </a>
        </motion.div>
      </div>
    </section>
  );
}
