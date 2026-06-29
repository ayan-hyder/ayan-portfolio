"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { highlights, profile } from "@/data/portfolio";

export function AboutSection() {
  return (
    <AnimatedSection id="about">
      <SectionHeading
        eyebrow="About"
        title="Building intelligent, practical systems from data."
        description="A focused computer science engineering student shaping raw data into models, insights and useful products."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
          className="glass premium-border card-hover rounded-3xl p-7 sm:p-10"
        >
          <p className="text-lg leading-9 text-slate-300 sm:text-xl sm:leading-10">{profile.bio}</p>
          <p className="mt-7 text-base leading-8 text-slate-400 sm:text-lg sm:leading-9">{profile.availability}</p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.56, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="card-hover rounded-2xl border border-blue-300/16 bg-blue-500/[0.06] p-5 shadow-lg shadow-blue-500/5 backdrop-blur-xl"
            >
              <div className="mb-5 h-1.5 w-10 rounded-full bg-blue-400 shadow-lg shadow-blue-400/40" />
              <p className="text-base font-semibold text-white">{highlight}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
