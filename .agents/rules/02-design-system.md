# Rule 02: Design System & Visual Architecture

## 1. Visual Direction: Swiss Editorial Academic Monograph
The website is an academic digital monograph combining contemporary Swiss editorial design, peer-reviewed publication typography, museum-quality hierarchy, and restrained scientific instrumentation.

- **Primary Light Editorial Zones**: Calm, warm archival surfaces (`#F7F6F2`, `#FFFFFF`, `#EFEEE9`), crisp deep slate-ink typography (`#111820`), hairline rules (`#DADBD6`), and restrained institutional cobalt (`#005B96` / hover `#004573`).
- **Immersive Dark Scientific Zones**: Reserved exclusively for scientific instrumentation and full-bleed WebGL viewports (Hero 3D canvas, `/observatory`, modal lightbox frame). Uses `#0A0E13` / `#101419`, `#F1F5F9` foreground, and `#38BDF8` scientific highlight.
- **Strict Separation**: Scientific cyan (`#38BDF8`) must never be used for text or default accents on light editorial surfaces (fails contrast at `1.98:1`).

## 2. Semantic Colour Tokens (Single Source of Truth)
All colours are defined as CSS custom properties in `app/globals.css` and mapped into `tailwind.config.js`:

| Token | CSS Variable | Value | Role |
| :--- | :--- | :--- | :--- |
| Primary Background | `--bg-primary` | `#F7F6F2` | Main editorial canvas |
| Document Surface | `--surface-document` | `#FFFFFF` | Primary document panels / plates |
| Secondary Surface | `--surface-secondary` | `#EFEEE9` | Subtle recessed bands |
| Primary Ink | `--ink-primary` | `#111820` | Headings and primary copy |
| Secondary Ink | `--ink-secondary` | `#4B5563` | Body copy and summaries |
| Muted Ink | `--ink-muted` | `#626B75` | Captions and metadata |
| Structural Border | `--border-structural` | `#DADBD6` | Hairline rules and dividers |
| Primary Accent | `--accent-primary` | `#005B96` | Interactive links, active states |
| Accent Hover | `--accent-hover` | `#004573` | Hover/active interactive state |
| Immersive Background | `--immersive-bg` | `#0A0E13` | Dark scientific viewports |
| Immersive Surface | `--immersive-surface` | `#101419` | Elevated dark viewport overlays |
| Immersive Foreground | `--immersive-fg` | `#F1F5F9` | Primary text inside dark zones |
| Scientific Highlight | `--scientific-highlight` | `#38BDF8` | Dark-zone highlights only |

Legacy aliases (`obsidian-*`, `paper-*`, `charcoal-*`, `telemetry-*`) are retained during incremental component migration and must not be used in newly refactored components.

## 3. Typography Hierarchy
- **Display / Editorial Serif**: `Newsreader` (`--font-editorial-serif`) — headings, monograph titles, section identifiers.
- **Body / Interface Sans**: `Hanken Grotesk` (`--font-editorial-sans`) — prose, navigation, labels, controls.
- **Restricted Technical Mono**: `JetBrains Mono` (`--font-mono-archive`) — IDs, certificate numbers, dates, archival references only.

Fluid `clamp()` scale: Display (`52–104px`, `lh 1.0`), Page Heading (`44–76px`, `lh 1.05`), Section Heading (`36–60px`, `lh 1.08`), Subheading (`24–32px`, `lh 1.22`), Lead (`19–23px`, `lh 1.55`), Body (`16–18px`, `lh 1.68`), UI (`14–16px`, `lh 1.5`), Metadata (`12–13px`, `lh 1.45`). Never use `9px` or `10px` text for essential information. Long-form prose is constrained to `60–72ch` (`--measure-reading: 68ch`).

## 4. Layout, Surfaces & Borders
- Max editorial container: `1440px` (`--container-editorial`). Reading container: `~736px` (`--container-reading`).
- Responsive grid: `4` cols mobile → `6` cols tablet → `12` cols desktop (`.editorial-grid`).
- Fluid gutters: `20px` mobile → `32px` tablet → `48–64px` desktop → `80px` large desktop (`--gutter-editorial`).
- Fluid section spacing: `64–80px` mobile → `80–112px` tablet → `112–160px` desktop (`--space-section`).
- Predominantly flat editorial surfaces with `0px–4px` border radii, hairline separators instead of ubiquitous boxed cards, and restrained elevation.

## 5. Motion Tokens
- Micro: `160ms` · Standard: `240ms` · Editorial reveal: `500ms` · Cinematic: `800ms`.
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-editorial`).
- Prefer `opacity` and `transform`; avoid blanket `transition: all`; honor `prefers-reduced-motion`.

## 6. Contrast Governance
All normal text pairs must meet **WCAG 2.1 AA (≥ 4.5:1)** and large headings/UI controls **≥ 3:1**.
