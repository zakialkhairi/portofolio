"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";

/** label is shown in the header, nav is the data-section-link that gets the underline. */
const SECTIONS: Record<string, { label: string; nav: string | null }> = {
  hero: { label: "Home", nav: "hero" },
  overview: { label: "Overview", nav: "hero" },
  about: { label: "About", nav: "hero" },
  github: { label: "GitHub", nav: "hero" },
  stack: { label: "Stack", nav: "stack" },
  projects: { label: "Archive", nav: "projects" },
  flagship: { label: "Projects", nav: "projects" },
  labs: { label: "Labs", nav: "projects" },
  experience: { label: "Experience", nav: "experience" },
  education: { label: "Education", nav: "education" },
  notes: { label: "Notes", nav: "notes" },
  contact: { label: "Contact", nav: null },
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

  return spied ? (SECTIONS[atEnd ? spied.last : spied.id] ?? null) : null;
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

/**
 * "Projects · 64%", on desktop once the hero is behind. The header column has no room for it next
 * to six links, so from 1100px it hangs in the left rail. Below that only the percent stays inside.
 */
export function SectionTelemetry({ label }: { label?: string }) {
  const [past, setPast] = useState(false);
  // motion would still jump the leaving label 6px, so under reduced motion it only fades.
  const rise = usePrefersReducedMotion() ? 0 : 6;
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => setPast(value > 120));
  // A motion value writes its text straight to the DOM, so scrolling renders nothing in React.
  const percent = useTransform(scrollYProgress, (value) => `${Math.round(value * 100)}%`);

  return (
    <p
      aria-hidden="true"
      className={`ml-2 flex gap-1 rounded-full border border-edge px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-fg-subtle tabular-nums transition-opacity duration-200 max-md:hidden min-[68.75rem]:absolute min-[68.75rem]:right-full min-[68.75rem]:mr-3 ${past && label ? "opacity-100" : "opacity-0"}`}
    >
      {/* A fixed slot: a pill that changes width would move under the reader as a layout shift. */}
      <span className="flex overflow-hidden max-[68.75rem]:hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={{ opacity: 0, y: rise }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -rise }}
            transition={{ duration: 0.18 }}
            className="w-[10ch] text-right"
          >
            {label}
          </motion.span>
        </AnimatePresence>
        <span className="ml-1">·</span>
      </span>
      <motion.span className="min-w-[4ch] text-right">{percent}</motion.span>
    </p>
  );
}
