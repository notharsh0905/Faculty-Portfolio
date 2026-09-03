# Technical Architecture Specification

## 1. Architectural Philosophy
The digital identity for Gayatri Rajpoot is engineered as a **high-performance, research-grade web platform** combining:
- Structural simplicity and static edge speed.
- Native 3D visual computing capabilities without excessive runtime bloat.
- A decoupled design token architecture enabling a seamless **Dark + Light Hybrid** viewing mode.
- Strict data schemas that enforce information authenticity.

---

## 2. Technology Stack Evaluation & Recommendations

### Recommended Stack for Implementation Phase:
- **Core Engine**: `Vite` + `TypeScript` + `React` (or modern `Astro` with interactive client islands).
  - *Rationale*: Sub-second builds, optimal tree-shaking, predictable client-side WebGL canvas mounting, zero server-side rendering vulnerabilities for a purely academic platform.
- **Styling & Design System**: Modern **Vanilla CSS** utilizing CSS Custom Properties (Design Tokens), CSS Grid, and Flexbox.
  - *Rationale*: Zero runtime CSS overhead, full control over fluid typography, bespoke glassmorphism, micro-animations, and immediate dynamic theme toggling without utility class thrashing.
- **3D & Visual Computing**: `Three.js` (or `@react-three/fiber` if React is confirmed) + custom lightweight GLSL shaders.
  - *Rationale*: Industry standard for scientific and spatial visualizations. Direct WebGL control allows strict performance budgeting (throttling frame rates when out-of-view, device pixel ratio caps).
- **Motion & Micro-interactions**: `framer-motion` or lightweight native Web Animations API / GSAP.
  - *Rationale*: Physics-based micro-interactions, layout morphing, and strict adherence to `prefers-reduced-motion`.
- **Static Deployment Target**: Cloudflare Pages, GitHub Pages, or Vercel Edge.

---

## 3. High-Level System Architecture

```
                                +-----------------------------------+
                                |     Edge CDN / Cloud Hosting      |
                                +-----------------+-----------------+
                                                  |
                                                  v
                                +-----------------------------------+
                                |    Static Asset Pipeline (Vite)   |
                                +--------+-----------------+--------+
                                         |                 |
                   +---------------------+                 +--------------------+
                   v                                                            v
+------------------------------------+                    +------------------------------------+
|       DOM / Content Layer          |                    |       WebGL / 3D Canvas Layer      |
|  - Semantic HTML5 & Schema.org     |                    |  - Isolated Viewport Controller    |
|  - Academic CV & Research Data     |                    |  - Solar PV Thermography Shader    |
|  - Verified Publications Grid      |                    |  - Vision Segmentation Mesh        |
|  - WCAG 2.1 AA Accessible Text     |                    |  - Surveillance Graph Particles    |
+------------------+-----------------+                    +-----------------+------------------+
                   |                                                        |
                   +---------------------+            +---------------------+
                                         v            v
                                +-----------------------------------+
                                |     Design Token State Engine     |
                                |  - Dark/Light Theme Controller    |
                                |  - Reduced Motion Observer        |
                                |  - Viewport Intersection Throttler|
                                +-----------------------------------+
```

---

## 4. Design Token & Theme Architecture (Dark + Light Hybrid)

The visual direction demands a **Hybrid Paradigm**:
- **Observatory Dark Mode**: High visual depth, midnight navy/slate bases (`#080c14`, `#0d1424`), electric photon accents (`#00e5ff`, `#6366f1`), glowing contour lines representing research simulation environments.
- **Archival Light Mode**: Crisp scholarly paper aesthetic (`#f8fafc`, `#ffffff`), deep ink typography (`#0f172a`), academic cobalt highlights (`#1e40af`), crisp borders (`#e2e8f0`).
- **Hybrid Zones**: Certain interactive 3D modules (such as Solar Fault thermography scans or Surveillance edge node maps) maintain a high-tech dark viewport even within light mode to preserve scientific instrument fidelity.

Tokens are managed via root CSS variables:
```css
:root {
  --color-canvas-bg: #f8fafc;
  --color-canvas-surface: #ffffff;
  --color-ink-primary: #0f172a;
  --color-ink-secondary: #475569;
  --color-academic-accent: #1e40af;
  --font-serif-scholarly: 'Newsreader', 'Merriweather', serif;
  --font-sans-tech: 'Inter', 'Outfit', sans-serif;
  --font-mono-code: 'JetBrains Mono', monospace;
}

[data-theme='dark'] {
  --color-canvas-bg: #070b12;
  --color-canvas-surface: #0f172a;
  --color-ink-primary: #f8fafc;
  --color-ink-secondary: #94a3b8;
  --color-academic-accent: #38bdf8;
}
```

---

## 5. 3D Rendering & Performance Budget

To maintain instantaneous page loads and flawless battery efficiency:
1. **Draw Call Budget**: Maximum ≤ 25 draw calls per active viewport.
2. **Polygon Count**: Under 45,000 triangles total per interactive scene.
3. **Intersection Observer Throttling**: WebGL render loops automatically suspend (`requestAnimationFrame` halted) when the 3D container scrolls out of the visible screen.
4. **Device Pixel Ratio**: Clamped strictly between `1.0` and `min(window.devicePixelRatio, 2.0)` to avoid thermal throttling on high-DPI displays.
5. **Reduced Motion Fallback**: If `prefers-reduced-motion: reduce` is detected, 3D scenes transition to static, high-resolution SVG or pre-rendered WebP diagrams.

---

## 6. Data Integrity & Content Typing

All academic data will be governed by TypeScript interfaces ensuring that incomplete data is clearly isolated:

```typescript
export interface ResearchPillar {
  id: 'solar-fault' | 'computer-vision' | 'surveillance';
  title: string;
  category: 'PhD Research' | 'Funded Project' | 'Exploratory Lab';
  status: 'active' | 'in-progress' | 'published';
  summary: string;
  verifiedDetails?: {
    methodology?: string;
    datasets?: string[];
    outcomes?: string[];
  };
  pendingContentNotice?: '[CONTENT PENDING]';
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi?: string;
  isVerified: boolean;
  statusTag?: '[CONTENT PENDING]' | '[DUMMY DATA — REPLACE WITH VERIFIED FACULTY INFORMATION]';
}
```

---

## 7. Security Architecture
- **Zero Client Trust**: Static forms do not expose endpoints or sensitive credentials.
- **CSP Headers**: Script execution locked down strictly to local bundles.
- **No Third-Party CDNs**: All fonts, icons, and libraries bundled locally to prevent supply-chain tampering and DNS tracking.
