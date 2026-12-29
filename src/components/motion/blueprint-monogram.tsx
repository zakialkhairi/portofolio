"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { type PointerEvent, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";

/** Single strokes on an 8-unit grid. pathLength={1} lets the .draw class trace each one. */
export function MonogramPaths() {
  return ["M4 7H40L8 41H44", "M59 4V44", "M98 5L62 27", "M74 20L98 43"].map((d) => (
    <path key={d} className="draw" pathLength={1} d={d} />
  ));
}

const SPRING = { stiffness: 260, damping: 32 };
const coordinate = (value: number) => String(Math.round(value)).padStart(3, "0");

export function BlueprintMonogram() {
  const reduced = usePrefersReducedMotion();
  const [tracking, setTracking] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, SPRING);
  const smoothY = useSpring(y, SPRING);
  const readout = useTransform(() => `X ${coordinate(x.get())} · Y ${coordinate(y.get())}`);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduced) return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - box.left);
    y.set(event.clientY - box.top);
    if (!tracking) {
      // Start under the cursor instead of gliding in from the corner.
      smoothX.jump(x.get());
      smoothY.jump(y.get());
      setTracking(true);
    }
  }

  const line = `pointer-events-none absolute bg-edge-interactive transition-opacity duration-150 ${tracking ? "opacity-100" : "opacity-0"}`;

  return (
    <div
      onPointerMove={follow}
      onPointerLeave={() => setTracking(false)}
      className="relative mx-auto flex h-28 max-w-3xl items-center justify-center overflow-hidden md:h-40"
    >
      <motion.span aria-hidden="true" style={{ x: smoothX }} className={`${line} inset-y-0 left-0 w-px`} />
      <motion.span aria-hidden="true" style={{ y: smoothY }} className={`${line} inset-x-0 top-0 h-px`} />

      <div className="relative border border-edge bg-bg px-6 py-4 md:px-8 md:py-5">
        <svg
          viewBox="0 0 104 48"
          aria-hidden="true"
          className="hero-mark h-12 fill-none stroke-fg md:h-16"
          strokeWidth="6"
          strokeMiterlimit="10"
        >
          <MonogramPaths />
        </svg>
      </div>

      <p aria-hidden="true" className="cad-label absolute right-2 bottom-1 bg-bg px-1 max-md:hidden motion-reduce:hidden pointer-coarse:hidden">
        {tracking ? <motion.span>{readout}</motion.span> : "follows your cursor"}
      </p>
    </div>
  );
}
