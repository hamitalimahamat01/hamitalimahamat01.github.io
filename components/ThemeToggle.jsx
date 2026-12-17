"use client";
import { useLang } from "./LanguageProvider";

export default function ThemeToggle() {
  const { t } = useLang();

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  }

  return (
    <button
      onClick={toggle}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted hover:border-accent hover:text-ink"
      aria-label={t.themeAria}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
