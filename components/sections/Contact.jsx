"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { fadeUp } from "@/lib/animations";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-black">
      <Container>

        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20 max-w-xl"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Let’s Create Magic
          </h2>
          <p className="text-white/60">
            Have a vision in mind? Let’s craft cinematic memories together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">

          {/* Contact Info */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 text-white/80">
              <Mail className="text-[#c7a76d]" />
              <span>luxframe@email.com</span>
            </div>

            <div className="flex items-center gap-4 text-white/80">
              <Phone className="text-[#c7a76d]" />
              <span>+92 300 1234567</span>
            </div>

            <div className="flex items-center gap-4 text-white/80">
              <MapPin className="text-[#c7a76d]" />
              <span>Lahore, Pakistan</span>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 pt-6">
              <a
                href="#"
                className="p-3 border border-white/10 rounded-lg hover:border-[#c7a76d] hover:text-[#c7a76d] transition"
              >
                <Instagram size={18} />
              </a>

              <a
                href="#"
                className="p-3 border border-white/10 rounded-lg hover:border-[#c7a76d] hover:text-[#c7a76d] transition"
              >
                <Facebook size={18} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative group rounded-xl p-8 bg-black border border-white/10 transition duration-700 hover:shadow-[0_25px_60px_-15px_rgba(199,167,109,0.25)]"
          >
            <form className="space-y-6">

              {/* Name */}
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#c7a76d] outline-none transition"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#c7a76d] outline-none transition"
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#c7a76d] outline-none transition resize-none"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#c7a76d] text-black font-medium tracking-wide hover:bg-[#d4b87a] transition cursor-pointer"
              >
                Send Message ✨
              </button>

            </form>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
