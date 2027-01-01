"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import { EASE } from "@/components/motion/section-reveal";
import { AVATAR_PIXEL, AVATAR_REAL } from "@/data/media";

const SWITCH_INTERVAL_MS = 5000;
const TRANSITION_DURATION_S = 0.45;
const AVATAR_SIZES = "(max-width: 639px) 80px, 104px";

type ProfileAvatarSwitcherProps = {
  name: string;
};

/**
 * Hero avatar that alternates between the real portrait and its 8-bit version every 5 seconds.
 * Starts on the real photo during SSR, pauses while the tab is hidden, and allows instant manual toggle.
 */
export function ProfileAvatarSwitcher({ name }: ProfileAvatarSwitcherProps) {
  const reduced = usePrefersReducedMotion();
  const [isPixel, setIsPixel] = useState(false);
  const [timerReset, setTimerReset] = useState(0);

  useEffect(() => {
    if (reduced) return;

    let intervalId: number | undefined;

    const stop = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const start = () => {
      if (document.visibilityState !== "visible") return;
      stop();
      intervalId = window.setInterval(() => {
        setIsPixel((prev) => !prev);
      }, SWITCH_INTERVAL_MS);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") stop();
      else start();
    };

    start();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reduced, timerReset]);

  function handleToggle() {
    setIsPixel((prev) => !prev);
    setTimerReset((count) => count + 1);
  }

  return (
    <div className="size-20 rounded-full border border-edge-strong p-0.5 sm:size-26">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isPixel}
        aria-label={`Switch avatar style for ${name} (currently ${isPixel ? "8-Bit" : "Photo"})`}
        title="Switch avatar style (Photo / 8-Bit)"
        className="group relative block size-full cursor-pointer overflow-hidden rounded-full ring-1 ring-inset ring-white/10 light:ring-black/10"
      >
        <Image
          src={AVATAR_REAL}
          alt={`Portrait of ${name}`}
          sizes={AVATAR_SIZES}
          preload
          fetchPriority="high"
          draggable={false}
          className="size-full object-cover object-center select-none"
        />

        <motion.div
          aria-hidden="true"
          initial={false}
          animate={
            reduced
              ? {
                  opacity: isPixel ? 1 : 0,
                  clipPath: "inset(0% 0% 0% 0%)",
                }
              : isPixel
                ? {
                    opacity: 1,
                    clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
                  }
                : {
                    opacity: 0,
                    clipPath: "inset(0% 0% 100% 0%)",
                  }
          }
          transition={{
            duration: reduced ? 0 : TRANSITION_DURATION_S,
            ease: EASE,
          }}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src={AVATAR_PIXEL}
            alt=""
            sizes={AVATAR_SIZES}
            preload
            unoptimized
            draggable={false}
            className="size-full object-cover object-center [image-rendering:pixelated] select-none"
          />
        </motion.div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-sm bg-zinc-950/75 px-1.5 py-0.5 font-mono text-[9px] leading-none tracking-wider text-zinc-200 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {isPixel ? "8-BIT" : "RAW"}
        </span>
      </button>
    </div>
  );
}
