"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { type PointerEvent, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import { siteConfig } from "@/data/site-config";

const CROSSHAIR = { stiffness: 350, damping: 35 };
const MAGNET = { stiffness: 180, damping: 22, mass: 0.5 };
/** Furthest the text leans toward the cursor, in px. Reached at the edge of the banner. */
const REACH = { x: 16, y: 10 };

/**
 * Cover banner with the availability line. The text leans toward a mouse and springs back when it
 * leaves, and drifts away on scroll. Everything moves through motion values, so React stays idle.
 */
export function MagneticHeroStatus() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 24]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.96]);

  const leanX = useMotionValue(0);
  const leanY = useMotionValue(0);
  const x = useSpring(leanX, MAGNET);
  const y = useSpring(leanY, MAGNET);

  const left = useMotionValue(0);
  const top = useMotionValue(0);
  const smoothLeft = useSpring(left, CROSSHAIR);
  const smoothTop = useSpring(top, CROSSHAIR);
  const [tracking, setTracking] = useState(false);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    left.set(event.clientX - box.left);
    top.set(event.clientY - box.top);
    // MotionConfig does not reach motion values, so reduced motion is handled here.
    if (!reduced) {
      leanX.set(((event.clientX - box.left) / box.width - 0.5) * 2 * REACH.x);
      leanY.set(((event.clientY - box.top) / box.height - 0.5) * 2 * REACH.y);
    }
    if (tracking) return;
    // Start under the cursor instead of flying in from the corner.
    smoothLeft.jump(left.get());
    smoothTop.jump(top.get());
    setTracking(true);
  }

  function release() {
    leanX.set(0);
    leanY.set(0);
    setTracking(false);
  }

  return (
    <div
      ref={ref}
      onPointerMove={follow}
      onPointerLeave={release}
      className="screen-line-after flex h-40 items-center justify-center bg-bg px-7 text-center sm:h-48"
    >
      <motion.div style={{ y: drift, scale }}>
        <motion.div data-hero-status style={{ x, y }}>
          <p className="font-display text-2xl leading-[1.2] text-balance text-fg sm:text-[2rem]">
            {siteConfig.availability}
          </p>
          <p className="mt-3 text-[0.8125rem] leading-5 text-fg-muted">
            <span
              aria-hidden="true"
              className="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-status align-middle [animation-duration:4s]"
            />
            {siteConfig.availabilityNote}
          </p>
        </motion.div>
      </motion.div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300 ${tracking ? "opacity-100" : "opacity-0"}`}
      >
        <motion.span style={{ x: reduced ? left : smoothLeft }} className="absolute inset-y-0 left-0 w-px bg-fg/9" />
        <motion.span style={{ y: reduced ? top : smoothTop }} className="absolute inset-x-0 top-0 h-px bg-fg/9" />
      </div>
    </div>
  );
}
