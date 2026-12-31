"use client";

import { CloudRain, Eraser, Leaf, Power, Search, Snowflake, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { closeFolder, openFolder } from "@/components/explorer/folder-link";
import { toggleTheme } from "@/components/shell/theme-toggle";
import { useWeather } from "@/components/weather/weather-provider";
import { notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { type FolderId, folderHash } from "@/lib/explorer";
import { scrollInPage } from "@/lib/scroll-in-page";

type CommandEntry = {
  id: string;
  group: "Weather" | "Folders" | "Navigation" | "Projects" | "Notes" | "Actions";
  label: string;
  detail?: string;
  keywords?: string[];
  active?: boolean;
  icon?: "rain" | "snow" | "autumn" | "off" | "wipe";
  run: () => void;
};

const SECTIONS: readonly [string, string][] = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Stack", "/#stack"],
  ["Experience", "/#experience"],
  ["Education", "/#education"],
  ["Notes", "/#notes"],
  ["Contact", "/#contact"],
];

const FOLDERS: readonly { label: string; id: FolderId; keywords: string[] }[] = [
  { label: "Open Projects Folder", id: "projects", keywords: ["labs", "files", "archive"] },
  { label: "Open Certificates Folder", id: "certificates", keywords: ["certifications", "credentials"] },
];

function matchesCommand(entry: CommandEntry, query: string): boolean {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return true;
  const haystack = [entry.group, entry.label, entry.detail ?? "", ...(entry.keywords ?? [])]
    .join(" ")
    .toLowerCase();
  return trimmed.split(/\s+/).every((word) => haystack.includes(word));
}

function CommandIcon({ icon }: { icon?: CommandEntry["icon"] }) {
  switch (icon) {
    case "rain":
      return <CloudRain aria-hidden="true" className="size-3.5 shrink-0 text-fg-subtle" strokeWidth={1.75} />;
    case "snow":
      return <Snowflake aria-hidden="true" className="size-3.5 shrink-0 text-fg-subtle" strokeWidth={1.75} />;
    case "autumn":
      return <Leaf aria-hidden="true" className="size-3.5 shrink-0 text-fg-subtle" strokeWidth={1.75} />;
    case "off":
      return <Power aria-hidden="true" className="size-3.5 shrink-0 text-fg-subtle" strokeWidth={1.75} />;
    case "wipe":
      return <Eraser aria-hidden="true" className="size-3.5 shrink-0 text-fg-subtle" strokeWidth={1.75} />;
    default:
      return null;
  }
}

/** Keyboard-driven Cmd+K / Ctrl+K palette built on native <dialog> with zero external dependencies. */
export function CommandPalette() {
  const router = useRouter();
  const { mode, reducedMotion, setMode, wipeClear, setPopoverOpen } = useWeather();
  const [dialogState, setDialogState] = useState<{ open: boolean; restoreFocus: boolean }>({
    open: false,
    restoreFocus: true,
  });
  const open = dialogState.open;
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const closePalette = useCallback((restoreFocus = true) => {
    setDialogState({ open: false, restoreFocus });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!event.key || event.repeat || event.shiftKey || event.altKey) return;
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      if (open) {
        closePalette();
        return;
      }
      setPopoverOpen(false);
      closeFolder();
      openerRef.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setSelectedIndex(0);
      setDialogState({ open: true, restoreFocus: true });
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closePalette, setPopoverOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogState.open) {
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
      return;
    }
    if (dialog.open) dialog.close();
    const opener = dialogState.restoreFocus ? openerRef.current : null;
    openerRef.current = null;
    requestAnimationFrame(() => {
      opener?.focus({ preventScroll: true });
    });
  }, [dialogState]);

  const entries = useMemo<CommandEntry[]>(() => {
    const selectWeather = (next: "rain" | "snow" | "autumn" | "off") => {
      if (next !== "off" && reducedMotion) {
        setMode(next);
        setToast("Reduced motion is active; weather effects stay paused.");
        return;
      }
      setMode(next);
    };

    const go = (href: string) => {
      if (!scrollInPage(href)) router.push(href);
    };

    const openArchive = (id: FolderId) => {
      if (window.location.pathname !== "/") {
        router.push(`/${folderHash(id)}`);
        return;
      }
      // Wait one tick so the command dialog closes cleanly before the explorer modal opens.
      setTimeout(() => openFolder(id), 0);
    };

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(siteConfig.email);
        setToast("Email copied");
      } catch {
        setToast(`Copy failed. The address is ${siteConfig.email}`);
      }
    };

    const weatherItems: CommandEntry[] = [
      {
        id: "weather-rain",
        group: "Weather",
        label: "Weather: Rain",
        detail: mode === "rain" ? "Active" : undefined,
        keywords: ["rain", "droplets", "mist", "fx", "weather machine"],
        active: mode === "rain",
        icon: "rain",
        run: () => selectWeather("rain"),
      },
      {
        id: "weather-snow",
        group: "Weather",
        label: "Weather: Snow",
        detail: mode === "snow" ? "Active" : undefined,
        keywords: ["snow", "frost", "ice", "winter", "fx", "weather machine"],
        active: mode === "snow",
        icon: "snow",
        run: () => selectWeather("snow"),
      },
      {
        id: "weather-autumn",
        group: "Weather",
        label: "Weather: Autumn",
        detail: mode === "autumn" ? "Active" : undefined,
        keywords: ["autumn", "fall", "leaves", "wind", "fx", "weather machine"],
        active: mode === "autumn",
        icon: "autumn",
        run: () => selectWeather("autumn"),
      },
      {
        id: "weather-off",
        group: "Weather",
        label: "Weather: Turn Off",
        detail: mode === "off" ? "Current" : undefined,
        keywords: ["weather", "off", "stop", "disable", "clear", "fx"],
        active: mode === "off",
        icon: "off",
        run: () => selectWeather("off"),
      },
    ];

    if (mode !== "off") {
      weatherItems.push({
        id: "weather-wipe",
        group: "Weather",
        label: "Weather: Wipe Clear",
        keywords: ["wipe", "clear", "clean", "mist", "frost", "leaves"],
        icon: "wipe",
        run: wipeClear,
      });
    }

    const folderItems: CommandEntry[] = FOLDERS.map(({ id, label, keywords }) => ({
      id: `folder-${id}`,
      group: "Folders",
      label,
      keywords,
      run: () => openArchive(id),
    }));

    const navEntries: CommandEntry[] = SECTIONS.map(([label, href]) => ({
      id: `nav-${href}`,
      group: "Navigation",
      label,
      run: () => go(href),
    }));

    const projectItems: CommandEntry[] = projects.map(({ slug, title }) => ({
      id: `project-${slug}`,
      group: "Projects",
      label: title,
      keywords: [slug],
      run: () => router.push(`/projects/${slug}`),
    }));

    const noteItems: CommandEntry[] = notes.map(({ slug, title }) => ({
      id: `note-${slug}`,
      group: "Notes",
      label: title,
      keywords: [slug],
      run: () => router.push(`/notes/${slug}`),
    }));

    const actionItems: CommandEntry[] = [
      {
        id: "action-theme",
        group: "Actions",
        label: "Toggle theme",
        keywords: ["dark", "light", "appearance"],
        run: toggleTheme,
      },
      {
        id: "action-email",
        group: "Actions",
        label: "Copy email",
        detail: siteConfig.email,
        keywords: ["contact", "mail"],
        run: () => void copyEmail(),
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub",
        keywords: ["profile", "code"],
        run: () => window.location.assign(siteConfig.social.github),
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        keywords: ["profile", "social"],
        run: () => window.location.assign(siteConfig.social.linkedin),
      },
    ];

    return [
      ...weatherItems,
      ...folderItems,
      ...navEntries,
      ...projectItems,
      ...noteItems,
      ...actionItems,
    ];
  }, [mode, reducedMotion, router, setMode, wipeClear]);

  const filtered = useMemo(
    () => entries.filter((entry) => matchesCommand(entry, query)),
    [entries, query],
  );

  const safeIndex = filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1);

  const grouped = useMemo(() => {
    const map = new Map<CommandEntry["group"], Array<{ entry: CommandEntry; index: number }>>();
    filtered.forEach((entry, index) => {
      const list = map.get(entry.group);
      if (list) list.push({ entry, index });
      else map.set(entry.group, [{ entry, index }]);
    });
    return [...map.entries()];
  }, [filtered]);

  const runEntry = useCallback(
    (entry: CommandEntry) => {
      const handsOffFocus = entry.group === "Folders" || entry.group === "Projects" || entry.group === "Notes";
      closePalette(!handsOffFocus);
      entry.run();
    },
    [closePalette],
  );

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((safeIndex + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((safeIndex - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setSelectedIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setSelectedIndex(filtered.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[safeIndex];
      if (target) runEntry(target);
    }
  }

  return (
    <>
      <span role="status" className="sr-only">
        {toast}
      </span>

      {toast &&
        createPortal(
          <p
            aria-hidden="true"
            className="fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-md border border-edge-strong bg-surface-elevated px-3 py-2 text-sm text-fg shadow-[0_8px_24px_rgba(0,0,0,0.35)] light:shadow-[0_8px_24px_rgba(9,9,11,0.12)]"
          >
            {toast}
          </p>,
          document.body,
        )}

      <dialog
        ref={dialogRef}
        aria-label="Command palette"
        onCancel={(event) => {
          event.preventDefault();
          closePalette();
        }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closePalette();
        }}
        className="command-dialog fixed inset-0 m-0 size-full max-h-none max-w-none items-start justify-center bg-transparent p-0 pt-[12dvh] text-fg open:flex"
      >
        <div className="w-[calc(100vw-2rem)] max-w-lg overflow-hidden rounded-lg border border-edge-strong bg-window text-fg shadow-[0_16px_40px_rgba(0,0,0,0.5)] light:shadow-[0_12px_32px_rgba(9,9,11,0.14)]">
          <div className="flex items-center rounded-t-lg border-b border-edge px-3 focus-within:inset-ring-2 focus-within:inset-ring-(--focus-ring)">
            <Search aria-hidden="true" className="size-4 shrink-0 text-fg-subtle" strokeWidth={1.75} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={onInputKeyDown}
              aria-label="Search commands"
              placeholder="Search weather, sections, or actions…"
              className="h-12 min-w-0 flex-1 bg-transparent px-2.5 text-base text-fg placeholder:text-fg-subtle focus-visible:outline-none"
            />
            <button
              type="button"
              onClick={() => closePalette()}
              aria-label="Close command palette"
              className="icon-btn -mr-1"
            >
              <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="max-h-[min(24rem,60dvh)] overflow-y-auto p-1.5 [scrollbar-width:thin]">
            {filtered.length === 0 ? (
              <div className="px-3 py-6 text-sm text-fg-muted">
                <p>Nothing matches. Try &quot;weather&quot;, a section, or a project.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedIndex(0);
                    inputRef.current?.focus();
                  }}
                  className="btn mt-3"
                >
                  Clear search
                </button>
              </div>
            ) : (
              grouped.map(([group, items]) => (
                <div key={group} className="not-first:mt-1.5">
                  <p className="px-2.5 py-1.5 text-xs font-medium text-fg-subtle">{group}</p>
                  <ul>
                    {items.map(({ entry, index }) => {
                      const highlighted = index === safeIndex;
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            data-selected={highlighted || undefined}
                            onMouseEnter={() => setSelectedIndex(index)}
                            onClick={() => runEntry(entry)}
                            className={`flex min-h-10 w-full items-center gap-2 rounded-md px-2.5 text-left text-sm transition-colors duration-100 pointer-coarse:min-h-11 ${
                              highlighted
                                ? "bg-surface-elevated text-fg inset-ring inset-ring-edge-strong"
                                : "text-fg-muted hover:bg-surface hover:text-fg"
                            }`}
                          >
                            <CommandIcon icon={entry.icon} />
                            <span className="truncate">{entry.label}</span>
                            {entry.detail && (
                              <span
                                className={`ml-auto shrink-0 pl-3 font-mono text-xs ${
                                  entry.active ? "text-status" : "text-fg-subtle"
                                }`}
                              >
                                {entry.detail}
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-between border-t border-edge px-3 py-1.5 text-xs text-fg-subtle max-sm:hidden">
            <span>↑↓ to navigate · Enter to run</span>
            <span>Esc to close</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
