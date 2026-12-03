# Missing 3D Assets & Unresolved Technical Dependencies

**Vehicle Target:** 2013 Mercedes-Benz Zetros 2733A 6×6 (Model Series 949 / BM `949.066`)  
**Phase:** Phase 2 Foundation Audit

---

## 1. Available vs. Missing 3D Assets

### Currently Available in Workspace
- `/public/assets/aistudio/` contains **3 reference PDF manuals** only (`ABR_truck_gesamt_01122012_en_20121201.pdf`, `Mercedes-Benz New Zetros Trucks Intro into Service Manual PDF.pdf`, `76b8d6.pdf`).
- **Zero `.glb`, `.gltf`, `.obj`, `.fbx`, `.stl`, or PBR texture files** exist in the project repository.

### Missing 3D Mesh Assemblies Needed for Production Visual Fidelity
All 3D geometry in Phase 2 is rendered as proportional `1:1` metric procedural blockout assemblies (`BLOCKOUT` tag in inspector). Full photorealistic CAD/GLB fidelity requires sourcing or authoring:

1. **`cab_and_hood.glb`**
   - Bonneted Zetros steel cab exterior, detailed Atego/Axor dashboard (`INS P2` / `FIS` cluster, rotary diff-lock selector), `W91.00-1263-00` 3-seat layout, HVAC cowl & `CU 3855` pollen filter housing, windshield wiper assembly, right A-pillar air snorkel, and forward-tilting walkable composite hood with integrated latches/stays.
2. **`powertrain.glb`**
   - Detailed `OM 926 LA` inline-6 block (`7.2 L`), turbocharger, 6× PLD unit pumps & high-pressure lines, `A6 MR` ECU, `HU 945/2x` oil filter module, `PU 1046/1x` secondary fuel filter housing, radiator/intercooler core & visco fan, `G 131-9` ribbed housing + HPS shift actuator, `VG 1700-3W` 3-shaft transfer case, 4 articulated DIN propshafts (`Shafts 1–4`), and Euro 5 BlueTec SCR box + AdBlue tank/pump.
3. **`axles_suspension_wheels.glb`**
   - `AL7/56 DS-9` front axle with detailed steering knuckles, upper/lower kingpin caps, `LS 8 BK` steering gear, pitman arm, drag link, tie rod; `HD7/56 DS-13` through-drive axle & `HL7/56 DS-13` rear axle; 6× `410 mm` brake drums, S-cam tubes, automatic slack adjusters, spring-brake chambers; parabolic leaf spring packs & shocks; `14.00 R20 XZL` treaded tires on 10-stud `10.00 V20` multi-piece rims + planetary hub reduction covers (`OIL LEVEL` horizontal markings).
4. **`chassis_and_frame.glb`**
   - Stamped `S 500 MC` C-channel rails with factory hole patterns & rivets, `300 L` fuel tank & `WK 1080/7x` primary water separator bowl, left-rail `24 V` battery carrier + `X127` NATO jump-start + military main switch, `TB 1374/13x` air dryer (or `B 62` dual-chamber), left-rail spare wheel carrier & hand winch, rear `Ringfeder 4040 / Rockinger RO 400` hitch, and hinged underride bar.
5. **`cargo_platform.glb`**
   - `6,200 × 2,450 × 500 mm` dropside platform, detailed `CR4` disc-spring brackets (`N60.00-2247-00`, `20×` disc springs `h = 34.5 mm`), dropside hinges, tie-down rings, and subframe crossbearers.

---

## 2. Unresolved VIN-Dependent Technical Dependencies (From Phase 1 Research)

Until the target truck's exact **VIN Data Card**, **WIS `AP00.20-W-0020H`**, and **Mercedes-Benz EPC** outputs are supplied, the following parameters remain explicitly marked `VARIANT-DEPENDENT` or `UNCONFIRMED`:

1. **Emission Variant (`926.935` Euro 3 vs `926.947` Euro 5)**
   - Determines presence of BlueTec SCR muffler, right-side AdBlue tank (`25–40 L`), and `U 620/2 y KIT` urea filter, plus engine injection pressure (`1,800 bar` vs `2,200 bar`) and low-sulfur diesel restriction.
2. **Exact Category B Grease Nipple Configuration (0–32 Conditional Points)**
   - Confirm via VIN/chassis photo whether propshafts (`Shafts 1–4`), sliding splines, brake S-cam outer spider bushings, automatic slack adjusters, steering linkage ends, and rear Ringfeder hitch are serviceable (`DIN 71412` nipples) or sealed-for-life (`wartungsfrei`) to verify the driver's reported `26–27` nipple count.
3. **Clutch / HPS Hydraulic Fluid (`MB 345.0` vs `MB 331.0 / DOT 4`)**
   - Physical inspection of the hydraulic reservoir cap marking is mandatory before topping up.
4. **Exact Capacities & Service Intervals**
   - Exact rear axle differential (`HD7` / `HL7`) and rear planetary hub oil capacities for `BM 949.066` (currently documented via verified generic ranges).
   - Total cooling system capacity including cab heater (`~25+ L` estimate vs `12.5 L` base engine).
   - Exact wheel-lug torque, spring U-bolt torque, and fixed Telligent maintenance distance/hour thresholds.
5. **Optional Bodybuilder Equipment**
   - Verify whether `SA G97` (`100 kN` front winch), `NH2` gearbox PTO, `B 62` dual-chamber air dryer, or `GC8/GC9` Allison `3000 SP` automatic transmission are installed on the specific vehicle.
