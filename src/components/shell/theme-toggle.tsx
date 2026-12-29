"use client";

import { Moon, Sun } from "lucide-react";

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage is blocked: the choice lasts until the next page load.
  }
}

// CSS picks the icon and label from data-theme, so nothing here depends on client-only state.
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm text-fg-muted transition-colors duration-150 hover:bg-surface-hover hover:text-fg active:bg-surface-elevated"
    >
      <span className="light:hidden">
        <Sun aria-hidden="true" size={16} strokeWidth={1.65} />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="hidden light:inline">
        <Moon aria-hidden="true" size={16} strokeWidth={1.65} />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}
