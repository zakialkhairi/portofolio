"use client";

import { motion } from "motion/react";

const CROSS =
  "absolute -top-0.5 z-10 size-[5px] before:absolute before:inset-x-0 before:top-0.5 before:h-px before:bg-edge-strong after:absolute after:inset-y-0 after:left-0.5 after:w-px after:bg-edge-strong";

/** 5px crosshairs where the separator's top rule meets the rails. Lit in the middle half of the viewport. */
export function SeparatorMarks() {
  return ["-left-[3px]", "-right-[3px]"].map((side) => (
    <motion.span
      key={side}
      className={`${CROSS} ${side}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ margin: "-25% 0px -25% 0px" }}
      transition={{ duration: 0.4 }}
    />
  ));
}
