"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { contactLinks, profile } from "@/data/portfolio";

export function ContactSection() {
  return (
    <AnimatedSection id="contact" className="pb-16">
      <SectionHeading
        eyebrow="Contact"
        title="Ready for internships and entry-level ML roles."
        description="Connect through GitHub or LinkedIn, or download the resume for a concise overview of skills and project work."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass premium-border mx-auto max-w-4xl rounded-3xl p-6 sm:p-9"
      >
        <div className="grid gap-7 md:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-300">Let&apos;s connect</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">{profile.name}</h3>
            <p className="mt-5 text-base leading-8 text-slate-400">{profile.availability}</p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              const isExternal = link.href.startsWith("http");
              const isDownload = link.href.endsWith(".pdf");

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  download={isDownload}
                  className="group flex min-h-24 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 shadow-lg shadow-black/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-300/35 hover:bg-blue-500/11 hover:shadow-blue-500/14"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-300/10 bg-blue-500/12 text-blue-100 transition duration-300 group-hover:scale-105 group-hover:border-blue-200/35 group-hover:bg-blue-500 group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0 text-sm font-semibold text-white">{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </motion.div>
    </AnimatedSection>
  );
}
