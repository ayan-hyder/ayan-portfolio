"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row sm:text-left"
      >
        <p>© 2026 Syed Ayan Hyder. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <Code2 size={16} className="text-blue-300" />
          Made with Next.js, Tailwind CSS and Framer Motion
        </p>
      </motion.div>
    </footer>
  );
}
