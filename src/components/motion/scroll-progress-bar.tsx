"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";

/** Section id to the data-section-link that gets the underline. Contact has none. */
const NAV: Record<string, string> = {
  hero: "hero",
  overview: "hero",
  about: "hero",
  github: "hero",
  stack: "stack",
  projects: "projects",
  flagship: "projects",
  labs: "projects",
  experience: "experience",
  education: "education",
  notes: "notes",
};

/** Scroll-spy: the section in the band under the header, or the last one at the end of the page. */
export function useActiveSection(pathname: string) {
  const [spied, setSpied] = useState<{ id: string; last: string } | null>(null);
  const [atEnd, setAtEnd] = useState(false);
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", (value) => setAtEnd(value > 0.995));

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const inBand = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inBand.add(target);
          else inBand.delete(target);
        }
        const current = sections.findLast((section) => inBand.has(section));
        if (current) setSpied({ id: current.id, last: sections[sections.length - 1].id });
      },
      { rootMargin: "-56px 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setSpied(null);
    };
  }, [pathname]);

  return spied ? (NAV[atEnd ? spied.last : spied.id] ?? null) : null;
}

/** 1px reading progress on the bottom edge of the header. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 280, damping: 34, mass: 0.25 });
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-zinc-400/60 light:bg-zinc-300/70"
    />
  );
}

/** "64%", on desktop once the hero is behind. The underline in the nav names the section. */
export function ReadingPercent() {
  const [past, setPast] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => setPast(value > 120));
  // A motion value writes its text straight to the DOM, so scrolling renders nothing in React.
  const percent = useTransform(scrollYProgress, (value) => `${Math.round(value * 100)}%`);

  return (
    <motion.p
      aria-hidden="true"
      className={`ml-2 rounded-full border border-edge px-2 py-0.5 font-mono text-[11px] text-fg-subtle tabular-nums transition-opacity duration-200 max-md:hidden ${past ? "opacity-100" : "opacity-0"}`}
    >
      {percent}
    </motion.p>
  );
}
