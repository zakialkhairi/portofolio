"use client";

import { BriefcaseBusiness, ChevronsDownUp, ChevronsUpDown, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { useId, useState } from "react";
import { EASE } from "@/components/motion/section-reveal";

const ICONS = { study: GraduationCap, work: BriefcaseBusiness };

// Scrolled into view, the tree draws itself: the line, then its elbow, then the chips one by one.
// Full transform strings, not y or scaleY: motion hands those to the compositor, off the main thread.
const LINE = {
  hidden: { transform: "scaleY(0)" },
  shown: { transform: "scaleY(1)", transition: { duration: 0.45, ease: EASE } },
};
const ELBOW = { hidden: { opacity: 0 }, shown: { opacity: 1, transition: { delay: 0.35, duration: 0.12 } } };
const CHIP = {
  hidden: { opacity: 0, transform: "translateY(4px)" },
  shown: (index: number) => ({
    opacity: 1,
    transform: "translateY(0px)",
    transition: { delay: 0.45 + index * 0.025, duration: 0.1 },
  }),
};

type EntryProps = {
  icon: keyof typeof ICONS;
  title: string;
  period: string | null;
  facts: string[];
  /** Without details there is nothing to open, so the entry stays plain. */
  details: string[];
  chips?: string[];
  defaultOpen?: boolean;
};

/**
 * Row of Experience and Education: icon box, title, facts, details that fold away, and chips.
 * A hairline runs from the icon to the first row of chips. It is drawn in two parts, one per block,
 * so it follows the height of the details without measuring anything.
 */
export function Entry({ icon, title, period, facts, details, chips = [], defaultOpen = false }: EntryProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const Icon = ICONS[icon];

  return (
    <motion.li
      initial="hidden"
      whileInView="shown"
      // A margin, not an amount: a tall entry on a zoomed screen could never show a set share of itself.
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      className="px-4 py-3 not-first:screen-line-before"
    >
      <div className="relative pl-10">
        <span
          aria-hidden="true"
          className="absolute top-1 left-0 flex size-7 items-center justify-center rounded-md border border-edge bg-surface"
        >
          <Icon className="size-4 text-fg-muted" strokeWidth={1.5} />
        </span>
        {chips.length > 0 && (
          <motion.span
            data-reveal
            aria-hidden="true"
            variants={LINE}
            style={{ originY: 0 }}
            className="absolute top-8 bottom-0 left-3.5 w-px bg-edge"
          />
        )}

        <div
          className={`relative -mx-2 rounded-md px-2 py-1.5 ${details.length > 0 ? "pr-9 transition-colors duration-150 hover:bg-surface has-focus-visible:outline-2 has-focus-visible:outline-(--focus-ring)" : ""}`}
        >
          <h3 className="title-item">
            {details.length > 0 ? (
              // The button covers the whole header, so the facts below are clickable too.
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen(!open)}
                className="text-left outline-none after:absolute after:inset-0 after:z-1"
              >
                {title}
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2 grid text-fg-subtle *:col-start-1 *:row-start-1 *:size-4 *:transition-[opacity,scale] *:duration-[240ms]"
                >
                  <ChevronsUpDown className={open ? "scale-75 opacity-0" : ""} strokeWidth={1.75} />
                  <ChevronsDownUp className={open ? "" : "scale-75 opacity-0"} strokeWidth={1.75} />
                </span>
              </button>
            ) : (
              title
            )}
          </h3>
          {/* Each fact has a rule on its left. The clip hides it for the first one of every line. */}
          <div className="overflow-hidden">
            <ul className="-ml-2 flex flex-wrap items-baseline text-sm leading-5 text-fg-muted *:relative *:px-2 *:before:absolute *:before:inset-y-[3px] *:before:left-0 *:before:w-px *:before:bg-edge-strong">
              {period && <li className="font-mono text-[0.8125rem] tracking-[-0.04em]">{period}</li>}
              {facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>

        {details.length > 0 && (
          <div id={panelId} data-open={open} className="entry-panel">
            <ul className="max-w-[68ch] list-disc space-y-1 pl-4 text-sm leading-relaxed text-fg-muted marker:text-edge-strong">
              {details.map((detail) => (
                <li key={detail} className="first:mt-1.5">
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {chips.length > 0 && (
        <div className="relative pt-2 pl-10">
          {/* 1.1875rem (19px at 16px root): scales with browser font size so the elbow tracks chip centers. */}
          <motion.span
            data-reveal
            aria-hidden="true"
            variants={ELBOW}
            className="absolute top-0 left-3.5 h-[1.1875rem] w-4.5 rounded-bl-[6px] border-b border-l border-edge"
          />
          <ul className="flex flex-wrap gap-1.5">
            {chips.map((chip, index) => (
              <motion.li
                key={chip}
                data-reveal
                custom={index}
                variants={CHIP}
                className="rounded-[5px] border border-edge bg-surface px-2 py-0.5 font-mono text-[11px] leading-4 text-fg-muted sm:text-xs sm:leading-4"
              >
                {chip}
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </motion.li>
  );
}
