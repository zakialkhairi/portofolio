"use client";

import { ChevronRight, LayoutGrid, Rows3, Search, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { ExplorerPreview } from "@/components/explorer/explorer-preview";
import { columns, DetailsView, IconsView, rowId } from "@/components/explorer/explorer-views";
import { closeFolder, openFolder, useFolder } from "@/components/explorer/folder-link";
import { EASE } from "@/components/motion/section-reveal";
import {
  type ExplorerItem,
  filterItems,
  folderFromHash,
  type FolderId,
  type ItemKind,
  type Sort,
  type SortKey,
  sortItems,
} from "@/lib/explorer";

type View = "details" | "icons";

const VIEWS = [
  { id: "details", label: "Details", Icon: Rows3 },
  { id: "icons", label: "Icons", Icon: LayoutGrid },
] as const;

const FOLDERS: { id: FolderId; label: string }[] = [
  { id: "projects", label: "projects" },
  { id: "certificates", label: "certificates" },
];

const KINDS: { id: ItemKind | null; label: string }[] = [
  { id: null, label: "All" },
  { id: "flagship", label: "Flagship" },
  { id: "lab", label: "Labs" },
];

const SEGMENT =
  "inline-flex h-8 items-center justify-center gap-1.5 px-2.5 text-[0.8125rem] text-fg-subtle -outline-offset-2 transition-colors duration-150 hover:text-fg aria-pressed:text-fg pointer-coarse:h-11 pointer-coarse:min-w-11";

/** How content enters when the view, the folder, or the selected file changes. */
const ENTER = { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.18, ease: EASE } };

const WINDOW_HIDDEN = { opacity: 0, scale: 0.97, y: 10 };

const useHydrated = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

type ViewSwitchProps = { view: View; onChange: (view: View) => void; label: string; compact?: boolean };

function ViewSwitch({ view, onChange, label, compact }: ViewSwitchProps) {
  return (
    // Both switches are on screen at once, so each needs its own indicator namespace.
    <LayoutGroup id={label}>
      <div role="group" aria-label={label} className="flex divide-x divide-edge overflow-hidden rounded-md border border-edge-strong">
        {VIEWS.map(({ id, label: name, Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => onChange(id)}
            className={`${SEGMENT} relative ${compact ? "w-8 px-0 pointer-fine:h-6 pointer-coarse:w-11" : "max-sm:w-9 max-sm:px-0 max-sm:pointer-coarse:w-11"}`}
          >
            {view === id && (
              <motion.span
                layoutId="explorer-view-indicator"
                aria-hidden="true"
                className="absolute inset-0 bg-surface-elevated"
                transition={{ duration: 0.18, ease: EASE }}
              />
            )}
            <Icon aria-hidden="true" className="relative size-3.5" strokeWidth={1.75} />
            {/* sr-only positions itself, so only the visible label may be relative. */}
            <span className={compact ? "sr-only" : "relative max-sm:sr-only"}>{name}</span>
          </button>
        ))}
      </div>
    </LayoutGroup>
  );
}

type FolderWindowProps = {
  folder: FolderId;
  items: ExplorerItem[];
  view: View;
  onView: (view: View) => void;
  onClose: () => void;
};

/** Everything inside the window. Keyed by folder, so search, sort, and selection start fresh. */
function FolderWindow({ folder, items, view, onView, onClose }: FolderWindowProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<ItemKind | null>(null);
  const [sort, setSort] = useState<Sort | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const shown = sortItems(filterItems(items, kind, query), sort);
  const selected = shown.find(({ id }) => id === selectedId);
  const currentFolder = useRef<HTMLButtonElement>(null);
  /** What the first click of a double click hit. null: it happened before this window was there. */
  const firstClick = useRef<{ item?: ExplorerItem } | null>(null);

  // A breadcrumb click remounts this window and takes the focused button with it.
  useEffect(() => {
    if (document.activeElement === document.body) currentFolder.current?.focus();
  }, []);

  // Dates start with the newest, text starts with A.
  const startSort = (key: SortKey) => setSort({ key, descending: key === "date" });

  function toggleSort(key: SortKey) {
    if (sort?.key === key) setSort({ key, descending: !sort.descending });
    else startSort(key);
  }

  function closePreview() {
    setSelectedId(null);
    // The covered list is visible, and so focusable, again in the next frame.
    requestAnimationFrame(() => document.getElementById(rowId(selectedId ?? ""))?.focus());
  }

  function select(item: ExplorerItem) {
    setSelectedId(item.id);
    if (firstClick.current) firstClick.current.item = item;
  }

  /**
   * Double click opens an item. The first click already moved the list to make room for the preview,
   * so the second one can land on another item or link. The first click decides, not the pointer.
   */
  function onClickCapture(event: MouseEvent) {
    if (event.detail < 2) {
      firstClick.current = {};
      return;
    }
    const first = firstClick.current;
    if (first && !first.item) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.detail === 2 && first?.item?.href) router.push(first.item.href);
  }

  const viewProps = { items: shown, selected: selected?.id, onSelect: select };

  return (
    // In a short window, such as at 400% zoom, the bars would leave no room for the list: scroll it all.
    <div
      onClickCapture={onClickCapture}
      className="@container/window flex h-full flex-col [@media(height<32rem)]:overflow-y-auto"
    >
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-edge px-4 py-2">
        <nav aria-label="Folder path" className="flex min-w-0 items-center font-mono text-[0.8125rem] tracking-[-0.03em]">
          <button
            type="button"
            onClick={onClose}
            className="tap -ml-1.5 h-8 rounded-md px-1.5 text-fg-muted transition-colors duration-150 hover:text-fg"
          >
            portfolio
          </button>
          <ChevronRight aria-hidden="true" className="mx-0.5 size-3.5 shrink-0 text-fg-subtle" strokeWidth={1.75} />
          {FOLDERS.map(({ id, label }) => (
            <button
              key={id}
              ref={id === folder ? currentFolder : undefined}
              type="button"
              aria-current={id === folder ? "page" : undefined}
              onClick={() => openFolder(id)}
              className="tap h-8 rounded-md px-1.5 text-fg-subtle transition-colors duration-150 hover:text-fg aria-[current=page]:text-fg"
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="relative ml-auto w-56 max-sm:order-last max-sm:w-full">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-fg-subtle"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={`Search ${folder}`}
            placeholder={`Search ${folder}…`}
            className="h-8 w-full rounded-md border border-edge-strong bg-surface pr-2 pl-8 text-[0.8125rem] text-fg placeholder:text-fg-subtle max-sm:text-base pointer-coarse:h-11"
          />
        </div>
        <button type="button" onClick={onClose} aria-label="Close explorer" className="icon-btn -mr-1.5 max-sm:ml-auto">
          <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </button>
      </header>

      <div className="flex flex-wrap items-center gap-2 border-b border-edge px-4 py-2">
        <label className="flex items-center gap-2 text-[0.8125rem] text-fg-subtle">
          <span className="max-sm:sr-only">Sort</span>
          <select
            value={sort?.key ?? ""}
            onChange={({ target }) => (target.value ? startSort(target.value as SortKey) : setSort(null))}
            className="h-8 cursor-pointer rounded-md border border-edge-strong bg-window px-2 text-[0.8125rem] text-fg-secondary transition-colors duration-150 hover:border-edge-strong pointer-coarse:h-11"
          >
            <option value="">Default</option>
            {columns(folder).map(({ key, label }) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {folder === "projects" && (
          <div role="group" aria-label="Filter by kind" className="flex divide-x divide-edge overflow-hidden rounded-md border border-edge-strong">
            {KINDS.map(({ id, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={kind === id}
                onClick={() => setKind(id)}
                className={`${SEGMENT} aria-pressed:bg-surface-elevated`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="ml-auto">
          <ViewSwitch view={view} onChange={onView} label="View" />
        </div>
      </div>

      <div className="relative flex min-h-44 flex-1">
        <div
          className={`@container min-w-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] ${selected ? "@max-3xl/window:invisible" : ""}`}
        >
          {/* A new view remounts this and enters. A new folder remounts the whole FolderWindow. */}
          <motion.div key={view} {...ENTER}>
            {shown.length === 0 ? (
              <div className="px-4 py-10 text-sm text-fg-muted">
                <p>Nothing in this folder matches.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setKind(null);
                  }}
                  className="btn mt-3"
                >
                  Show all {items.length} items
                </button>
              </div>
            ) : view === "details" ? (
              <DetailsView {...viewProps} folder={folder} sort={sort} onSort={toggleSort} />
            ) : (
              <IconsView {...viewProps} />
            )}
          </motion.div>
        </div>
        {selected && <ExplorerPreview item={selected} onClose={closePreview} />}
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-edge px-4 py-1.5">
        <p role="status" className="meta-mono">
          {shown.length} {shown.length === 1 ? "item" : "items"}
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-fg-subtle max-sm:hidden pointer-coarse:hidden">Esc to close</span>
          <ViewSwitch view={view} onChange={onView} label="View, status bar" compact />
        </div>
      </footer>
    </div>
  );
}

/** Native dialog: the focus trap, Escape, focus return, and inert page come from the browser. */
export function PortfolioExplorer({ folders }: { folders: Record<FolderId, ExplorerItem[]> }) {
  const open = useFolder();
  const folder = open ?? "projects";
  const [view, setView] = useState<View>("details");
  const dialog = useRef<HTMLDialogElement>(null);

  // The server HTML holds the window, so the list exists without scripts. After that it mounts per opening.
  const present = !useHydrated() || open !== null;

  useLayoutEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  return (
    // The dialog is a clear full-screen stage. It stays open until the window has animated out.
    <dialog
      ref={dialog}
      aria-label={`Portfolio archive, ${folder}`}
      data-closing={!open || undefined}
      onClose={closeFolder}
      onCancel={(event) => {
        event.preventDefault();
        closeFolder();
      }}
      // Pressing on the backdrop. A click would also fire when a text selection ends out there.
      // detail 2 is the second half of a double click on the folder that opened this.
      onMouseDown={(event) => event.target === event.currentTarget && event.detail < 2 && closeFolder()}
      className="explorer fixed inset-0 m-0 size-full max-h-none max-w-none items-center justify-center bg-transparent p-0 text-fg open:flex"
    >
      <AnimatePresence
        initial={false}
        onExitComplete={() => {
          // Opened again while the window was leaving: keep the dialog.
          if (!folderFromHash(window.location.hash)) dialog.current?.close();
        }}
      >
        {present && (
          <motion.div
            key="window"
            layoutRoot
            initial={WINDOW_HIDDEN}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={WINDOW_HIDDEN}
            transition={{ duration: 0.22, ease: EASE }}
            className="explorer-window h-[min(42rem,calc(100dvh-4rem))] w-[calc(100vw-3rem)] max-w-4xl overflow-hidden rounded-lg border border-edge-strong bg-window max-sm:h-dvh max-sm:w-full max-sm:max-w-none max-sm:rounded-none max-sm:border-0"
          >
            <FolderWindow
              key={folder}
              folder={folder}
              items={folders[folder]}
              view={view}
              onView={setView}
              onClose={closeFolder}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
