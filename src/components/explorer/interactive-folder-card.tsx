import Image from "next/image";
import { FolderLink } from "@/components/explorer/folder-link";
import type { ExplorerItem, FolderId } from "@/lib/explorer";

/** Rest and hover pose of the three pictures: left, right, then the front one in the middle. */
const POSES = [
  "left-[6%] -rotate-3 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:-rotate-6 motion-safe:group-focus-visible:-translate-y-2 motion-safe:group-focus-visible:-rotate-6",
  "right-[6%] rotate-3 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:rotate-6 motion-safe:group-focus-visible:-translate-y-2 motion-safe:group-focus-visible:rotate-6",
  "left-[27%] -translate-y-1 motion-safe:group-hover:-translate-y-4 motion-safe:group-focus-visible:-translate-y-4",
];

type FolderCardProps = {
  folder: FolderId;
  name: string;
  hint: string;
  items: ExplorerItem[];
};

/**
 * Closed folder: back sheet with a tab, three pictures in its mouth, and a front lip with the text.
 * data-folder-card marks the pictures for the fan-out of Phase R2.
 */
export function InteractiveFolderCard({ folder, name, hint, items }: FolderCardProps) {
  const pictures = items.flatMap(({ id, image }) => (image ? [{ id, image }] : [])).slice(0, 3);
  // The first item gets the front picture, which is painted last.
  pictures.reverse();

  return (
    <FolderLink folder={folder} className="group relative block aspect-[8/5] rounded-lg outline-offset-4">
      <svg
        viewBox="0 0 356 222"
        aria-hidden="true"
        className="absolute inset-0 size-full fill-surface-elevated stroke-edge-strong"
      >
        <path d="M.5 8A7.5 7.5 0 0 1 8 .5h92a8 8 0 0 1 5.6 2.3l13 12.9a8 8 0 0 0 5.6 2.3H348a7.5 7.5 0 0 1 7.5 7.5V214a7.5 7.5 0 0 1-7.5 7.5H8A7.5 7.5 0 0 1 .5 214Z" />
      </svg>

      {pictures.map(({ id, image }, index) => (
        <span
          key={id}
          data-folder-card={index}
          className={`absolute top-[22%] w-[46%] overflow-hidden rounded-md border border-edge-strong bg-surface transition-[translate,rotate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${POSES[index]}`}
        >
          <Image src={image} alt="" sizes="170px" className="aspect-[16/10] w-full object-cover" />
        </span>
      ))}

      <span className="absolute inset-x-0 top-[59%] bottom-0 flex flex-col justify-end gap-0.5 rounded-lg border border-edge-strong bg-surface p-4 shadow-[0_-10px_20px_-12px_rgb(0_0_0/0.55)] transition-colors duration-150 group-hover:bg-surface-elevated light:shadow-[0_-10px_20px_-14px_rgb(0_0_0/0.25)]">
        <span className="flex items-baseline justify-between gap-3">
          <span className="font-display text-xl leading-7 text-fg">{name}</span>
          <span className="meta-mono">{items.length} items</span>
        </span>
        <span className="text-sm text-fg-muted">{hint}</span>
      </span>
    </FolderLink>
  );
}
