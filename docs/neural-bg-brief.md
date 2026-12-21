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
For a B.Tech AI & Data Science student portfolio, a sparse, architecturally accurate feed-forward network communicates technical depth without clichés (no floating particles.js dots, no brain clip-art, no neon cyberpunk). Paired with `#FAFAF9` warm off-white, graphite lines, deep teal `#0F766E` activation pulses, and subtle translucent card surfaces (`rgba(255,255,255,0.82)` + `backdrop-blur`), it feels native to Anthropic/Linear's editorial restraint.

---

## 4. Critique & Refine Log

### Round 1 Critique (Initial Working Build)
*(To be completed after inspecting 0%, 25%, 50%, 75%, 100% screenshots at 1440px and 375px.)*

### Round 2 Critique (Post-Refinement Verification)
*(To be completed after second round of visual & contrast refinements.)*
