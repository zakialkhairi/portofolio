"use client";

import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { navItems, siteConfig } from "@/data/site-config";
import { pad } from "@/lib/pad";

const MOBILE_MENU_ID = "mobile-menu";

function NavList({ className }: { className: string }) {
  return (
    <ul className={className}>
      {navItems.map(({ label, href }, index) => (
        <li key={label}>
          <Link
            href={href}
            className="flex min-h-11 items-center font-mono text-[0.8125rem] whitespace-nowrap text-fg-muted underline-offset-4 transition-colors duration-150 hover:text-fg hover:underline active:text-fg-subtle md:px-2"
          >
            <span className="text-fg-subtle">
              {pad(index + 1)} {"//"}
            </span>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SysNav() {
  return (
    <header className="sticky top-0 z-(--z-nav) border-b border-edge bg-(--nav-backdrop) backdrop-blur-[10px]">
      <div className="mx-auto flex h-14 max-w-3xl items-center gap-2 border-x border-edge pr-4 pl-1.5 md:px-3.5 xl:px-5.5">
        <Link
          href="/"
          aria-label={`${siteConfig.name}, home`}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm font-display text-lg font-semibold text-fg transition-colors duration-150 hover:bg-surface-hover active:bg-surface-elevated"
        >
          {siteConfig.monogram}
        </Link>

        <nav aria-label="Primary" className="max-md:hidden">
          <NavList className="flex" />
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* TODO(phase 4): open the command palette. Disabled and labelled until then. */}
          <button
            type="button"
            disabled
            aria-label="Command palette, coming soon"
            className="inline-flex h-11 shrink-0 items-center gap-1.5 px-2 text-xs text-fg-subtle"
          >
            <Search aria-hidden="true" size={15} strokeWidth={1.65} />
            <kbd className="font-mono max-md:hidden">⌘K</kbd>
            soon
          </button>

          <ThemeToggle />

          <button
            type="button"
            popoverTarget={MOBILE_MENU_ID}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border border-edge-interactive px-3 text-sm font-medium text-fg transition-colors duration-150 hover:bg-surface-hover active:bg-surface-elevated md:hidden"
          >
            <Menu aria-hidden="true" size={16} strokeWidth={1.65} />
            Menu
          </button>
        </div>
      </div>

      {/* Native popover: Escape, outside click and focus return come from the browser. */}
      <div
        id={MOBILE_MENU_ID}
        popover="auto"
        onClick={(event) => event.currentTarget.hidePopover()}
        className="fixed inset-x-0 top-[calc(3.5rem+1px)] bottom-auto m-0 w-full max-w-none border-b border-edge bg-bg md:hidden"
      >
        <nav aria-label="Primary, mobile">
          <NavList className="divide-y divide-edge px-4" />
        </nav>
      </div>
    </header>
  );
}
