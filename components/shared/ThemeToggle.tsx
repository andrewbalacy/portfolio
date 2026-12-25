"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_KEY } from "@/lib/theme";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

/** CSS picks the icon, so the server and client render the same markup. */
export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between dark and light theme"
      className="focus-ring -mr-2.5 grid size-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-foreground"
    >
      <Sun aria-hidden="true" size={18} strokeWidth={1.6} className="in-data-[theme=light]:hidden" />
      <Moon aria-hidden="true" size={18} strokeWidth={1.6} className="hidden in-data-[theme=light]:block" />
    </button>
  );
}
