"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollProgressBar, SectionTelemetry, useActiveSection } from "@/components/motion/scroll-progress-bar";
import { CommandPalette } from "@/components/shell/command-palette";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { navItems, siteConfig } from "@/data/site-config";
import logoDark from "@/images/logo/zk-dark.png";
import logoLight from "@/images/logo/zk-light.png";
import { scrollInPage } from "@/lib/scroll-in-page";

function Logo() {
  // Both load at once, so switching the theme never shows an empty corner.
  const shared = { width: 32, height: 32, loading: "eager" } as const;
  return (
    <>
      <Image {...shared} src={logoDark} alt="" className="size-8 object-contain light:hidden" />
      <Image {...shared} src={logoLight} alt="" className="hidden size-8 object-contain light:block" />
    </>
  );
}

function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary">
      {/* layoutRoot: the header is sticky, so the underline is measured against it, not the page. */}
      <motion.ul layoutRoot className="flex gap-2 min-[360px]:gap-6">
        {navItems.map(({ label, href }) => {
          // Detail pages belong to their index entry.
          const current = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={label}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : current || undefined}
                onNavigate={(event) => scrollInPage(href) && event.preventDefault()}
                className={`tap relative flex h-9 items-center justify-center text-sm font-medium transition-colors duration-150 hover:text-fg ${current ? "text-fg" : "text-fg-muted"}`}
              >
                {label}
                {current && (
                  <motion.span
                    layoutId="nav-active-pill"
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 h-px bg-fg"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </motion.ul>
    </nav>
  );
}

export function SiteHeader() {
  const section = useActiveSection(usePathname());

  return (
    <header className="sticky top-0 z-30 bg-bg/85 backdrop-blur-md">
      {/* Equal outer tracks keep the links in the true centre, whatever stands beside them. */}
      <div className="screen-line-after mx-auto grid h-14 max-w-3xl grid-cols-[1fr_auto_1fr] items-center border-x border-edge px-4">
        <div className="flex items-center">
          <Link
            href="/"
            onNavigate={(event) => scrollInPage("/") && event.preventDefault()}
            aria-label={`${siteConfig.name}, home`}
            className="tap -ml-1 inline-flex items-center rounded-md p-1 transition-opacity duration-150 hover:opacity-75"
          >
            <Logo />
          </Link>
          <SectionTelemetry label={section} />
        </div>

        <Nav />

        <div className="-mr-1 flex items-center gap-1 justify-self-end">
          <CommandPalette />
          <ThemeToggle />
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
