import { ArrowDown, ArrowRight, ArrowUp, BadgeCheck, CodeXml, Cpu, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ExplorerItem, FolderId, Sort, SortKey } from "@/lib/explorer";

const FILE_ICONS = { globe: Globe, chip: Cpu, code: CodeXml, badge: BadgeCheck };

export function FileIcon({ icon, className }: { icon: ExplorerItem["icon"]; className: string }) {
  const Icon = FILE_ICONS[icon];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.5} />;
}

export function StatusPill({ status }: { status: string | null }) {
  return (
    status && (
      <span className={`tag block w-fit border-edge-strong ${status === "Live" ? "text-status" : ""}`}>
        {status}
      </span>
    )
  );
}

/** 16:10 frame. Certificates and near-square diagrams stay whole so labels and wiring are never cropped. */
export function Thumbnail({ item, alt, sizes }: { item: ExplorerItem; alt: string; sizes: string }) {
  const frame = "aspect-[16/10] w-full rounded-md border border-edge-strong";
  const contain =
    item.kind === "certificate" || (item.image ? item.image.width / item.image.height < 1.25 : false);
  return item.image ? (
    <Image
      src={item.image}
      alt={alt}
      sizes={sizes}
      className={`${frame} ${contain ? (item.kind === "certificate" ? "bg-surface object-contain p-2" : "bg-surface object-contain") : "object-cover"}`}
    />
  ) : (
    <span className={`${frame} flex items-center justify-center bg-surface`}>
      <FileIcon icon={item.icon} className="size-7 text-fg-subtle" />
    </span>
  );
}

export const rowId = (id: string) => `explorer-${id}`;

type ViewProps = {
  items: ExplorerItem[];
  selected?: string;
  onSelect: (item: ExplorerItem) => void;
};

/** Columns drop out as the list gets narrower, for example next to an open preview. */
export const columns = (folder: FolderId): { key: SortKey; label: string; className: string }[] => [
  { key: "name", label: "Name", className: "" },
  { key: "status", label: "Status", className: "w-28 @max-lg:hidden" },
  { key: "date", label: "Date", className: "w-34 @max-lg:hidden" },
  { key: "type", label: "Type", className: "w-44 @max-[52.5rem]:hidden" },
  { key: "detail", label: folder === "projects" ? "Preparation" : "Issuer", className: "w-40 @max-[52.5rem]:hidden" },
];

type DetailsViewProps = ViewProps & {
  folder: FolderId;
  sort: Sort | null;
  onSort: (key: SortKey) => void;
};

export function DetailsView({ folder, items, selected, onSelect, sort, onSort }: DetailsViewProps) {
  const [, status, date, type, detail] = columns(folder);
  const Arrow = sort?.descending ? ArrowDown : ArrowUp;

  return (
    <table className="w-full table-fixed text-left">
      <thead className="sticky top-0 z-10 bg-window shadow-[inset_0_-1px_0_var(--edge)]">
        <tr>
          {columns(folder).map(({ key, label, className }) => (
            <th
              key={key}
              scope="col"
              aria-sort={sort?.key !== key ? undefined : sort.descending ? "descending" : "ascending"}
              className={`p-0 font-normal ${className}`}
            >
              <button
                type="button"
                onClick={() => onSort(key)}
                className="flex h-9 w-full items-center gap-1.5 px-4 text-xs text-fg-subtle -outline-offset-2 transition-colors duration-150 hover:text-fg pointer-coarse:h-11"
              >
                {label}
                {sort?.key === key && <Arrow aria-hidden="true" className="size-3" strokeWidth={1.75} />}
              </button>
            </th>
          ))}
          <th scope="col" className="w-14 p-0">
            <span className="sr-only">Open</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-edge/60">
        {items.map((item) => (
          // The button in the name cell is the real control. Its click bubbles up to the row.
          <tr
            key={item.id}
            onClick={() => onSelect(item)}
            className={`cursor-pointer transition-colors duration-150 ${item.id === selected ? "bg-surface-elevated" : "hover:bg-surface"}`}
          >
            <td className="p-0">
              <button
                id={rowId(item.id)}
                type="button"
                aria-current={item.id === selected || undefined}
                className="flex min-h-11 w-full items-center gap-3 px-4 py-2 text-left -outline-offset-2"
              >
                <FileIcon icon={item.icon} className="size-4 shrink-0 text-fg-muted" />
                <span className="min-w-0">
                  <span className="block text-sm leading-5 font-medium text-pretty text-fg">{item.name}</span>
                  <span className="meta-mono block @lg:hidden">
                    {[item.status, item.date].filter(Boolean).join(" · ")}
                  </span>
                  {/* Stands in for the Type and Preparation or Issuer columns while they are dropped. */}
                  <span className="block truncate text-xs leading-5 text-fg-subtle @[52.5rem]:hidden">
                    {item.type} · {item.detail}
                  </span>
                </span>
              </button>
            </td>
            <td className={`px-4 ${status.className}`}>
              <StatusPill status={item.status} />
            </td>
            <td className={`meta-mono px-4 ${date.className}`}>{item.date}</td>
            <td className={`px-4 text-[0.8125rem] text-fg-muted ${type.className}`}>{item.type}</td>
            <td className={`truncate px-4 text-[0.8125rem] text-fg-muted ${detail.className}`}>
              {item.detail}
            </td>
            <td className="p-0 pr-2 text-right">
              {item.href && (
                <Link
                  href={item.href}
                  aria-label={`${item.name}, ${item.kind === "lab" ? "projects page" : "case study"}`}
                  className="icon-btn align-middle"
                >
                  <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </Link>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function IconsView({ items, selected, onSelect }: ViewProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 p-4 @lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <button
            id={rowId(item.id)}
            type="button"
            aria-current={item.id === selected || undefined}
            onClick={() => onSelect(item)}
            className={`flex size-full flex-col rounded-lg p-2 text-left transition-colors duration-150 ${item.id === selected ? "bg-surface-elevated" : "hover:bg-surface"}`}
          >
            <Thumbnail item={item} alt="" sizes="(width < 40rem) 45vw, 220px" />
            <span className="mt-2 block text-sm leading-5 font-medium text-pretty text-fg">{item.name}</span>
            <span className="meta-mono block">{[item.status, item.date].filter(Boolean).join(" · ")}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
