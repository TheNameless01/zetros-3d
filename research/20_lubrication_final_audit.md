# Deliverable 20: Final Lubrication Audit & Reconciliation Report — 2013 Zetros 2733A 6×6 (`BM 949.066`)

**Phase:** 1.7 — Finalize Lubrication Database & Prepare Maintenance Academy  
**Date:** 2026-12-03  
**Target Vehicle:** 2013 Mercedes-Benz Zetros 2733A 6×6 (`Model Series 949`, `BM 949.066`, `OM 926 LA`, `G 131-9`, `VG 1700-3W`, `AL7/56 DS-9`, `HD7/56 DS-13`, `HL7/56 DS-13`, `LS 8 BK`, rear cargo platform)  
**Authoritative Master Files:** `/research/17_final_lubrication_inventory.json` & `.csv` (synchronized with `/research/04_lubrication_points.json` & `.csv`)

---

## 1. Explicit Resolution of Phase 1.6 Inconsistencies

An independent line-by-line audit of Phase 1.6 (`04_lubrication_points.json`, `14_lubrication_point_count_analysis.md`, `16_lubrication_evidence_audit.md`) uncovered **four structural flaws**, all of which are now corrected:

### Inconsistency 1 — Why `19 + 23 + 7 = 49` Contradicted `48` Database Records
Inspection of Phase 1.6's 48 records revealed that `49` was produced by **mixing three incompatible counting units** while omitting a fourth group:
- `19` records were `"grease nipple"` (`1` nipple each = `19` physical nipples).
- `19` records were `"unverified / variant-dependent"`, **not** `23` records—because `LUB-BRK-CAM-OUTER-CHK` was **1 grouped record carrying `variant_max = 6`** (6 wheel ends), while `LUB-FA-HALFSHAFT-CHK` carried `variant_max = 0`, and the remaining `17` records carried `1` each (`4` splines + `6` ASAs + `6` steering + `1` swivel hitch = `17`; `6 + 0 + 17 = 23` candidate fittings across `19` records).
- `7` records were grouped manual-lubrication locations (`0` grease nipples, and `5` of the `7` represented multi-side pairs/perimeters).
- `3` records were `"sealed-for-life component"` (`0` nipples), which were omitted from the `19 + 23 + 7` arithmetic altogether.
- **Actual Phase 1.6 record total:** `19 + 19 + 7 + 3 = 48` records. Adding `19` nipples + `23` candidate fittings + `7` manual records = `49` was mathematically invalid.

### Inconsistency 2 — Why Phase 1.6 Claimed `19` Confirmed Baseline Nipples While Also Stating `18` Without a Trailer Coupling
Phase 1.6 placed `LUB-HITCH-MAIN` (`1` Ringfeder/Rockinger housing nipple) inside its `"Confirmed Baseline = 19"` total, even though `SRC-01` (`W31.00-1067-00`, `W00.10-1145-00`) and `SRC-02` (§6.25–6.26, pp. 183–186) prove rear trailer couplings are **optional / equipment-dependent** (`Ringfeder` vs `Rockinger` vs ball coupling vs bare end crossmember). Keeping an optional accessory inside an unconditional confirmed baseline created the `19` vs `18` self-contradiction.  
**Fix:** `LUB-HITCH-MAIN` is reclassified into **Category B (Configuration-dependent)**.

### Inconsistency 3 — Propshaft Universal Joints (`8`) Were Over-Classified as "Confirmed"
Phase 1.6 placed all `8` propeller-shaft universal joints (`PS1`–`PS4`) inside `"Confirmed Baseline"`, **even though its own `notes` field on `LUB-PS1-UJ-F` warned: *"verify visually on VIN whether cross-journals are serviceable (1 nipple) vs sealed-for-life"*!** While `SRC-01` (`W00.50-1000-00`) proves the 4-shaft architecture, `SRC-02` p. 192 confirms Mercedes-Benz truck U-joints can fling grease in operation, and `SRC-09`/`13` show greaseable heavy-duty crosses, Mercedes-Benz also supplied maintenance-free (*wartungsfrei*) sealed propshaft crosses on Series 949/Actros/Axor drivelines depending on VIN/SA code.  
**Fix:** Under the strict Phase 1.7 rule (*"Do not mark a location confirmed just because it is mechanically plausible"*), all `8` propshaft U-joints are reclassified into **Category B (Configuration-dependent — high likelihood on severe-duty 6×6, requires VIN/shaft verification)**.

### Inconsistency 4 — Grouped Multi-Location Records & Missing Category D Records
Phase 1.6 grouped `6` outer brake spider bushings into `1` record (`LUB-BRK-CAM-OUTER-CHK`), grouped L/R manual hinges/latches (`HOOD-LR`, `DOORS-LR`, `UNDERRIDE`, `CLIMB-AID-LR`), grouped rear bogie suspension (`HD7+HL7`), and omitted the oil-bath/hydraulic aggregates (`OM 926 LA`, `G 131-9`, `VG 1700-3W`, `3×` diffs, `6×` hubs, `LS 8 BK`, hydraulic clutch) from the JSON inventory (listing them only in prose).  
**Fix:** Split multi-unit locations into discrete 1:1 physical records and explicitly populated **Categories C, D, and E** in the JSON/CSV master (`74` total records).

---

## 2. Final Phase 1.7 Five-Category Totals (Strictly Separated)

> **Rule:** Categories **A, B, C, D, and E** measure fundamentally different physical hardware and maintenance actions and are **NEVER** added into a single "grease point" number.

| Category Code | Category Definition | Database Records | Physical Count / Range on `BM 949.066` | Breakdown & Evidentiary Basis |
| :---: | :--- | :---: | :---: | :--- |
| **A** | **Confirmed physical grease nipples** | **10** | **10** grease nipples | `4` Front Axle `AL7/56 DS-9` upper & lower L/R kingpin bearing caps (`SRC-01` p. 26 `W33.10-1011-00`, `SRC-13`) + `6` `AL7/HD7/HL7` drum-brake S-camshaft bearing brackets (`SRC-01` pp. 26–27, `SRC-13` `AP00.20-W-0020H`, `SRC-15`). |
| **B** | **Configuration-dependent grease nipples** | **32** | **0 to 32** conditional grease nipples *(typical severe-duty 6×6: **13–16**)* | `8` propshaft U-joints (`PS1`–`PS4`) + `4` propshaft slip splines (`PS1`–`PS4`) + `6` outer brake spider bushings + `6` automatic slack adjusters + `4` steering linkage ball joints + `2` intermediate steering shaft joints + `2` optional rear trailer hitch nipples (`main` + `swivel`). |
| **C** | **Manual oiling / manual surface-grease locations** | **11** | **11** discrete location records *(from 7 functional groups; **0** grease nipples)* | `1` spare wheel winch & cable (`confirmed`) + `1` trailer hitch jaw surface (`conditional`) + `2` hood hinges/latches L/R + `2` cab doors L/R + `2` rear underride guard pivots L/R + `2` bumper climbing aids L/R + `1` `6,200 mm` cargo platform perimeter dropside hinge/latch set. |
| **D** | **Lubricated components without accessible grease nipples** | **16** | **16** enclosed / oil-bath / hydraulic assemblies *(**0** confirmed external grease nipples)* | `1` `OM 926 LA` engine sump + `1` `G 131-9` gearbox + `1` `VG 1700-3W` transfer case + `3` axle differentials (`AL7/HD7/HL7`) + `6` planetary wheel hubs + `1` `LS 8 BK` steering gear + `1` hydraulic clutch circuit (`MB 345.0`) + `2` internal `AL7` knuckle half-shaft joints (`status: unknown` pending `730.115` EPC Group 33). |
| **E** | **Maintenance-free components (`DO NOT GREASE`)** | **5** | **5** non-lubricated systems *(**0** grease nipples)* | `3` parabolic leaf spring + stabilizer silentblock sets (`AL7` front, `HD7` rear 1, `HL7` rear 2 — `SRC-01` p. 25, proves **0** central walking-beam trunnion) + `1` fixed 3-point cab mounting (`SRC-01` p. 10) + `1` `CR4` torsion-free cargo subframe mount (`SRC-02` §7.19). |
| **ALL** | **Total Audited Inventory Records** | **74** | *(Do NOT sum A–E)* | `39` `confirmed` + `33` `conditional` + `2` `unknown` (`coordinates_3d = "UNKNOWN"` on all `74` records). |

*(Additional bodybuilder note: If optional `SA code G97` 100 kN front cable winch (`SRC-02` p. 300) or `NH2` transmission PTO drive shaft (`SRC-02`) is installed, inspect those bodybuilder assemblies separately—they are not part of standard cargo-platform `BM 949.066`.)*

---

## 3. Verdict on the Driver's Reported "26–27 Grease Points"

- **Official Audit Classification:** **`PARTIALLY SUPPORTED / UNVERIFIED`** (mechanically plausible on a specific severe-duty 2013 `BM 949.066` build, **not** proven as a universal factory specification without VIN-specific documentation and physical inspection).
- **What the Driver Most Likely Means:** Based on French/German heavy-truck terminology (*graisseurs / points de graissage*), the driver is counting **grease-gun nipples**, not cab door hinges or cargo dropside latches—though drivers sometimes include `1–2` visible chassis grease surfaces (such as the spare-wheel winch worm gear or hitch jaw).
- **How a Real 2013 Zetros 2733A 6×6 Reaches 26–27 Without Fabricating Any Points:**
  - **Scenario 1 (Most Plausible Severe-Duty Off-Road Build = 25–27):** `10` Category A (`4` kingpins + `6` S-cam brackets) + `8` serviceable propshaft U-joints + `4` serviceable propshaft splines + `2` trailer hitch nipples (or `1` main + `1` jaw) + `2` aftermarket serviceable drag-link ends (or `2–3` manual surfaces counted informally by the driver) = **`26–27` points**.
  - **Scenario 2 (Serviceable Slack Adjusters or Dual-Nipple Brake Spiders = 26):** `10` Category A + `8` serviceable propshaft U-joints + `6` serviceable ASAs (or `6` outer brake spider bushings) + `2` trailer hitch nipples = **`26` points**.
- **Why 4×4 (`949.016`) Cannot Explain 26–27:** Dropping Axle 3 (`HL7`) removes Propshaft 4 (`2` U-joints + `0–1` spline) and Axle 3 brakes (`2` S-cam brackets + `0–2` outer bushings/ASAs), confirming `26–27` is distinctly a **6×6** observation.

---

## 4. Required VIN Documentation, Photos & Physical Inspection Protocol

Before assigning fixed `coordinates_3d` hotspots or locking a fleet-specific nipple count in the future 3D simulator, obtain the following for the target truck:

### Required Official OEM Documentation (by Vehicle FIN/VIN `WDB949066...`)
1. **Mercedes-Benz Data Card (SA Codes):** Confirms `G 131-9` vs `Allison 3000 SP` (`GC8/GC9`), trailer hitch SA code, optional `G97` front winch / `NH2` PTO, and axle/propshaft variants.
2. **WIS `AP00.20-W-0020H`** (*Chassis Lubrication Plan / Abschmierplan*) filtered specifically for `BM 949.066` (model year `2013`): locks official km/hour greasing intervals and DIN 71412 fitting count.
3. **EPC Parts Diagrams for `BM 949.066`:**
   - **Group 33 (`730.115` `AL7`):** Confirms exact kingpin nipple thread (`M8×1` vs `M10×1`) and verifies internal half-shaft joint construction (`LUB-ENC-HALFSHAFT-L/R`).
   - **Group 41 (`Gelenkwellen`):** Confirms whether Shafts 1–4 carry serviceable U-joint crosses/splines or *wartungsfrei* Rilsan-sealed parts.
   - **Group 42 (`Bremsen`):** Confirms 1-vs-2 nipples per S-camshaft tube and Haldex/Knorr ASA part number.
   - **Group 46 (`Lenkung`):** Confirms sealed vs greaseable ball joints and steering column shaft.

### Required Chassis Photos & 10-Minute Under-Truck Inspection
1. **Propshafts 1–4:** Close-up photos of all `8` U-joint cross centers and all `4` telescoping spline sleeves (`zerks present?`).
2. **Front Axle `AL7` Knuckles (`FL` & `FR`):** Photos of upper & lower kingpin caps, knuckle inner wiper opening at full steer lock, and drag-link / tie-rod end caps.
3. **All `6` Wheel-End Brakes (`FL, FR, RL1, RR1, RL2, RR2`):** Photos of each S-cam bracket, brake backing-plate spider, and slack adjuster housing face.
4. **Rear Crossmember & Left Frame Rail:** Photo of trailer hitch manufacturer nameplate (`Ringfeder` / `Rockinger` model) + rear swivel flange collar + spare-wheel hand winch.

---

## 5. Summary of Preserved Sources & Phase 1.6 → 1.7 Audit Changes

- **Preserved Sources:** All 15 bibliography entries (`SRC-01` through `SRC-15` in `/research/09_source_bibliography.json` and `.md`) remain completely intact, alongside all Phase 1 files (`01`–`03`, `05`–`08`, `10`) and Phase 1.6 reference notes (`14`, `15`, `16`—now explicitly superseded by `17`–`20` wherever counts or Category A/B status changed).
- **Updated Existing Database:** `/research/04_lubrication_points.json` and `.csv` synchronized with the audited `74`-record Phase 1.7 structure (retaining `DTFR 33B120 / 33B140` correction, separating factory WIS facts from general heavy-truck practice, setting `coordinates_3d: "UNKNOWN"`, and marking unestablished intervals `UNKNOWN`).
- **New Phase 1.7 Deliverables Created:**
  - `/research/17_final_lubrication_inventory.json` & `.csv`
  - `/research/18_lubrication_academy_content.md`
  - `/research/19_lubrication_training_checklist.md`
  - `/research/20_lubrication_final_audit.md`
