"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  size: 1.5 + (index % 4),
  delay: (index % 11) * 0.38,
  duration: 11 + (index % 8)
}));

export function Particles() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{ y: [-18, 18, -18], scale: [1, 1.06, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -22, 0], y: [12, -16, 12] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-400/8 blur-3xl"
      />
      <motion.div
        animate={{ x: [-14, 18, -14], y: [-12, 16, -12] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-0 h-72 w-72 rounded-full bg-blue-400/7 blur-3xl"
      />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-blue-200/35 shadow-[0_0_16px_rgba(96,165,250,0.42)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size
          }}
          animate={{
            y: [-18, 20, -18],
            opacity: [0.12, 0.58, 0.12],
            scale: [1, 1.28, 1]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
