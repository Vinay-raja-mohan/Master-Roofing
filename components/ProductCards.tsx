"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Color Coated Profiles",
    desc: "Aesthetic durability with superior corrosion resistance for coastal and heavy-rainfall zones.",
    image: "/images/product_roofing_sheet_1771439741277.png",
  },
  {
    id: 2,
    title: "Turnkey PEB Structures",
    desc: "Pre-engineered buildings designed for speed, strength, and maximum internal volume.",
    image: "/images/product_industrial_shed_1771439755924.png",
  },
  {
    id: 3,
    title: "Daylight Solutions",
    desc: "High-impact polycarbonate sheets that reduce energy costs by maximizing natural light.",
    image: "/images/product_polycarbonate_sheet_1771439896874.png",
  },
];

export default function ProductCards() {
  return (
    <section id="products" className="section bg-slate-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-2 block">
            Our Expertise
          </span>
          <h2 className="text-4xl font-bold text-slate-900">
            World-Class Solutions
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-8">
                <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-orange-500 transition-colors">
                  {product.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  {product.desc}
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 font-bold text-slate-800 uppercase text-xs tracking-wider group-hover:text-orange-500 transition-colors"
                >
                  View Specs <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
