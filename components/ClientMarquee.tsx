"use client";

import { motion } from "framer-motion";
import { Building2, Truck, HardHat, Warehouse, Factory } from "lucide-react";

const clients = [
  { name: "Tata Steel", icon: Building2 },
  { name: "DHL Express", icon: Truck },
  { name: "L&T Construction", icon: HardHat },
  { name: "Amazon Warehousing", icon: Warehouse },
  { name: "Reliance Industries", icon: Factory },
  { name: "FedEx", icon: Truck },
];

export default function ClientMarquee() {
  return (
    <div className="py-10 bg-white border-b border-slate-100 overflow-hidden">
      <motion.div
        className="flex gap-16 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
      >
        {[...clients, ...clients].map((client, i) => (
          <div key={i} className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity cursor-default">
            <client.icon size={28} className="text-blue-900" />
            <span className="text-xl font-bold text-slate-400 uppercase tracking-widest">
              {client.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
