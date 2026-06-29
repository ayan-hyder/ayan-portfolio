"use client";

import { motion, useMotionTemplate, useMotionValue, type Variants } from "framer-motion";
import { ArrowDown, Download, GitBranch, Network } from "lucide-react";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { Counter } from "@/components/counter";
import { ProfileImage } from "@/components/profile-image";
import { profile, stats } from "@/data/portfolio";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.13, delayChildren: 0.16 }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] }
  }
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();

    if (!rect) {
      return;
    }

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden px-5 pb-20 pt-36 sm:px-8 sm:pb-24 sm:pt-40 lg:px-10 lg:pb-28"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background: useMotionTemplate`radial-gradient(560px circle at ${mouseX}px ${mouseY}px, rgba(59,130,246,0.13), rgba(34,211,238,0.045) 24%, transparent 55%)`
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [-12, 22, -12], scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[7%] top-36 h-60 w-60 rounded-full bg-blue-500/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [14, -18, 14], scale: [1.04, 1, 1.04] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-24 right-[12%] h-80 w-80 rounded-full bg-cyan-400/9 blur-3xl"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto grid w-full max-w-6xl items-center gap-14 text-center sm:gap-16"
      >
        <motion.div variants={item}>
          <ProfileImage />
        </motion.div>

        <div className="mx-auto max-w-5xl">
          <motion.p
            variants={item}
            className="mb-6 inline-flex max-w-full rounded-full border border-blue-300/22 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-100 shadow-lg shadow-blue-500/10 backdrop-blur-xl"
          >
            {profile.location} - Open to Data Science, ML and AI opportunities
          </motion.p>
          <motion.h1
            variants={item}
            className="text-gradient mx-auto max-w-5xl text-5xl font-semibold leading-[1.02] sm:text-7xl lg:text-8xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p variants={item} className="mt-7 text-xl font-medium text-blue-100 sm:text-2xl">
            {profile.headline}
          </motion.p>
          <motion.p
            variants={item}
            className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg sm:leading-9"
          >
            {profile.bio}
          </motion.p>

          <motion.div variants={item} className="mt-11 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              href={profile.resumeUrl}
              download
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-300 hover:-translate-y-1 hover:bg-blue-400 hover:shadow-xl hover:shadow-blue-400/35 active:translate-y-0"
            >
              <Download size={18} className="transition group-hover:-translate-y-0.5" />
              Download Resume
            </Link>
            <Link
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-300/40 hover:bg-white/[0.09] hover:shadow-xl hover:shadow-blue-500/15 active:translate-y-0"
            >
              <GitBranch size={18} />
              GitHub
            </Link>
            <Link
              href={profile.linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.09] hover:shadow-xl hover:shadow-cyan-500/15 active:translate-y-0"
            >
              <Network size={18} />
              LinkedIn
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="glass premium-border mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 rounded-3xl p-5 text-center sm:grid-cols-3 sm:p-6 sm:text-left"
        >
          {stats.map((stat) => (
            <Counter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </motion.div>

        <motion.div variants={item} className="flex justify-center">
          <Link
            href="#about"
            aria-label="Scroll down"
            className="flex h-12 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-blue-100 shadow-lg shadow-blue-500/10 transition hover:-translate-y-0.5 hover:border-blue-300/40 hover:bg-blue-500/12"
          >
            <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <ArrowDown size={17} />
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
