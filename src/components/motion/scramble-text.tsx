"use client";

import { useEffect, useRef } from "react";
import { buildScrambleFrame } from "@/lib/scramble";

export interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Delay before resolving starts (ms). */
  startDelay?: number;
  /** Total resolve duration from first character to last (ms). */
  duration?: number;
  /** Interval between random glyph swaps (ms), 35-45ms keeps motion calm. */
  frameInterval?: number;
  /** Wrapper HTML tag. */
  as?: "span" | "h1" | "p";
  id?: string;
}

/**
 * One-shot alphabetic cipher decode entrance.
 * Renders the final text in normal document flow to lock width/height (CLS = 0) and keep screen
 * readers accurate, while mutating an aria-hidden overlay via ref to avoid React re-renders.
 */
export function ScrambleText({
  text,
  className,
  startDelay = 0,
  duration = 700,
  frameInterval = 40,
  as: Tag = "span",
  id,
}: ScrambleTextProps) {
  const realRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const realEl = realRef.current;
    const overlayEl = overlayRef.current;
    if (!realEl || !overlayEl || text.length === 0) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedQuery.matches) return;

    let rafId = 0;
    let finished = false;
    let previousFrame = "";
    let lastSwap = -Infinity;
    const mountTime = performance.now();

    const finish = () => {
      if (finished) return;
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      overlayEl.textContent = "";
      overlayEl.style.display = "none";
      realEl.style.opacity = "";
    };

    const onReducedChange = (event: MediaQueryListEvent) => {
      if (event.matches) finish();
    };
    reducedQuery.addEventListener("change", onReducedChange);

    // Keep real text in flow and exposed to assistive tech while the visual overlay decodes.
    realEl.style.opacity = "0";
    overlayEl.style.display = "block";
    previousFrame = buildScrambleFrame(text, 0);
    overlayEl.textContent = previousFrame;
    lastSwap = mountTime;

    const tick = (now: number) => {
      if (finished) return;

      const elapsed = now - mountTime - startDelay;
      if (elapsed >= duration) {
        finish();
        return;
      }

      if (now - lastSwap >= frameInterval) {
        const progress = elapsed <= 0 ? 0 : Math.min(1, elapsed / duration);
        previousFrame = buildScrambleFrame(text, progress, previousFrame);
        overlayEl.textContent = previousFrame;
        lastSwap = now;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      reducedQuery.removeEventListener("change", onReducedChange);
      finish();
    };
  }, [text, startDelay, duration, frameInterval]);

  const wrapperClass = ["relative", Tag === "span" ? "block" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag id={id} className={wrapperClass}>
      <span ref={realRef} className="block">
        {text}
      </span>
      <span
        ref={overlayRef}
        aria-hidden="true"
        style={{ display: "none" }}
        className="pointer-events-none absolute inset-0 select-none"
      />
    </Tag>
  );
}
