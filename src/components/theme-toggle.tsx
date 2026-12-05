"use client";

import { useLayoutEffect } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";

const STORAGE_KEY = "theme";

export function ThemeToggle() {
  // Next.js Strict Mode can reset attributes on <html> during the dev remount.
  // Re-apply the stored value so development matches production.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") {
        document.documentElement.setAttribute("data-theme", stored);
      }
    } catch {
      // localStorage can be unavailable; the inline head script already ran.
    }
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", next);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persisting is best-effort; the theme still changes for this page load.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors duration-150 ease-out hover:border-line-strong hover:bg-surface"
    >
      <span className="sr-only">Toggle colour theme</span>
      <MoonIcon className="h-4 w-4 dark:hidden" />
      <SunIcon className="hidden h-4 w-4 dark:block" />
    </button>
  );
}
