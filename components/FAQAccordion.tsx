"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is the life expectancy of your roofing sheets?",
    a: "Our premium Galvalume sheets are designed to last 15-20 years with proper maintenance, resisting corrosion even in harsh industrial zones.",
  },
  {
    q: "Do you offer installation support?",
    a: "Yes, we provide end-to-end support including structural design, material supply, and on-site installation by certified engineers.",
  },
  {
    q: "Can standard PEB structures be customized?",
    a: "Absolutely. Every PEB structure, from column spans to height and crane loading capacity, is tailored to your specific operational needs.",
  },
];

export default function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="section bg-white max-w-4xl mx-auto">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-2 block">
            Common Questions
          </span>
          <h2 className="text-4xl font-bold text-slate-900">
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, i) => (
            <div
              key={i}
              className={`border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 ${activeIndex === i ? "shadow-lg border-blue-100" : "hover:shadow-sm"
                }`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="text-lg font-bold text-slate-800">
                  {item.q}
                </span>
                <div
                  className={`p-2 rounded-full transition-colors ${activeIndex === i
                      ? "bg-blue-900 text-white"
                      : "bg-slate-100 text-blue-900"
                    }`}
                >
                  {activeIndex === i ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>

              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
