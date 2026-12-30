"use client";

import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { StatusPill, Thumbnail } from "@/components/explorer/explorer-views";
import { EASE } from "@/components/motion/section-reveal";
import { GitHubMark } from "@/components/shell/marks";
import type { ExplorerItem } from "@/lib/explorer";

/** Side panel next to the list. In a narrow window it covers the list instead. */
export function ExplorerPreview({ item, onClose }: { item: ExplorerItem; onClose: () => void }) {
  const panel = useRef<HTMLElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  // Next serves an .svg under its own name, so a real .png or .webp drops the label by itself.
  const placeholder = item.image?.src.endsWith(".svg");
  const isCertificate = item.kind === "certificate";

  // Next to the list the focus stays on the row, so the next item is one key away.
  useEffect(() => {
    if (panel.current && getComputedStyle(panel.current).position === "absolute") close.current?.focus();
  }, [item.id]);

  return (
    <motion.aside
      ref={panel}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.18, ease: EASE }}
      aria-label={`Preview of ${item.name}`}
      className="w-80 shrink-0 overflow-y-auto [scrollbar-width:thin] overscroll-contain border-l border-edge bg-window p-4 @max-3xl/window:absolute @max-3xl/window:inset-0 @max-3xl/window:z-20 @max-3xl/window:w-full @max-3xl/window:border-l-0"
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs text-fg-subtle">{item.type}</p>
        <button ref={close} type="button" onClick={onClose} aria-label="Close preview" className="icon-btn -mr-1.5">
          <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </button>
      </div>

      {/* Keyed by file, so picking another row fades the new one in. The close button stays put. */}
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: EASE }}
        className="max-w-md"
      >
        <Thumbnail item={item} alt={`${item.name}${placeholder ? ", placeholder drawing" : ""}`} sizes="448px" />
        {placeholder && <p className="mt-1.5 text-xs text-fg-subtle">Placeholder drawing</p>}

        <h3 className="title-item mt-3">{item.name}</h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-2">
          <StatusPill status={item.status} />
          <span className="meta-mono">{item.date}</span>
        </p>
        {/* Before the text, so the links never sit below the fold of the window. */}
        <div className="mt-3 flex flex-wrap gap-2 empty:hidden">
          {item.href && (
            <Link href={item.href} className="btn btn-primary">
              {item.kind === "lab" ? "View on projects page" : "Open case study"}
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </Link>
          )}
          {item.liveUrl && (
            <a href={item.liveUrl} rel="noopener noreferrer" className="btn">
              Live demo
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </a>
          )}
          {item.repoUrl && (
            <a href={item.repoUrl} rel="noopener noreferrer" className="btn">
              <GitHubMark className="size-3.5" />
              GitHub
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </a>
          )}
          {item.credentialUrl && (
            <a href={item.credentialUrl} rel="noopener noreferrer" className="btn">
              View credential
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </a>
          )}
        </div>
        {item.summary && (
          <p className="mt-3 text-sm leading-relaxed text-pretty text-fg-muted">{item.summary}</p>
        )}
        <p className="mt-3 text-[0.8125rem] leading-5 text-fg-subtle">
          {isCertificate ? "Issued by " : ""}
          {item.detail}
        </p>
      </motion.div>
    </motion.aside>
  );
}
