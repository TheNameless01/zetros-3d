# Lubrication Walkaround & Maintenance Checklist — 2013 Mercedes-Benz Zetros 2733A 6×6 (`BM 949.066`)

**Module:** Lubrication System — Système de graissage — نظام التشحيم  
**Reference Inventory:** `/research/17_final_lubrication_inventory.json` (`74` records)  
**Rule:** Never combine Categories A, B, C, D, and E into a single grease-nipple number. Always verify Category B hardware visually before applying a grease gun.

---

## Pre-Service Safety & Tool Preparation

- [ ] **Vehicle Immobilized:** Park on level ground, engage parking brake, place wheel chocks fore and aft of tires, shift `G 131-9` to Neutral, switch engine **OFF**, and remove ignition key (carry in pocket while working under propshafts).
- [ ] **PPE & Pressure Check:** Safety glasses, nitrile/leather mechanic gloves, clean lint-free rags, wire brush (for mud/winch), oil pan/plug check tools.
- [ ] **Grease Gun & Approved Grease Verified:**
  - [ ] Confirm manual or regulated grease gun is capped at **`<= 180 bar`** (`WIS AP00.20-W-0020H`).
  - [ ] Confirm grease cartridge matches **`MB BeVo 267.0` (`DTFR 33B120`)** for chassis/kingpins/cams/hitches and **`MB BeVo 267.2` (`DTFR 33B140`)** (or `267.0` per VIN) for propshafts. **DO NOT use `DTFR 13B120` (gear oil).**
- [ ] **Post-Fording Trigger Check:** Did truck cross water **`> 800 mm`** or undergo high-pressure chassis washing? If yes, execute full Categories A, B (fitted), C, and Category D oil-emulsion/breather inspection immediately.

---

## Section A — Confirmed Physical Grease Nipples (`10` Nipples — Always Service)

### A1. Front Axle `AL7/56 DS-9` Kingpin Bearing Caps (`4` Nipples)
- [ ] `LUB-FA-KP-FL-UP` — Front Left Upper Kingpin (`MB 267.0 / DTFR 33B120`, `<= 180 bar`)
- [ ] `LUB-FA-KP-FL-LO` — Front Left Lower Kingpin (inspect check ball for mud/rock impact)
- [ ] `LUB-FA-KP-FR-UP` — Front Right Upper Kingpin
- [ ] `LUB-FA-KP-FR-LO` — Front Right Lower Kingpin

### A2. Drum-Brake S-Camshaft Bearing Brackets (`6` Nipples — `1` per Wheel End)
*(Pump slowly & sparingly ONLY until fresh grease barely appears at outer collar; NEVER force grease onto brake drum linings!)*
- [ ] `LUB-BRK-CAM-FL` — Front Left (`AL7`) S-Cam Bracket
- [ ] `LUB-BRK-CAM-FR` — Front Right (`AL7`) S-Cam Bracket
- [ ] `LUB-BRK-CAM-RL1` — Rear Axle 1 Left (`HD7`) S-Cam Bracket
- [ ] `LUB-BRK-CAM-RR1` — Rear Axle 1 Right (`HD7`) S-Cam Bracket
- [ ] `LUB-BRK-CAM-RL2` — Rear Axle 2 Left (`HL7`, **6×6 axle 3**) S-Cam Bracket
- [ ] `LUB-BRK-CAM-RR2` — Rear Axle 2 Right (`HL7`, **6×6 axle 3**) S-Cam Bracket

---

## Section B — Configuration-Dependent Grease Nipples (`0–32` — Inspect First, Grease Only If Fitted)

For every row below, check **[ ] Serviceable Nipple Present** OR **[ ] Sealed / Not Fitted (`0`)** before greasing.

### B1. Propeller Shafts 1–4 Universal Joints (`0–8`) & Sliding Splines (`0–4`)
*(Zero center carrier bearings on BM `949.066`. On splines, stop before hydraulic lock! Never remove shaft balance weights.)*
- [ ] `LUB-PS1-UJ-F` — Shaft 1 Front U-Joint (`G 131-9` output) `[ ] Zerk / [ ] Sealed`
- [ ] `LUB-PS1-SPL` — Shaft 1 Sliding Spline `[ ] Zerk / [ ] Rilsan Sealed`
- [ ] `LUB-PS1-UJ-R` — Shaft 1 Rear U-Joint (`VG 1700-3W` input) `[ ] Zerk / [ ] Sealed`
- [ ] `LUB-PS2-UJ-R` — Shaft 2 Rear U-Joint (`VG 1700-3W` front output) `[ ] Zerk / [ ] Sealed`
- [ ] `LUB-PS2-SPL` — Shaft 2 Sliding Spline `[ ] Zerk / [ ] Rilsan Sealed`
- [ ] `LUB-PS2-UJ-F` — Shaft 2 Front U-Joint (`AL7` pinion) `[ ] Zerk / [ ] Sealed`
- [ ] `LUB-PS3-UJ-F` — Shaft 3 Front U-Joint (`VG 1700-3W` rear output) `[ ] Zerk / [ ] Sealed`
- [ ] `LUB-PS3-SPL` — Shaft 3 Sliding Spline `[ ] Zerk / [ ] Rilsan Sealed`
- [ ] `LUB-PS3-UJ-R` — Shaft 3 Rear U-Joint (`HD7` input) `[ ] Zerk / [ ] Sealed`
- [ ] `LUB-PS4-UJ-F` — Shaft 4 Front U-Joint (**6×6 Inter-Axle** `HD7` output) `[ ] Zerk / [ ] Sealed`
- [ ] `LUB-PS4-SPL` — Shaft 4 Sliding Spline (**6×6 Inter-Axle**) `[ ] Zerk / [ ] Rilsan Sealed`
- [ ] `LUB-PS4-UJ-R` — Shaft 4 Rear U-Joint (**6×6 Inter-Axle** `HL7` input) `[ ] Zerk / [ ] Sealed`

### B2. Secondary Brake Spider Bushings (`0–6`) & Automatic Slack Adjusters (`0–6`)
*(Low-pressure hand gun ONLY on serviceable ASAs; never pry blind plugs or use pneumatic gun on ASAs.)*
- [ ] `LUB-BRK-CAM2-FL / FR / RL1 / RR1 / RL2 / RR2` — Outer Brake Spider 2nd Nipple Check (`Count present: ___ / 6`)
- [ ] `LUB-BRK-ASA-FL / FR / RL1 / RR1 / RL2 / RR2` — Automatic Slack Adjusters (`Count present: ___ / 6`; inspect pushrod `90°` stroke)

### B3. Steering Linkage (`0–4`) & Intermediate Steering Column Shaft (`0–2`)
*(Do NOT puncture sealed rubber dust boots! Replace any joint with play or torn boot.)*
- [ ] `LUB-STR-DRAG-R` & `LUB-STR-DRAG-F` — Drag Link Rear & Front Ball Joints (`Count present: ___ / 2`)
- [ ] `LUB-STR-TIE-L` & `LUB-STR-TIE-R` — Tie Rod Left & Right Ball Joints (`Count present: ___ / 2`)
- [ ] `LUB-STR-SHAFT-UP` & `LUB-STR-SHAFT-LO` — Intermediate Column Shaft Upper & Lower U-Joint/Spline (`Count present: ___ / 2`)

### B4. Optional Rear Trailer Coupling (`0–2` — `Ringfeder 4040 / Rockinger RO 400`)
- [ ] `LUB-HITCH-MAIN` — Main Coupling Body Nipple *(**OPEN coupling jaw/pin FIRST**; keep fingers clear!)* `[ ] Zerk / [ ] Not Equipped`
- [ ] `LUB-HITCH-SWIVEL` — Swivel Flange Collar Nipple `[ ] Zerk / [ ] Fixed Flange / Not Equipped`

---

## Section C — Manual Oiling & Surface-Grease Locations (`11` Records — `0` Grease Nipples)

- [ ] `LUB-MAN-SPARE-WINCH` — Lower `14.00 R20` spare wheel (~`130+ kg`), clean & grease winch worm gear + cable + nut; **refit washer & locking nut**
- [ ] `LUB-MAN-HITCH-JAW` — *(If jaw hitch fitted)* Scrape old grit and brush fresh NLGI 2 grease on bellmouth jaw, pin & drawbar contact area
- [ ] `LUB-MAN-HOOD-L` & `LUB-MAN-HOOD-R` — Clean & oil forward-tilting hood hinges & safety latches; verify **both latches lock**
- [ ] `LUB-MAN-DOOR-L` & `LUB-MAN-DOOR-R` — Clean & lightly oil cab door hinges, check straps & strikers; wipe dry
- [ ] `LUB-MAN-UNDERRIDE-L` & `LUB-MAN-UNDERRIDE-R` — Clean mud & oil rear folding underride guard pivots & lock pins
- [ ] `LUB-MAN-CLIMB-L` & `LUB-MAN-CLIMB-R` — Clear dirt & oil front bumper extendable climbing aid pivots
- [ ] `LUB-MAN-CARGO-BODY` — Clean & oil `6,200 mm` cargo platform perimeter dropside hinges & tailgate toggle latches

---

## Section D — Oil-Bath & Hydraulic Components Without Grease Nipples (`16` Records — DO NOT GREASE)

- [ ] `LUB-ENC-ENG-OM926` — `OM 926 LA` engine oil dipstick & filter check (`MB 228.3 / 228.5 / 228.51`)
- [ ] `LUB-ENC-TRANS-G131` — `G 131-9` manual gearbox side level plug check (`MB 235.1 / 235.11`)
- [ ] `LUB-ENC-TC-VG1700` — `VG 1700-3W` transfer case level plug & breather check (`MB 235.0 / 235.1 / 235.20`)
- [ ] `LUB-ENC-DIFF-AL7 / HD7 / HL7` — All `3` axle differential level plugs & `HD7` through-drive (`MB 235.0 / 235.8 / 235.20`)
- [ ] `LUB-ENC-HUB-FL / FR / RL1 / RR1 / RL2 / RR2` — All `6` planetary wheel hub caps (`OIL LEVEL` line horizontal; `MB 235.0 / 235.20`)
- [ ] `LUB-ENC-STEER-LS8` — `LS 8 BK` power steering reservoir level & filter `H 601/4` (`MB 236.3`)
- [ ] `LUB-ENC-CLUTCH-HYD` — Hydraulic clutch reservoir check (`MB 345.0`; `0` external throwout-bearing nipple)
- [ ] `LUB-ENC-HALFSHAFT-L / R` — Inspect `AL7` steering knuckle wiper seals (`status: unknown` internal joint; `0` confirmed external nipples)

---

## Section E — Maintenance-Free Components (`5` Records — DO NOT GREASE)

- [ ] `LUB-MF-SUSP-FRONT` — Front parabolic leaf springs, dampers & stabilizer silentblocks (**NO petroleum grease on rubber bushings**)
- [ ] `LUB-MF-SUSP-REAR1` & `LUB-MF-SUSP-REAR2` — Rear `HD7` & `HL7` independent parabolic springs & stabilizer silentblocks (**NO walking-beam trunnion exists; DO NOT grease**)
- [ ] `LUB-MF-CAB-MOUNTS` — Fixed 3-point cab elastomer mounts (**NO cab-tilt pivot exists; DO NOT grease**)
- [ ] `LUB-MF-BODY-CR4` — `CR4` cargo subframe mounting brackets (bolt torque inspection only; **DO NOT grease**)

---

## Service Sign-Off Summary (Record Actual Counts Observed on Truck)

- **Truck VIN / FIN:** `_____________________________` | **Odometer / Hours:** `_____________`
- **Category A Serviced (Confirmed Nipples):** `_____ / 10`
- **Category B Confirmed Present & Serviced (Propshafts, Hitch, Steering, ASAs, Outer Spiders):** `_____` *(list fitted items)*
- **Category C Manual Oiling Completed:** `_____ / 11`
- **Category D Oil-Bath / Reservoir Levels Checked:** `_____ / 14` *(plus `2` half-shaft seal checks)*
- **Category E Maintenance-Free Visual Inspection Completed:** `_____ / 5`
- **Technician Signature / Date:** `_________________________________________`
