# Motion & Three.js Interaction Plan — Wuxi Jindi Environmental Technic Co., Ltd.

- **Scene Count**: 4 coordinated scenes (`MOT-JD-01` through `MOT-JD-04`).
- **Aesthetic Mandate**: Strictly pure `#FFFFFF` light editorial canvas (no dark/black background sections) inspired by `antigravity.google` geometric particle clarity + purposeful **Three.js** industrial process visualization.
- **Lifecycle Guarantee (`VIS-MOTION-NO-PREMATURE-COMPLETION`)**: IntersectionObserver reveals sections only on actual viewport entry; zero fixed/15s global timeout prematurely marking unvisited blocks as animated; `prefers-reduced-motion: reduce` stops all WebGL/RAF loops cleanly and renders crisp static geometry.

## Motion Scenes (4)
1. **`MOT-JD-01` (Hero — Three.js Light Fluid Particle Stream & Asymmetric Banner Carousel)**: Subtle cobalt-azure (`#005EB8` / `#0EA5E9`) 3D WebGL stream field floating over negative space across the 3 customer banners with manual Play/Pause, Next/Prev, dot nav, and instant reduced-motion fallback.
2. **`MOT-JD-02` (Core Differentiator — Interactive Three.js 3D Sludge Dewatering & Drying Lab)**: Full Three.js interactive WebGL machine explorer on pure `#FFFFFF` canvas allowing engineers to rotate, zoom, switch camera presets, and inspect internal rollers/drums/belt loops for RDS Drum Screen, DNY Thickened Belt Press, BD Heat-Pump Dryer, and 6-Stage System.
3. **`MOT-JD-03` (Scroll Choreography — Deterministic Section & Heritage Reveals)**: IntersectionObserver entrance animations across Home & inner sections without hiding dynamic filtered `ul > li` product cards (`VIS-DOM-GEOMETRY-HARD-GATES`).
4. **`MOT-JD-04` (Interactive UI — Parametric Filter, Quote Cart Drawer, Lightbox & Grouped FAQ)**: Keyboard-accessible accordions, lightbox modal zoom for certificates & 89 gallery photos, and instant mobile drawer.

## External Candidates Evaluated (3)
- **`EXT-JD-01` (Three.js r170 WebGL Scene — Custom Industrial Geometry + Fluid Stream)**: **Adopted** — Directly fulfills owner instruction for flexible Three.js scripts on bright light surfaces without static CSS stiffness.
- **`EXT-JD-02` (`original-grouped-faq` / Native CSS Grid-Row Accordion)**: **Adopted** — Groups 4 Excel FAQ families into accessible accordion controls.
- **`EXT-JD-03` (`original-scroll-motion` / Native IntersectionObserver One-Shot Helper)**: **Adopted** — Ensures reliable scroll-triggered reveals while obeying `VIS-MOTION-NO-PREMATURE-COMPLETION`.

## Viewport Readiness
- **Desktop (1440px)**: PASS (planned)
- **Mobile (390px)**: PASS (planned, touch controls, responsive 3D canvas height, 0px horizontal overflow)
- **Reduced Motion**: PASS (planned, WebGL RAF paused at calm frame, instant section visibility)
