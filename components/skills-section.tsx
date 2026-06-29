"use client";

import { motion, type Variants } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/portfolio";

const groupVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] }
  }
};

export function SkillsSection() {
  return (
    <AnimatedSection id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="A compact toolkit for data-driven products."
        description="Core programming, analytics, visualization, machine learning and product tooling organized into focused skill clusters."
      />

      <motion.div
        variants={groupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <motion.article
              key={group.title}
              variants={cardVariants}
              whileHover={{ y: -9, rotateX: 2, rotateY: -2 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="glass premium-border card-hover group rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-300/22 bg-blue-500/12 text-blue-200 shadow-lg shadow-blue-500/12 transition duration-300 group-hover:scale-105 group-hover:border-blue-300/40 group-hover:bg-blue-500/18 group-hover:shadow-blue-500/28">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.38, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3, scale: 1.045 }}
                    className="rounded-full border border-white/10 bg-white/[0.052] px-3.5 py-2 text-sm font-medium text-slate-200 shadow-sm shadow-black/10 backdrop-blur-xl transition hover:border-blue-300/35 hover:bg-blue-500/12 hover:text-white hover:shadow-blue-500/15"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </AnimatedSection>
  );
}
