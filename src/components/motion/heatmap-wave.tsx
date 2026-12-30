"use client";

import { motion } from "motion/react";
import { type MouseEvent, type PointerEvent, type ReactNode, useCallback, useEffect, useRef } from "react";

// 53 columns at most: the last one starts at 0.39s and ends at 0.53s.
const column = {
  hidden: { opacity: 0, y: 4 },
  shown: (index: number) => ({ opacity: 1, y: 0, transition: { delay: index * 0.0075, duration: 0.14 } }),
};

export function HeatmapWave({ label, children }: { label: string; children: ReactNode }) {
  // A popover sits in the top layer, so neither the scroll box nor the reveal transform clips it.
  // The browser's own title tooltip waits about a second and never shows on touch.
  const tip = useRef<HTMLSpanElement>(null);

  const hide = useCallback(() => {
    tip.current?.togglePopover?.(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("pointerdown", hide, true);
      hide();
    };
  }, [hide]);

  function show(target: EventTarget) {
    const cell = target as HTMLElement;
    const box = tip.current;
    if (!box?.togglePopover || !cell.dataset.tip) return;
    box.textContent = cell.dataset.tip;
    box.togglePopover(true);
    const at = cell.getBoundingClientRect();
    const left = at.left + at.width / 2 - box.offsetWidth / 2;
    box.style.left = `${Math.max(8, Math.min(left, document.documentElement.clientWidth - box.offsetWidth - 8))}px`;
    box.style.top = `${at.top - box.offsetHeight - 6}px`;
    // The same listener is only added once, however often a cell is entered.
    window.addEventListener("scroll", hide, { once: true, capture: true });
    window.addEventListener("pointerdown", hide, { once: true, capture: true });
  }

  const mouseOnly = (event: PointerEvent, run: () => void) => event.pointerType === "mouse" && run();

  return (
    <>
      <motion.div
        onPointerOver={(event) => mouseOnly(event, () => show(event.target))}
        onPointerLeave={(event) => mouseOnly(event, hide)}
        // A tap has no hover.
        onClick={(event: MouseEvent) => show(event.target)}
        dir="ltr"
        role="img"
        aria-label={label}
        className="mx-auto flex w-max gap-[3px]"
        initial="hidden"
        whileInView="shown"
        // Half of its height, as a margin. An amount would also count the columns that narrow phones
        // clip, and under 370px that share can never be reached.
        viewport={{ once: true, margin: "0px 0px -54px 0px" }}
      >
        {children}
      </motion.div>
      <span
        ref={tip}
        popover="manual"
        dir="ltr"
        aria-hidden="true"
        className="meta-mono pointer-events-none inset-auto m-0 rounded-md border border-edge-strong bg-surface-elevated px-2 py-1 whitespace-nowrap text-fg"
      />
    </>
  );
}

export function WaveColumn({ index, children }: { index: number; children: ReactNode }) {
  return (
    <motion.div data-reveal custom={index} variants={column} className="flex flex-col gap-[3px]">
      {children}
    </motion.div>
  );
}
