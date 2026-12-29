"use client";

import { useEffect, useRef, useState } from "react";
import { MonogramPaths } from "@/components/motion/blueprint-monogram";

/**
 * One-time CAD boot frame. The boot script in layout.tsx sets data-intro before first paint,
 * and CSS runs the whole timeline, so the curtain ends even if JavaScript is slow.
 */
export function DraftingIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const curtain = ref.current;
    if (!curtain) return;
    let timer: number | undefined;

    const skip = () => {
      delete document.documentElement.dataset.intro;
      setDone(true);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };

    window.addEventListener("keydown", onKeyDown);
    curtain.addEventListener("click", skip);

    // Resolves at once when the curtain is not playing.
    Promise.all(curtain.getAnimations().map((animation) => animation.finished))
      .then(() => {
        window.removeEventListener("keydown", onKeyDown);
        setDone(true);
        // Kept a moment longer: the hero monogram still reads it as its draw delay.
        timer = window.setTimeout(() => delete document.documentElement.dataset.intro, 1000);
      })
      .catch(() => {}); // Cancelled by skip().

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      curtain.removeEventListener("click", skip);
      window.clearTimeout(timer);
    };
  }, []);

  if (done) return null;

  return (
    <div ref={ref} className="intro fixed inset-0 z-(--z-intro) flex-col items-center justify-center gap-6 bg-bg">
      <svg viewBox="0 0 200 120" aria-hidden="true" className="w-64 fill-none">
        <g className="stroke-fg-subtle" strokeWidth="1">
          <path className="draw" pathLength={1} d="M20 20H180V100H20Z" />
          <path className="draw" pathLength={1} d="M10 20H30M20 10V30M170 20H190M180 10V30" />
          <path className="draw" pathLength={1} d="M10 100H30M20 90V110M170 100H190M180 90V110" />
        </g>
        <g transform="translate(48 36)" className="stroke-fg" strokeWidth="6" strokeMiterlimit="10">
          <MonogramPaths />
        </g>
      </svg>
      <p className="cad-label">FIG_001 DRAFTING</p>
      <p className="intro-coords cad-label">6.36° S · 106.82° E · UTC+7</p>
      <button type="button" className="btn font-mono">
        SKIP [ESC]
      </button>
    </div>
  );
}
