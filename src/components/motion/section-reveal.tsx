"use client";

import { motion } from "motion/react";
import { type ReactNode, useState } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Rises into view once. data-shown also starts the draw-in of the .draw-line rule inside. */
export function SectionReveal({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);
  return (
    <motion.div
      data-reveal
      data-shown={shown}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: EASE }}
      onViewportEnter={() => setShown(true)}
    >
      {children}
    </motion.div>
  );
}
