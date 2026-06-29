"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolio";

export function ProfileImage() {
  const [imageReady, setImageReady] = useState(true);

  return (
    <motion.div className="relative mx-auto w-fit">
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.42, 0.82, 0.42], scale: [0.92, 1.08, 0.92] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-blue-500/25 blur-3xl"
      />
      <motion.div
        whileHover={{ scale: 1.045, rotate: 0.5 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        className="blue-glow premium-border relative mx-auto flex aspect-square w-44 items-center justify-center overflow-hidden rounded-full border border-blue-300/35 bg-slate-950 shadow-2xl shadow-blue-500/20 sm:w-52 lg:w-60"
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_20%,rgba(34,211,238,0.24),transparent_34%),linear-gradient(135deg,rgba(59,130,246,0.18),rgba(2,6,23,0.9))]" />
        {imageReady ? (
          <Image
            src={profile.profileImage}
            alt={`${profile.name} profile photo`}
            fill
            priority
            sizes="(max-width: 640px) 11rem, (max-width: 1024px) 13rem, 15rem"
            className="relative z-10 object-cover transition duration-700 hover:scale-105"
            onError={() => setImageReady(false)}
          />
        ) : (
          <div className="relative z-10 flex h-full w-full items-center justify-center text-5xl font-bold text-blue-100 sm:text-6xl">
            {profile.initials}
          </div>
        )}
        <div className="absolute inset-2 rounded-full border border-white/12" />
      </motion.div>
    </motion.div>
  );
}
