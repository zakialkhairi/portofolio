"use client";

import { Command } from "cmdk";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/motion-provider";
import { toggleTheme } from "@/components/shell/theme-toggle";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

const sections = [
  ["Home", "/"],
  ["Projects", "/#projects"],
  ["Labs", "/#labs"],
  ["Stack", "/#stack"],
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
];
const fxModes = ["off", "snow", "rain", "sand"];

type ItemProps = { children: ReactNode; onSelect: () => void; value?: string };

function Item({ children, onSelect, value }: ItemProps) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="flex min-h-11 cursor-pointer items-center rounded-sm border border-transparent px-3 text-sm text-fg-secondary data-[selected=true]:border-focus-ring data-[selected=true]:bg-surface-hover data-[selected=true]:text-fg"
    >
      {children}
    </Command.Item>
  );
}

function Group({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <Command.Group heading={heading} className="**:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-2 **:[[cmdk-group-heading]]:font-mono **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:text-fg-subtle">
      {children}
    </Command.Group>
  );
}

export function CommandPalette() {
  const router = useRouter();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setOpen((value) => !value);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // cmdk has no Dialog.Trigger, so focus return is ours to do.
  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    return () => {
      setCopy("idle");
      setTimeout(() => opener.current?.focus({ preventScroll: true }));
    };
  }, [open]);

  function run(action: () => void) {
    setOpen(false);
    action();
  }

  function go(href: string) {
    const id = href.split("#")[1];
    // router.push does not scroll again when the URL already holds this hash.
    if (id && window.location.pathname === "/" && window.location.hash === `#${id}`) {
      document.getElementById(id)?.scrollIntoView();
    } else router.push(href);
  }

  // Stays open, so the result is visible.
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  function replayIntro() {
    try {
      sessionStorage.removeItem("zaki_intro_seen");
    } catch {
      // Storage is blocked: the reload alone shows whatever the boot script allows.
    }
    window.location.reload();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search and commands"
        aria-keyshortcuts="Control+K Meta+K"
        className="inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-sm px-2 text-xs text-fg-muted transition-colors duration-150 hover:bg-surface-hover hover:text-fg active:bg-surface-elevated"
      >
        <Search aria-hidden="true" size={15} strokeWidth={1.65} />
        <kbd className="font-mono max-md:hidden">⌘K</kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Search and commands"
        overlayClassName="fixed inset-0 z-(--z-command) bg-bg/80"
        contentClassName="fixed top-[12dvh] left-1/2 z-(--z-command) w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 border border-edge-interactive bg-bg text-fg"
      >
        <Command.Input
          placeholder="Search pages and actions"
          className="h-12 w-full border-b border-edge bg-transparent px-4 text-base text-fg -outline-offset-2 placeholder:text-fg-subtle"
        />
        <Command.List className="max-h-[min(24rem,60dvh)] overflow-y-auto p-1">
          <Command.Empty className="px-3 py-6 text-sm text-fg-muted">
            Nothing matches. Try a section or project name.
          </Command.Empty>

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

          <Group heading="Actions">
            {/* A fixed value keeps the item selected while its label changes. */}
            <Item value="Copy email" onSelect={copyEmail}>
              {copy === "copied" ? "Email copied" : copy === "failed" ? `Copy failed: ${siteConfig.email}` : "Copy email"}
            </Item>
            <Item onSelect={() => run(toggleTheme)}>Toggle theme</Item>
            {fxModes
              .filter((mode) => !reduced || mode === "off")
              .map((mode) => (
                <Item key={mode} onSelect={() => run(() => window.dispatchEvent(new CustomEvent("fx-mode", { detail: mode })))}>
                  Ambient FX: {mode.toUpperCase()}
                </Item>
              ))}
            {!reduced && <Item onSelect={() => run(replayIntro)}>Replay FIG_001 intro</Item>}
            <Item onSelect={() => run(() => window.location.assign(siteConfig.social.github))}>View GitHub</Item>
            <Item onSelect={() => run(() => window.location.assign(siteConfig.social.linkedin))}>View LinkedIn</Item>
          </Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}
