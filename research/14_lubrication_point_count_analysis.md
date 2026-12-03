# Deliverable 14: Lubrication Point Count Analysis — 2013 Mercedes-Benz Zetros 2733A 6×6 (BM 949.066)

**Phase 1.6 Technical Research Audit**  
**Vehicle Target:** 2013 Mercedes-Benz Zetros 2733A 6×6 (`Model Series 949 / BM 949.066`, `OM 926 LA`, `G 131-9`, `VG 1700-3W`, `AL7/56 DS-9`, `HD7/56 DS-13`, `HL7/56 DS-13`, `LS 8 BK`, rear cargo platform)  
**Field Input Under Investigation:** Driver observation reporting approximately **26–27 grease points (*graisseurs / points de graissage*)**.

---

## 1. Executive Summary of Count Findings

This audit decomposes the chassis lubrication architecture of BM `949.066` down to **one database record per physical grease nipple or discrete manual lubrication location** (`48` total audit records in `04_lubrication_points.json`).

| Evidence Tier / Configuration Scope | Physical Grease Nipple Count | What Is Included |
| :--- | :---: | :--- |
| **Strictly Supported Baseline (No Trailer Hitch)** | **18** | 4 kingpins + 8 propshaft U-joints + 6 S-cam brake shaft brackets |
| **Strictly Supported Baseline (With Standard Trailer Hitch)** | **19** | Baseline 18 + 1 Ringfeder/Rockinger primary housing nipple (`W31.19-1027-00`) |
| **Likely Severe-Duty Off-Road 6×6 Build (Serviceable Propshaft Splines)** | **23–24** | Baseline 19 + 4 propshaft sliding splines (`Schiebestücke`) + 0–1 swivel hitch nipple |
| **Realistic Configuration Matching Driver Field Report (26–27)** | **26–27** | **Scenario A:** 19 + 4 splines + 1 swivel hitch + 2 drag-link serviceable ends = **26**<br>**Scenario B:** 19 + 6 serviceable slack adjusters + 1 swivel hitch = **26** (or **27** if driver counts spare winch / 1 spline)<br>**Scenario C:** 19 + 6 dual-nipple outer brake spiders + 1 swivel hitch = **26** |
| **Theoretical Maximum (Every Variant Fitting Serviceable)** | **42** | 19 baseline + 4 splines + 6 outer S-cam spider bushings + 6 serviceable slack adjusters + 4 steering ball joints + 2 steering shaft joints + 1 swivel hitch |
| **Non-Nipple Manual Grease / Oiling Locations** | **7 service groups** *(0 zerks)* | Spare wheel winch & cable, hitch jaw surface, hood hinges/latches, cab doors, rear underride pivots, cargo dropside latches, bumper climbing-aid pivots |
| **Explicitly Sealed-for-Life / Maintenance-Free Components** | **0** | Front & rear parabolic leaf springs & stabilizer silentblocks (`SRC-01` p. 25), fixed 3-point cab mountings, hydraulic `G 131-9` clutch actuation |

**Core Audit Conclusion:**  
The driver's report of **26–27 grease points** is **mechanically plausible and consistent with a real-world 2013 severe-duty 6×6 Zetros**, rather than an exaggeration—**provided** the truck carries serviceable propshaft slip splines (`+4`) and either serviceable replacement steering joints / dual-bushing brake cams / serviceable slack adjusters (`+2` to `+6`), OR the driver includes 2–3 manual grease points (such as the spare-wheel winch and hitch jaw) in his tally. Because WIS `AP00.20-W-0020H` (`SRC-13`) allows variant-dependent hardware across production years and aftermarket replacements, **this database deliberately preserves `19` as the confirmed OEM/component-OEM baseline and tracks all `+23` variant-dependent nipples transparently without forcing the math.**

---

## 2. Granular Subsystem-by-Subsystem Breakdown

| Subsystem | Aggregate / Diagram Ref | Physical Locations | Baseline Nipples | Variant-Max Nipples | Evidence Classification | Notes |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| **1. Front Axle Kingpins** | `AL7/56 DS-9` (`730.115`) / `W33.10-1011-00` | FL Upper, FL Lower, FR Upper, FR Lower | **4** | **4** | `OEM-confirmed` | 2 bearing caps per steering knuckle (`HIGH` confidence). |
| **2. Front Axle Half-Shaft Joints** | `730.115` Inner Knuckle | Left & Right enclosed half-shaft joints | **0** | **0** *(unverified)* | `unverified` | Enclosed inside knuckle seal; do not assume external zerks without EPC/hub check. |
| **3. Propshaft 1 (Intermediate)** | `G 131-9` → `VG 1700-3W` / `W00.50-1000-00` | Front U-joint, Rear U-joint, Sliding Spline | **2** | **3** | `component-manufacturer-confirmed` | 2 U-joints baseline (`SRC-09`/`13`); +1 if serviceable spline (0 if Rilsan sealed). |
| **4. Propshaft 2 (Front Drive)** | `VG 1700-3W` → `AL7` / `W00.50-1000-00` | Rear U-joint, Front U-joint, Sliding Spline | **2** | **3** | `component-manufacturer-confirmed` | 2 U-joints baseline; +1 if serviceable spline. |
| **5. Propshaft 3 (Rear 1 Drive)** | `VG 1700-3W` → `HD7` / `W00.50-1000-00` | Front U-joint, Rear U-joint, Sliding Spline | **2** | **3** | `component-manufacturer-confirmed` | Single direct shaft shown in `W00.50-1000-00` (**0 center carrier bearings**). |
| **6. Propshaft 4 (6×6 Inter-Axle)** | `HD7` → `HL7` / `W00.50-1000-00` | Front U-joint, Rear U-joint, Sliding Spline | **2** | **3** | `component-manufacturer-confirmed` | **6×6-specific** shaft between axles 2 and 3; 2 U-joints + 0–1 spline. |
| **7. Drum Brake S-Cam Shafts** | `AL7`, `HD7`, `HL7` (6 wheels) / `W33.10-1011-00`, `W35.10-1033/1034-00` | FL, FR, RL1, RR1, RL2, RR2 Cam Brackets | **6** | **12** | `component-manufacturer-confirmed` | 1 DIN 71412 nipple per cam bracket (`6` total per `SRC-15`). Outer spider 2nd nipple (`+6`) tracked separately as `unverified`. |
| **8. Brake Slack Adjusters** | 6 Wheel Ends | FL, FR, RL1, RR1, RL2, RR2 ASAs | **0** | **6** | `component-manufacturer-confirmed` | Modern European OE ASAs (Haldex/Knorr) are predominantly sealed-for-life (`0`); serviceable retrofit ASAs carry `1` each (`+6`). |
| **9. Steering Linkage & Column** | `LS 8 BK` (`765.821`) / `W46.00-1004-00` | Drag link (2), Tie rod (2), Interm. shaft (2) | **0** | **6** | `secondary-source` | OE Actros/Axor/Zetros joints are normally sealed-for-life (`0`); heavy-duty aftermarket ends often feature zerks (`+2` to `+6`). |
| **10. Rear Trailer Coupling** | `Ringfeder 4040 / RO 400` / `W31.19-1027-00` | Body housing nipple + optional swivel collar | **1** | **2** | `component-manufacturer-confirmed` | `SRC-01` p. 31 confirms Ringfeder crossmember plate; `SRC-14` confirms 1 primary body nipple (+1 optional swivel nipple) + manual jaw grease. |
| **11. Front & Rear Suspension** | `W32.00-1003-00`, `W32.00-1004-00` | 6 parabolic springs + 3 stabilizer bars | **0** | **0** | `OEM-confirmed` | Explicitly `"Maintenance free"` (`SRC-01` p. 25). **No bogie walking-beam trunnion exists on 6×6 Zetros.** |
| **12. Cab, Clutch, Body & Winch** | `W60.80-1135/1136-00`, `W40.10-1016-00`, `W31.00-1068-00` | Winch, hood, doors, underride guard, dropsides, steps | **0** | **0** | `OEM-confirmed` | 7 discrete manual grease / oiling service locations (`0` grease nipples). |
| **TOTAL** | — | **48 Database Records** | **19** | **42** | — | **Confirmed baseline = 19** (`18` without hitch). |

---

## 3. Reconciling the Driver's "26–27 Grease Points" Report

Four plausible physical combinations produce **26–27 points** on a 2013 Zetros 2733A 6×6 without inventing non-existent parts:

1. **Combination 1 (Most Likely Severe-Duty Off-Road Configuration = 26–27):**
   - `4` Front kingpins (`AL7`)
   - `8` Propshaft U-joints (`4 shafts × 2`)
   - `4` Propshaft sliding splines (`4 shafts × 1`, off-road serviceable spec)
   - `6` Brake S-camshaft brackets (`6 wheels × 1`)
   - `2` Rear trailer coupling nipples (main body + swivel collar) *or* `1` main + `1` manual jaw
   - `2` Aftermarket serviceable drag-link ball joints (`+2`) *or* `3` manual points counted by the driver (spare winch + hood/tailgate)
   - **Total = 26–27 points.**

2. **Combination 2 (Dual-Nipple S-Cam Tubes with Sealed Propshaft Splines = 26–27):**
   - `4` Kingpins + `8` Propshaft U-joints + `12` S-cam bushings (`6 wheels × 2` inner+outer) + `1–2` Trailer hitch + `0–1` manual = **25–27 points.**

3. **Combination 3 (Serviceable Slack Adjusters + Sealed Propshaft Splines = 26):**
   - `4` Kingpins + `8` Propshaft U-joints + `6` S-cam brackets + `6` Serviceable ASAs + `2` Trailer hitch = **26 points.**

4. **Combination 4 (4×4 vs 6×6 Confusion Sanity Check):**
   - On a 4×4 `1833A` (`949.016`), removing Axle 3 drops `2` U-joints, `0–1` spline, `2` S-cam brackets, and `0–2` ASAs — pulling baseline down to **15** (`14` without hitch). Thus `26–27` is specifically characteristic of a **6×6** chassis (`949.066`), not a 4×4!

---

## 4. 10-Minute Physical Vehicle Verification Protocol

Before locking the final 3D simulator hotspots for a specific fleet truck, a technician should verify these **5 physical checkpoints** on the chassis:
1. **Propshaft Sliding Splines (`×4`):** Look on the telescoping spline sleeves of Shafts 1–4 for DIN grease nipples + vent plugs vs smooth Rilsan-coated sealed boots (`0` vs `+4`).
2. **Brake Camshafts (`×6` wheel ends):** Check each wheel end for `1` nipple (cam bracket only) vs `2` nipples (cam bracket + backing-plate spider bushing) (`6` vs `12`).
3. **Automatic Slack Adjusters (`×6` wheel ends):** Check adjuster body for grease nipple vs blind factory cap (`0` vs `+6`).
4. **Steering Linkage (`×4` ball joints + `×2` shaft joints):** Inspect end caps of drag link & tie rod and intermediate column U-joints for zerks (`0` vs `+2..6`).
5. **Rear Trailer Coupling (`×1..2`):** Confirm installed Ringfeder/Rockinger model plate (`4040`, `RO 400`, etc.) and count nipples on housing and rear mounting swivel flange (`1` vs `2`).
