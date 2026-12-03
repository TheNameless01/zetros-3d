# Deliverable 23: Phase 1.8 Evidence & Provenance Report — Verifying the 26–27 Grease Nipple Hypothesis

**Target Vehicle:** 2013 Mercedes-Benz Zetros 2733A 6×6 (`Model Series 949 / BM 949.066`)  
**Companion Deliverables:** `21_grease_nipple_configuration_matrix.md` & `22_grease_nipple_count_scenarios.json`  
**Core Rule:** Do NOT count manual oiling points (`Category C`), oil-bath plugs (`Category D`), or maintenance-free systems (`Category E`), and do **not** claim the driver's truck actually has 26–27 nipples without vehicle-specific evidence.

---

## 1. Executive Verdict

1. **Can a real 2013 Mercedes-Benz Zetros 2733A 6×6 physically carry exactly 26 or 27 actual grease-gun nipples (zero manual oiling points counted)?**  
   **YES — mathematically and mechanically plausible**, without inventing non-existent assemblies or counting manual door/hood/winch points.
2. **Is the 26–27 figure proven as a universal factory specification for all 2013 `BM 949.066` trucks?**  
   **NO.** Strictly confirmed Mercedes-Benz OEM/component-OEM baseline nipples total **10** (`Category A`), while a typical severe-duty 6×6 configuration with serviceable propshafts and a Ringfeder/Rockinger trailer coupling totals **23–24** actual grease-gun nipples. Reaching **26 or 27** strictly with grease-gun nipples requires **2–4 additional conditional fittings** beyond the 23–24 severe-duty build (or an alternative combination of serviceable ASAs / twin-nipple brake spiders / `G97`/`NH2` winch-PTO shaft).
3. **Why we must NOT claim the driver's specific truck has 26–27 nipples yet:**  
   Without the truck's **FIN/VIN (`WDB949066...`) data card**, **VIN-filtered WIS `AP00.20-W-0020H`**, **EPC Groups 33/41/42/46**, or **physical under-chassis inspection photos**, we cannot verify which Category B options or aftermarket replacement joints are installed on that specific truck.

---

## 2. Exact Hardware Paths Needed to Reach 26 and 27 Grease-Gun Nipples

Every path below uses **actual grease-gun nipples only (`0` manual oiling points)** and avoids double-counting:

### Path 1 — Most Likely Real-World Severe-Duty + Aftermarket Steering/Winch Path (`26` or `27`)
Starting from the **`23–24` Typical Severe-Duty 6×6 Baseline** (`10` Category A + `8` serviceable propshaft U-joints + `4` serviceable propshaft splines + `1` fixed or `2` swivel Ringfeder/Rockinger hitch nipples):
- **To reach `26`:** Fit **2 aftermarket serviceable drag-link ball joints** (`LUB-STR-DRAG-R` & `-F`) on a truck with a **2-nipple swivel hitch** (`10 + 8 + 4 + 2 + 2 = 26`). *(Alternatively, on a 1-nipple fixed hitch, fit 3 serviceable steering joints, or on a hitchless truck fit all 4 serviceable steering linkage joints.)*
- **To reach `27`:** Fit **all 4 aftermarket serviceable steering linkage ends** (`2` drag link + `2` tie rod) on a truck with a **1-nipple fixed hitch** (`10 + 8 + 4 + 1 + 4 = 27`) — **OR** fit `3` serviceable steering ends on a `2`-nipple swivel hitch (`24 + 3 = 27`).
- **Optional Bodybuilder `G97` Winch / `NH2` PTO Equivalent (`25–27`):** If the truck keeps sealed OE steering joints (`0`) but carries an optional `G97`/`NH2` mechanical PTO drive shaft (`+2` to `+3` zerks) alongside `23–24` severe-duty driveline/hitch zerks, it also hits **`25–27`** actual nipples.

### Path 2 — Sealed Propshaft Splines (`0`) + Serviceable Slack Adjusters (`+6`) (`26` or `27`)
If Mercedes-Benz fitted Rilsan-coated sealed splines (`0` spline zerks) alongside serviceable propshaft U-joints (`8`) and serviceable/military-spec greaseable ASAs (`6`):
- **To reach `26`:** `10` (Cat A) + `8` (U-joints) + `0` (Rilsan splines) + `6` (serviceable ASAs) + `2` (swivel hitch) = **`26` nipples**.
- **To reach `27`:** `10` (Cat A) + `8` (U-joints) + `0` (Rilsan splines) + `6` (ASAs) + `2` (swivel hitch) + `1` (single replacement drag-link end or 1 greased spline) = **`27`** — **OR** `10 + 8 + 3` (`PS2–PS4` splines; `PS1` fixed/sealed) `+ 6` (ASAs) `+ 0` (no hitch) = **`27`**.

### Path 3 — Sealed Propshaft Splines (`0`) + Twin-Nipple S-Cam Tubes (`+6` Outer Spiders) (`26` or `27`)
If the axle brake assemblies carry twin-nipple S-cam tubes (`1` inboard bracket + `1` separate outer spider nipple = `2` per wheel end = `12` brake cam nipples total):
- **To reach `26`:** `10` (Cat A) + `8` (U-joints) + `0` (Rilsan splines) + `6` (outer spiders) + `2` (swivel hitch) = **`26` nipples**.
- **To reach `27`:** `10` + `8` + `0` + `6` + `1` (fixed hitch) + `2` (serviceable drag-link ends) = **`27`** — **OR** `10 + 8 + 3` (`PS2–PS4` splines) `+ 6` (outer spiders) `+ 0` (no hitch) = **`27`**.

### Why `42` Is Mechanically Supported as an Upper Bound Yet Rare in Practice
Summing all 10 Category A + all 32 Category B base-matrix positions yields **`42` actual grease nipples** with zero overlap. However, reaching 42 simultaneously requires serviceable propshaft U-joints AND serviceable splines AND twin-nipple S-cam tubes AND serviceable ASAs AND aftermarket greaseable steering rod ends AND a serviceable steering column shaft AND a swivel jaw hitch all on the same truck—a combination not typical of an unmodified 2013 factory Zetros.

---

## 3. Evidence Classification: Mercedes-Benz Documentation vs. Component-OEM vs. Aftermarket / Inferred

| Evidence Classification | Hardware & Findings Supported | Exact Source Basis |
| :--- | :--- | :--- |
| **1. Supported by Official Mercedes-Benz Documentation** | • **4 Front Axle `AL7` Kingpins** (`FL/FR` upper & lower bearing caps)<br>• **6 Drum-Brake Wheel Ends** (`AL7` ×2, `HD7` ×2, `HL7` ×2) & WIS scope for brake camshafts (`Bremsnockenwellen`)<br>• **4-Propshaft / 8-U-Joint Drivetrain Layout** (`G 131-9 → VG 1700-3W → AL7 / HD7 → HL7`) with **0 center carrier bearings**<br>• **Proof that MB heavy-truck U-joints fling grease in service** (`SRC-02` p. 192 shield rule)<br>• **Optional Rear Crossmember Trailer Coupling Mount** (`RINGFEDER` plate & open-jaw options)<br>• **Zero Walking-Beam Bogie Trunnion & Maintenance-Free Springs** (`SRC-01` p. 25)<br>• **Fixed 3-Point Cab & Hydraulic Clutch** (`0` cab-tilt / throwout zerks)<br>• **Grease Spec & Gun Pressure Limit:** `MB 267.0` (`DTFR 33B120`), `MB 267.2` (`DTFR 33B140`), `<= 180 bar` max | `SRC-01` (Model Series 949 Intro Manual, pp. 10, 18, 22–31)<br>`SRC-02` (Dec 2012 ABR Directives, pp. 52, 88, 119–120, 182–186, 192, 293–302)<br>`SRC-04` (MB BeVo)<br>`SRC-13` (WIS `AP00.20-W-0020H`) |
| **2. Supported by Component-Manufacturer Documentation** | • **1 Primary DIN 71412 Nipple per `AL7/HD7/HL7` S-Cam Bracket** (`6` total)<br>• **Serviceable vs. Sealed Rilsan Propshaft Spline & U-Joint Construction**<br>• **Ringfeder `4040 / G150` & Rockinger `RO 400` Hitch Nipples** (`1` main housing nipple + `0–1` swivel flange collar nipple, open-jaw greasing rule)<br>• **Sealed OE Haldex/Knorr vs. Greaseable ASA Construction** | `SRC-09` (Klein Gelenkwellen)<br>`SRC-12` (Haldex / Bendix ASA docs)<br>`SRC-14` (Ringfeder / Rockinger manuals)<br>`SRC-15` (AL7/HD7/HL7 camshaft & DIN 71412 refs) |
| **3. Aftermarket, Generic, or Mechanically Inferred (NOT MB-Proven for All `949.066` Builds)** | • **Serviceable Steering Drag-Link & Tie-Rod Ball Joints** (`+0..4` — OE MB joints are normally sealed; aftermarket ends often carry zerks)<br>• **Serviceable Intermediate Steering Column U-Joints** (`+0..2`)<br>• **2nd Outer Brake Spider Bushing Nipple** (`+0..6` — twin-nipple tube variant requires EPC Group 42 check)<br>• **Optional `G97` Winch / `NH2` PTO Shaft Zerks** (`+2..3` if bodybuilder-fitted)<br>• **Whether a specific 2013 VIN carries serviceable vs. *wartungsfrei* propshafts (`0` vs `8` U-joints, `0` vs `4` splines)** | `SRC-10` / EPC cross-references & heavy-truck fleet service reality *(requires VIN inspection to confirm)* |

---

## 4. What Would Still Be Required to Certify the Driver's Specific Truck

To verify whether the driver's vehicle physically carries `23`, `24`, `26`, `27`, or another exact grease-gun nipple count:
1. Obtain the vehicle's **Mercedes-Benz FIN/VIN data card** (`WDB949066...`) and **WIS `AP00.20-W-0020H`** output for that VIN.
2. Check **EPC Groups 33, 41, 42, and 46** (to confirm propshaft part numbers, S-cam tube 1-vs-2 nipple layout, ASA type, and steering ends).
3. Perform a **physical under-truck count** tagging each location from `21_grease_nipple_configuration_matrix.md` (`PS1–PS4` crosses and splines, all 6 brake spiders/ASAs, all 4 steering rod ends + column shaft, rear hitch nameplate/swivel collar, and any `G97`/`NH2` PTO shaft)—strictly excluding manual oiling points (`Category C`) and oil plugs (`Category D`).
