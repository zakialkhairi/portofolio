"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { type PointerEvent, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import { ZkMark } from "@/components/shell/marks";

const FOLLOW = { stiffness: 350, damping: 35 };

/** Cover banner: the ZK mark drifts away on scroll, and a mouse gets two faint crosshair lines. */
export function HeroCover() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 26]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.96]);
  // The dim is not movement, so reduced motion keeps it.
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  const x = useMotionValue(0);
  const top = useMotionValue(0);
  const smoothX = useSpring(x, FOLLOW);
  const smoothTop = useSpring(top, FOLLOW);
  const [tracking, setTracking] = useState(false);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - box.left);
    top.set(event.clientY - box.top);
    if (tracking) return;
    // Start under the cursor instead of flying in from the corner.
    smoothX.jump(x.get());
    smoothTop.jump(top.get());
    setTracking(true);
  }

  return (
    <div
      ref={ref}
      onPointerMove={follow}
      onPointerLeave={() => setTracking(false)}
      className="hatch screen-line-after flex h-36 items-center justify-center sm:h-44"
    >
      <motion.div data-hero-mark style={{ y, scale, opacity }} className="text-fg-subtle">
        <ZkMark draw className="h-12 sm:h-14" />
      </motion.div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300 ${tracking ? "opacity-100" : "opacity-0"}`}
      >
        <motion.span style={{ x: reduced ? x : smoothX }} className="absolute inset-y-0 left-0 w-px bg-fg/9" />
        <motion.span style={{ y: reduced ? top : smoothTop }} className="absolute inset-x-0 top-0 h-px bg-fg/9" />
      </div>
    </div>
  );
}
