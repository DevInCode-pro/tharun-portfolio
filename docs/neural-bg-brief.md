# Design Brief: "Scroll is a Forward Pass" — 3D Neural Network Background

## 1. Research Notes & Core Principles

Visual inspection of **Linear**, **Anthropic**, **Vercel**, **Google DeepMind**, and **Three.js (`webgl_instancing_dynamic`)** yielded five non-negotiable engineering and design principles:

1. **Restraint protects typography (Linear, Vercel, Anthropic):** Top-tier landing pages never let ambient motion compete with primary headings. Anthropic keeps its editorial `#FAF9F5` mission canvas calm and pairs it with deep charcoal ink (`~16:1+` contrast), while Linear and Vercel rely on whisper-thin `1px` hairlines and quiet negative space.
2. **Depth requires seamless fog falloff (Three.js `webgl_instancing_dynamic`):** Without distance-matched fog or alpha attenuation, distant 3D geometry creates harsh visual edges and competes with text. Every node and edge in `#FAFAF9` must dissolve softly into `#FAFAF9` along the Z-axis.
3. **One focal accent on an ink/graphite neutral base (Anthropic, DeepMind):** Multi-color rainbows and neon blooms look noisy. Using restrained graphite/ink tones (`#52525B` / `#27272A`) at low resting opacity (`0.08–0.18`) with a single deep teal accent (`#0F766E`) reserved strictly for rare activation pulses keeps the page calm and credible.
4. **Slow pacing & GPU instancing:** Smooth, low-frequency motion (6–8s breathing/pulse cadence) driven inside GLSL shaders via `THREE.InstancedMesh` delivers 60fps in **2 draw calls** total (one for all nodes, one for all connections) with zero per-frame JS object allocations.
5. **Performance & accessibility first:** Load WebGL lazily via `dynamic(..., { ssr: false })` after first paint, cap DPR at `1.5`, simplify density on mobile, pause on hidden/offscreen states, provide a crisp static SVG fallback if WebGL fails, and freeze to one static frame under `prefers-reduced-motion`.

---

## 2. Three Concept Directions Explored

### Option A: "Scroll is a Forward Pass" (Selected)
A sparse, layered 3D feed-forward neural network (`[6, 10, 12, 8, 4]` nodes on desktop; `[4, 7, 8, 5, 3]` on mobile) aligned along the camera's Z-depth axis.
- **Idle:** Extremely slow breathing drift; every ~4.5s a soft deep-teal signal propagates layer-by-layer and fades cleanly.
- **Scroll:** Scrolling glides the camera forward along the depth axis from input layer (wide, calm overview at `0%`) through the hidden layers (`25–75%`) toward the output layer, fading gently into `#FAFAF9` at `100%` so the footer stays crisp.
- **Data meaning:** Connection thickness/opacity subtly encodes connection weight; node glow reflects activation wave + gentle pointer proximity.

### Option B: "Latent Loss-Landscape Contour"
A slow wireframe elevation grid undulating like a gradient-descent loss surface.
- *Why not selected:* Abstract terrain waves look less distinctively tied to AI/ML engineering and can read like generic topographic backgrounds when toned down.

### Option C: "Attention Token Matrix"
A flat 2.5D grid of subtle monochrome rectangles connected by curved attention arcs.
- *Why not selected:* Rectangular background geometry creates visual tension with the rectangular borders of the Bento, Project, and Certificate cards.

---

## 3. Why Option A Fits This Portfolio
For a B.Tech AI & Data Science student portfolio, a sparse, architecturally accurate feed-forward network communicates technical depth without clichés (no floating particles.js dots, no brain clip-art, no neon cyberpunk). Paired with `#FAFAF9` warm off-white, fine graphite hairlines, restrained deep-indigo activation pulses, and subtle translucent card surfaces (`rgba(255,255,255,0.84)` + `backdrop-blur-sm`), it feels native to Anthropic/Linear's editorial restraint.

---

## 4. Critique & Refine Log

### Round 1 Critique (Initial Working Build — 1440px, 768px, 375px)
- **What worked:** WebGL (`InstancedMesh` nodes + weighted connections) initialized cleanly post-first-paint with 0 errors and 0 horizontal overflow across desktop, tablet, and mobile. Mid-page parallax framing (50% scroll) and Dark mode depth stood out clearly without distracting from project cards.
- **What failed against the quality bar:**
  1. **Murky close-up nodes & thick foreground lines:** Without a near-camera clipping fade, edges passing within ~3 units of the camera swelled into heavy dark bars behind `SELECTED WORK`, `Courses & milestones`, and mobile footer links (`375px` 100% scroll), and soft-edged radial circles looked slightly smoky rather than geometric.
  2. **Competing hue + faint Light-mode pulses:** Deep teal (`#0F766E` / `#2DD4BF`) subtly clashed against the portfolio's existing indigo accent (`#3B66E0` / `#5B8CFF`), while resting node/edge opacities (`0.34` / `0.14`) were slightly heavy when dark lines crossed behind unbacked grey eyebrow labels (`text-text-3`).
  3. **End-of-page & mobile CTA clearance:** Mobile footer still showed foreground geometry at 100% scroll, and the mobile `Ask AI Twin` pill (`bottom-20`) brushed the top border of the floating mobile bottom bar.
- **Fixes applied for Round 2:**
  1. Added smooth near-camera fade (`nearFadeStart: 3.8`, `nearFadeEnd: 8.0`) in both node and edge shaders, halved connection cylinder radius (`0.004 + 0.0075 * weight`), and tightened node fragment rendering into a crisp geometric pinpoint core with soft far-DOF only.
  2. Unified the signal accent with deep indigo (`#3B66E0` light / `#5B8CFF` dark), lowered resting opacity (`0.24` nodes / `0.085` edges on light), and increased signal contrast during rare pulses (`4.2s` period) and scroll waves.
  3. Adjusted `endFadeStart: 0.65` -> `endFadeEnd: 0.90` so Contact & Footer sit completely clean at 90%–100% on both desktop and mobile, added edge-free radial light scrims (`bg-bg/85 blur-xl`) behind unbacked section headers, and raised `AiTwinWidget` on mobile (`bottom-24`).

### Round 2 Critique (Post-Refinement Verification — 1440px, 768px, 375px)
- **Visual bar check (`1440x900` Light & Dark, `768x1024`, `375x812`):**
  1. **Near-camera artifacts eliminated:** Thin weighted hairlines and crisp geometric nodes no longer swell or cross harshly behind `HIGHLIGHTS`, `SELECTED WORK`, or `CERTIFICATES` headers at any scroll position (`0%`, `25%`, `50%`, `75%`, `100%`).
  2. **Unified palette:** Deep indigo (`#3B66E0` on `#FAFAF9` light, `#5B8CFF` on `#0A0A0B` dark) pulses harmonize with buttons, metrics, and category labels without competing hues.
  3. **Clean resolution at Footer & Mobile Clearance:** At `100%` scroll on both `1440px` and `375px`, the network resolves and fades out completely (`endFadeEnd: 0.90`), leaving the Contact CTA and footer links clean. Mobile `Ask AI Twin` (`y=672..716`) clears `Mobile navigation` (`y=746..800`) cleanly by `30px`, with `0` horizontal overflow across `375px`, `768px`, and `1440px` and `0` console errors.
- **Note observed:** Instant programmatic `window.scrollTo` jumps past intermediate sections can skip Framer Motion `whileInView` triggers on `#bento`/`#about` until scrolled into view normally; smooth/wheel scrolling triggers all section reveals cleanly.
