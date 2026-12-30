import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PanelSeparator } from "@/components/shell/panel-separator";

/** Shared parts of the project and note detail pages. */

export function BackBar({ href, label, code }: { href: string; label: string; code: string }) {
  return (
    <div className="screen-line-after flex items-center justify-between bg-bg px-4">
      <Link
        href={href}
        className="inline-flex h-11 items-center gap-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg"
      >
        <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
        {label}
      </Link>
      <span className="meta-mono">{code}</span>
    </div>
  );
}

/** Items with a null value are left out, so an open fact never shows an empty cell. */
export function Facts({ items }: { items: { term: string; value: ReactNode }[] }) {
  return (
    <dl className="screen-line-before flex flex-wrap gap-x-10 gap-y-3 bg-bg px-4 py-4">
      {items
        .filter(({ value }) => value !== null)
        .map(({ term, value }) => (
          <div key={term}>
            <dt className="text-sm leading-5 text-fg-subtle">{term}</dt>
            <dd className="text-base leading-6 text-fg-secondary">{value}</dd>
          </div>
        ))}
    </dl>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    // The first block follows a PanelSeparator, which already draws that rule.
    <section className="screen-line-before grid gap-x-6 gap-y-3 bg-bg px-4 py-7 first-of-type:before:hidden sm:grid-cols-[9rem_1fr]">
      <h2 className="title-item">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

type PagerItem = { href: string; title: string };

function PagerLink({ item, label }: { item?: PagerItem; label: string }) {
  if (!item) return <span className="max-sm:hidden" />;
  return (
    <Link
      href={item.href}
      className="block px-4 py-4 -outline-offset-2 transition-colors duration-150 hover:bg-surface active:bg-surface-elevated"
    >
      <span className="block text-sm leading-5 text-fg-subtle">{label}</span>
      <span className="title-item">{item.title}</span>
    </Link>
  );
}

export function Pager({
  label,
  previous,
  next,
  previousLabel = "Previous",
  nextLabel = "Next",
}: {
  label: string;
  previous?: PagerItem;
  next?: PagerItem;
  previousLabel?: string;
  nextLabel?: string;
}) {
  return (
    <>
      <PanelSeparator />
      {/* A lone link needs no rule under it: on phones it would double the separator below. */}
      <nav
        aria-label={label}
        className={`grid divide-edge bg-bg sm:grid-cols-2 sm:divide-x ${previous && next ? "max-sm:divide-y" : ""}`}
      >
        <PagerLink item={previous} label={previousLabel} />
        <PagerLink item={next} label={nextLabel} />
      </nav>
    </>
  );
}
