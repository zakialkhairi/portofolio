"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { type PointerEvent, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import { RotatingAvailability } from "@/components/motion/rotating-availability";

const LIGHT = { stiffness: 350, damping: 35 };
const MAGNET = { stiffness: 180, damping: 22, mass: 0.5 };
/** Furthest the text leans toward the cursor, in px. Reached at the edge of the banner. */
const REACH = { x: 16, y: 10 };

/**
 * Cover banner with the availability line. A mouse anywhere on it draws the text closer and brings a
 * faint light behind it. Scrolling lets the text drift and dim. Everything moves through
 * motion values, so React stays idle.
 */
export function MagneticHeroStatus() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  // From the first scrolled pixel until the banner is under the 56px header.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 56px", "end 56px"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 20]);
  // Slow at first: the text keeps AA contrast until it is under the header, then drops to 0.4.
  // The dim is not movement, so reduced motion keeps it.
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.82, 0.4]);

  const leanX = useMotionValue(0);
  const leanY = useMotionValue(0);
  const x = useSpring(leanX, MAGNET);
  const y = useSpring(leanY, MAGNET);

  const left = useMotionValue(0);
  const top = useMotionValue(0);
  const smoothLeft = useSpring(left, LIGHT);
  const smoothTop = useSpring(top, LIGHT);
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
      className="screen-line-after dots flex h-40 items-center justify-center bg-bg px-7 text-center sm:h-48"
    >
      {/* At rest 1%, which shows nothing but gets the light painted at load. From 0 the first hover stalls. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 [@media(hover:none)]:hidden ${tracking ? "opacity-100" : "opacity-[0.01]"}`}
      >
        <motion.span
          style={{ x: reduced ? left : smoothLeft, y: reduced ? top : smoothTop }}
          className="absolute -top-56 -left-56 size-112 will-change-transform bg-radial from-fg/6 to-transparent to-70%"
        />
      </div>
      {/* relative: painted above the light. */}
      <motion.div style={{ y: drift, opacity }} className="relative">
        <motion.div data-hero-status style={{ x, y }}>
          <p className="font-display text-2xl leading-[1.2] text-balance text-fg sm:text-[2rem]">
            <RotatingAvailability />
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
