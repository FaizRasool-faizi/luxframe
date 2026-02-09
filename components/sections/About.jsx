"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { fadeUp } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="py-32 bg-black">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="/images/about.jpg"
              alt="Photographer portrait"
              className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition duration-700"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Behind the Lens
            </h2>

            <p className="text-white/70 leading-relaxed mb-6">
              I am a Pakistan-based photographer focused on capturing moments that feel
              cinematic, emotional, and timeless. My work blends storytelling with
              refined aesthetics to create images that live beyond trends.
            </p>

            <p className="text-white/70 leading-relaxed">
              From intimate portraits to grand celebrations, every frame is crafted
              with intention, patience, and an obsession for detail.
            </p>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
