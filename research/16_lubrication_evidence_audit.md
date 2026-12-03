# Deliverable 16: Lubrication Evidence Audit & Verification Log — 2013 Zetros 2733A 6×6

**Phase 1.6 Audit Summary**  
This document records the evidentiary standards, non-grease exclusions, cross-model traps, specification corrections, and file updates completed during the Phase 1.6 lubrication investigation for `BM 949.066`.

---

## 1. Evidence Classification & Proof Standards

Every lubrication record in `04_lubrication_points.json` and `.csv` carries an explicit `evidence_classification` and `confidence_level`:

| Classification | Count of Records | Standard Required |
| :--- | :---: | :--- |
| **`OEM-confirmed`** | **13** | Directly verified in Daimler `SRC-01` (Model Series 949 Intro Manual), `SRC-02` (2012 ABR Body Directives), or official MB BeVo/WIS docs (`SRC-04`, `SRC-13`) for `949.066`. Includes the `4` front kingpins, `3` explicitly maintenance-free/sealed assemblies, and `6` manual/oiling body/chassis points (`1` manual hitch jaw is classified under component OEM). |
| **`component-manufacturer-confirmed`** | **27** | Physical component layout confirmed in `SRC-01` (`4` propshafts, `6` drum brake S-cams & ASAs, Ringfeder crossmember plate), with exact nipple behavior corroborated by component-OEM/WIS documentation (`SRC-09` Klein Gelenkwellen, `SRC-13` WIS `AP00.20-W-0020H`, `SRC-14` Ringfeder/Rockinger manuals, `SRC-15` AL7/HD7/HL7 camshaft hardware). |
| **`secondary-source`** | **6** | Steering linkage ball joints (`4`) and intermediate steering shaft U-joints (`2`): physical architecture OEM-confirmed in `W46.00-1004-00`, while sealed-vs-serviceable status derives from heavy MB Actros/Axor/Zetros steering component references. |
| **`unverified`** | **2** | `LUB-FA-HALFSHAFT-CHK` (internal `730.115` half-shaft joints inside knuckle) and `LUB-BRK-CAM-OUTER-CHK` (potential secondary outer brake spider bushings across 6 wheels). Excluded from confirmed baseline (`0` contribution). |
| **`field-reported`** | *(Driver input)* | Driver report of **26–27 grease points** is logged in `14_lubrication_point_count_analysis.md` and metadata as an operational field observation—never treated as primary OEM proof and never used to force counts. |

---

## 2. Critical Traps, Exclusions & Non-Transferability Checks

### Trap 1 — Threaded Oil Level/Drain Plugs Are NOT Grease Nipples
During field walkarounds or 3D modeling, technicians sometimes mistake recessed hex/square **oil drain and level plugs** for grease points. The following assemblies contain **gear/hydraulic oil only** (`0` grease nipples):
- `6×` Wheel-end planetary hub reductions (`AL7`, `HD7`, `HL7` — `MB 235.0 / 235.20`)
- `3×` Axle differential housings + `HD7` through-drive housing (`MB 235.0 / 235.8 / 235.20`)
- `1×` Transfer case `VG 1700-3W` (`750.861` — `MB 235.0 / 235.1 / 235.20`)
- `1×` Manual transmission `G 131-9` (`715.570` — `MB 235.1 / 235.11`)
- `1×` Steering gear `LS 8 BK` (`765.821` — `MB 236.3` / ATF)

### Trap 2 — 6×6 Rear Suspension Has NO Walking-Beam Bogie Trunnion
Unlike older 6×6 tandem trucks with a central oscillating walking-beam trunnion carrying 2–4 heavy grease fittings, `SRC-01` p. 25 Fig. `W32.00-1004-00` proves that the Zetros 2733A 6×6 uses **four individual longitudinal parabolic leaf springs** (two per rear axle), telescopic dampers, and **two rear stabilizer bars**. Page 25 explicitly calls the axle suspension **"Robust and maintenance free"**. Applying petroleum chassis grease to OEM elastomer silentblocks destroys the rubber bushings.

### Trap 3 — Cab & Clutch Differences vs. Actros / Axor Cab-Over Trucks
`SRC-01` p. 9 and p. 18 state the Zetros shares many drivetrain and dashboard components with Actros/Axor/Atego, **but the cab and front-end access are completely different**:
- **Fixed Cab (`W60.80-1135-00`):** 3-point mounted, non-tilting cab (`0` hydraulic cab-tilt pivot bushings).
- **Forward-Tilting Hood (`W60.80-1136-00`):** Pivot hinges and latches at bumper/cab bulkhead require light oiling (`0` grease nipples).
- **Hydraulic Clutch (`W26.10-1120-00`):** Uses concentric/hydraulic clutch release (`MB 345.0` per `SRC-02`), unlike legacy mechanical release forks with an external throwout-bearing grease hose.

### Trap 4 — 4×4 (`949.016`) vs. 6×6 (`949.066`) Configuration Isolation
Do NOT apply 4×4 Zetros `1833A` (`949.016`) grease counts to `2733A` (`949.066`). The 6×6 adds:
- **Propshaft 4** (`HD7` through-drive → `HL7` inter-axle shaft): `+2` U-joints (`+1` variant spline)
- **Axle 3 (`HL7` `748.270`) Drum Brakes**: `+2` S-camshaft brackets (`+2` optional ASAs / outer bushings)

### Trap 5 — Grease Gun Over-Pressurization (`>180 bar`) & Slip-Spline Hydraulic Lock
Per `AP00.20-W-0020H` (`SRC-13`) and `SRC-09`, workshop pneumatic grease guns must **not exceed 180 bar** when greasing propshaft U-joints, slip splines, or slack adjusters, to avoid rupturing needle-bearing seals or creating hydraulic lock in telescoping splines. Over-greasing S-camshaft tubes risks fouling drum brake linings (`LUB-BRK-CAM-*`).

### Trap 6 — Lubricant Code Correction (`DTFR 33B120` vs `DTFR 13B120`)
Phase 1 originally paired `MB BeVo Sheet 267.0` with `"DTFR 13B120"` in `04_lubrication_points.json`. Cross-checking Daimler Truck Fluid Release (`DTFR`) migration tables (`SRC-13`) confirmed that **`DTFR 13B120` is gear oil (`MB 235.12`)**, whereas:
- **`MB 267.0` = `DTFR 33B120`** (NLGI Grade 2 Multi-Purpose Grease)
- **`MB 267.2` = `DTFR 33B140`** (NLGI Grade 2 Driveshaft Grease)
All 48 updated records in `04_lubrication_points.json/.csv` have been corrected to `DTFR 33B120` / `DTFR 33B140`.

---

## 3. Summary of Changes Made to Existing Research Files

1. **Updated `/research/04_lubrication_points.json` & `/research/04_lubrication_points.csv`:**
   - Replaced the 8 broad grouped records (`LUB-01`..`LUB-08`) with **48 granular individual-location records** (`1` record per physical grease nipple, candidate variant fitting, sealed audit item, or discrete manual oiling location).
   - Added required fields: `unique_id`, `vehicle_subsystem`, `position_designation`, `nipples_at_location`, `confirmed_baseline_count_contribution`, `variant_max_count_contribution`, `lubrication_type`, `exact_page_section_wis`, `direct_url`, `evidence_classification`, `confidence_level`, `coordinates_3d: "UNKNOWN"`.
   - Fixed `DTFR 13B120` -> `DTFR 33B120` / `DTFR 33B140` and corrected `SRC-01` diagram IDs to match verbatim PDF captions (`W33.10-1011-00`, `W32.00-1003/1004-00`, `W46.00-1004-00`, `W40.10-1015/1016-00`, `W31.19-1027-00`, `W00.50-1000-00`).
2. **Updated `/research/09_source_bibliography.json` & `/research/09_source_bibliography.md`:**
   - Preserved `SRC-01` through `SRC-12` intact and appended **`SRC-13`** (WIS `AP00.20-W-0020H` & `DTFR 33B120/33B140`), **`SRC-14`** (Ringfeder `4040/G150` & Rockinger `RO 400`), and **`SRC-15`** (`AL7/HD7/HL7` S-cam & DIN 71412 hardware).
3. **Created New Phase 1.6 Deliverables:**
   - `/research/14_lubrication_point_count_analysis.md`
   - `/research/15_lubrication_location_diagrams.md`
   - `/research/16_lubrication_evidence_audit.md`
4. **Preserved Untouched:**
   - `/research/01_`, `02_`, `03_`, `05_`, `06_`, `07_`, `08_`, `10_` files and all application code (`src/`, `package.json`, `index.html`). *(Note: `06_fluids_and_lubricants.json/.csv` and `07_preventive_maintenance_schedule.json/.csv` still reflect Phase 1 baseline grease text and may optionally be synced in a future pass if desired, though `04_lubrication_points.*` is now the authoritative lubrication master.)*

---

## 4. Remaining Verification Gaps (Requires VIN-Specific WIS/EPC or Physical Truck Check)

1. Obtain exact Mercedes-Benz **WIS `AP00.20-W-0020H` printout filtered by vehicle FIN/VIN (`WDB949066...`)** to lock:
   - Serviceable vs. Rilsan-sealed propshaft slip splines (`0` vs `4` nipples)
   - `1` vs `2` fittings per drum brake S-camshaft tube (`6` vs `12`)
   - Sealed-for-life vs. greaseable automatic slack adjusters (`0` vs `6`)
   - Exact DIN 71412 thread sizes (`M8×1` vs `M10×1`) and fitting angles (`0° / 45° / 90°`)
2. Confirm exact Ringfeder / Rockinger coupling model plate on the target truck (`1` vs `2` hitch nipples).
3. Inspect aftermarket/replaced steering drag-link and tie-rod ends for grease fittings (`0` vs `2–6`).
4. Populate `coordinates_3d` (`x, y, z`) only once the final 3D CAD/GLTF chassis asset is built and aligned in a later engineering phase.
