"use client";

import { Command } from "cmdk";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { openFolder } from "@/components/explorer/folder-link";
import { toggleTheme } from "@/components/shell/theme-toggle";
import { notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { type FolderId, folderHash } from "@/lib/explorer";
import { scrollInPage } from "@/lib/scroll-in-page";

const folders: { label: string; id: FolderId; keywords: string[] }[] = [
  { label: "Open Projects Folder", id: "projects", keywords: ["labs", "files"] },
  { label: "Open Certificates Folder", id: "certificates", keywords: ["certifications", "credentials"] },
];

const sections = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Stack", "/#stack"],
  ["Experience", "/#experience"],
  ["Education", "/#education"],
  ["Notes", "/#notes"],
  ["Contact", "/#contact"],
];

type ItemProps = { children: ReactNode; onSelect: () => void; value?: string; keywords?: string[] };

function Item({ children, onSelect, value, keywords }: ItemProps) {
  return (
    <Command.Item
      value={value}
      keywords={keywords}
      onSelect={onSelect}
      className="flex min-h-10 cursor-pointer items-center rounded-md px-3 text-sm text-fg-muted data-[selected=true]:bg-surface-elevated data-[selected=true]:text-fg data-[selected=true]:inset-ring data-[selected=true]:inset-ring-edge-strong pointer-coarse:min-h-11"
    >
      {children}
    </Command.Item>
  );
}

function Group({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <Command.Group
      heading={heading}
      className="**:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-2 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:text-fg-subtle"
    >
      {children}
    </Command.Group>
  );
}

/** Every word has to be there, as in the explorer. The default fuzzy match put "ntd" on another item. */
function matches(value: string, search: string, keywords: string[] = []) {
  const text = [value, ...keywords].join(" ").toLowerCase();
  return search.toLowerCase().split(/\s+/).every((word) => text.includes(word)) ? 1 : 0;
}

function closeOpenPopovers() {
  for (const el of document.querySelectorAll<HTMLElement>(":popover-open")) {
    el.hidePopover();
  }
}

/** A modal dialog makes the rest of the page inert, so it has to go before the palette opens. */
function closeOpenDialogs() {
  for (const el of document.querySelectorAll("dialog")) el.close();
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const afterClose = useRef<(() => void) | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!event.key || event.repeat || event.shiftKey || event.altKey) return;
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      closeOpenDialogs();
      setOpen((value) => !value);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // cmdk has no Dialog.Trigger, so focus return and closing sibling popovers are ours to handle.
  useEffect(() => {
    if (!open) return;
    closeOpenPopovers();
    opener.current = document.activeElement as HTMLElement | null;
    return () => {
      setTimeout(() => {
        opener.current?.focus({ preventScroll: true });
        afterClose.current?.();
        afterClose.current = null;
      });
    };
  }, [open]);

  function run(action: () => void) {
    setOpen(false);
    action();
  }

  function go(href: string) {
    if (!scrollInPage(href)) router.push(href);
  }

  function openArchive(id: FolderId) {
    if (window.location.pathname !== "/") return run(() => router.push(`/${folderHash(id)}`));
    // Open after focus is back on the opener, so closing the explorer returns it there.
    afterClose.current = () => openFolder(id);
    setOpen(false);
  }

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  async function copyEmail() {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setToast("Email copied");
    } catch {
      setToast(`Copy failed. The address is ${siteConfig.email}`);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-keyshortcuts="Control+K Meta+K"
        className="tap inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-md text-[0.8125rem] text-fg-subtle transition-colors duration-150 hover:bg-surface-elevated hover:text-fg max-md:w-8 md:border md:border-edge-strong md:bg-surface md:pr-1.5 md:pl-2.5"
      >
        <Search aria-hidden="true" className="size-3.5 max-md:size-4" strokeWidth={1.75} />
        <span className="max-md:sr-only">Search…</span>
        <kbd
          aria-hidden="true"
          className="rounded-sm border border-edge-strong px-1 font-mono text-[0.6875rem] leading-4 max-md:hidden"
        >
          ⌘K
        </kbd>
      </button>

      {/* Always mounted, so screen readers announce the change. */}
      <span role="status" className="sr-only">
        {toast}
      </span>
      {/* Portal: the header's backdrop blur would otherwise trap a fixed child. */}
      {toast &&
        createPortal(
          <p
            aria-hidden="true"
            className="toast fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-md border border-edge-strong bg-surface-elevated px-3 py-2 text-sm text-fg"
          >
            {toast}
          </p>,
          document.body,
        )}

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Search and commands"
        filter={matches}
        overlayClassName="cmdk-overlay fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]"
        contentClassName="cmdk-panel fixed top-[12dvh] left-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border border-edge-strong bg-window text-fg"
      >
        <Command.Input
          placeholder="Search pages, folders, and actions"
          className="h-12 w-full border-b border-edge bg-transparent px-4 text-base text-fg -outline-offset-2 placeholder:text-fg-subtle"
        />
        <Command.List className="max-h-[min(24rem,60dvh)] overflow-y-auto p-1">
          <Command.Empty className="px-3 py-6 text-sm text-fg-muted">
            Nothing matches. Try a section, project, or note title.
          </Command.Empty>

          <Group heading="Folders">
            {folders.map(({ label, id, keywords }) => (
              <Item key={id} keywords={keywords} onSelect={() => openArchive(id)}>
                {label}
              </Item>
            ))}
          </Group>

          <Group heading="Navigation">
            {sections.map(([label, href]) => (
              <Item key={href} onSelect={() => run(() => go(href))}>
                {label}
              </Item>
            ))}
          </Group>

          <Group heading="Projects">
            {projects.map(({ slug, title }) => (
              <Item key={slug} onSelect={() => run(() => router.push(`/projects/${slug}`))}>
                {title}
              </Item>
            ))}
          </Group>

          <Group heading="Notes">
            {notes.map(({ slug, title }) => (
              <Item key={slug} onSelect={() => run(() => router.push(`/notes/${slug}`))}>
                {title}
              </Item>
            ))}
          </Group>

          <Group heading="Actions">
            <Item value="Copy email" onSelect={copyEmail}>
              Copy email
              <span className="ml-auto truncate pl-3 text-xs text-fg-subtle">{siteConfig.email}</span>
            </Item>
            <Item keywords={["dark", "light"]} onSelect={() => run(toggleTheme)}>
              Toggle theme
            </Item>
            <Item onSelect={() => run(() => window.location.assign(siteConfig.social.github))}>
              Open GitHub
            </Item>
            <Item onSelect={() => run(() => window.location.assign(siteConfig.social.linkedin))}>
              Open LinkedIn
            </Item>
            {/* A text file from a route handler, not a page, so the router cannot render it. */}
            {/* eslint-disable-next-line @next/next/no-location-assign-relative-destination */}
            <Item onSelect={() => run(() => window.location.assign("/llms.txt"))}>View /llms.txt</Item>
          </Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}
