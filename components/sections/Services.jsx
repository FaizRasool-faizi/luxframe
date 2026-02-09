"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { fadeUp } from "@/lib/animations";

const services = [
  {
    title: "Wedding Photography",
    description:
      "Cinematic storytelling capturing emotions, rituals, and timeless moments with refined elegance.",
  },
  {
    title: "Portrait Sessions",
    description:
      "Intimate portrait experiences designed with artistic lighting and personal storytelling.",
  },
  {
    title: "Fashion & Editorial",
    description:
      "High-end editorial photography for designers, brands, and creative professionals.",
  },
  {
    title: "Event Coverage",
    description:
      "Discreet, cinematic documentation of corporate and private events with premium detail.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-black">
      <Container>
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-24 max-w-xl"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Services
          </h2>
          <p className="text-white/60">
            Carefully curated photography services for clients who value artistry and detail.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 cursor-pointer">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#c7a76d]/40 via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-700" />

              {/* Card */}
              <div className="relative rounded-xl p-12 bg-black border border-white/10 
                transition-all duration-700 
                group-hover:-translate-y-2 
                group-hover:border-white/30 
                group-hover:shadow-[0_30px_80px_-20px_rgba(199,167,109,0.25)]"
              >
                <h3 className="text-2xl font-light mb-4 tracking-wide">
                  {service.title}
                </h3>

                <p className="text-white/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
