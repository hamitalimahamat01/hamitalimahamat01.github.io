"use client";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  }

  return (
    <button
      onClick={toggle}
      className="rounded border border-line px-3 py-1 text-sm text-muted hover:text-ink"
      aria-label="Basculer entre le thème clair et le thème sombre"
    >
      Thème
    </button>
  );
}
