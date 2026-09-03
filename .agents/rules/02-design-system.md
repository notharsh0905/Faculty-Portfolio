# Rule 02: Design System & Visual Architecture

## 1. Visual Direction: Dark + Light Hybrid Paradigm
The website must feature an intentional, highly refined **Dark + Light Hybrid** design system rather than an ordinary flat toggle:
- **Light Mode (Archival Paper & Scholarly Focus)**:
  - Backgrounds: High-grade parchment and archival white (`#f8fafc`, `#f1f5f9`, `#ffffff`).
  - Typography: Deep charcoal ink (`#0f172a`, `#1e293b`).
  - Accents: Deep academic navy (`#1e40af`), heritage lapis (`#2563eb`), crisp hairline borders (`#e2e8f0`).
- **Dark Mode (Observatory & Sensor Laboratory)**:
  - Backgrounds: Obsidian space, midnight deep slate (`#070b12`, `#0b1120`, `#111827`).
  - Typography: Frosted luminous white (`#f8fafc`, `#e2e8f0`, `#94a3b8`).
  - Accents: Electric photon cyan (`#00e5ff`), solar fault amber/gold (`#f59e0b`), laser indigo (`#6366f1`).
- **Hybrid Persistent Zones**:
  - Interactive WebGL/3D simulation viewports (e.g. Solar Fault thermography scans, surveillance node graphs) retain a technical dark container frame even when viewed in light mode, preserving the scientific instrument experience.

## 2. Typography Hierarchy
Use high-quality Google Fonts (self-hosted or performantly loaded):
- **Scholarly Heading Font**: Editorial serif such as `Newsreader` or `Playfair Display` for high-level headers, titles, and section overviews to evoke archival peer-reviewed authority.
- **Interface & Analytical Sans**: Modern geometric sans such as `Inter` or `Outfit` for body text, navigation, meta tags, and interactive cards.
- **Telemetry & Computational Mono**: `JetBrains Mono` or `Fira Code` for sensor data, coordinates, dates, status badges, and academic IDs.

## 3. Spatial System & Elevation
- Fluid scaling: Utilize `clamp()` for responsive font sizes and spacing scales rather than abrupt breakpoint jumps.
- Glassmorphism with Purpose: Subtle backdrop filters (`backdrop-filter: blur(12px)`) with frosted borders (`1px solid rgba(255, 255, 255, 0.08)` in dark, `1px solid rgba(15, 23, 42, 0.08)` in light).
- Avoid flat, dull boxes: Every card element must have subtle ambient lighting, directional border gradients, and responsive elevation on cursor proximity.

## 4. Color Palette Governance
- **Strict Prohibition**: Never use default primitive colors (`#ff0000`, `#0000ff`, `#00ff00`, `#000000`).
- Use cohesive HSL / OKLCH color token scales.
- Contrast Ratio: Strict enforcement of WCAG AA compliance (contrast ratio ≥ 4.5:1 for normal text, ≥ 3:1 for large text) across both dark and light palettes.
