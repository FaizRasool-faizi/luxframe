"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { fadeUp } from "@/lib/animations";

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Bride",
    feedback:
      "LUXFRAME captured every moment of my wedding with such elegance. The photos are cinematic and timeless.",
  },
  {
    name: "Bilal Ahmed",
    role: "Fashion Designer",
    feedback:
      "The editorial shoot exceeded all expectations. Every shot feels curated and luxurious.",
  },
  {
    name: "Sara Malik",
    role: "Corporate Client",
    feedback:
      "Professional, creative, and incredibly detailed. Highly recommend for high-end events.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-black">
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
            What Clients Say
          </h2>
          <p className="text-white/60">
            Real feedback from people who value cinematic photography.
          </p>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative group rounded-xl p-8 bg-black border border-white/10 transition duration-700 hover:-translate-y-2 hover:shadow-[0_25px_60px_-15px_rgba(199,167,109,0.25)]"
            >
              <p className="text-white/70 leading-relaxed mb-6">
                "{testi.feedback}"
              </p>
              <p className="font-light text-white/80">
                — {testi.name}, {testi.role}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
