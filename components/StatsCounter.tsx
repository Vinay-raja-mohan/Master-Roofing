"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: 2000, label: "Projects Delivered", suffix: "+" },
  { value: 50, label: "Mn Sq. Ft. Covered", suffix: "M+" },
  { value: 150, label: "Corporate Partners", suffix: "+" },
  { value: 15, label: "National Awards", suffix: "" },
];

export default function StatsCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="bg-gradient-to-r from-blue-900 to-blue-800 py-20 text-white">
      <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
        {stats.map((stat, i) => (
          <div key={i} className="p-4">
            <p className="text-5xl md:text-6xl font-black mb-2 flex justify-center">
              {isInView ? <CountUp end={stat.value} duration={2.5} /> : 0}
              <span className="text-orange-500">{stat.suffix}</span>
            </p>
            <p className="text-sm md:text-base uppercase tracking-widest opacity-80 font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
