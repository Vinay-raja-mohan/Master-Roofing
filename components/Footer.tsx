import Link from "next/link";
import { Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="container-custom grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 pr-8">
          <Link href="/" className="text-2xl font-bold text-white block mb-6">
            Master Roofing
          </Link>
          <p className="leading-relaxed mb-6 max-w-sm">
            The trusted standard in industrial infrastructure. Innovation, durability, and trust woven into every sheet.
          </p>
          <div className="flex gap-4">
            {[Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Solutions</h4>
          <ul className="space-y-4">
            {["Industrial Sheets", "Warehouses", "Commercial Sheds", "Accessories"].map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-orange-500 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4">
            {["About Us", "Projects", "Safety Standards", "Contact Us"].map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-orange-500 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-custom mt-16 pt-8 border-t border-slate-800 text-sm text-center">
        &copy; {new Date().getFullYear()} Master Roofing. All rights reserved.
      </div>
    </footer>
  );
}
