"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export function Counter({
  value,
  suffix,
  label
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    const controls = animate(count, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1]
    });

    return controls.stop;
  }, [count, isInView, value]);

  return (
    <div ref={ref} className="min-w-0">
      <motion.p className="text-3xl font-semibold text-white sm:text-4xl">{rounded}</motion.p>
      <p className="mt-1 text-sm text-slate-400">{label}</p>
    </div>
  );
}
