"use client";

import { Menu } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollProgressBar, SectionTelemetry, useActiveSection } from "@/components/motion/scroll-progress-bar";
import { CommandPalette } from "@/components/shell/command-palette";
import { ZkMark } from "@/components/shell/marks";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { navItems, siteConfig } from "@/data/site-config";
import { scrollInPage } from "@/lib/scroll-in-page";

const MOBILE_MENU_ID = "mobile-menu";

type NavListProps = {
  className: string;
  linkClassName: string;
  /** data-section-link of the current entry. */
  active: string | null;
  /** Only one list may own the sliding underline, or the two would fight over its layoutId. */
  underline?: boolean;
};

function NavList({ className, linkClassName, active, underline }: NavListProps) {
  const pathname = usePathname();

  return (
    // layoutRoot: the header is sticky, so the underline is measured against it, not the page.
    <motion.ul layoutRoot className={className}>
      {navItems.map(({ label, href, section }) => {
        const current = section === active;
        return (
          <li key={label}>
            <Link
              href={href}
              data-section-link={section}
              aria-current={pathname === href ? "page" : current && href.includes("#") ? "location" : undefined}
              onNavigate={(event) => scrollInPage(href) && event.preventDefault()}
              className={`relative flex items-center text-sm transition-colors duration-150 hover:text-fg ${current ? "text-fg" : "text-fg-muted active:text-fg-secondary"} ${linkClassName}`}
            >
              {label}
              {underline && current && (
                <motion.span
                  layoutId="active-nav-indicator"
                  aria-hidden="true"
                  className="absolute inset-x-2.5 bottom-1 h-px bg-fg"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
            </Link>
          </li>
        );
      })}
    </motion.ul>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const section = useActiveSection(pathname);
  // Detail pages belong to their index entry. Elsewhere the scroll position decides.
  const active = pathname.startsWith("/projects")
    ? "projects"
    : pathname.startsWith("/notes")
      ? "notes"
      : (section?.nav ?? null);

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

        <SectionTelemetry label={section?.label} />

        <nav aria-label="Primary" className="ml-auto max-md:hidden">
          <NavList className="flex gap-1" linkClassName="h-9 px-2.5" active={active} underline />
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
          <NavList className="divide-y divide-edge" linkClassName="h-12 px-4" active={active} />
        </nav>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
