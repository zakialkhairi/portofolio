"use client";

import { animate, inView } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";

/**
 * Reveals each [data-reveal] element once. The attribute value is its stagger step.
 * Only elements below the fold are hidden, and only after hydration, so the server
 * HTML stays fully visible without JavaScript.
 */
export function SpecReveal() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const cleanups = [...document.querySelectorAll<HTMLElement>("[data-reveal]")]
      .filter((element) => element.getBoundingClientRect().top >= window.innerHeight)
      .map((element) => {
        element.style.opacity = "0";
        element.style.transform = "translateY(8px)";
        const stop = inView(
          element,
          () => {
            animate(
              element,
              { opacity: 1, transform: "translateY(0px)" },
              { duration: 0.32, ease: [0.16, 1, 0.3, 1], delay: Math.min(Number(element.dataset.reveal), 4) * 0.04 },
            );
          },
          { margin: "0px 0px -60px 0px" },
        );
        return () => {
          stop();
          element.style.opacity = "";
          element.style.transform = "";
        };
      });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname, reduced]);

  return null;
}
