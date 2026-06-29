"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 42, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
  }
};

export function AnimatedSection({
  id,
  children,
  className = ""
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-110px" }}
      className={`relative mx-auto w-full max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32 ${className}`}
    >
      {children}
    </motion.section>
  );
}
