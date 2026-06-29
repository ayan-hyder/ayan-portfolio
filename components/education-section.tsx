"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/portfolio";

export function EducationSection() {
  return (
    <AnimatedSection id="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic foundation in computer science."
        description="A focused engineering background supporting machine learning, analytics and modern software development."
      />

      <div className="mx-auto max-w-3xl">
        <div className="relative pl-8">
          <div className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-blue-400 via-cyan-300/50 to-transparent" />
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="glass relative rounded-3xl p-7"
              >
                <div className="absolute -left-[2.4rem] top-8 flex h-9 w-9 items-center justify-center rounded-full border border-blue-300/30 bg-blue-500 text-white shadow-lg shadow-blue-500/30">
                  <Icon size={18} />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">{item.board}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{item.degree}</h3>
                <p className="mt-2 text-lg text-slate-300">{item.field}</p>
                <p className="mt-4 text-base text-slate-400">{item.institution}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
