# Simulator Architecture — Mercedes-Benz Zetros 2733A 6×6

## 1. Layered Module Structure

```
src/
├── core/                         # Pure Three.js engine (zero React coupling)
│   ├── SceneManager.ts           # WebGLRenderer, isSoftwareGl guard, RoomEnvironment, lights, coalesced requestRender()
│   ├── CameraManager.ts          # PerspectiveCamera, OrbitControls, damped presets & object framing
│   ├── ModelManager.ts           # LoadingManager + GLTFLoader asset slot pipeline with blockout fallback
│   └── InteractionManager.ts     # Pointer drag-vs-click filtering, Raycaster picking, throttled hover
│
├── systems/                      # Interactive 3D vehicle behaviors
│   ├── SelectionSystem.ts        # Cloned emissive hover/selection highlights
│   ├── ExplodedViewSystem.ts     # Rest-pose + damped explodeVector separation
│   ├── CutawaySystem.ts          # Ghost/X-ray material toggling for cab, hood, and cargo shells
│   └── GuidedTourSystem.ts       # 9-stop automated/manual walkaround tour
│
├── vehicle/                      # Modular 1:1 metric Zetros 2733A 6x6 assemblies
│   ├── ZetrosDimensions.ts       # Verified millimeter-derived constants (+Z fwd, +Y up, +X driver LHD)
│   ├── materials.ts              # Shared PBR materials
│   ├── ZetrosVehicle.ts          # Assembly orchestrator, hood pivot damping, visibility & isolation
│   └── assemblies/
│       ├── CabAndHoodAssembly.ts
│       ├── ChassisAndFrameAssembly.ts
│       ├── PowertrainAssembly.ts
│       ├── AxlesSuspensionWheelsAssembly.ts
│       ├── CargoPlatformAssembly.ts
│       └── LubricationMarkersAssembly.ts
│
├── data/                         # Offline research adapter & multilingual metadata
│   ├── researchAdapter.ts        # Direct Vite static imports from /research/*.json
│   ├── types.ts
│   ├── components/zetrosComponents.ts
│   ├── configurations/{assembliesManifest,cameraPresets,guidedTourSteps}.ts
│   └── translations/i18n.ts      # EN / FR / AR copy
│
├── ui/                           # React HUD mounted over isolated WebGL div
│   ├── MainInterface.tsx
│   ├── Navigation.tsx
│   └── ComponentPanel.tsx
│
└── academy/                      # Reserved for Phase 3 Maintenance Academy lessons & quizzes
```

---

## 2. Replacing Procedural Blockouts with Real `.glb` / `.gltf` Assets

Because zero 3D CAD/mesh files are currently bundled in the workspace, Phase 2 uses procedural blockouts labeled **`BLOCKOUT`** inside the inspector. Upgrading any assembly to a high-detail OEM `.glb` requires **no UI changes**:

1. **Export Assembly `.glb` Models** matching the vehicle coordinate frame:
   - Scale: `1 unit = 1 meter`
   - Ground contact plane: `Y = 0`
   - Forward axis: `+Z`, Up: `+Y`, Left (LHD driver): `+X`
2. **Tag Selectable Sub-Nodes** in Blender/CAD extras (`userData`):
   - `componentId`: e.g. `"ZET-02-OM926LA"`, `"ZET-08-G131-CLUTCH"`, `"ZET-10-AXLE-AL7"` (must match keys in `src/data/components/zetrosComponents.ts`).
   - `explodeVector`: optional `[dx, dy, dz]` array in meters for exploded-view separation.
   - `cutawayShell`: optional `true` on exterior enclosure meshes (`cab`, `hood`, `cargo`) so X-Ray mode ghosts only outer panels.
3. **Place `.glb` Files in `public/models/zetros/`** matching `ASSEMBLIES_MANIFEST`:
   - `/models/zetros/cab_and_hood.glb`
   - `/models/zetros/powertrain.glb`
   - `/models/zetros/axles_suspension_wheels.glb`
   - `/models/zetros/chassis_and_frame.glb`
   - `/models/zetros/cargo_platform.glb`
4. **Load via `ModelManager`**:
   - Call `await modelManager.loadGlbIntoSlot(assemblyId, url)` during vehicle initialization or lazy asset loading.
   - Re-run `selection.registerVehicleRoot(vehicle.root)`, `explodedView.registerVehicleRoot(vehicle.root)`, and `cutaway.registerVehicleRoot(vehicle.root)`.
   - Update `geometryStatus` on loaded components from `'BLOCKOUT'` to `'OEM_GLB'`.

---

## 3. Research Integrity & Data Binding

`src/data/researchAdapter.ts` imports `/research/02_component_inventory.json`, `05_filter_catalogue.json`, `06_fluids_and_lubricants.json`, `17_final_lubrication_inventory.json`, and `22_grease_nipple_count_scenarios.json` directly at build time. Every `ZET-*`, `FLT-*`, `FLD-*`, and `LUB-*` identifier traces back to verified Mercedes-Benz Series 949 documentation without altering or deleting `/research/`.
