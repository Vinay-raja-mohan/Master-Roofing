"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Shapes } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
        ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between md:grid md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Logo - Left */}
        <Link href="/" className="flex items-center gap-2 group justify-self-start">
          <div className={`${scrolled ? "bg-blue-900 text-white" : "bg-white text-blue-900"} p-2 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
            <Shapes size={24} />
          </div>
          <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? "text-slate-900" : "text-white"}`}>
            Master Roofing
          </span>
        </Link>

        {/* Center Group: Nav Links Only */}
        <div className="hidden md:flex items-center gap-8 justify-self-center">
          {["Home", "Our Story", "Advantages"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className={`text-sm font-bold relative group transition-colors duration-300 ${scrolled ? "text-slate-800 hover:text-blue-900" : "text-white hover:text-blue-200"}`}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}

          {/* Dropdown */}
          <div className="relative group">
            <button className={`flex items-center gap-1 text-sm font-bold transition-colors duration-300 ${scrolled ? "text-slate-800 hover:text-blue-900" : "text-white hover:text-blue-200"}`}>
              Solutions <ChevronDown size={14} />
            </button>
            <div className="absolute top-full -left-4 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
              <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-2 w-48">
                {[
                  "Roofing Systems",
                  "PEB Structures",
                  "Polycarbonate",
                  "Accessories",
                ].map((subItem) => (
                  <Link
                    key={subItem}
                    href="#products"
                    className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-900 rounded-lg"
                  >
                    {subItem}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Button & Mobile Toggle */}
        <div className="flex items-center gap-4 justify-self-end">
          <Link
            href="#contact"
            className="hidden md:inline-flex btn-primary"
          >
            Get Quote
          </Link>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden ${scrolled ? "text-slate-900" : "text-white"}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} className="text-slate-800 relative z-50" /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 md:hidden ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex flex-col items-center gap-6">
          {["Home", "Our Story", "Solutions", "Advantages"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-2xl font-bold text-slate-800"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </Link>
          ))}
          <Link
            href="#contact"
            className="btn-primary mt-4"
            onClick={() => setIsOpen(false)}
          >
            Get Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
