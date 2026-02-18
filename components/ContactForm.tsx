"use client";

import { useState } from "react";
import { CheckCircle2, Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="section bg-slate-50 relative">
      <div className="container-custom">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-5">
          {/* Info Side */}
          <div className="lg:col-span-2 bg-blue-900 p-10 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6 text-white">Ready to Build?</h3>
              <p className="text-blue-50 mb-10 leading-relaxed font-medium">
                Get a comprehensive quote within 24 hours. Let's discuss your project requirements.
              </p>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-blue-200 font-bold mb-2">Headquarters</h4>
                  <div className="flex gap-3">
                    <MapPin className="text-orange-500 shrink-0" />
                    <p className="font-semibold">Industrial Area Phase III, Bangalore, India</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-blue-200 font-bold mb-2">Contact</h4>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-3 items-center">
                      <Phone className="text-orange-500 shrink-0" size={18} />
                      <p className="font-semibold">+91 98765 00000</p>
                    </div>
                    <div className="flex gap-3 items-center">
                      <Mail className="text-orange-500 shrink-0" size={18} />
                      <p className="font-semibold">sales@masterroofing.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3 p-10 lg:p-16">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Name</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Phone</label>
                  <input type="tel" required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 outline-none transition-all" placeholder="+91" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Requirement</label>
                <select className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 outline-none transition-all appearance-none cursor-pointer">
                  <option>Roofing Sheets</option>
                  <option>PEB Structure</option>
                  <option>Polycarbonate sheets</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 outline-none transition-all resize-none" placeholder="Describe your project..."></textarea>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <input type="checkbox" required id="terms" className="accent-blue-900 w-4 h-4 cursor-pointer" />
                <label htmlFor="terms" className="text-sm text-slate-500 cursor-pointer select-none">I agree to the terms and privacy policy.</label>
              </div>

              <button
                type="submit"
                disabled={status !== "idle"}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 ${status === "success" ? "bg-green-600 hover:bg-green-700" : "bg-blue-900 hover:bg-blue-800"
                  }`}
              >
                {status === "loading" ? (
                  "Sending..."
                ) : status === "success" ? (
                  <>
                    <CheckCircle2 size={20} /> Request Sent!
                  </>
                ) : (
                  "Send Request"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
