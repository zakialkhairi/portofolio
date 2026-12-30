"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { FolderLink } from "@/components/explorer/folder-link";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import type { ExplorerItem, FolderId } from "@/lib/explorer";

const FolderAnchor = motion.create(FolderLink);
const SPRING = { type: "spring", stiffness: 340, damping: 24, mass: 0.8 } as const;
const card = (rest: { y?: number; rotate?: number }, open: { x: number; y: number; rotate: number; scale: number }) => ({
  rest: { x: 0, y: 0, rotate: 0, scale: 1, ...rest },
  open,
});

/**
 * Left, right, then the front picture in the middle. Touch screens cannot hover, so CSS adds a small
 * still peek there, on the translate and rotate properties that motion leaves alone.
 */
const CARDS = [
  {
    className: "left-[6%] [@media(hover:none)]:-translate-y-2 [@media(hover:none)]:-rotate-3",
    variants: card({ rotate: -3 }, { x: -18, y: -26, rotate: -9, scale: 1.03 }),
  },
  {
    className: "right-[6%] [@media(hover:none)]:-translate-y-2 [@media(hover:none)]:rotate-3",
    variants: card({ rotate: 3 }, { x: 18, y: -24, rotate: 9, scale: 1.03 }),
  },
  {
    className: "left-[27%] [@media(hover:none)]:-translate-y-3",
    variants: card({ y: -4 }, { x: 0, y: -36, rotate: 0, scale: 1.06 }),
  },
];

/** The front lip tips toward the reader, hinged at the bottom. */
const FLAP = { rest: { rotateX: 0 }, open: { rotateX: -16 } };

type FolderCardProps = {
  folder: FolderId;
  name: string;
  hint: string;
  items: ExplorerItem[];
};

/**
 * Closed folder: back sheet with a tab, three pictures in its mouth, and a front lip with the text.
 * Hover and keyboard focus open it: the lip tips and the pictures fan out.
 */
export function InteractiveFolderCard({ folder, name, hint, items }: FolderCardProps) {
  const reduced = usePrefersReducedMotion();
  const pose = reduced ? undefined : "open";
  const pictures = items.flatMap(({ id, image }) => (image ? [{ id, image }] : [])).slice(0, 3);
  // The first item gets the front picture, which is painted last.
  pictures.reverse();

  return (
    <FolderAnchor
      folder={folder}
      initial="rest"
      animate="rest"
      whileHover={pose}
      whileFocus={pose}
      className="group relative block aspect-[8/5] rounded-lg outline-offset-4"
    >
      <svg
        viewBox="0 0 356 222"
        aria-hidden="true"
        className="absolute inset-0 size-full fill-surface-elevated stroke-edge-strong"
      >
        <path d="M.5 8A7.5 7.5 0 0 1 8 .5h92a8 8 0 0 1 5.6 2.3l13 12.9a8 8 0 0 0 5.6 2.3H348a7.5 7.5 0 0 1 7.5 7.5V214a7.5 7.5 0 0 1-7.5 7.5H8A7.5 7.5 0 0 1 .5 214Z" />
      </svg>

      {pictures.map(({ id, image }, index) => (
        <motion.span
          key={id}
          data-folder-card={index}
          variants={CARDS[index].variants}
          transition={SPRING}
          className={`absolute top-[22%] w-[46%] overflow-hidden rounded-md border border-edge-strong bg-surface ${CARDS[index].className}`}
        >
          <Image src={image} alt="" sizes="170px" className={`aspect-[16/10] w-full ${folder === "certificates" ? "object-contain p-1.5" : "object-cover"}`} />
        </motion.span>
      ))}

      <motion.span
        variants={FLAP}
        transition={SPRING}
        style={{ transformPerspective: 800, originY: 1 }}
        className="absolute inset-x-0 top-[59%] bottom-0 flex flex-col justify-end gap-0.5 rounded-lg border border-edge-strong bg-surface p-4 shadow-[0_-10px_20px_-12px_rgb(0_0_0/0.55)] transition-colors duration-150 group-hover:bg-surface-elevated light:shadow-[0_-10px_20px_-14px_rgb(0_0_0/0.25)]"
      >
        <span className="flex items-baseline justify-between gap-3">
          <span className="font-display text-xl leading-7 text-fg">{name}</span>
          <span className="meta-mono">{items.length} items</span>
        </span>
        <span className="text-sm text-fg-muted">{hint}</span>
      </motion.span>
    </FolderAnchor>
  );
}
