import * as THREE from 'three';
import { ZETROS_DIMS } from '../ZetrosDimensions';
import type { ZetrosMaterialPalette } from '../materials';

function tag(
  obj: THREE.Object3D,
  componentId: string,
  opts?: { xray?: boolean; clippable?: boolean; cutawayRemove?: boolean }
) {
  obj.userData.componentId = componentId;
  if (opts?.xray) obj.userData.xrayShell = true;
  if (opts?.clippable) obj.userData.cutawayClippable = true;
  if (opts?.cutawayRemove) obj.userData.cutawayRemovePanel = true;
  if (obj instanceof THREE.Mesh) {
    obj.castShadow = true;
    obj.receiveShadow = true;
  }
  return obj;
}

export interface EnginePowertrainResult {
  engineGroup: THREE.Group;
  coolingGroup: THREE.Group;
  fuelGroup: THREE.Group;
  exhaustGroup: THREE.Group;
  transmissionGroup: THREE.Group;
  manualG131Group: THREE.Group;
  allison3000Group: THREE.Group;
  euro5ScrGroup: THREE.Group;
  transferCaseGroup: THREE.Group;
  drivelineGroup: THREE.Group;
}

function buildPropshaft(
  from: THREE.Vector3,
  to: THREE.Vector3,
  radius: number,
  mats: ZetrosMaterialPalette,
  componentId: string
): THREE.Group {
  const grp = new THREE.Group();
  grp.userData.componentId = componentId;

  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, Math.max(len - 0.16, 0.12), 14),
    mats.chassisSteel
  );
  grp.add(shaft);

  // Sliding spline telescoping sleeve + gaiter boot near mid-rear
  const splineBoot = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.48, radius * 1.48, Math.min(0.24, len * 0.28), 14),
    mats.bodyTrimDark
  );
  splineBoot.position.y = len * 0.15;
  grp.add(splineBoot);

  // Sculpted Universal Joint Yokes & cross spiders at both ends
  for (const endY of [-len / 2 + 0.05, len / 2 - 0.05]) {
    const yoke = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.65, radius * 1.65, 0.085, 12),
      mats.castIron
    );
    yoke.position.y = endY;
    grp.add(yoke);

    const spiderA = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, radius * 3.1, 8),
      mats.machinedMetal
    );
    spiderA.rotation.z = Math.PI / 2;
    spiderA.position.y = endY;
    grp.add(spiderA);
  }

  grp.position.copy(mid);
  grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return grp;
}

export function buildEngineAndPowertrain(mats: ZetrosMaterialPalette): EnginePowertrainResult {
  const { Z_AXLE_1, Z_AXLE_2, Z_AXLE_3 } = ZETROS_DIMS;

  // ==================== 1. OM 926 LA 7.2L INLINE-6 ENGINE ====================
  const engineGroup = new THREE.Group();
  engineGroup.name = 'assembly_engine';
  engineGroup.userData.assemblyId = 'engine';
  engineGroup.userData.componentId = 'ZET-02-OM926LA';

  // Crankcase / engine block
  const block = tag(new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.44, 1.06), mats.engineBlock), 'ZET-02-OM926LA');
  block.position.set(0, 1.30, 2.75);
  engineGroup.add(block);

  // Stepped deep-well oil sump (27.5-29 L)
  const sump = tag(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.94), mats.chassisSteel), 'ZET-02-OM926LA');
  sump.position.set(0, 0.98, 2.74);
  engineGroup.add(sump);

  // Cylinder head
  const cylHead = tag(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 1.04), mats.aluminum), 'ZET-02-OM926LA');
  cylHead.position.set(0, 1.60, 2.75);
  engineGroup.add(cylHead);

  // Illustrative internal rocker arms & 6 valve springs (exposed when Cutaway lifts valve cover!)
  for (let i = 0; i < 6; i++) {
    const cz = 2.34 + i * 0.165;
    const spring = tag(
      new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.09, 10), mats.copperBrass),
      'ZET-02-OM926LA'
    );
    spring.position.set(0.06, 1.72, cz);
    engineGroup.add(spring);

    const injector = tag(
      new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.11, 10), mats.machinedMetal),
      'ZET-02-OM926LA'
    );
    injector.position.set(-0.07, 1.72, cz);
    engineGroup.add(injector);
  }

  // Valve cover (removed in Cutaway to reveal valve gear!)
  const valveCover = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.14, 1.00), mats.valveCoverRedOrange),
    'ZET-02-OM926LA',
    { cutawayRemove: true, xray: true }
  );
  valveCover.position.set(0, 1.75, 2.75);
  engineGroup.add(valveCover);

  // 6 individual PLD unit injection pumps on left (+X) side of OM 926 LA block
  for (let i = 0; i < 6; i++) {
    const pld = tag(
      new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 10), mats.machinedMetal),
      'ZET-02-OM926LA'
    );
    pld.position.set(0.28, 1.48, 2.34 + i * 0.165);
    engineGroup.add(pld);
  }

  // Curved intake air crossover pipe
  const intakeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.38, 1.74, 2.52),
    new THREE.Vector3(-0.18, 1.88, 2.75),
    new THREE.Vector3(0.20, 1.82, 2.75),
  ]);
  engineGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(intakeCurve, 16, 0.055, 10, false), mats.aluminum), 'ZET-02-OM926LA')
  );

  // Exhaust manifold + Turbocharger snail on right (-X) side
  const exhManifold = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.96, 12), mats.castIron),
    'ZET-02-OM926LA'
  );
  exhManifold.rotation.x = Math.PI / 2;
  exhManifold.position.set(-0.29, 1.56, 2.75);
  engineGroup.add(exhManifold);

  const turboTurbine = tag(
    new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.048, 12, 20), mats.castIron),
    'ZET-02-OM926LA'
  );
  turboTurbine.rotation.y = Math.PI / 2;
  turboTurbine.position.set(-0.38, 1.56, 2.55);
  engineGroup.add(turboTurbine);

  const turboComp = tag(
    new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.048, 12, 20), mats.aluminum),
    'ZET-02-OM926LA'
  );
  turboComp.rotation.y = Math.PI / 2;
  turboComp.position.set(-0.38, 1.56, 2.70);
  engineGroup.add(turboComp);

  // Engine Oil Filter HU 945/2x housing (prominent orange cap) & Yellow Dipstick
  const oilFilterHousing = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.068, 0.24, 16), mats.oilFilterOrange),
    'ZET-02-OM926LA'
  );
  oilFilterHousing.position.set(-0.32, 1.38, 2.95);
  engineGroup.add(oilFilterHousing);

  const dipstick = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), mats.amberMarker),
    'ZET-02-OM926LA'
  );
  dipstick.position.set(0.28, 1.62, 3.12);
  engineGroup.add(dipstick);

  // Alternator, Starter Motor & Front Poly-V Belt / Pulleys
  const alternator = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.19, 14), mats.aluminum),
    'ZET-02-OM926LA'
  );
  alternator.rotation.x = Math.PI / 2;
  alternator.position.set(0.30, 1.48, 3.18);
  engineGroup.add(alternator);

  const starter = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.34, 14), mats.castIron),
    'ZET-02-OM926LA'
  );
  starter.rotation.x = Math.PI / 2;
  starter.position.set(0.30, 1.15, 2.28);
  engineGroup.add(starter);

  for (const [px, py, pr] of [
    [0, 1.24, 0.11],
    [0, 1.52, 0.08],
    [0.30, 1.48, 0.05],
  ] as Array<[number, number, number]>) {
    const pulley = tag(
      new THREE.Mesh(new THREE.CylinderGeometry(pr, pr, 0.045, 16), mats.chassisSteel),
      'ZET-02-OM926LA'
    );
    pulley.rotation.x = Math.PI / 2;
    pulley.position.set(px, py, 3.31);
    engineGroup.add(pulley);
  }

  // ==================== 2. COOLING SYSTEM (Radiator, Intercooler, Fan, Hoses, Tank) ====================
  const coolingGroup = new THREE.Group();
  coolingGroup.name = 'assembly_cooling-system';
  coolingGroup.userData.assemblyId = 'cooling-system';
  coolingGroup.userData.componentId = 'ZET-05-COOLING';

  const radCore = tag(new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.72, 0.11), mats.aluminum), 'ZET-05-COOLING');
  radCore.position.set(0, 1.46, 3.68);
  coolingGroup.add(radCore);

  const intercoolerCore = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.56, 0.08), mats.machinedMetal),
    'ZET-05-COOLING'
  );
  intercoolerCore.position.set(0, 1.44, 3.80);
  coolingGroup.add(intercoolerCore);

  // Fan shroud + 6-blade cooling fan
  const shroud = tag(
    new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.032, 10, 24), mats.bodyTrimDark),
    'ZET-05-COOLING'
  );
  shroud.position.set(0, 1.45, 3.55);
  coolingGroup.add(shroud);

  for (let b = 0; b < 6; b++) {
    const blade = tag(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.27, 0.015), mats.bodyTrimDark), 'ZET-05-COOLING');
    const a = (b * Math.PI) / 3;
    blade.position.set(Math.sin(a) * 0.15, 1.45 + Math.cos(a) * 0.15, 3.49);
    blade.rotation.z = -a;
    blade.rotation.y = 0.35;
    coolingGroup.add(blade);
  }

  // Coolant Expansion Tank + Curved Coolant Hoses
  const expTank = tag(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.30), mats.coolantBlue), 'ZET-05-COOLING');
  expTank.position.set(0.36, 1.76, 3.44);
  coolingGroup.add(expTank);

  const upperHose = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.14, 1.66, 3.22),
    new THREE.Vector3(0.24, 1.70, 3.45),
    new THREE.Vector3(0.30, 1.72, 3.66),
  ]);
  coolingGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(upperHose, 14, 0.032, 8, false), mats.fuelHoseDark), 'ZET-05-COOLING')
  );

  // ==================== 3. FUEL SYSTEM (300 L Tank, Lines, Dual Filters) ====================
  const fuelGroup = new THREE.Group();
  fuelGroup.name = 'assembly_fuel-system';
  fuelGroup.userData.assemblyId = 'fuel-system';
  fuelGroup.userData.componentId = 'ZET-03-FUEL-TANK';

  // 300 L Steel Fuel Tank on right (-X) chassis rail
  const tankBody = tag(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.50, 1.18), mats.chassisSteel), 'ZET-03-FUEL-TANK');
  tankBody.position.set(-0.74, 0.98, 0.12);
  fuelGroup.add(tankBody);

  // Tank mounting straps & filler cap
  for (const sz of [-0.28, 0.52]) {
    const strap = tag(new THREE.Mesh(new THREE.BoxGeometry(0.59, 0.53, 0.04), mats.machinedMetal), 'ZET-03-FUEL-TANK');
    strap.position.set(-0.74, 0.98, sz);
    fuelGroup.add(strap);
  }
  const fuelCap = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 12), mats.aluminum),
    'ZET-03-FUEL-TANK'
  );
  fuelCap.position.set(-0.88, 1.25, 0.45);
  fuelGroup.add(fuelCap);

  // Primary Fuel Water Separator (WK 1080/7x) on chassis rail ahead of tank
  const priSep = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.24, 14), mats.aluminum),
    'ZET-03-FUEL-TANK'
  );
  priSep.position.set(-0.56, 1.16, 0.96);
  fuelGroup.add(priSep);

  // Secondary Fine Fuel Filter (PU 1046/1x) mounted on engine left/upper zone
  const secFuel = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.19, 14), mats.bodyTrimDark),
    'ZET-03-FUEL-TANK'
  );
  secFuel.position.set(0.32, 1.56, 2.55);
  fuelGroup.add(secFuel);

  // Fuel Supply & Return Tubes
  const fuelLineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 1.18, 0.65),
    new THREE.Vector3(-0.56, 1.18, 0.96),
    new THREE.Vector3(-0.46, 1.26, 1.85),
    new THREE.Vector3(0.28, 1.52, 2.55),
  ]);
  fuelGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(fuelLineCurve, 22, 0.016, 8, false), mats.fuelHoseDark), 'ZET-03-FUEL-TANK')
  );

  // ==================== 4. EXHAUST SYSTEM & CONDITIONAL EURO 5 SCR / ADBLUE ====================
  const exhaustGroup = new THREE.Group();
  exhaustGroup.name = 'assembly_exhaust-system';
  exhaustGroup.userData.assemblyId = 'exhaust-system';
  exhaustGroup.userData.componentId = 'ZET-07-EXHAUST-SCR';

  const downpipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.42, 1.54, 2.48),
    new THREE.Vector3(-0.56, 1.14, 2.05),
    new THREE.Vector3(-0.62, 1.02, 1.65),
  ]);
  exhaustGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(downpipeCurve, 18, 0.052, 12, false), mats.machinedMetal), 'ZET-07-EXHAUST-SCR')
  );

  const mufflerBox = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.68), mats.aluminum),
    'ZET-07-EXHAUST-SCR'
  );
  mufflerBox.position.set(-0.68, 1.02, 1.18);
  exhaustGroup.add(mufflerBox);

  const tailpipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.68, 0.96, 0.85),
    new THREE.Vector3(-0.56, 0.90, 0.62),
    new THREE.Vector3(-0.88, 0.86, 0.55),
  ]);
  exhaustGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(tailpipeCurve, 14, 0.048, 10, false), mats.machinedMetal), 'ZET-07-EXHAUST-SCR')
  );

  // Euro 5 Conditional SCR / AdBlue hardware group (toggled strictly by emissionVariant === 'euro5')
  const euro5ScrGroup = new THREE.Group();
  euro5ScrGroup.name = 'euro5_scr_adblue';
  euro5ScrGroup.userData.componentId = 'ZET-07-EXHAUST-SCR';

  const scrTank = tag(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.40, 0.36), mats.adblueBlue), 'ZET-07-EXHAUST-SCR');
  scrTank.position.set(-0.78, 1.04, 1.68);
  euro5ScrGroup.add(scrTank);

  const adblueCap = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), mats.machinedMetal),
    'ZET-07-EXHAUST-SCR'
  );
  adblueCap.position.set(-0.82, 1.25, 1.72);
  euro5ScrGroup.add(adblueCap);

  const scrChamber = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.56, 16), mats.copperBrass),
    'ZET-07-EXHAUST-SCR'
  );
  scrChamber.rotation.x = Math.PI / 2;
  scrChamber.position.set(-0.68, 1.26, 1.18);
  euro5ScrGroup.add(scrChamber);

  exhaustGroup.add(euro5ScrGroup);

  // ==================== 5. TRANSMISSION (Exclusive G 131-9 vs Allison 3000 SP) ====================
  const transmissionGroup = new THREE.Group();
  transmissionGroup.name = 'assembly_transmission';
  transmissionGroup.userData.assemblyId = 'transmission';
  transmissionGroup.userData.componentId = 'ZET-08-G131-CLUTCH';

  // Variant A: Standard G 131-9 9-Speed Manual + 395 mm Clutch Bellhousing
  const manualG131Group = new THREE.Group();
  manualG131Group.name = 'variant_g131_9';
  manualG131Group.userData.componentId = 'ZET-08-G131-CLUTCH';

  const bellhousing = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.29, 0.34, 18), mats.castIron),
    'ZET-08-G131-CLUTCH',
    { xray: true }
  );
  bellhousing.rotation.x = Math.PI / 2;
  bellhousing.position.set(0, 1.14, 2.02);
  manualG131Group.add(bellhousing);

  const g131Case = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.40, 0.68), mats.aluminum),
    'ZET-08-G131-CLUTCH',
    { xray: true }
  );
  g131Case.position.set(0, 1.10, 1.54);
  manualG131Group.add(g131Case);

  const hpsServo = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.24, 12), mats.machinedMetal),
    'ZET-08-G131-CLUTCH'
  );
  hpsServo.rotation.x = Math.PI / 2;
  hpsServo.position.set(0.22, 1.24, 1.52);
  manualG131Group.add(hpsServo);
  transmissionGroup.add(manualG131Group);

  // Variant B: Optional Allison 3000 SP Automatic (distinct cylindrical planetary case & cooler pan)
  const allison3000Group = new THREE.Group();
  allison3000Group.name = 'variant_allison_3000';
  allison3000Group.userData.componentId = 'ZET-08-G131-CLUTCH';

  const tcBell = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.36, 18), mats.castIron),
    'ZET-08-G131-CLUTCH'
  );
  tcBell.rotation.x = Math.PI / 2;
  tcBell.position.set(0, 1.13, 1.98);
  allison3000Group.add(tcBell);

  const allisonDrum = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.20, 0.72, 18), mats.copperBrass),
    'ZET-08-G131-CLUTCH'
  );
  allisonDrum.rotation.x = Math.PI / 2;
  allisonDrum.position.set(0, 1.11, 1.48);
  allison3000Group.add(allisonDrum);

  const allisonPan = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.56), mats.chassisSteel),
    'ZET-08-G131-CLUTCH'
  );
  allisonPan.position.set(0, 0.90, 1.50);
  allison3000Group.add(allisonPan);
  transmissionGroup.add(allison3000Group);

  // ==================== 6. VG 1700-3W 3-SHAFT DROP TRANSFER CASE ====================
  const transferCaseGroup = new THREE.Group();
  transferCaseGroup.name = 'assembly_transfer-case';
  transferCaseGroup.userData.assemblyId = 'transfer-case';
  transferCaseGroup.userData.componentId = 'ZET-09-VG1700';

  const vgMainCase = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.44), mats.castIron),
    'ZET-09-VG1700',
    { xray: true }
  );
  vgMainCase.position.set(0, 0.88, 0.16);
  transferCaseGroup.add(vgMainCase);

  const vgLowerDrop = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.38, 16), mats.castIron),
    'ZET-09-VG1700'
  );
  vgLowerDrop.rotation.x = Math.PI / 2;
  vgLowerDrop.position.set(-0.08, 0.72, 0.16);
  transferCaseGroup.add(vgLowerDrop);

  const rangeActuator = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 12), mats.aluminum),
    'ZET-09-VG1700'
  );
  rangeActuator.position.set(0.24, 1.02, 0.16);
  rangeActuator.rotation.z = Math.PI / 2;
  transferCaseGroup.add(rangeActuator);

  // ==================== 7. 6x6 PROPELLER SHAFTS 1-4 (0 Carrier Bearings) ====================
  const drivelineGroup = new THREE.Group();
  drivelineGroup.name = 'assembly_driveline';
  drivelineGroup.userData.assemblyId = 'driveline';
  drivelineGroup.userData.componentId = 'ZET-PS-DRIVELINE';

  // Shaft 1: Gearbox -> VG 1700-3W
  drivelineGroup.add(
    buildPropshaft(new THREE.Vector3(0, 1.08, 1.20), new THREE.Vector3(0, 0.96, 0.38), 0.048, mats, 'ZET-PS-DRIVELINE')
  );
  // Shaft 2: VG 1700-3W front lower drop -> AL7 front axle pinion
  drivelineGroup.add(
    buildPropshaft(new THREE.Vector3(-0.08, 0.72, 0.35), new THREE.Vector3(-0.10, 0.66, Z_AXLE_1 - 0.18), 0.044, mats, 'ZET-PS-DRIVELINE')
  );
  // Shaft 3: VG 1700-3W rear output -> HD7 rear axle 1 input (0 carrier bearings)
  drivelineGroup.add(
    buildPropshaft(new THREE.Vector3(0, 0.78, -0.06), new THREE.Vector3(0, 0.74, Z_AXLE_2 + 0.22), 0.050, mats, 'ZET-PS-DRIVELINE')
  );
  // Shaft 4: HD7 upper through-drive -> HL7 rear axle 2 (6x6 specific)
  drivelineGroup.add(
    buildPropshaft(new THREE.Vector3(0, 0.84, Z_AXLE_2 - 0.20), new THREE.Vector3(0, 0.74, Z_AXLE_3 + 0.20), 0.048, mats, 'ZET-PS-DRIVELINE')
  );

  return {
    engineGroup,
    coolingGroup,
    fuelGroup,
    exhaustGroup,
    transmissionGroup,
    manualG131Group,
    allison3000Group,
    euro5ScrGroup,
    transferCaseGroup,
    drivelineGroup,
  };
}
