"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";

/** Draws a brighter line over the timeline rail as the reader moves down the entries. */
export function TimelineTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 65%"] });
  // Reduced motion shows the finished line.
  const progress = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0, 1]);
  const scaleY = useSpring(progress, { stiffness: 280, damping: 34 });

  return (
    <div ref={ref} className="relative">
      {children}
      {/* left-5 and top/bottom-5 match the px-4 py-5 list and the ml-1 border of each entry. */}
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduced ? progress : scaleY }}
        className="absolute top-5 bottom-5 left-5 w-px origin-top bg-fg-subtle"
      />
    </div>
  );
}
