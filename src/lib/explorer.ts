import type { StaticImageData } from "next/image";

export type FolderId = "projects" | "certificates";
export type ItemKind = "flagship" | "lab" | "certificate";

export type ExplorerItem = {
  id: string;
  kind: ItemKind;
  icon: "globe" | "chip" | "code" | "badge";
  name: string;
  /** null when the fact is still open. */
  status: string | null;
  date: string;
  type: string;
  /** Preparation format of a project, issuer of a certificate. */
  detail: string;
  summary: string | null;
  image?: StaticImageData;
  /** Page on this site that a double click opens. */
  href: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  credentialUrl: string | null;
};

export type SortKey = "name" | "status" | "date" | "type" | "detail";
export type Sort = { key: SortKey; descending: boolean };

const FOLDER_IDS: FolderId[] = ["projects", "certificates"];

export const folderHash = (id: FolderId) => `#folder-${id}`;

export const folderFromHash = (hash: string) =>
  FOLDER_IDS.find((id) => folderHash(id) === hash) ?? null;

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/**
 * Sortable number for the date texts in src/data: "2026", "Feb to Mar 2026", "May 28, 2026".
 * A range counts as its end, a bare year as its start.
 */
export function dateValue(text: string): number {
  const year = Number(text.match(/\d{4}/g)?.at(-1) ?? 0);
  const month = MONTHS.indexOf(text.match(/[a-z]{3,}/gi)?.at(-1)?.slice(0, 3).toLowerCase() ?? "") + 1;
  const day = Number(text.match(/\b(\d{1,2}),/)?.[1] ?? 0);
  return year * 10_000 + month * 100 + day;
}

/** Without a sort the items keep the order of src/data. */
export function sortItems(items: ExplorerItem[], sort: Sort | null): ExplorerItem[] {
  if (!sort) return items;
  const { key, descending } = sort;
  const sorted = items.toSorted((a, b) =>
    key === "date"
      ? dateValue(a.date) - dateValue(b.date)
      : (a[key] ?? "").localeCompare(b[key] ?? "", "en"),
  );
  return descending ? sorted.reverse() : sorted;
}

export function filterItems(items: ExplorerItem[], kind: ItemKind | null, query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (kind && item.kind !== kind) return false;
    const text = [item.name, item.status, item.date, item.type, item.detail, item.summary]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
