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

export interface CabinBuildResult {
  cabinGroup: THREE.Group;
  interiorGroup: THREE.Group;
  hoodPivotGroup: THREE.Group;
}

export function buildCabinAndInterior(mats: ZetrosMaterialPalette): CabinBuildResult {
  const { CAB_Z_FRONT, CAB_Z_REAR, CAB_WIDTH, CAB_ROOF_Y, HOOD_PIVOT_Y, HOOD_PIVOT_Z, Z_FRONT_BUMPER } =
    ZETROS_DIMS;

  const cabinGroup = new THREE.Group();
  cabinGroup.name = 'assembly_cabin';
  cabinGroup.userData.assemblyId = 'cabin';
  cabinGroup.userData.componentId = 'ZET-18-CAB-EXT';

  const interiorGroup = new THREE.Group();
  interiorGroup.name = 'assembly_cabin-interior';
  interiorGroup.userData.assemblyId = 'cabin-interior';
  interiorGroup.userData.componentId = 'ZET-18-CAB-INT';

  // ==================== 1. CAB MAIN SHELL (Profiled ExtrudeGeometry + Cutaway) ====================
  const cabLen = CAB_Z_FRONT - CAB_Z_REAR; // 1.43 m
  const cabFloorY = 1.40;
  const cabShape = new THREE.Shape();
  // Side profile in YZ (shape X = Z forward, shape Y = Y up)
  cabShape.moveTo(CAB_Z_REAR, cabFloorY);
  cabShape.lineTo(CAB_Z_FRONT, cabFloorY);
  cabShape.lineTo(CAB_Z_FRONT, 2.08);
  cabShape.lineTo(CAB_Z_FRONT - 0.30, CAB_ROOF_Y - 0.04); // Raked windshield slope
  cabShape.quadraticCurveTo(CAB_Z_FRONT - 0.34, CAB_ROOF_Y, CAB_Z_FRONT - 0.44, CAB_ROOF_Y);
  cabShape.lineTo(CAB_Z_REAR + 0.08, CAB_ROOF_Y);
  cabShape.quadraticCurveTo(CAB_Z_REAR, CAB_ROOF_Y, CAB_Z_REAR, CAB_ROOF_Y - 0.08);
  cabShape.closePath();

  const cabGeo = new THREE.ExtrudeGeometry(cabShape, {
    depth: CAB_WIDTH - 0.04,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  // ExtrudeGeometry extrudes along +Z, so rotate Y -90 deg so shape X->+Z, shape Y->+Y, extrude Z->-X
  cabGeo.rotateY(-Math.PI / 2);
  cabGeo.translate((CAB_WIDTH - 0.04) / 2, 0, 0);

  const cabShell = tag(new THREE.Mesh(cabGeo, mats.bodyPaint), 'ZET-18-CAB-EXT', {
    xray: true,
    clippable: true,
  });
  cabinGroup.add(cabShell);

  // Roof vent hatch + twin roof beacon brackets
  const roofHatch = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.045, 0.56), mats.bodyTrimDark),
    'ZET-18-CAB-EXT',
    { xray: true, clippable: true }
  );
  roofHatch.position.set(0, CAB_ROOF_Y + 0.035, 1.56);
  cabinGroup.add(roofHatch);

  // Windshield (recessed sloped glass + black rubber gasket)
  const windshieldGeo = new THREE.BoxGeometry(CAB_WIDTH - 0.24, 0.66, 0.035);
  const windshield = tag(new THREE.Mesh(windshieldGeo, mats.cabGlass), 'ZET-18-CAB-EXT', {
    clippable: true,
  });
  windshield.position.set(0, 2.43, CAB_Z_FRONT - 0.14);
  windshield.rotation.x = -THREE.MathUtils.degToRad(21);
  cabinGroup.add(windshield);

  // Windshield wipers (2 arms + blades)
  for (const wx of [-0.42, 0.36]) {
    const wiperArm = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.44, 0.018), mats.bodyTrimDark),
      'ZET-18-CAB-EXT'
    );
    wiperArm.position.set(wx, 2.26, CAB_Z_FRONT - 0.04);
    wiperArm.rotation.set(-THREE.MathUtils.degToRad(21), 0, 0.34);
    cabinGroup.add(wiperArm);
  }

  // Doors, handles & side windows (Left & Right)
  for (const side of [-1, 1] as const) {
    const doorX = side * (CAB_WIDTH / 2 + 0.008);
    const doorPanel = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.92, 0.98), mats.bodyPaint),
      'ZET-18-CAB-EXT',
      { xray: true, cutawayRemove: side < 0 }
    );
    doorPanel.position.set(doorX, 1.92, 1.72);
    cabinGroup.add(doorPanel);

    const doorWin = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.48, 0.78), mats.cabGlass),
      'ZET-18-CAB-EXT',
      { cutawayRemove: side < 0 }
    );
    doorWin.position.set(side * (CAB_WIDTH / 2 + 0.004), 2.42, 1.68);
    cabinGroup.add(doorWin);

    const handle = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.042, 0.15), mats.bodyTrimDark),
      'ZET-18-CAB-EXT',
      { cutawayRemove: side < 0 }
    );
    handle.position.set(side * (CAB_WIDTH / 2 + 0.028), 1.88, 1.38);
    cabinGroup.add(handle);

    // West Coast tubular mirror brackets & large split mirror housings
    const mirrorPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * (CAB_WIDTH / 2), 2.66, 2.02),
      new THREE.Vector3(side * (CAB_WIDTH / 2 + 0.24), 2.68, 2.10),
      new THREE.Vector3(side * (CAB_WIDTH / 2 + 0.24), 2.12, 2.10),
      new THREE.Vector3(side * (CAB_WIDTH / 2), 2.08, 2.06),
    ]);
    const armGeo = new THREE.TubeGeometry(mirrorPath, 16, 0.016, 8, false);
    cabinGroup.add(tag(new THREE.Mesh(armGeo, mats.bodyTrimDark), 'ZET-18-CAB-EXT'));

    const mirrorHousing = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.18), mats.bodyTrimDark),
      'ZET-18-CAB-EXT'
    );
    mirrorHousing.position.set(side * (CAB_WIDTH / 2 + 0.26), 2.40, 2.12);
    cabinGroup.add(mirrorHousing);

    // Cab access steps & grab handles
    const stepFrame = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.46, 0.54), mats.chassisSteel),
      'ZET-18-CAB-EXT'
    );
    stepFrame.position.set(side * (CAB_WIDTH / 2 - 0.08), 1.12, 1.56);
    cabinGroup.add(stepFrame);

    for (const sy of [0.96, 1.18]) {
      const tread = tag(
        new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.032, 0.46), mats.aluminum),
        'ZET-18-CAB-EXT'
      );
      tread.position.set(side * (CAB_WIDTH / 2 - 0.05), sy, 1.56);
      cabinGroup.add(tread);
    }

    const grabRail = tag(
      new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.56, 8), mats.bodyTrimDark),
      'ZET-18-CAB-EXT'
    );
    grabRail.position.set(side * (CAB_WIDTH / 2 + 0.02), 1.98, 1.20);
    cabinGroup.add(grabRail);
  }

  // Rear cab windows (2 rectangular glazed panels)
  for (const rx of [-0.52, 0.52]) {
    const rWin = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.36, 0.025), mats.cabGlass),
      'ZET-18-CAB-EXT'
    );
    rWin.position.set(rx, 2.40, CAB_Z_REAR - 0.015);
    cabinGroup.add(rWin);
  }

  // ==================== 2. RIGHT A-PILLAR RAISED AIR SNORKEL & DUAL AIR CLEANER ====================
  const snorkelCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.88, 1.84, 2.45),
    new THREE.Vector3(-1.21, 1.90, 2.25),
    new THREE.Vector3(-1.22, 2.38, 2.04),
    new THREE.Vector3(-1.19, 2.86, 1.96),
  ]);
  cabinGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(snorkelCurve, 20, 0.075, 12, false), mats.bodyTrimDark), 'ZET-18-CAB-EXT')
  );

  // Cyclonic intake mushroom cap
  const snorkelCap = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.125, 0.16, 16), mats.bodyTrimDark),
    'ZET-18-CAB-EXT'
  );
  snorkelCap.position.set(-1.19, 2.94, 1.96);
  cabinGroup.add(snorkelCap);

  // Under-hood dual dry air cleaner drum (SA 14453 + SA 14473)
  const airDrum = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.54, 18), mats.bodyTrimDark),
    'ZET-18-CAB-EXT'
  );
  airDrum.rotation.z = Math.PI / 2;
  airDrum.position.set(-0.78, 1.82, 2.48);
  cabinGroup.add(airDrum);

  // ==================== 3. FORWARD-TILTING WALKABLE ENGINE HOOD ====================
  const hoodPivotGroup = new THREE.Group();
  hoodPivotGroup.name = 'hood_pivot_group';
  hoodPivotGroup.position.set(0, HOOD_PIVOT_Y, HOOD_PIVOT_Z);
  hoodPivotGroup.userData.componentId = 'ZET-18-HOOD';

  const hoodLen = CAB_Z_FRONT - HOOD_PIVOT_Z; // negative (-1.67 m toward rear cowl)
  const hoodShape = new THREE.Shape();
  // Shape local to pivot (z_local = Z - HOOD_PIVOT_Z, y_local = Y - HOOD_PIVOT_Y)
  hoodShape.moveTo(0, 0.04);
  hoodShape.lineTo(0, 0.66); // Nose grille height
  hoodShape.quadraticCurveTo(-0.08, 0.78, -0.22, 0.80); // Zetros signature rounded nose edge
  hoodShape.lineTo(hoodLen + 0.04, 0.86); // Rising slightly to windshield cowl
  hoodShape.lineTo(hoodLen + 0.04, 0.06);
  hoodShape.lineTo(-0.32, 0.06);
  hoodShape.closePath();

  const hoodGeo = new THREE.ExtrudeGeometry(hoodShape, {
    depth: 1.56,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  hoodGeo.rotateY(-Math.PI / 2);
  hoodGeo.translate(1.56 / 2, 0, 0);

  const hoodCrown = tag(new THREE.Mesh(hoodGeo, mats.bodyPaint), 'ZET-18-CAB-EXT', {
    xray: true,
    clippable: true,
  });
  hoodPivotGroup.add(hoodCrown);

  // Hood side flared fenders / wheel arches
  for (const side of [-1, 1] as const) {
    const fenderShape = new THREE.Shape();
    fenderShape.moveTo(-0.18, -0.05);
    fenderShape.lineTo(-0.18, 0.42);
    fenderShape.lineTo(-0.56, 0.46);
    fenderShape.lineTo(hoodLen + 0.06, 0.48);
    fenderShape.lineTo(hoodLen + 0.06, 0.08);
    fenderShape.quadraticCurveTo(-1.42, 0.14, -1.05, -0.04); // Wheel arch cutout around front axle
    fenderShape.closePath();

    const fenderGeo = new THREE.ExtrudeGeometry(fenderShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    fenderGeo.rotateY(-Math.PI / 2);
    fenderGeo.translate(side > 0 ? 1.18 : -0.76, 0, 0);

    const fender = tag(new THREE.Mesh(fenderGeo, mats.bodyPaint), 'ZET-18-CAB-EXT', {
      xray: true,
      cutawayRemove: side < 0,
    });
    hoodPivotGroup.add(fender);

    // Side louver vents on hood apron
    const ventPlate = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.44), mats.bodyTrimDark),
      'ZET-18-CAB-EXT',
      { cutawayRemove: side < 0 }
    );
    ventPlate.position.set(side * 0.80, 0.56, -1.02);
    hoodPivotGroup.add(ventPlate);
  }

  // Front Zetros 3-slat radiator grille + Mercedes-Benz emblem star
  const grilleRecess = tag(
    new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.52, 0.04), mats.bodyTrimDark),
    'ZET-18-CAB-EXT'
  );
  grilleRecess.position.set(0, 0.38, 0.02);
  hoodPivotGroup.add(grilleRecess);

  for (const gy of [0.24, 0.38, 0.52]) {
    const slat = tag(
      new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.04, 0.055), mats.aluminum),
      'ZET-18-CAB-EXT'
    );
    slat.position.set(0, gy, 0.032);
    hoodPivotGroup.add(slat);
  }

  // Mercedes-Benz 3-pointed star emblem representation
  const starGroup = new THREE.Group();
  starGroup.position.set(0, 0.38, 0.068);
  starGroup.userData.componentId = 'ZET-18-CAB-EXT';
  const starRing = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.016, 10, 28), mats.machinedMetal);
  starGroup.add(starRing);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.015), mats.machinedMetal);
    const angle = (i * Math.PI * 2) / 3;
    spoke.position.set(Math.sin(angle) * 0.055, Math.cos(angle) * 0.055, 0);
    spoke.rotation.z = -angle;
    starGroup.add(spoke);
  }
  hoodPivotGroup.add(starGroup);

  // Hood walkable anti-slip plates on hood crown
  for (const px of [-0.42, 0.42]) {
    const walkPad = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.018, 0.85), mats.bodyTrimDark),
      'ZET-18-CAB-EXT',
      { xray: true }
    );
    walkPad.position.set(px, 0.835, -0.78);
    hoodPivotGroup.add(walkPad);
  }

  cabinGroup.add(hoodPivotGroup);

  // ==================== 4. FRONT STEEL BUMPER, HEADLIGHTS, INDICATORS & STEPS ====================
  const bumper = tag(
    new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.34, 0.24), mats.chassisSteel),
    'ZET-18-CAB-EXT'
  );
  bumper.position.set(0, 1.15, Z_FRONT_BUMPER - 0.10);
  cabinGroup.add(bumper);

  // Angled corner end-caps on front bumper
  for (const side of [-1, 1] as const) {
    const wing = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.38), mats.chassisSteel),
      'ZET-18-CAB-EXT'
    );
    wing.position.set(side * 1.15, 1.15, Z_FRONT_BUMPER - 0.24);
    wing.rotation.y = side * -0.32;
    cabinGroup.add(wing);

    // Headlight lens + amber indicator
    const headlamp = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.05), mats.headlightGlass),
      'ZET-18-CAB-EXT'
    );
    headlamp.position.set(side * 0.86, 1.16, Z_FRONT_BUMPER + 0.01);
    cabinGroup.add(headlamp);

    const indicator = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.05), mats.amberMarker),
      'ZET-18-CAB-EXT'
    );
    indicator.position.set(side * 1.07, 1.16, Z_FRONT_BUMPER + 0.01);
    cabinGroup.add(indicator);

    // Climbing step aid + bumper tow eye
    const climbStep = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.16), mats.aluminum),
      'ZET-18-CAB-EXT'
    );
    climbStep.position.set(side * 0.44, 0.94, Z_FRONT_BUMPER - 0.04);
    cabinGroup.add(climbStep);
  }

  // ==================== 5. CABIN INTERIOR (Seats, Dash, Wheel, Cluster, Pedals) ====================
  // Interior floor mat
  const intFloor = tag(
    new THREE.Mesh(new THREE.BoxGeometry(CAB_WIDTH - 0.18, 0.04, cabLen - 0.16), mats.interiorDash),
    'ZET-18-CAB-INT'
  );
  intFloor.position.set(0, 1.44, (CAB_Z_FRONT + CAB_Z_REAR) / 2);
  interiorGroup.add(intFloor);

  // Contoured dashboard & center console
  const dashBase = tag(
    new THREE.Mesh(new THREE.BoxGeometry(CAB_WIDTH - 0.24, 0.48, 0.46), mats.interiorDash),
    'ZET-18-CAB-INT'
  );
  dashBase.position.set(0, 1.78, CAB_Z_FRONT - 0.34);
  interiorGroup.add(dashBase);

  // INS / FIS instrument cluster hood & dial gauges on LHD (+X) side
  const binnacle = tag(
    new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.22), mats.bodyTrimDark),
    'ZET-18-CAB-INT'
  );
  binnacle.position.set(0.56, 2.04, CAB_Z_FRONT - 0.36);
  interiorGroup.add(binnacle);

  for (const gx of [0.42, 0.56, 0.70]) {
    const dial = tag(
      new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16), mats.headlightGlass),
      'ZET-18-CAB-INT'
    );
    dial.rotation.x = Math.PI / 2;
    dial.position.set(gx, 2.04, CAB_Z_FRONT - 0.48);
    interiorGroup.add(dial);
  }

  // Steering column + 4-spoke steering wheel (+X LHD driver)
  const colShaft = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.56, 12), mats.chassisSteel),
    'ZET-18-CAB-INT'
  );
  colShaft.rotation.x = THREE.MathUtils.degToRad(48);
  colShaft.position.set(0.56, 1.92, CAB_Z_FRONT - 0.46);
  interiorGroup.add(colShaft);

  const steerWheel = new THREE.Group();
  steerWheel.position.set(0.56, 2.08, CAB_Z_FRONT - 0.64);
  steerWheel.rotation.x = THREE.MathUtils.degToRad(48);
  steerWheel.userData.componentId = 'ZET-18-CAB-INT';
  steerWheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 10, 28), mats.bodyTrimDark));
  for (let a = 0; a < 4; a++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.21, 0.018), mats.bodyTrimDark);
    const rad = (a * Math.PI) / 2 + Math.PI / 4;
    spoke.position.set(Math.sin(rad) * 0.1, Math.cos(rad) * 0.1, 0);
    spoke.rotation.z = -rad;
    steerWheel.add(spoke);
  }
  interiorGroup.add(steerWheel);

  // Driver & Passenger heavy-duty air-suspension seats
  for (const sx of [0.56, -0.56]) {
    const seatGroup = new THREE.Group();
    seatGroup.position.set(sx, 1.46, 1.32);
    seatGroup.userData.componentId = 'ZET-18-CAB-INT';

    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.42), mats.chassisSteel);
    pedestal.position.y = 0.12;
    seatGroup.add(pedestal);

    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.11, 0.50), mats.interiorSeat);
    cushion.position.set(0, 0.29, 0.04);
    seatGroup.add(cushion);

    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.66, 0.12), mats.interiorSeat);
    backrest.position.set(0, 0.64, -0.18);
    backrest.rotation.x = -0.12;
    seatGroup.add(backrest);

    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.10), mats.interiorSeat);
    headrest.position.set(0, 1.05, -0.23);
    seatGroup.add(headrest);

    interiorGroup.add(seatGroup);
  }

  // Pedals (clutch, brake, accelerator) + gearshift / diff-lock console
  for (const px of [0.68, 0.56, 0.44]) {
    const pedal = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.03), mats.aluminum),
      'ZET-18-CAB-INT'
    );
    pedal.position.set(px, 1.62, CAB_Z_FRONT - 0.36);
    pedal.rotation.x = -0.45;
    interiorGroup.add(pedal);
  }

  const shifter = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.44, 10), mats.chassisSteel),
    'ZET-18-CAB-INT'
  );
  shifter.position.set(0.14, 1.72, 1.56);
  shifter.rotation.x = 0.16;
  interiorGroup.add(shifter);

  const shiftKnob = tag(
    new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), mats.bodyTrimDark),
    'ZET-18-CAB-INT'
  );
  shiftKnob.position.set(0.14, 1.94, 1.60);
  interiorGroup.add(shiftKnob);

  return { cabinGroup, interiorGroup, hoodPivotGroup };
}
