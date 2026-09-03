/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "obsidian-base": "#0a0e13",
        "obsidian-surface": "#101419",
        "obsidian-elevated": "#171c23",
        "paper-base": "#fcfbf9",
        "paper-surface": "#f5f4ef",
        "paper-border": "#e5e3dc",
        "charcoal-ink": "#0f172a",
        "charcoal-muted": "#475569",
        "charcoal-light": "#64748b",
        "telemetry-cerulean": "#0284c7",
        "telemetry-cyan": "#0ea5e9",
        "telemetry-highlight": "#38bdf8",
        "academic-slate": "#334155",
        "grid-dark": "#1e293b",
        "grid-dark-subtle": "rgba(30, 41, 59, 0.45)",
      },
      fontFamily: {
        "editorial-serif": ["var(--font-newsreader)", "Newsreader", "Georgia", "serif"],
        "editorial-sans": ["var(--font-hanken-grotesk)", "Hanken Grotesk", "sans-serif"],
        "mono-archive": ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
