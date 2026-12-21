/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        onaccent: "var(--on-accent)",
        kernel: "var(--kernel)",
      },
      // Les polices arabes passent en premier : elles ne couvrent que les caractères arabes,
      // le latin retombe donc automatiquement sur la police latine.
      fontFamily: {
        display: ["var(--font-display-ar)", "var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body-ar)", "var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-body-ar)", "var(--font-mono)", "ui-monospace", "monospace"],
        arabic: ["var(--font-display-ar)", "serif"],
      },
    },
  },
  plugins: [],
};
