# Rule 04: 3D Visualization & Motion Engineering

## 1. Core Principle: Purposeful Scientific Instrumentation
3D visuals on this website are **not decorative gimmicks**. They serve as **interactive scientific instruments** that communicate Gayatri Rajpoot's research domains:
1. **Solar Fault Diagnostics**: A 3D photovoltaic module inspection model demonstrating thermographic hotspot detection, wafer crack visualization, and electroluminescent degradation analysis.
2. **Computer Vision (Forest Fire)**: An interactive volumetric canopy / topographical point-cloud demonstrating multispectral thermal sensing and early smoke plume segmentation.
3. **Intelligent Surveillance**: A topological graph of edge nodes, camera frustum raycasts, and automated telemetry tracking.

## 2. Performance Engineering & GPU Budget
Every 3D component must adhere to rigorous runtime constraints:
- **Frame Rate Target**: Rock-solid 60 FPS on standard integrated GPUs (e.g. Intel Iris Xe, Apple M-series).
- **Draw Calls**: Maximum 25 draw calls per active scene; use instanced meshes (`InstancedMesh`) for repeating components.
- **Geometry Budget**: Maximum 45,000 triangles total per active viewport.
- **Pixel Ratio Clamp**: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.0))`. Never allow uncapped DPR on 3x/4x mobile screens.
- **Intersection Observer Throttling**:
  - Automatically halt `requestAnimationFrame` when the 3D canvas is outside the viewport.
  - Resume smoothly when within 20% of viewport proximity.
- **Memory Cleanup & Lifecycle**:
  - Always traverse and dispose geometries, materials, shaders, and WebGL render targets on component unmount to prevent severe memory leaks.

## 3. Motion & Animation Design Principles
- **Micro-Animations with Weight**: Use spring physics (`damping: 25-30`, `stiffness: 200-300`) for tactile feedback on interactive cards, modals, and navigation.
- **Duration**: Informational transitions must complete within 200ms - 350ms. Never force the user to wait for sluggish 1-second animations.
- **Reduced Motion Compliance**:
  - Always respect `@media (prefers-reduced-motion: reduce)`.
  - When active, disable all continuous 3D rotations, replace particle simulations with static high-clarity SVGs, and make page transitions instant.
