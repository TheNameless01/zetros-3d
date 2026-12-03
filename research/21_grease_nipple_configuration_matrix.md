# Deliverable 21: Grease Nipple Configuration Matrix — 2013 Mercedes-Benz Zetros 2733A 6×6 (`BM 949.066`)

**Phase 1.8 Verification — Actual Grease-Gun Nipples Only (`0` Manual Oiling Points Included)**  
**Vehicle Scope:** 2013 Mercedes-Benz Zetros 2733A 6×6 (`Model Series 949 / BM 949.066`: `OM 926 LA`, `G 131-9`, `VG 1700-3W`, `AL7/56 DS-9`, `HD7/56 DS-13`, `HL7/56 DS-13`, `LS 8 BK`, rear cargo platform)  
**Strict Exclusions:** Zero manual oiling/surface-grease points (`Category C`), zero oil-bath/hydraulic plugs (`Category D`), and zero maintenance-free components (`Category E`) are counted in this matrix.

---

## 1. Master Configuration Table — Every Category A & Category B Location (`42` Candidate Positions)

| ID(s) | Cat. | Component & Physical Position | Qty / Truck | Requires Optional / Variant Hardware? | Overlaps Any Other Row? | Evidence Tier (`MB OEM` vs `Component OEM` vs `Inferred`) |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- |
| `LUB-FA-KP-FL-UP`, `-FL-LO`, `-FR-UP`, `-FR-LO` | **A** | **Front Axle `AL7` Kingpin Bearing Caps** (FL Upper, FL Lower, FR Upper, FR Lower) | **4** | **No** — standard `BM 949.066` `730.115` steering axle | **No** (`4` distinct caps) | **MB OEM (`SRC-01` p. 26 `W33.10-1011-00`, `SRC-13` `AP00.20-W-0020H`)** |
| `LUB-BRK-CAM-FL`, `-FR`, `-RL1`, `-RR1`, `-RL2`, `-RR2` | **A** | **Drum-Brake S-Camshaft Bearing Brackets** (`AL7` ×2, `HD7` ×2, `HL7` ×2 — inboard brackets) | **6** | **No** — standard 6-wheel drum brakes (`HL7` adds +2 over 4×4; verify no aftermarket sealed retrofit) | **No** (separate from outer spider & ASA; see overlap note below if single-spider layout) | **MB OEM + Component OEM (`SRC-01` pp. 26–27, `SRC-13`, `SRC-15`)** |
| `LUB-PS1-UJ-F`, `LUB-PS1-UJ-R` | **B** | **Intermediate Propshaft 1 U-Joints** (`G 131-9 → VG 1700-3W`, front & rear crosses) | **0 or 2** | **Yes** — serviceable cross-journals vs factory *wartungsfrei* sealed crosses (VIN/EPC Group 41) | **No** (2 distinct ends; `0` center carrier bearings) | **MB OEM layout (`W00.50-1000-00`, `SRC-02` p. 192 grease-fling proof) + Component OEM (`SRC-09`/`13`)** |
| `LUB-PS2-UJ-R`, `LUB-PS2-UJ-F` | **B** | **Front-Drive Propshaft 2 U-Joints** (`VG 1700-3W → AL7`, rear & front crosses) | **0 or 2** | **Yes** — serviceable vs *wartungsfrei* cross-journals | **No** | **MB OEM layout + `SRC-02` p. 192 + Component OEM (`SRC-09`/`13`)** |
| `LUB-PS3-UJ-F`, `LUB-PS3-UJ-R` | **B** | **Rear-Drive Propshaft 3 U-Joints** (`VG 1700-3W → HD7`, front & rear crosses) | **0 or 2** | **Yes** — serviceable vs *wartungsfrei* cross-journals | **No** (direct shaft; `W00.50-1000-00` proves `0` carrier bearings) | **MB OEM layout + `SRC-02` p. 192 + Component OEM (`SRC-09`/`13`)** |
| `LUB-PS4-UJ-F`, `LUB-PS4-UJ-R` | **B** | **Inter-Axle Bogie Propshaft 4 U-Joints** (`HD7 → HL7`, **6×6-specific**) | **0 or 2** | **Yes** — **6×6-only** shaft; serviceable vs *wartungsfrei* cross-journals | **No** | **MB OEM layout + `SRC-02` p. 192 + Component OEM (`SRC-09`/`13`)** |
| `LUB-PS1-SPL`, `LUB-PS2-SPL`, `LUB-PS3-SPL`, `LUB-PS4-SPL` | **B** | **Propshaft Sliding Splines (`Schiebestücke`)** (Shafts 1, 2, 3, and 6×6 Shaft 4) | **0 to 4** | **Yes** — greased slip sleeve vs Rilsan-coated sealed sleeve (note short `PS1` may be fixed/sealed even if `PS2–PS4` are greased → `3` or `4`) | **No** (1 sleeve max per shaft, distinct from U-joints) | **MB OEM layout (`W00.50-1000-00`) + Component OEM (`SRC-09`, `SRC-13`)** |
| `LUB-BRK-CAM2-FL`, `-FR`, `-RL1`, `-RR1`, `-RL2`, `-RR2` | **B** | **Brake S-Cam Outer Spider Bushings (2nd Nipple)** (all 6 wheel ends) | **0 or 6** | **Yes** — twin-nipple cam tube (`bracket + outer spider`) vs single-nipple tube (`0` extra) | **Check carefully:** ONLY `+6` if wheel end physically has **2** separate nipples; never double-count a single-nipple spider | **Aftermarket / Hardware-Variant Inference (`SRC-15`; requires EPC Group 42 check)** |
| `LUB-BRK-ASA-FL`, `-FR`, `-RL1`, `-RR1`, `-RL2`, `-RR2` | **B** | **Automatic Slack Adjusters (ASAs)** (all 6 wheel ends) | **0 or 6** | **Yes** — serviceable/retrofit ASA vs sealed-for-life OE Haldex/Knorr ASA (`0`) | **No** (ASA worm-gear housing is physically separate from S-cam tube) | **Component OEM (`SRC-12`, `SRC-15`) — OE European units normally sealed (`0`)** |
| `LUB-STR-DRAG-R`, `LUB-STR-DRAG-F`, `LUB-STR-TIE-L`, `LUB-STR-TIE-R` | **B** | **Steering Linkage Ball Joints** (`2` drag link ends + `2` tie-rod ends) | **0 to 4** | **Yes** — aftermarket/HD greaseable replacement ends vs OE sealed-for-life MB joints (`0`) | **No** (`4` distinct rod ends in `W46.00-1004-00`) | **MB OEM geometry (`W46.00-1004-00`) + Aftermarket/Inferred serviceability** |
| `LUB-STR-SHAFT-UP`, `LUB-STR-SHAFT-LO` | **B** | **Intermediate Steering Column Shaft** (upper U-joint + lower U-joint/slip) | **0 to 2** | **Yes** — serviceable replacement column shaft vs sealed-for-life OE MB shaft (`0`) | **No** (`2` distinct shaft ends; verify if aftermarket lower shaft adds separate spline zerk) | **MB OEM geometry (`W46.00-1004-00` Item 2) + Aftermarket/Inferred** |
| `LUB-HITCH-MAIN` | **B** | **Rear Trailer Coupling Body Main Nipple** (`Ringfeder 4040 / Rockinger RO 400`) | **0 or 1** | **Yes** — optional rear jaw towing coupling (`0` if bare crossmember or ball hitch) | **No** (distinct from manual jaw face in Category C) | **MB OEM crossmember option (`W31.19-1027-00`, `SRC-02` §6.25) + Component OEM (`SRC-14`)** |
| `LUB-HITCH-SWIVEL` | **B** | **Rear Trailer Coupling Swivel Flange Collar Nipple** | **0 or 1** | **Yes** — requires optional jaw hitch **AND** swivel-flange coupling sub-model | **No** (sits on rear swivel shank behind `LUB-HITCH-MAIN`) | **Component OEM (`SRC-14` Ringfeder/Rockinger swivel variants)** |
| **BASE MATRIX TOTAL** | **A + B** | **All 42 Base Chassis/Hitch Candidate Positions** | **10 to 42** | **10 Confirmed (`A`) + 0 to 32 Conditional (`B`)** | **Zero double-counting** | **Strictly separated by evidence tier above** |

### External Optional Equipment Outside the 42 Base Positions (Verify by VIN Data Card)
- **Front Cable Winch (`SA code G97`, `100 kN`, `SRC-02` p. 300) or Gearbox PTO (`NH2`) + Mechanical PTO Shaft:** If a bodybuilder fits a mechanical PTO-driven winch or crane pump shaft, that auxiliary driveline adds **`+2` to `+3` actual grease nipples** (U-joints/winch drum bearings). Excluded from base `10–42` matrix unless fitted by SA code.
- **Internal `AL7` Half-Shaft Knuckle Joints (`LUB-ENC-HALFSHAFT-L/R`):** Enclosed inside `730.115` steering knuckle cavities (`status: unknown`, `0` confirmed external nipples). Excluded from grease-nipple scenario totals.

---

## 2. Overlap & Double-Counting Audit (Requirement 4)

| Candidate Pair Checked | Physical Relationship | Overlap Verdict | Rule Enforced in Totals |
| :--- | :--- | :---: | :--- |
| **Primary S-Cam Bracket (`6`) vs. Outer Spider Bushing (`6`)** | Inner bracket holds cam near ASA; outer spider sits behind brake drum backing plate. | **Variant-dependent** | Only add `+6` if physical inspection confirms **2** separate nipples per wheel end. Never count a single spider-mounted nipple twice. |
| **S-Cam Bracket (`6`) vs. Automatic Slack Adjuster (`6`)** | S-cam bracket supports camshaft tube; ASA sits on external splined shaft tip. | **Zero overlap** | Separate physical components; OE European ASAs are normally sealed (`0`). |
| **Propshaft U-Joints (`8`) vs. Propshaft Splines (`4`)** | U-joints sit at shaft ends (`2` per shaft); sliding spline sits mid-shaft (`0–1` per shaft). | **Zero overlap** | Count `1` nipple per serviceable cross (never `4` for 4 bearing cups) and `1` per serviceable spline sleeve. |
| **Propshaft 3 (`VG 1700 → HD7`) Carrier Bearing** | `W00.50-1000-00` shows a single continuous direct shaft. | **Does not exist (`0`)** | Zero center carrier-bearing nipples exist on `BM 949.066`. |
| **Hitch Body (`LUB-HITCH-MAIN`) vs. Swivel Collar (`LUB-HITCH-SWIVEL`) vs. Jaw (`Category C`)** | Body nipple greases pin mechanism; swivel collar greases rear shank; jaw is manual surface grease. | **Zero overlap** | Body (`+1`) and Swivel (`+1`) are distinct hardware ports; Jaw (`Category C`) is **excluded** from all nipple totals. |
| **Rear Bogie Walking-Beam Trunnion** | `W32.00-1004-00` (`SRC-01` p. 25) shows independent longitudinal parabolic leaf springs. | **Does not exist (`0`)** | Zero rear bogie trunnion grease nipples exist on `BM 949.066`. |

---

## 3. Summary of Key Configuration Totals (Actual Grease-Gun Nipples Only)

| Scenario ID | Configuration Name | Cat. A | Cat. B Added | Actual Grease Nipples | Exact Components Included (`0` Manual Oiling Points) |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`SCN-MIN`** | **Minimum Confirmed Configuration** | **10** | **0** | **10** | `4` Kingpins + `6` S-cam brackets (sealed *wartungsfrei* propshafts, sealed OE ASAs & steering, no jaw hitch). |
| **`SCN-TYP-23`** | **Typical Severe-Duty (Fixed Hitch)** | **10** | **13** | **23** | `10` Cat A + `8` Propshaft U-joints + `4` Propshaft splines + `1` Fixed-flange Ringfeder/Rockinger hitch. |
| **`SCN-TYP-24`** | **Typical Severe-Duty (Swivel Hitch)** | **10** | **14** | **24** | `10` Cat A + `8` Propshaft U-joints + `4` Propshaft splines + `2` Swivel-flange Ringfeder/Rockinger hitch. |
| **`SCN-26-STEER`** | **Exact 26 — Severe-Duty + Serviceable Drag Link** | **10** | **16** | **26** | `24` (`SCN-TYP-24`) + `2` aftermarket serviceable drag-link ball joints (`OR` `SCN-TYP-23` + `3` steering joints). |
| **`SCN-26-ASA`** | **Exact 26 — Sealed Splines + Serviceable ASAs** | **10** | **16** | **26** | `10` Cat A + `8` Propshaft U-joints + `0` Rilsan splines + `6` serviceable ASAs + `2` swivel hitch. |
| **`SCN-26-CAM2`** | **Exact 26 — Sealed Splines + Twin-Nipple Brake Tubes** | **10** | **16** | **26** | `10` Cat A + `8` Propshaft U-joints + `0` Rilsan splines + `6` outer brake spider bushings + `2` swivel hitch. |
| **`SCN-27-STEER`** | **Exact 27 — Severe-Duty + All 4 Serviceable Rod Ends** | **10** | **17** | **27** | `23` (`SCN-TYP-23` fixed hitch) + `4` serviceable steering rod ends (`2` drag link + `2` tie rod) (`OR` `24` + `3` steering joints). |
| **`SCN-27-MIX`** | **Exact 27 — 3 Splines (`PS2–4`) + Serviceable ASAs** | **10** | **17** | **27** | `10` Cat A + `8` U-joints + `3` splines (`PS2–PS4`; `PS1` fixed/sealed) + `6` serviceable ASAs (`0` hitch). *(Or `24` + `+3` PTO/winch driveline if `G97`/`NH2` fitted.)* |
| **`SCN-MAX`** | **Maximum Mechanically Supported (Base Matrix)** | **10** | **32** | **42** | `10` Cat A + `8` U-joints + `4` splines + `6` outer spiders + `6` ASAs + `4` steering rod ends + `2` steering column joints + `2` swivel hitch. |
