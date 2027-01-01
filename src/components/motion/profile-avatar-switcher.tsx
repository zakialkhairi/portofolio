"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import { EASE } from "@/components/motion/section-reveal";
import { AVATAR_PIXEL, AVATAR_REAL } from "@/data/media";

const SWITCH_INTERVAL_MS = 5000;
const FLIP_DURATION_S = 0.72;
const AVATAR_SIZES = "(max-width: 639px) 80px, 104px";

const FACE_CLASS =
  "pointer-events-none absolute inset-0 overflow-hidden rounded-full border border-edge ring-1 ring-inset ring-white/10 light:ring-black/10 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

type ProfileAvatarSwitcherProps = {
  name: string;
};

/**
 * Hero avatar that flips like a 3D vertical coin between the real portrait and pixel version
 * every 5 seconds. Starts on the real photo during SSR, pauses when hidden, and toggles on click.
 */
export function ProfileAvatarSwitcher({ name }: ProfileAvatarSwitcherProps) {
  const reduced = usePrefersReducedMotion();
  const [flipCount, setFlipCount] = useState(0);
  const [timerReset, setTimerReset] = useState(0);

  const isPixel = flipCount % 2 === 1;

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
        setFlipCount((count) => count + 1);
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
    setFlipCount((count) => count + 1);
    setTimerReset((count) => count + 1);
  }

  return (
    <div className="size-20 rounded-full border border-edge-strong p-0.5 sm:size-26">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isPixel}
        aria-label={`Switch portrait style for ${name}`}
        className="relative block size-full cursor-pointer rounded-full [perspective:900px]"
      >
        <motion.div
          initial={false}
          animate={{ rotateY: reduced ? (isPixel ? 180 : 0) : flipCount * 180 }}
          transition={{
            duration: reduced ? 0 : FLIP_DURATION_S,
            ease: EASE,
          }}
          className="relative size-full [transform-style:preserve-3d]"
        >
          <span className={`${FACE_CLASS} [transform:rotateY(0deg)]`}>
            <Image
              src={AVATAR_REAL}
              alt={`Portrait of ${name}`}
              sizes={AVATAR_SIZES}
              preload
              fetchPriority="high"
              draggable={false}
              className="size-full object-cover object-center select-none"
            />
          </span>

          <span aria-hidden="true" className={`${FACE_CLASS} [transform:rotateY(180deg)]`}>
            <Image
              src={AVATAR_PIXEL}
              alt=""
              sizes={AVATAR_SIZES}
              preload
              unoptimized
              draggable={false}
              className="size-full object-cover object-center [image-rendering:pixelated] select-none"
            />
          </span>
        </motion.div>
      </button>
    </div>
  );
}
