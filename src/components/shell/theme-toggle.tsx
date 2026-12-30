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
    <button type="button" onClick={toggleTheme} className="icon-btn">
      <span className="light:hidden">
        <Sun aria-hidden="true" className="size-4" strokeWidth={1.75} />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="hidden light:inline">
        <Moon aria-hidden="true" className="size-4" strokeWidth={1.75} />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}
