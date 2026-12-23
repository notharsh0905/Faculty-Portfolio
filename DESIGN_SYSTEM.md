# Design System — Gayatri Rajpoot Academic Monograph

> Phase 02 Global Design Foundation · Single source of truth in [`app/globals.css`](app/globals.css) mapped via [`tailwind.config.js`](tailwind.config.js).

## 1. Creative Direction
A **contemporary Swiss editorial academic monograph**: calm warm-paper primary surfaces, authoritative serif display typography, readable sans-serif body prose, restricted monospace archival metadata, flat hairline structure, asymmetric grids, and dark immersive zones reserved strictly for scientific WebGL instrumentation.

## 2. Semantic Colour Architecture & Verified WCAG 2.1 AA Contrast

| Semantic Token | CSS Variable | Hex | Usage | Verified Contrast |
| :--- | :--- | :--- | :--- | :--- |
| Primary Background | `--bg-primary` | `#F7F6F2` | Main light page canvas | — |
| Document Surface | `--surface-document` | `#FFFFFF` | Primary document plates/cards | — |
| Secondary Surface | `--surface-secondary` | `#EFEEE9` | Subtle alternate sections/bands | — |
| Primary Ink | `--ink-primary` | `#111820` | Headings, primary copy | `16.52:1` on `#F7F6F2` · `17.87:1` on `#FFFFFF` |
| Secondary Ink | `--ink-secondary` | `#4B5563` | Body copy, descriptions | `6.99:1` on `#F7F6F2` · `7.56:1` on `#FFFFFF` |
| Muted Ink | `--ink-muted` | `#626B75` | Captions, metadata | `5.01:1` on `#F7F6F2` · `4.66:1` on `#EFEEE9` |
| Structural Border | `--border-structural` | `#DADBD6` | Hairline dividers and rules | Structural separator |
| Primary Accent | `--accent-primary` | `#005B96` | Links, active indicators | `6.61:1` on `#F7F6F2` · `7.15:1` on `#FFFFFF` |
| Accent Hover | `--accent-hover` | `#004573` | Hover/pressed state | `9.25:1` on `#F7F6F2` · `10.01:1` w/ white |
| Immersive Background | `--immersive-bg` | `#0A0E13` | Dark scientific viewports | — |
| Immersive Surface | `--immersive-surface` | `#101419` | Dark overlay panels | — |
| Immersive Foreground | `--immersive-fg` | `#F1F5F9` | Text inside dark viewports | `17.67:1` on `#0A0E13` · `16.87:1` on `#101419` |
| Scientific Highlight | `--scientific-highlight` | `#38BDF8` | Dark-zone highlights only | `9.03:1` on `#0A0E13` (**`1.98:1` on `#F7F6F2` — forbidden on light**) |

### Backward-Compatible Legacy Aliases
All existing tokens (`obsidian-*`, `paper-*`, `charcoal-*`, `telemetry-*`, `academic-slate`, `grid-dark*`) remain defined in `:root` and `tailwind.config.js` mapped to their original hex values so unmigrated sections render identically until their redesign phase.

## 3. Typography System

- **Display Serif** (`--font-editorial-serif` / `font-editorial-serif`): `Newsreader`, Georgia, serif.
- **Interface & Body Sans** (`--font-editorial-sans` / `font-editorial-sans`): `Hanken Grotesk`, system sans.
- **Restricted Technical Mono** (`--font-mono-archive` / `font-mono-archive`): `JetBrains Mono`, monospace (certificate IDs, dates, archival keys only).

| Role | Token / Utility | Fluid Size (`clamp`) | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Display | `--text-display` / `.type-display` / `text-display` | `52px → 104px` | `1.00` | `-0.025em` |
| Page Heading | `--text-page-heading` / `.type-page-heading` / `text-page-heading` | `44px → 76px` | `1.05` | `-0.020em` |
| Section Heading | `--text-section-heading` / `.type-section-heading` / `text-section-heading` | `36px → 60px` | `1.08` | `-0.015em` |
| Subheading | `--text-subheading` / `.type-subheading` / `text-subheading` | `24px → 32px` | `1.22` | `-0.010em` |
| Lead | `--text-lead` / `.type-lead` / `text-lead` | `19px → 23px` | `1.55` | `0` |
| Body | `--text-body` / `.type-body` / `text-body` | `16px → 18px` | `1.68` | `0` |
| Interface | `--text-ui` / `.type-ui` / `text-ui` | `14px → 16px` | `1.50` | `0` |
| Metadata | `--text-meta` / `.type-meta` / `text-meta` | `12px → 13px` | `1.45` | `0.02–0.05em` |

**Reading measure:** `--measure-reading: 68ch` (`max-w-measure` / `.editorial-prose`).  
**Font loading note:** External Google Fonts `<link>` loading is preserved in `app/layout.tsx` because `fonts.googleapis.com` returned HTTP 403 in this offline build sandbox (`next/font/google` fails without network access at build time). When building in a networked environment, wire `next/font/google` to `--font-editorial-serif`, `--font-editorial-sans`, and `--font-mono-archive`.

## 4. Layout Primitives

Defined inside `@layer components` in `app/globals.css`:
- `.editorial-container`: `max-width: 90rem` (`1440px`), fluid horizontal padding `--gutter-editorial` (`20px → 32px → 48–64px → 80px`).
- `.reading-container`: `max-width: 46rem` (`~736px`), same fluid gutter.
- `.editorial-grid`: `4` columns mobile → `6` columns tablet (`768px`) → `12` columns desktop (`1024px`).
- `.editorial-section`: fluid vertical rhythm `--space-section` (`64px → 80–112px → 112–160px`).
- `.editorial-bleed`: full-width break-out wrapper for scientific visual bands.
- `.editorial-surface` / `.editorial-rule`: flat document plate (`#FFFFFF`, `1px solid #DADBD6`, `0px` radius).
- `.editorial-prose`: `68ch` reading measure with `1.68` line height.

## 5. Surface, Border & Motion Rules
- **Radii:** `--radius-editorial: 0px`, `--radius-subtle: 2px`, `--radius-control: 4px`.
- **Borders:** Prefer horizontal hairline dividers (`border-border-structural`) and open asymmetric spacing over boxing every datum in a card.
- **Motion Tokens:** `--duration-micro: 160ms`, `--duration-standard: 240ms`, `--duration-reveal: 500ms`, `--duration-cinematic: 800ms`, `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Utilities added:** `animate-fade-in` and `animate-spin-slow` in `tailwind.config.js` (resolving previously undefined classes in Observatory components).
- **Reduced motion:** All animations and smooth scrolling collapse under `@media (prefers-reduced-motion: reduce)`.
- **Focus rings:** `2px solid var(--accent-primary)` on light surfaces; automatically switches to `var(--scientific-highlight)` inside `.bg-obsidian-base`, `.bg-obsidian-surface`, and `[data-surface="immersive"]`.

## 6. Preservation Boundaries
Untouched in Phase 02:
- `components/three/ResearchScene.tsx`
- `components/observatory/*` (all files)
- `content/*` and `types/academic.ts`
- `public/images/*`
- Header, Hero, Footer, and individual content sections (scheduled for Phase 03+).

## 7. Known Contradictions & Outstanding Issues (From Phase 01)
- `.agents/rules/01-project-context.md` and `08-content-integrity.md` still reference *Department of Information Technology*, *PhD Research*, and *~10+ years tenure*, which contradict verified `content/faculty.ts` (*Department of Computer Science*, *M.Tech*, no PhD claimed). Not altered in Phase 02 due to strict file scope.
- `package.json` `"lint": "next lint"` is obsolete in Next.js 16 and ESLint is not installed.
- `content/research.ts` observation plates (`PV-01`, `EN-02`, `SP-03`) still reference external `lh3.googleusercontent.com/aida/...` URLs (HTTP 403 in sandboxed check).
- `app/layout.tsx` triggers a build warning because `metadataBase` is unset for relative `openGraph.images`.
