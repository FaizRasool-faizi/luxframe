"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { fadeUp } from "@/lib/animations";

const images = [
  { src: "/images/portfolio/p1.jpg", title: "Wedding Story" },
  { src: "/images/portfolio/p2.jpg", title: "Portrait" },
  { src: "/images/portfolio/p3.jpg", title: "Fashion Editorial" },
  { src: "/images/portfolio/p4.jpg", title: "Couple Session" },
  { src: "/images/portfolio/p5.jpg", title: "Cinematic Moment" },
  { src: "/images/portfolio/p6.jpg", title: "Details" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-black">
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
            Selected Work
          </h2>
          <p className="text-white/60">
            A curated collection of moments, emotions, and visual stories.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {images.map((img, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group relative overflow-hidden"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end">
                <div className="p-6">
                  <p className="text-sm tracking-widest text-white/80">
                    {img.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
