"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/components/motion/section-reveal";

type StaggerItemProps = { index: number; className?: string; children: ReactNode };

/** List row or pill. The delay is capped, so long lists never feel slow. */
export function StaggerItem({ index, className, children }: StaggerItemProps) {
  return (
    <motion.li
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: EASE, delay: Math.min(index * 0.035, 0.21) }}
    >
      {children}
    </motion.li>
  );
}
