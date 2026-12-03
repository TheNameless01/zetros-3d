# Training Module: Lubrication System — Système de graissage — نظام التشحيم

**Target Vehicle:** 2013 Mercedes-Benz Zetros 2733A 6×6 (`Model Series 949 / BM 949.066`)  
**Scope:** `OM 926 LA`, `G 131-9`, `VG 1700-3W`, `AL7/56 DS-9` (`730.115`), `HD7/56 DS-13` (`748.271`), `HL7/56 DS-13` (`748.270`), `LS 8 BK` (`765.821`), Rear Cargo Platform (`6,200 mm`)  
**Master Inventory Reference:** `/research/17_final_lubrication_inventory.json` (`74` records across 5 non-overlapping categories **A–E**)

> **Academy Pedagogical Rule — Evidence Separation:**  
> Throughout this module, **Mercedes-Benz Factory-Verified Instructions** (directly proven in `SRC-01`, `SRC-02`, `SRC-04`, `SRC-13`) are strictly separated from **Component-OEM & General Heavy-Truck Best Practice** (`SRC-09`, `SRC-12`, `SRC-14`, `SRC-15`). Where Mercedes-Benz factory km/hour intervals or exact thread/3D coordinates require a VIN-filtered `WIS AP00.20-W-0020H` printout, this module states **`UNKNOWN — verify per VIN`** rather than guessing.

---

## 1. Visual Identification Guide: Nipple vs. Oil Plug vs. Sealed Cap

Before touching a grease gun, every trainee must distinguish four hardware shapes on the Zetros 6×6 chassis:

| Hardware Seen on Truck | Visual Cues | Action |
| :--- | :--- | :--- |
| **1. DIN 71412 Conical Grease Nipple (`Schmiernippel` / *Graisseur*)** | Small protruding brass/steel tip (~6–8 mm cone) with a tiny spring-loaded check ball in the nose and hex base (`M8×1` or `M10×1`, `0° / 45° / 90°`). | **Grease** with approved `MB 267.0` (`DTFR 33B120`) or `MB 267.2` (`DTFR 33B140`) at **`<= 180 bar`**. |
| **2. Recessed Hex/Square Threaded Oil Plug** | Flush or recessed large pipe/metric plug (`10–17 mm` internal hex or external square/hex) on axle bowls, planetary hub covers, gearbox, or transfer case. | **DO NOT GREASE.** Oil-bath level/drain port (`Category D`). |
| **3. Solid Cast Boss or Sealed Plastic/Rubber Cap** | Unmachined boss, smooth stamped bearing cup, or crimped elastomer dust boot (`wartungsfrei` / Rilsan spline / OE Haldex ASA). | **DO NOT PUNCTURE OR GREASE.** Verify visually before assuming a nipple exists. |
| **4. Open Mechanical Pivot / Winch / Jaw Surface** | Exposed hinge pin, steel wire rope, worm gear, or coupling jaw without a grease fitting. | **Manual oiling or surface brush-grease** (`Category C`). |

### Critical Lubricant Code Warning
- **`MB Sheet 267.0` = `DTFR 33B120`** → NLGI Grade 2 Lithium / Lithium-Complex Multipurpose EP Grease (chassis, kingpins, brake cams, hitches).
- **`MB Sheet 267.2` = `DTFR 33B140`** → NLGI Grade 2 Heavy-Duty Driveshaft Grease (propshaft U-joints & sliding splines).
- **WARNING:** Never confuse `DTFR 33B120` with **`DTFR 13B120`** (which is `MB 235.12` gear oil, NOT grease).

---

## 2. Category A — Confirmed Physical Grease Nipples (`10` Locations)

### Module A1: Front Axle Steering Knuckle Kingpins (`×4`)
*Ids: `LUB-FA-KP-FL-UP`, `LUB-FA-KP-FL-LO`, `LUB-FA-KP-FR-UP`, `LUB-FA-KP-FR-LO`*

- **Names:**
  - **EN:** Front Axle Upper & Lower Kingpin Bearing Caps (`AL7/56 DS-9`)
  - **FR:** Pivots de fusée supérieurs et inférieurs avant gauche / droit (`essieu AL7`)
  - **AR:** محامل محور التوجيه العلوية والسفلية الأمامية (يمين ويسار — `AL7`)
- **Mechanical Function:** The upper and lower kingpins carry the vehicle's front axle weight while allowing each steered planetary wheel-end assembly to pivot smoothly left and right under off-road steering loads and `14.00 R20` tire torque.
- **Why Lubrication Is Necessary:** Off-road mud, sand, and river crossings (`800–1,100 mm` fording depth) force water and grit toward the kingpin thrust washers and needle/bushings. Fresh grease purges moisture and prevents stiff steering, wandering, or premature kingpin play.
- **Where to Look:** Inside left and right front wheel arches, directly at the top and bottom bolted bearing caps of each `AL7` steering knuckle fork (`4` locations total).
- **How to Identify the Nipple:** Each bolted round cap carries a protruding DIN 71412 conical grease nipple (`0°` or angled). Do not mistake the hub's outer circular planetary oil plug or the differential housing plug for a kingpin fitting.
- **Procedure:**
  - *Mercedes-Benz Factory-Verified Instructions (`SRC-01`, `SRC-13`):* `WIS AP00.20-W-0020H` mandates greasing AWD steering knuckle points with `MB 267.0 / DTFR 33B120` at **`<= 180 bar`** maximum grease-gun pressure. Exact km/hour interval and `M8×1` vs `M10×1` thread callout must be confirmed by VIN.
  - *General Heavy-Truck Best Practice:* Chock rear wheels; where workshop equipment permits, jack front axle cleanly onto rated stands to unload the lower thrust washer so grease circulates completely; wipe nipple clean; pump steadily until fresh grease purges at the knuckle seal; cycle steering lock-to-lock if unloaded; wipe expelled grit-laden grease clean.
- **Common Mistakes & Warnings:** Exceeding `180 bar` can blow out knuckle dust seals; pumping dirt into an unwiped nipple scores the bearing surface; lower kingpin nipples sit low and frequently pack with mud or suffer rock damage—verify the check ball moves cleanly.
- **Diagram & 3D Modeling Reference:** `W33.10-1011-00` (`SRC-01` p. 26) — `coordinates_3d: "UNKNOWN"`. Show left & right steering knuckle upper/lower caps with exploded arrow highlight on the cap centerlines.

---

### Module A2: Drum-Brake S-Camshaft Bearing Brackets (`×6`)
*Ids: `LUB-BRK-CAM-FL`, `LUB-BRK-CAM-FR`, `LUB-BRK-CAM-RL1`, `LUB-BRK-CAM-RR1`, `LUB-BRK-CAM-RL2`, `LUB-BRK-CAM-RR2`*

- **Names:**
  - **EN:** Brake S-Camshaft Bearing Brackets (`Bremsnockenwellen` — All 6 Wheel Ends)
  - **FR:** Paliers d'arbres à cames de frein (en S) — 6 roues (`AL7`, `HD7`, `HL7`)
  - **AR:** محامل أعمدة كامات الفرامل الأسطوانية — ٦ عجلات (`AL7`، `HD7`، `HL7`)
- **Mechanical Function:** Converts pneumatic brake-chamber pushrod stroke (via the automatic slack adjuster) into rotary torque that spreads the brake shoes inside all six `410 mm` drum brakes.
- **Why Lubrication Is Necessary:** Unlubricated or seized S-camshaft tubes prevent the brake shoes from retracting cleanly, causing brake drag, overheating, asymmetric pulling, or total braking loss on one wheel end.
- **Where to Look:** Inboard of each of the `6` brake backing plates (`FL, FR` on `AL7`; `RL1, RR1` on `HD7`; `RL2, RR2` on `HL7`), follow the splined shaft extending inward from the automatic slack adjuster toward the axle bracket.
- **How to Identify the Nipple:** One DIN 71412 conical grease nipple (`0°/45°/90°`) mounted on the camshaft support bracket (`SRC-15`). Verify visually that an aftermarket sealed-for-life cam bushing conversion was not retrofitted.
- **Procedure:**
  - *Mercedes-Benz Factory-Verified Instructions (`SRC-01`, `SRC-13`, `SRC-15`):* `SRC-01` proves all 6 wheels have drum brakes; `WIS AP00.20-W-0020H` covers brake camshaft greasing using `MB 267.0 / DTFR 33B120` at **`<= 180 bar`**. Exact VIN interval must be confirmed via `WIS`.
  - *General Heavy-Truck Best Practice:* Clean fitting thoroughly; apply `1–3` slow, gentle strokes with a manual grease gun while watching the outer cam-tube collar; stop immediately the instant clean grease appears at the outer seal; wipe completely clean.
- **Common Mistakes & Warnings:** **CRITICAL SAFETY HAZARD:** Pumping aggressively forces grease past the inner seal directly onto the brake shoes and drum friction track, causing severe brake fade or sudden grab/pull. Never confuse the 6×6 third axle (`HL7`) as optional—it adds `+2` S-cam brackets compared with a 4×4 `1833A`.
- **Diagram & 3D Modeling Reference:** `W33.10-1011-00` (`SRC-01` p. 26), `W35.10-1034-00` (`p. 27`), `W35.10-1033-00` (`p. 27`) — `coordinates_3d: "UNKNOWN"`.

---

## 3. Category B — Configuration-Dependent Grease Nipples (`32` Candidate Locations → `0–32`)

> **Training Principle:** Never pump a sealed bearing blindly and never skip a serviceable nipple. Trainees must visually inspect each Category B component to determine whether it carries a grease nipple on their specific truck.

### Module B1: Propeller Shafts 1–4 Universal Joints (`×8`) & Sliding Splines (`×4`)
*Ids: `LUB-PS1-UJ-F`..`LUB-PS4-UJ-R` (`8` U-joints) & `LUB-PS1-SPL`..`LUB-PS4-SPL` (`4` splines)*

- **Names:**
  - **EN:** Propeller Shaft Universal Joints & Sliding Splines (Shafts 1–4, incl. 6×6 Inter-Axle Shaft 4)
  - **FR:** Croisillons et coulisseaux cannelés d'arbres de transmission 1 à 4 (dont arbre inter-ponts 6×6)
  - **AR:** صلبان ووصلات أعمدة الإدارة المنزلقة ١ إلى ٤ (بما فيها عمود بين المحاور الخلفية 6×6)
- **Mechanical Function:** Four shafts transmit permanent-AWD driveline torque (`1,300 Nm` multiplied through `G 131-9` and `VG 1700-3W`): (1) `G 131-9 → VG 1700-3W`, (2) `VG 1700-3W → AL7`, (3) `VG 1700-3W → HD7`, (4) **`HD7 → HL7` (6×6-specific inter-axle bogie shaft)**. Note: `W00.50-1000-00` confirms **zero center carrier bearings** on Zetros `949.066`.
- **Why Lubrication Is Necessary (Where Serviceable):** Steep off-road axle articulation twists U-joint needle bearings and cycles telescoping splines rapidly; water immersion washes out needle grease rapidly unless purged.
- **Where to Look & How to Identify:**
  - **U-Joints (`8`):** Look inside the center of each cross-journal spider. Serviceable joints display 1 straight or angled DIN 71412 nipple; maintenance-free (*wartungsfrei*) joints have smooth closed bearing caps with no fitting.
  - **Sliding Splines (`4`):** Inspect the female telescoping sleeve near the rubber gaiter. Serviceable splines carry 1 nipple (and often a small relief hole); sealed Rilsan-coated splines have a smooth sleeve with no fitting.
- **Procedure:**
  - *Mercedes-Benz Factory-Verified Instructions (`SRC-01`, `SRC-02`, `SRC-13`):* `SRC-01` confirms the 4-shaft layout; `SRC-02` p. 192 explicitly confirms heavy MB propshaft U-joints throw grease during operation (*"prevents the cab and semitrailer being soiled by grease"*); `SRC-02` p. 120 forbids removing welded balance weights and requires matching alignment marks if separated; `WIS AP00.20-W-0020H` caps gun pressure at `<= 180 bar`.
  - *Component-OEM / Heavy-Truck Guidance (`SRC-09`):* Chock wheels, gearbox in neutral, engine OFF, key out. For serviceable U-joints, pump `MB 267.0` (`DTFR 33B120`) or `MB 267.2` (`DTFR 33B140`) slowly until clean grease purges at **all 4 bearing-cup seals** (if 1 seal refuses to purge, rotate/unload shaft gently). For serviceable splines, pump sparingly until grease barely appears at the vent hole.
- **Common Mistakes & Warnings:** **SPLINE HYDRAULIC LOCK:** Over-pumping a telescoping spline builds hydrostatic grease pressure inside the sleeve, hammering transmission/transfer-case/pinion output bearings axially under suspension travel. Never exceed `180 bar`.
- **Diagram & 3D Modeling Reference:** `W00.50-1000-00` (`SRC-01` p. 18), `W26.10-1120-00` (`p. 22`), `W28.10-1075-00` (`p. 23`), `W35.10-1033/1034-00` (`p. 27`), `N41.00-2012..2015-00` (`SRC-02` pp. 119–120, 182) — `coordinates_3d: "UNKNOWN"`.

### Module B2: Secondary Brake Spider Bushings (`0–6`) & Automatic Slack Adjusters (`0–6`)
*Ids: `LUB-BRK-CAM2-FL`..`RR2` & `LUB-BRK-ASA-FL`..`RR2`*

- **Names:**
  - **EN:** Secondary Outer Brake Spider Bushings & Automatic Slack Adjusters (ASA)
  - **FR:** Bagues externes d'arbre à cames & leviers de frein automatiques (`ASA`)
  - **AR:** جلب عمود كامة الفرامل الخارجية ومعدلات الفرامل الأوتوماتيكية
- **How to Identify:**
  - **Outer Spider (`0–6`):** Check right behind each brake backing plate for a second zerk in addition to the inner cam bracket. If absent, count `0`.
  - **ASAs (`0–6`):** Modern OE European Haldex/Knorr ASAs have a smooth cast body or sealed blind plug (`0` nipples). Only retrofit/serviceable ASAs carry an exposed zerk.
- **Procedure & Warnings:** Check pushrod stroke / `90°` lever geometry at ~`6.2 bar` (`SRC-12`). Never use a high-pressure pneumatic gun on an ASA (destroys internal clutch seals); never force sealed plastic plugs off; never crank the adjuster nut without releasing the pawl.
- **Diagram Reference:** `W33.10-1011-00`, `W35.10-1033-00`, `W35.10-1034-00` (`SRC-01` pp. 26–27) — `coordinates_3d: "UNKNOWN"`.

### Module B3: Steering Linkage Ball Joints (`0–4`) & Intermediate Steering Column Shaft (`0–2`)
*Ids: `LUB-STR-DRAG-R`, `LUB-STR-DRAG-F`, `LUB-STR-TIE-L`, `LUB-STR-TIE-R`, `LUB-STR-SHAFT-UP`, `LUB-STR-SHAFT-LO`*

- **Names:**
  - **EN:** Drag Link Ball Joints, Tie Rod Ends & Intermediate Steering Shaft Joints (`LS 8 BK`)
  - **FR:** Rotules de barre de commande / d'accouplement et cardans de colonne de direction
  - **AR:** وصلات ذراع وقضيب التوجيه الكروية ومفاصل عمود التوجيه الوسيط
- **Where to Look & How to Identify:** Under the left frame rail (`LS 8 BK` pitman arm to left knuckle = drag link), behind the front axle beam (`tie rod` left & right), and under the tilted hood on the left firewall (`item 2` intermediate shaft). OE Mercedes-Benz joints are typically sealed-for-life (`0` zerks); aftermarket heavy-duty replacements often carry `1` zerk on the end cap.
- **Common Mistakes & Warnings:** **NEVER puncture a sealed rubber dust boot** with a needle greaser; replace any ball joint or steering U-joint showing radial/axial play or torn boots immediately.
- **Diagram Reference:** `W46.00-1004-00` (`SRC-01` p. 29, items `2, 6, 7, 8, 9, 10`) — `coordinates_3d: "UNKNOWN"`.

### Module B4: Optional Rear Trailer Coupling Nipples (`0–2` — `Ringfeder 4040 / Rockinger RO 400`)
*Ids: `LUB-HITCH-MAIN`, `LUB-HITCH-SWIVEL`*

- **Names:**
  - **EN:** Rear Trailer Coupling Main Body & Swivel Flange Grease Nipples (Optional Equipment)
  - **FR:** Graisseurs du corps et du fût tournant d'attelage remorque arrière (équipement optionnel)
  - **AR:** نقاط تشحيم جسم ومحور دوران خطاف القطر الخلفي (تجهيز اختياري)
- **Where to Look:** Center of the rear end crossmember between trailer sockets `X11` (15-pin) and `X12.8` (7-pin NATO ABS). Read the embossed/riveted manufacturer plate (`RINGFEDER` visible in `W31.19-1027-00`; ball hitches or bare drawbar crossmembers have `0` jaw-coupling nipples).
- **Procedure (`SRC-14` Component-OEM Rule):** **OPEN THE COUPLING JAW/PIN BEFORE PUMPING GREASE** into the body housing nipple so internal mechanism seals are not over-pressurized. Check behind the jaw collar for an optional 2nd swivel-flange nipple (`LUB-HITCH-SWIVEL`).
- **Common Mistakes & Warnings:** **PINCH / AMPUTATION HAZARD:** Keep fingers completely out of the jaw mouth when cocking or greasing the coupling latch.
- **Diagram Reference:** `W31.19-1027-00` (`SRC-01` p. 31) & `SRC-02` §6.25 pp. 183–186 — `coordinates_3d: "UNKNOWN"`.

---

## 4. Category C — Manual Oiling & Surface-Grease Locations (`11` Locations → `0` Nipples)

These `11` locations have **zero grease nipples** (`0` zerks) and are maintained by brush, oil can, or clean spray during walkaround servicing:

1. **`LUB-MAN-SPARE-WINCH` — Spare Wheel Carrier Hand Winch, Cable & Locking Nut** (`Treuil manuel de roue de secours` / *ونش العجلة الاحتياطية اليدوي*): Left frame rail ahead of axle 2 (`W40.10-1015/1016-00`, `SRC-01` p. 28). Lower `14.00 R20` tire (~`130+ kg`), wire-brush grit off cable and worm gear, coat lightly with water-resistant grease (`MB 267.0`), winch tight, and **always refit washer (2) + locking nut (3)**.
2. **`LUB-MAN-HITCH-JAW` — Trailer Coupling Bellmouth Jaw & Drawbar Contact Surface** (`Mâchoire et axe d'attelage` / *فك خطاف القطر وسطح التلامس*): Conditional (only when jaw coupling is fitted). Scrape grit off jaw & coupling pin and brush fresh NLGI 2 EP grease (`SRC-14`).
3. **`LUB-MAN-HOOD-L` / `LUB-MAN-HOOD-R` — Forward-Tilting Hood Hinges & Safety Latches** (`Charnières et verrous de capot` / *مفصلات وأقفال غطاء المحرك*): `W60.80-1136-00` (`SRC-01` p. 11). Clean dust and apply light oil; verify **both sides latch positively** before walking on the hood or driving.
4. **`LUB-MAN-DOOR-L` / `LUB-MAN-DOOR-R` — Cab Door Hinges, Check Straps & Strikers** (`Charnières et serrures de portes` / *مفصلات وأقفال أبواب المقصورة*): `W60.80-1135-00`, `W68.00-1009-00` (`SRC-01` pp. 10, 12). Light PTFE/hinge oil wiped dry to avoid sand sticking.
5. **`LUB-MAN-UNDERRIDE-L` / `LUB-MAN-UNDERRIDE-R` — Rear Hinged Underride Guard Pivots** (`Pivots de barre anti-encastrement arrière` / *مفصلات حاجز الحماية الخلفي*): `W31.00-1068-00` (`SRC-01` p. 24). Clear dried mud from pivot pins & spring locks; oil lightly and verify full pin engagement.
6. **`LUB-MAN-CLIMB-L` / `LUB-MAN-CLIMB-R` — Front Bumper Extendable Climbing Aid Pivots** (`Marchepieds escamotables de pare-chocs` / *مفصلات سلالم الصدام الأمامي*): `W60.80-1137-00` (`SRC-01` p. 30). Clear debris from step slots and oil lightly.
7. **`LUB-MAN-CARGO-BODY` — Rear Cargo Platform Dropside Hinges & Toggle Latches** (`Charnières et grenouillères du plateau cargo` / *مفصلات وأقفال جوانب صندوق الحمولة*): `W00.00-1047-00`, `W00.10-1145-00` (`SRC-01` pp. 7, 13, 15). Light hinge oil/corrosion inhibitor around `6,200 mm` cargo perimeter.

---

## 5. Category D — Lubricated Components Without Accessible Grease Nipples (`16` Records → `0` Nipples)

**CRITICAL ACADEMY RULE:** Trainees frequently mistake threaded oil plugs on heavy-duty Zetros aggregates for grease points. **NEVER attach a grease gun or thread a zerk into any Category D housing:**

| Record ID | Component (`EN / FR / AR`) | Verified Fluid Spec (`MB BeVo`) | Visual Plug / Check Cue |
| :--- | :--- | :--- | :--- |
| `LUB-ENC-ENG-OM926` | `OM 926 LA` Engine Oil Sump (`Carter moteur` / *حوض زيت المحرك*) | `MB 228.3 / 228.5 / 228.51` (`~27.5–29 L`) | Yellow dipstick, oil filler cap, cartridge filter `HU 945/2 x` |
| `LUB-ENC-TRANS-G131` | `G 131-9` Gearbox (`Boîte de vitesses` / *ناقل الحركة*) | `MB 235.1 / 235.11` (`~13.0 L`) | Recessed hex/square fill & drain plugs on gearbox case |
| `LUB-ENC-TC-VG1700` | `VG 1700-3W` Transfer Case (`Boîte de transfert` / *علبة التحويل*) | `MB 235.0 / 235.1 / 235.20` (`~9.0–11.4 L`) | Recessed side level plug, drain plug, breather vent |
| `LUB-ENC-DIFF-AL7`, `-HD7`, `-HL7` | `3×` Axle Differentials + `HD7` Through-Drive (`Ponts` / *دفرنس المحاور*) | `MB 235.0 / 235.8 / 235.20` (`AL7 ~7 L`) | Recessed hex/square plugs on axle bowls (check post-fording!) |
| `LUB-ENC-HUB-FL`..`RR2` (`×6`) | `6×` Planetary Wheel Hubs (`Réducteurs planétaires` / *التروس الكوكبية*) | `MB 235.0 / 235.20` (`AL7 ~1.5 L/hub`) | Outer hub cap plug rotated to horizontal `OIL LEVEL` line |
| `LUB-ENC-STEER-LS8` | `LS 8 BK` Power Steering Gear (`Boîtier de direction` / *علبة التوجيه*) | `MB 236.3` (`~4.5 L`) + filter `H 601/4` | Hydraulic hoses & reservoir dipstick under hood |
| `LUB-ENC-CLUTCH-HYD` | `G 131-9` Hydraulic Clutch (`Embrayage hydraulique` / *القابض الهيدروليكي*) | `MB 345.0` (`SRC-02` p. 52 — no renewal needed) | Sealed concentric actuator (`0` throwout bearing zerk) |
| `LUB-ENC-HALFSHAFT-L/R` (`×2`) | `AL7` Internal Half-Shaft Joints (`Demi-arbres` / *أعمدة المحور الداخلية*) | **`UNKNOWN`** — verify `730.115` EPC Group 33 | Enclosed inside knuckle wiper seal (`0` confirmed external zerks) |

---

## 6. Category E — Maintenance-Free Components (`5` Records → `0` Nipples, DO NOT GREASE)

1. **`LUB-MF-SUSP-FRONT`, `LUB-MF-SUSP-REAR1`, `LUB-MF-SUSP-REAR2` (`SRC-01` p. 25, Figs. `W32.00-1003-00` & `W32.00-1004-00`):**  
   - **Names:** Parabolic Leaf Springs & Stabilizer Bar Elastomer Silentblocks (`Ressorts paraboliques sans entretien` / *نوابض التعليق الورقية الخالية من التشحيم*).  
   - **Architectural Fact:** `W32.00-1004-00` proves the 6×6 Zetros uses **independent longitudinal parabolic leaf springs on both rear axles (`HD7` & `HL7`)** — there is **NO central walking-beam bogie trunnion** (unlike legacy 6×6 trucks). Page 25 explicitly calls them **"Robust and maintenance free"**.  
   - **Warning:** **DO NOT apply petroleum chassis grease to rubber silentblocks**—it swells and destroys the elastomer bushings.
2. **`LUB-MF-CAB-MOUNTS` (`SRC-01` p. 10, `W60.80-1135-00`):** Fixed **non-tilting 3-point cab mounts** (`0` Actros/Axor cab-tilt pivot bushings).
3. **`LUB-MF-BODY-CR4` (`SRC-02` §7.19 pp. 293–302, `N60.00-2247-00`):** Torsion-free cargo subframe mounting brackets (`CR4` `A 943 891 01 31`) — check bolt torque only; **do not grease**.
