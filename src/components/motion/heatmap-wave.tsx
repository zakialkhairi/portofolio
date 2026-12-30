"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

// 52 columns: the last one starts at 0.41s and ends at 0.55s.
const column = {
  hidden: { opacity: 0, y: 4 },
  shown: (index: number) => ({ opacity: 1, y: 0, transition: { delay: index * 0.008, duration: 0.14 } }),
};

export function HeatmapWave({ label, children }: { label: string; children: ReactNode }) {
  return (
    <motion.div
      dir="ltr"
      role="img"
      aria-label={label}
      className="mx-auto flex w-max gap-[3px]"
      initial="hidden"
      whileInView="shown"
      // Half of its height, as a margin. An amount would also count the columns that narrow phones
      // clip, and under 370px that share can never be reached.
      viewport={{ once: true, margin: "0px 0px -54px 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function WaveColumn({ index, children }: { index: number; children: ReactNode }) {
  return (
    <motion.div data-reveal custom={index} variants={column} className="flex flex-col gap-[3px]">
      {children}
    </motion.div>
  );
}
