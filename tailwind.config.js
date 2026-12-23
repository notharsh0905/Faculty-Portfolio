/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Phase 02 Semantic Tokens (CSS custom properties = single source of truth) */
        "bg-primary": "var(--bg-primary)",
        "surface-document": "var(--surface-document)",
        "surface-secondary": "var(--surface-secondary)",
        "ink-primary": "var(--ink-primary)",
        "ink-secondary": "var(--ink-secondary)",
        "ink-muted": "var(--ink-muted)",
        "border-structural": "var(--border-structural)",
        "accent-primary": "var(--accent-primary)",
        "accent-hover": "var(--accent-hover)",
        "immersive-bg": "var(--immersive-bg)",
        "immersive-surface": "var(--immersive-surface)",
        "immersive-elevated": "var(--immersive-elevated)",
        "immersive-fg": "var(--immersive-fg)",
        "immersive-muted": "var(--immersive-muted)",
        "immersive-border": "var(--immersive-border)",
        "scientific-highlight": "var(--scientific-highlight)",

        /* Backward-Compatible Legacy Aliases */
        "obsidian-base": "var(--color-obsidian-base)",
        "obsidian-surface": "var(--color-obsidian-surface)",
        "obsidian-elevated": "var(--color-obsidian-elevated)",
        "paper-base": "var(--color-paper-base)",
        "paper-surface": "var(--color-paper-surface)",
        "paper-border": "var(--color-paper-border)",
        "charcoal-ink": "var(--color-charcoal-ink)",
        "charcoal-muted": "var(--color-charcoal-muted)",
        "charcoal-light": "var(--color-charcoal-light)",
        "telemetry-cerulean": "var(--color-telemetry-cerulean)",
        "telemetry-cyan": "var(--color-telemetry-cyan)",
        "telemetry-highlight": "var(--color-telemetry-highlight)",
        "academic-slate": "var(--color-academic-slate)",
        "grid-dark": "var(--color-grid-dark)",
        "grid-dark-subtle": "var(--color-grid-dark-subtle)",
      },
      fontFamily: {
        "editorial-serif": ["var(--font-editorial-serif)"],
        "editorial-sans": ["var(--font-editorial-sans)"],
        "mono-archive": ["var(--font-mono-archive)"],
      },
      fontSize: {
        display: ["var(--text-display)", { lineHeight: "1" }],
        "page-heading": ["var(--text-page-heading)", { lineHeight: "1.05" }],
        "section-heading": ["var(--text-section-heading)", { lineHeight: "1.08" }],
        subheading: ["var(--text-subheading)", { lineHeight: "1.22" }],
        lead: ["var(--text-lead)", { lineHeight: "1.55" }],
        body: ["var(--text-body)", { lineHeight: "1.68" }],
        ui: ["var(--text-ui)", { lineHeight: "1.5" }],
        meta: ["var(--text-meta)", { lineHeight: "1.45" }],
      },
      maxWidth: {
        editorial: "var(--container-editorial)",
        reading: "var(--container-reading)",
        measure: "var(--measure-reading)",
      },
      spacing: {
        gutter: "var(--gutter-editorial)",
        section: "var(--space-section)",
      },
      borderRadius: {
        editorial: "var(--radius-editorial)",
        subtle: "var(--radius-subtle)",
        control: "var(--radius-control)",
      },
      transitionDuration: {
        micro: "var(--duration-micro)",
        standard: "var(--duration-standard)",
        reveal: "var(--duration-reveal)",
        cinematic: "var(--duration-cinematic)",
      },
      transitionTimingFunction: {
        editorial: "var(--ease-editorial)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-in": "fade-in var(--duration-standard) var(--ease-editorial) both",
        "spin-slow": "spin-slow 8s linear infinite",
      },
    },
  },
  plugins: [],
};
