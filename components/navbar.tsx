"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 72], ["rgba(0,0,0,0)", "rgba(2,6,23,0.78)"]);
  const borderColor = useTransform(scrollY, [0, 72], ["rgba(148,163,184,0)", "rgba(148,163,184,0.18)"]);
  const boxShadow = useTransform(scrollY, [0, 72], ["0 0 0 rgba(0,0,0,0)", "0 18px 60px rgba(0,0,0,0.28)"]);

  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-28% 0px -58% 0px",
        threshold: [0.12, 0.28, 0.48]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      style={{ background, borderColor, boxShadow }}
      className="fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-2xl"
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="#home" className="group flex items-center gap-3" aria-label="Go to home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-300/30 bg-blue-500/12 text-sm font-bold text-blue-100 shadow-lg shadow-blue-500/20 transition group-hover:scale-105 group-hover:border-blue-200/50 group-hover:shadow-blue-500/35">
            SA
          </span>
          <span className="text-sm font-semibold text-white transition-colors group-hover:text-blue-200 sm:text-base">
            {profile.logo}
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.045] p-1 shadow-2xl shadow-black/20 backdrop-blur-2xl md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                activeSection === item.href.slice(1) ? "text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {activeSection === item.href.slice(1) ? (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-full border border-blue-300/20 bg-blue-500/14 shadow-lg shadow-blue-500/10"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              ) : (
                <span className="absolute inset-0 rounded-full opacity-0 transition hover:bg-white/8 hover:opacity-100" />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href={profile.resumeUrl}
            className="rounded-full border border-blue-300/30 bg-blue-500/14 px-5 py-2.5 text-sm font-semibold text-blue-100 shadow-lg shadow-blue-500/10 transition hover:-translate-y-0.5 hover:border-blue-200/55 hover:bg-blue-500/22 hover:shadow-blue-500/25"
            download
          >
            Resume
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] text-white shadow-lg shadow-black/20 transition hover:border-blue-300/35 hover:bg-blue-500/10 md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-5 mb-4 rounded-2xl border border-white/10 bg-slate-950/92 p-2 shadow-2xl shadow-black/45 backdrop-blur-2xl md:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  activeSection === item.href.slice(1)
                    ? "bg-blue-500/14 text-white"
                    : "text-slate-200 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={profile.resumeUrl}
              download
              onClick={() => setOpen(false)}
              className="mt-1 block rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20"
            >
              Download Resume
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
