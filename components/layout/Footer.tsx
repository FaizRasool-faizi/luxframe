"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">

      {/* Thin Golden Glow Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c7a76d] to-transparent opacity-70" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 lg:px-12 py-10"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <h2 className="text-sm tracking-[0.3em] font-light">
            LUXFRAME
          </h2>

          {/* Links */}
          <div className="flex items-center gap-6 text-xs tracking-wide text-white/60">
            {["About", "Portfolio", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[10px] text-white/40">
            © {new Date().getFullYear()} All Rights Reserved
          </p>

        </div>
      </motion.div>

    </footer>
  );
}
