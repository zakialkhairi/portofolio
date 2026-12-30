"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandPalette } from "@/components/shell/command-palette";
import { ZkMark } from "@/components/shell/marks";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { navItems, siteConfig } from "@/data/site-config";
import { scrollInPage } from "@/lib/scroll-in-page";

const MOBILE_MENU_ID = "mobile-menu";

function NavList({ className, linkClassName }: { className: string; linkClassName: string }) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {navItems.map(({ label, href, section }) => (
        <li key={label}>
          <Link
            href={href}
            data-section-link={section}
            aria-current={pathname === href ? "page" : undefined}
            onNavigate={(event) => scrollInPage(href) && event.preventDefault()}
            className={`relative flex items-center text-sm text-fg-muted transition-colors duration-150 hover:text-fg active:text-fg-secondary aria-[current=page]:text-fg ${linkClassName}`}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-bg/85 backdrop-blur-md">
      <div className="screen-line-after mx-auto flex h-14 max-w-3xl items-center gap-1 border-x border-edge pr-3 pl-4">
        <Link
          href="/"
          onNavigate={(event) => scrollInPage("/") && event.preventDefault()}
          aria-label={`${siteConfig.name}, home`}
          className="tap -ml-1 inline-flex items-center rounded-md p-1 text-fg transition-colors duration-150 hover:text-fg-muted"
        >
          <ZkMark className="h-[22px]" />
        </Link>

        <nav aria-label="Primary" className="ml-auto max-md:hidden">
          <NavList className="flex gap-1" linkClassName="h-9 px-2.5" />
        </nav>

        <div className="flex items-center gap-1 max-md:ml-auto md:ml-2">
          <CommandPalette />
          <ThemeToggle />
          <button type="button" popoverTarget={MOBILE_MENU_ID} className="icon-btn md:hidden">
            <Menu aria-hidden="true" className="size-4" strokeWidth={1.75} />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      {/* Native popover: Escape, outside click and focus return come from the browser. */}
      <div
        id={MOBILE_MENU_ID}
        popover="auto"
        onClick={(event) => event.currentTarget.hidePopover()}
        className="fixed inset-x-0 top-14 bottom-auto m-0 w-full max-w-none border-b border-edge bg-bg md:hidden"
      >
        <nav aria-label="Primary, mobile">
          <NavList className="divide-y divide-edge" linkClassName="h-12 px-4" />
        </nav>
      </div>
    </header>
  );
}
