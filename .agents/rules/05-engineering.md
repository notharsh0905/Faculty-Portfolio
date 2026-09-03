# Rule 05: Engineering Standards & Code Quality

## 1. Architectural Integrity
- **Modular Component Design**: Single Responsibility Principle. Deconstruct complex visual layouts into dedicated presentation, logic, and rendering sub-modules.
- **Type Safety**: Use strict TypeScript (`strict: true`). All domain structures (faculty profile, research pillars, publications, teaching items) must have unambiguous type contracts.
- **No Premature Monoliths**: Avoid deep nesting of components. Maintain flat, legible directory hierarchies.

## 2. Styling Governance (Vanilla CSS First)
- **Token-Driven CSS**: All design decisions (spacing, typography, radii, shadows, colors, z-indexes) must reference CSS custom properties defined in the root token layer.
- **No Ad-Hoc Style Injections**: Avoid arbitrary inline styles (`style={{ marginTop: '37px' }}`).
- **Predictable Layouts**: Rely primarily on modern CSS Grid and Flexbox. Use `subgrid` where helpful for aligned academic publication metadata lists.
- **Fluid Responsiveness**: Design mobile-first, using fluid scaling via `clamp()`, `min()`, and container queries.

## 3. Web Performance Standards
- **Bundle Discipline**: Core JavaScript bundle < 150 KB (gzipped) before 3D engine assets.
- **Dynamic Imports**: Lazy-load Three.js / WebGL canvases using dynamic `import()` or code splitting so initial HTML/CSS text content renders immediately without blocking on heavy 3D bundles.
- **Asset Optimization**:
  - Image assets must be WebP/AVIF format with explicit `width` and `height` attributes to eliminate Cumulative Layout Shift (CLS).
  - SVG icons must be minified and cleaned of unnecessary metadata.

## 4. Semantic Markup & SEO Best Practices
- Strict semantic HTML5 hierarchy: exactly one `<h1>` per page, followed by logical `<h2>` and `<h3>` tags.
- Academic Structured Data: Integrate JSON-LD (`schema.org/Person`, `schema.org/ScholarlyArticle`, `schema.org/EducationalOrganization`) for search engines and Google Scholar indexing.
- Unique Element IDs: All interactive controls (buttons, links, sliders, inputs) must carry unique, descriptive `id` attributes for automated browser testing and screen readers.
