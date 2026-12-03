# Deliverable 1: Comprehensive Technical Research Report — 2013 Mercedes-Benz Zetros 2733A 6×6 (Model Series 949 / BM 949.066)

**Project:** Interactive 3D Teardown and Technical Maintenance Academy  
**Phase:** Technical Research & Evidence-Based Knowledge Base (Pre-Development Gate)  
**Target Configuration:** 2013 Mercedes-Benz Zetros 2733A 6×6 (`BM 949.066`), `OM 926 LA` (326 hp / 1,300 Nm), `G 131-9` (`715.570`) or optional `Allison 3000 SP`, `VG 1700-3W` (`750.861`), three driven planetary axles (`AL7/56 DS-9`, `HD7/56 DS-13`, `HL7/56 DS-13`), rear cargo platform.  
**Evidence Standard:** Every technical claim below is classified as `VERIFIED`, `VARIANT-DEPENDENT`, or `UNCONFIRMED`, with undocumented values explicitly marked `UNKNOWN`.

---

## 1. Executive Summary & 2013 Production Verification (2008 Baseline vs. Dec 2012 / 2013 Build)

Comparing the 2008 launch documentation (*Introduction into Service Manual for Model Series 949*, Order No. `6517 1253 02`, `SRC-01`) against the **December 1, 2012** *Mercedes-Benz Body/Equipment Mounting Directives for Trucks* (`ABR_truck_gesamt_01122012_en`, `SRC-02`) and 2012–2013 commercial/aftermarket specifications (`SRC-03`–`SRC-11`) reveals critical differences between the 2008 launch baseline and 2013 production units:

1. **Transmission Evolution (`VARIANT-DEPENDENT`)**: While the 2008 launch manual (`SRC-01` p. 6, 22) documents only the 9-speed manual **G 131-9** (`715.570`, code `GT1`) with Hydraulic-Pneumatic Shift (HPS), by **December 2012 (`SRC-02` pp. 202–204)** Mercedes-Benz officially supports **Allison 3000 SP P (code `GC8`)** and **Allison 3000 SP PR with retarder (code `GC9`)** automatic transmissions on Zetros BM 949 alongside G 131-9.
2. **PTO Expansion (`VARIANT-DEPENDENT`)**: `SRC-02` (pp. 202–204) confirms Zetros 2012–2013 factory PTO options: `NH2` (`PTO 131-2c` on G131-9, ISO 7653-D / DIN 5462 `A8x32x36`, ratio `1:0.95`, `400 Nm` max torque, anti-clockwise), transmission lock `N80`, CTT propshaft flange PTO `KNF2`, and Muncie CS14 (`NU4`/`NU5`/`NU6`) on Allison variants.
3. **Emissions Dual-Track (`VARIANT-DEPENDENT`)**: Both **Euro 3 (`OM 926.935`)**—widely retained in 2013 export/military/oilfield markets for high-sulfur fuel and kerosene tolerance—and **Euro 5 BlueTec SCR (`OM 926.947`)** with AdBlue dosing (`SRC-01` pp. 19–21; `SRC-02` pp. 44–47; `SRC-11`) were produced concurrently.
4. **Updated Electrical & Pneumatic Bodybuilder Interfaces (`VERIFIED`)**: `SRC-02` (pp. 108–109, 194–201) documents the standard **Schäfer compressed air distributor (`A645 990 04 78`)**, optional dual-chamber air dryer (`B 62`) + dual-cylinder compressor (`MG7`), **FF board** passenger-footwell gateway, **18-pin `XT7.1` body connector** (including Pin 18 stealth lights `+24V tml. S49` code `E10`), power distributor adapter box (`M8` lug max `15.9 Nm`), and **front winch pre-installation (`G97`, max `100 kN`, `15°`)**.
5. **6×6 Body Mounting Geometry (`VERIFIED`)**: `SRC-02` (Section 7.19, pp. 293–301) specifies **CR4 low-torsion mounts (`N60.00-2247-00`)** with bracket `A 943 891 01 31` and `20×` disc springs (`A 000 993 05 26` pre-compressed to `h = 34.5 mm`), or **3-point/diamond torsion-free mounting (`W31.20-1000-00`)**, with chassis CoG at `950 mm` above ground (`-268 mm` below frame top), max permitted total CoG `hmax = 1,475 mm`, and minimum `25%` front axle load.

---

## 2. Synthesis of the 20 Required Technical Subsystems

| # | Subsystem | Verified Core Assembly / Specs | Confidence |
|:-:|:---|:---|:---:|
| 1 | **Vehicle ID & Specs** | Zetros 2733A 6×6 (`BM 949.066`); WB `4,750 + 1,450 mm`; `L=9,574 mm`, `W=2,530 mm`, `H=2,832/2,857 mm`; GVW `25,000 kg` (7.5/9/9t) or `27,000 kg` (9/9/9t); Curb `10,500 kg`; Approach `29.3°`, Departure `35.2°`, Ramp `12.5°`; Turning circle `22.8 m`; Fording `800 mm` std (`1,195/1,500 mm` opt). | `VERIFIED` |
| 2 | **Engine (`OM 926 LA`)** | Inline-6, `7,200 cc` (`106 × 136 mm`), 3 valves/cyl, `1:17.75` compression; `240 kW (326 hp) @ 2,200 rpm`, `1,300 Nm @ 1,200–1,600 rpm`; max `2,500 m NN` w/o derate; Cold valve clearance `0.40 mm IN / 0.60 mm EX` (`SRC-08`). | `VERIFIED` |
| 3 | **Fuel Injection & Supply** | `300 L` steel tank; PLD (Pump-Line-Nozzle) unit pumps controlled by MR ECU (`A6`), `1,800 bar` (Euro 3, 5-hole nozzles) / `2,200 bar` (Euro 5, 9-hole nozzles); Primary water separator `WK 1080/7 x` (`SN 916010`) + Secondary cartridge `PU 1046/1 x` (`SN 70154`); Special sleeve tool `W959 589 00 63 00` for Cyl 5–6. | `VERIFIED` / `VARIANT-DEPENDENT` |
| 4 | **Lubrication System** | Full-flow oil circuit + oil-to-water cooler; Filter `HU 945/2 x` / `SO 7082` (`A 000 180 17 09`); `27.5–29.0 L` (`MB 228.5 / 228.51 / 228.3`); Telligent dynamic drain (`400 h` diesel / `150 h` FAME cap per `SRC-08`). | `VARIANT-DEPENDENT` |
| 5 | **Cooling System** | Pressurized liquid circuit, visco fan, radiator + charge-air stack, translucent expansion tank; `MB 325.0 / 326.0`; `~12.5 L` base engine block (`~25+ L` total system — exact BM `949.066` volume `UNKNOWN`). | `VARIANT-DEPENDENT` |
| 6 | **Air Intake & Turbo** | High/snorkel intake, two-stage dry cleaner: Primary `SA 14453` (`C 30 850` family) + Safety `SA 14473` (`CF 1600`), dust vacuator valve, exhaust turbocharger + front intercooler. | `VERIFIED` / `VARIANT-DEPENDENT` |
| 7 | **Exhaust & Aftertreatment** | Exhaust flap engine brake; Left rear silencer (`90 mm` pipe / `130 mm` insulated); Euro 5 (`926.947`) BlueTec SCR catalytic converter + right-side AdBlue tank (`~25–40 L`, `35 L` typical) + Denoxtronic urea filter `U 620/2 y KIT`. | `VARIANT-DEPENDENT` |
| 8 | **Transmission & Clutch** | `G 131-9/14.573-1` (`715.570`, 8 synced + crawler `14.573` + rev `13.862`, `13.0 L` `MB 235.1/235.11`) w/ HPS (bleed tool `W949 589 00 91 00`) & `395 mm` single-plate clutch; Clutch/HPS fluid: **VERIFY cap (`MB 345.0` vs `DOT 4 / 331.0`)**; Optional Allison `GC8/GC9`. | `VERIFIED` / `VARIANT-DEPENDENT` |
| 9 | **Transfer Case** | `VG 1700-3W` (`750.861`), 3-shaft permanent AWD, stationary-only pneumatic on/off-road shift, planetary interaxle diff (`1:3.21` unlocked / `1:1` locked); `MB 235.1`; `9.0 L` std / `11.4 L` w/ cooler. | `VERIFIED` / `VARIANT-DEPENDENT` |
| 10 | **Front & Rear Axles** | Front `AL7/56 DS-9` (`730.115`, `~7.0 L` diff), 1st Rear `HD7/56 DS-13` through-drive (`748.271`), 2nd Rear `HL7/56 DS-13` (`748.270`); `233 mm` ring gears; `MB 235.0 / 235.8 / 235.20`; exact rear diff capacities `UNKNOWN` (`8–14 L` generic range). | `VERIFIED` / `UNCONFIRMED` |
| 11 | **Differential Locks** | 3-stage pneumatic rotary dash switch: Stage 1 VG interaxle lock -> Stage 2 rear interwheel locks (`HD7 + HL7`) -> Stage 3 front interwheel lock (`AL7`). | `VERIFIED` |
| 12 | **Planetary Hub Reduction** | Epicyclic planetary reduction in all 6 wheel ends; check/drain via horizontal `'OIL LEVEL'` hub line; `MB 235.0 / 235.8 / 235.20`; Front `~1.5 L/side`, Rear `UNKNOWN` (`~2.5–3.25 L/side` generic range). | `UNCONFIRMED` |
| 13 | **Suspension** | Longitudinal leaf springs + hydraulic shocks + anti-roll stabilizers (`W32.00-1022-00`); baseline explicitly documented **"Maintenance free"** (`SRC-01` p. 25 — do NOT grease rubber bushings). | `VERIFIED` |
| 14 | **Steering** | `LS 8 BK` (`765.821`) single-circuit hydraulic power steering; `~4.5 L` `MB 236.3`; submerged filter `H 601/4` / `SH 56212` (verify vs `H 85`); drag link & tie-rod ball joints. | `VARIANT-DEPENDENT` |
| 15 | **Braking & Compressed Air** | Dual-circuit air brakes, `410 mm` drum brakes w/ ABS, exhaust brake, compressor (`MG7` opt), air dryer `TB 1374/13x` (`B 62` dual opt), `Schäfer` distributor (`7.3 bar` overflow valve `A005 429 64 44`); `90°` slack adjuster geometry @ `6.2 bar`. | `VARIANT-DEPENDENT` |
| 16 | **Electrical System** | `24 V` negative ground; `A6` MR ECU; `X13` OBD; `FF` passenger-footwell bay; `XT7.1` 18-pin body connector; `X11` (15-pin), `X12.8` (NATO ABS), 12-pin VG-Norm trailer sockets; optional ADR `S5`/`S109` cutoffs; `G97` winch pre-wire. | `VERIFIED` |
| 17 | **Batteries & Charging** | Left-side box (`W54.10-1073-00`) w/ `X127` NATO jump socket & main switch; `2×12V 170 Ah` (std), `2×220 Ah AGM`, or `4×103 Ah NATO`; `28 V` alternator (`80/100/110 A` variant); storage >1 wk disconnect / >1 mo keep `>12.55 V`. | `VARIANT-DEPENDENT` |
| 18 | **Cab & Dashboard** | 3-point fixed cab + forward-tilting walkable hood (`W60.80-1136-00`) + bumper steps; 3 individual seats; INS (`P2`)/FIS cluster w/ Telligent; HVAC cabin pollen filter `CU 3855` (`SC 50017`, `A 000 830 12 18`). | `VERIFIED` |
| 19 | **Chassis & Frame** | `S 500 MC` ladder frame (`>560 N/mm²` tensile); left-side spare wheel winch (`W40.10-1048-00`); `14.00 R20 164 XZL` tires on `10.00 V20` rims (`7.0 bar`, max `90 km/h`). | `VERIFIED` |
| 20 | **Cargo Platform & Mounts** | `6,200 × 2,450 × 500 mm` dropside platform (`1,565 mm` ref height); `CR4` disc-spring mounts (`N60.00-2247-00`, `h = 34.5 mm`) or 3-point/diamond torsion-free subframe (`W31.20-1000-00`). | `VARIANT-DEPENDENT` |

---

## 3. Documented Common Faults & Critical Safety Rules

1. **PLD Fuel Dilution (`OM 926 LA`, `SRC-08`)**: Internal O-ring wear on individual PLD unit pumps leaks diesel into crankcase oil (rising dipstick level + diesel odor), thinning oil and risking bearing seizure. Always enforce genuine/OEM-spec fuel filters (`WK 1080/7 x` + `PU 1046/1 x`) and never crack high-pressure fuel lines (`1,800–2,200 bar`) while cranking/running.
2. **Clutch / HPS Fluid Mixup (`SRC-02` p. 52, `SRC-12`)**: Mixing `MB 345.0` synthetic hydraulic oil with `DOT 4` (`MB 331.0`) glycol brake fluid destroys all clutch & HPS seals. Always inspect the reservoir cap stamp before topping up, and bleed HPS exclusively with special adapter `W949 589 00 91 00` + `W000 589 02 91`.
3. **Euro 5 AdBlue Crystallization on Main Switch Shutoff**: Isolating the military battery main switch immediately after key-off prevents the Denoxtronic pump from back-purging urea lines—wait `5–10 min` after ignition OFF (`SRC-06`).
4. **Post-Fording Contamination (`SRC-01`, `SRC-09`)**: Deep water crossings (`800–1,500 mm`) risk water ingress into transfer case, axle differentials, planetary hubs, drum brakes, and propshaft/kingpin grease cavities; check oils for milky emulsification and purge serviceable grease points immediately post-fording.
5. **Compressed Air & Spring Brake Safety**: Depressurize air tanks to `0 bar` before removing the air dryer cartridge (`TB 1374/13 x`); never disassemble spring-brake chambers without mechanically caging the power spring.

---

## 4. Index of Generated Research Deliverables (`/research/`)

1. `01_technical_research_report.md` — Comprehensive Technical Research Report *(this document)*
2. `02_component_inventory.json` & `.csv` — 20-Subsystem Component & Maintenance Inventory
3. `03_multilingual_terminology.json` & `.csv` — English / French / Arabic Technical Glossary
4. `04_lubrication_points.json` & `.csv` — Grease Points (`Graisseurs` / `Schmiernippel`) Database
5. `05_filter_catalogue.json` & `.csv` — Filter Catalogue (OEM, HIFI, MANN, Hengst, Mahle, Dimensions)
6. `06_fluids_and_lubricants.json` & `.csv` — Fluid Reservoirs, Plugs, MB BeVo Specs & Capacities
7. `07_preventive_maintenance_schedule.json` & `.csv` — Daily Checklists & Periodic Schedule
8. `08_technical_diagrams_and_images.json` & `.csv` — Official MB Figure Register (`Wxx.xx` / `Nxx.xx`)
9. `09_source_bibliography.json` & `.md` — Multilingual Source Bibliography (`SRC-01`–`SRC-12`)
10. `10_unresolved_technical_questions.json` & `.md` — Open `UNKNOWN` / `VARIANT-DEPENDENT` Gaps (`GAP-01`–`GAP-10`)
