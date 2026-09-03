# Rule 07: Accessibility & Inclusive Design (WCAG 2.1 AA)

## 1. Compliance Baseline
All interfaces must comply with **WCAG 2.1 Level AA** standards across both Dark and Light themes. Academic research must be accessible to all scholars, students, and evaluators regardless of ability or device.

## 2. Contrast & Visual Clarity
- **Text Contrast**: Minimum 4.5:1 contrast ratio for normal body copy; minimum 3:1 for headers and large text elements.
- **UI Components & Borders**: Interactive borders, input fields, and active indicators must maintain at least 3:1 contrast against adjacent background colors.
- **Never Rely Solely on Color**: State changes (active research filters, tab selections, error alerts) must combine color cues with structural indicators (icons, underlines, text badges).

## 3. Keyboard Navigability & Focus Management
- **Full Keyboard Operability**: Every interactive element (navigation links, filter toggles, 3D controls, modal buttons) must be reachable and operable via `Tab`, `Enter`, and `Space`.
- **Visible Focus Rings**: Provide a distinct, high-visibility focus outline (e.g. `2px solid var(--color-academic-accent)` with `2px offset`). Never apply `outline: none` without a custom visible alternative.
- **Skip Link**: Provide a "Skip to main research content" link as the first focusable element on every page.
- **Tab Trapping**: Modal dialogs must trap focus within the modal while open and return focus to the trigger upon closing.

## 4. WebGL & 3D Canvas Accessibility
- **Accessible Fallbacks**: Every `<canvas>` element hosting a 3D visualization must have:
  - An `aria-label` or `aria-describedby` attribute clearly stating the scene's content (e.g., `"Interactive 3D model demonstrating thermal fault localization in a photovoltaic solar panel"`).
  - Alternative textual summary available for screen readers or low-bandwidth environments.
- **Motion Reduction**: Honor `prefers-reduced-motion` by freezing continuous rotations and replacing dynamic WebGL effects with high-contrast static SVG diagrams.

## 5. Touch Targets & Responsive Ergonomics
- All interactive touch targets (buttons, menu triggers, filters) must be at least 44×44 CSS pixels.
- Interactive controls must maintain adequate spacing (minimum 8px gap) to prevent accidental mis-clicks.
