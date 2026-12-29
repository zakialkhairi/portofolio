"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";

/** How far the tick track slides over a full scroll, in px. */
const TRAVEL = 180;
const ZONES = ["A", "B", "C", "D", "E", "F", "G", "H"];

export function MicroRuler() {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 400, damping: 40, restDelta: 0.001 });
  const progress = reduced ? scrollYProgress : smooth;

  const trackY = useTransform(smooth, [0, 1], [0, -TRAVEL]);
  const markerY = useTransform(progress, (value) => `${value * 100}%`);
  const percent = useTransform(scrollYProgress, (value) => `${String(Math.round(value * 100)).padStart(2, "0")}%`);

  return (
    <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] flex-col bg-bg text-center font-mono text-[0.6875rem] leading-tight text-fg-subtle">
      <p className="border-b border-edge py-2">
        SCALE
        <br />
        1:1
      </p>

      <div className="relative flex-1 overflow-hidden">
        <motion.svg
          style={{ y: reduced ? 0 : trackY }}
          width="12"
          className="absolute top-0 right-0 h-[calc(100%+180px)] will-change-transform"
        >
          <pattern id="ruler-ticks" width="12" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 .5H12M6 8.5H12M6 16.5H12M6 24.5H12M6 32.5H12" className="stroke-edge-interactive" />
          </pattern>
          <rect width="12" height="100%" fill="url(#ruler-ticks)" />
        </motion.svg>

        <ol className="absolute inset-0 flex flex-col divide-y divide-edge">
          {ZONES.map((zone) => (
            <li key={zone} className="flex flex-1 items-center pl-2">
              {zone}
            </li>
          ))}
        </ol>

        <motion.div style={{ y: markerY }} className="absolute inset-x-0 top-0 bottom-px">
          <span className="block h-px bg-fg" />
        </motion.div>
      </div>

      <motion.p className="border-t border-edge py-2 tabular-nums">{percent}</motion.p>
    </div>
  );
}
