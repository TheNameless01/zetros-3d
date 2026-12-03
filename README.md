# Mercedes-Benz Zetros 2733A 6×6 — Interactive 3D Teardown & Maintenance Reference

**Target Vehicle:** 2013 Mercedes-Benz Zetros 2733A 6×6 · Model Series `949` · Baumuster `BM 949.066`  
**Current Release:** Phase 2 — Offline 3D Simulator Foundation

## Overview

This is a self-contained, offline-capable interactive 3D vehicle teardown and maintenance reference application built with **Three.js**, **TypeScript**, **React**, **Tailwind CSS**, and **Vite**.

All fonts (`@fontsource/*`), Three.js runtime dependencies, and verified research datasets (`/research/*.json`) are bundled locally so the compiled application operates with **zero external CDNs or internet access**.

### Implemented Phase 2 Capabilities
- **1:1 Metric Zetros 6×6 Visual Blockout**: Proportional Three.js representation derived from Mercedes-Benz Series 949 `W00.10-1145-00` and `W00.50-1000-00` dimensions (`4,750 + 1,450 mm` wheelbase, `9,574 mm` length, `14.00 R20` wheels, `6,200 × 2,450 × 500 mm` dropside cargo platform).
- **Forward-Tilting Hood & X-Ray Cutaway**: Tilt the walkable front hood forward to inspect the `OM 926 LA` bay or toggle body/cargo X-ray ghosting to view internal `G 131-9`, `VG 1700-3W`, propshafts, and `CR4` mounts.
- **Exploded View & Assembly Visibility**: Smoothly separate assemblies (`0–100%`), toggle individual assembly layers, or isolate a single subsystem.
- **Raycaster Selection & Technical Inspector**: Click any component on the truck or in the assembly tree to inspect verified OEM specifications, linked filters (`FLT-01`..`FLT-10`), fluids (`FLD-01`..`FLD-12`), safety warnings, and lubrication rules.
- **Strict Lubrication Governance (Cat. A–E)**: Color-coded 3D markers and inspector panels keep Category A (10 confirmed nipples), Category B (0–32 conditional), Category C (11 manual oiling), Category D (16 oil-bath/unknown), and Category E (5 maintenance-free) strictly separated.
- **Camera Presets & Guided Tour**: Smooth transitions for `Exterior`, `Front`, `Rear`, `Cabin`, `Engine`, and `Underside`, plus a 9-stop guided technical tour that yields immediately to manual mouse/touch input.
- **Trilingual Support with True RTL**: Instant switching between **English (`EN`)**, **French (`FR`)**, and **Arabic (`AR`)** (`dir="rtl"`).

> **Note:** Interactive Maintenance Academy lessons and assessments are intentionally reserved for **Phase 3** (`/src/academy/`).

---

## Installation & Offline Build

### Prerequisites
- Node.js 20+ and npm

### Commands
```bash
# Install bundled dependencies
npm install

# Run local development server (http://localhost:3000)
npm run dev

# Type-check codebase
npm run lint

# Build self-contained offline static bundle in dist/
npm run build

# Serve production build locally offline
npm run preview
```

### Offline Deployment
After running `npm run build`, the `dist/` directory contains all HTML, JavaScript, CSS, `@fontsource` WOFF2 font files, and compiled research JSON data. Copy `dist/` to any offline workshop PC or local static server—no internet connection is required at runtime.

---

## Architectural Attribution
Inspired architecturally by [elvarofficial/teardown](https://github.com/elvarofficial/teardown) (MIT License) for clean separation between 3D stage management, camera/tour choreography, and technical UI overlays. All Zetros code, 3D geometry, multilingual data, and UI components are original to this project.
