import * as THREE from 'three';
import { ZETROS_DIMS } from '../ZetrosDimensions';
import type { ZetrosMaterialPalette } from '../materials';

function tagComponent(
  obj: THREE.Object3D,
  componentId: string,
  explodeVector?: [number, number, number]
): void {
  obj.userData.componentId = componentId;
  obj.userData.isBlockout = true;
  if (explodeVector) {
    obj.userData.explodeVector = explodeVector;
  }
}

function markCutawayShell(obj: THREE.Object3D): void {
  obj.traverse((node) => {
    if (node instanceof THREE.Mesh) {
      node.userData.cutawayShell = true;
    }
  });
}

export interface CabAndHoodRefs {
  root: THREE.Group;
  hoodPivotGroup: THREE.Group;
}

export function buildCabAndHoodAssembly(mats: ZetrosMaterialPalette): CabAndHoodRefs {
  const root = new THREE.Group();
  root.name = 'cab_and_hood';

  // 1. Fixed 3-point mounted Cab (ZET-18-CAB-DASH)
  const cabGroup = new THREE.Group();
  tagComponent(cabGroup, 'ZET-18-CAB-DASH', [0, 1.45, -0.15]);
  root.add(cabGroup);

  const cabZCenter = (ZETROS_DIMS.CAB_Z_FRONT + ZETROS_DIMS.CAB_Z_REAR) * 0.5; // 1.635 m
  const cabLen = ZETROS_DIMS.CAB_Z_FRONT - ZETROS_DIMS.CAB_Z_REAR; // 1.43 m

  // Cab floor & interior seats / INS dashboard (stays solid in X-ray mode!)
  const cabFloor = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.1, cabLen), mats.chassisSteel);
  cabFloor.position.set(0, 1.32, cabZCenter);
  cabFloor.castShadow = true;
  cabGroup.add(cabFloor);

  // 3 individual Zetros seats (W91.00-1263-00)
  for (const xSeat of [0.68, 0.0, -0.68]) {
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.44), mats.bodyTrimDark);
    seatBase.position.set(xSeat, 1.56, cabZCenter - 0.15);
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.64, 0.12), mats.bodyTrimDark);
    seatBack.position.set(xSeat, 1.92, cabZCenter - 0.34);
    cabGroup.add(seatBase, seatBack);
  }

  // INS (P2) Dashboard & LHD Steering Column (+X left side)
  const dash = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.34, 0.36), mats.bodyTrimDark);
  dash.position.set(0, 1.78, ZETROS_DIMS.CAB_Z_FRONT - 0.24);
  const steerWheel = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.025, 10, 24), mats.bodyTrimDark);
  steerWheel.position.set(0.68, 2.02, ZETROS_DIMS.CAB_Z_FRONT - 0.46);
  steerWheel.rotation.x = Math.PI * 0.28;
  const steerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.46, 12), mats.castIron);
  steerCol.position.set(0.68, 1.82, ZETROS_DIMS.CAB_Z_FRONT - 0.32);
  steerCol.rotation.x = Math.PI * 0.28;
  cabGroup.add(dash, steerWheel, steerCol);

  // Exterior Cab Shell (marked cutawayShell = true so X-Ray exposes interior + drivetrain)
  const cabShell = new THREE.Group();

  // Lower cab firewall + rear wall + roof
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.72, cabLen), mats.bodyPaint);
  lowerBody.position.set(0, 1.72, cabZCenter);
  lowerBody.castShadow = true;

  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.88, 0.12), mats.bodyPaint);
  rearWall.position.set(0, 2.42, ZETROS_DIMS.CAB_Z_REAR + 0.06);
  rearWall.castShadow = true;

  const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.11, cabLen - 0.18), mats.bodyPaint);
  cabRoof.position.set(0, ZETROS_DIMS.CAB_ROOF_Y - 0.055, cabZCenter - 0.08);
  cabRoof.castShadow = true;

  // A-pillars & B-pillars
  for (const side of [-1, 1]) {
    const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.82, 0.11), mats.bodyPaint);
    aPillar.position.set(side * 1.12, 2.42, ZETROS_DIMS.CAB_Z_FRONT - 0.12);
    aPillar.rotation.x = -0.18;
    const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.82, 0.14), mats.bodyPaint);
    bPillar.position.set(side * 1.12, 2.42, ZETROS_DIMS.CAB_Z_REAR + 0.22);

    // Door entry steps
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.65), mats.machinedMetal);
    step.position.set(side * 1.16, 0.92, cabZCenter);

    // Wing mirrors
    const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.03), mats.bodyTrimDark);
    mirrorArm.position.set(side * 1.3, 2.42, ZETROS_DIMS.CAB_Z_FRONT - 0.16);
    const mirrorHousing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.16), mats.bodyTrimDark);
    mirrorHousing.position.set(side * 1.4, 2.32, ZETROS_DIMS.CAB_Z_FRONT - 0.16);

    cabShell.add(aPillar, bPillar, step, mirrorArm, mirrorHousing);
  }

  // Windshield & side door glass
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 0.04), mats.cabGlass);
  windshield.position.set(0, 2.42, ZETROS_DIMS.CAB_Z_FRONT - 0.11);
  windshield.rotation.x = -0.18;
  for (const side of [-1, 1]) {
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.62, 0.88), mats.cabGlass);
    sideGlass.position.set(side * 1.14, 2.42, cabZCenter - 0.02);
    cabShell.add(sideGlass);
  }

  cabShell.add(lowerBody, rearWall, cabRoof, windshield);
  markCutawayShell(cabShell);
  cabGroup.add(cabShell);

  // 2. Elevated Right A-Pillar Snorkel & Cylindrical Air Cleaner (ZET-06-AIR-TURBO)
  const airGroup = new THREE.Group();
  tagComponent(airGroup, 'ZET-06-AIR-TURBO', [-0.95, 0.75, 0.35]);
  const snorkelPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.52, 16), mats.bodyTrimDark);
  snorkelPipe.position.set(-1.25, 2.24, ZETROS_DIMS.CAB_Z_FRONT - 0.18);
  snorkelPipe.castShadow = true;
  const snorkelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.16, 16), mats.bodyTrimDark);
  snorkelCap.position.set(-1.25, 3.04, ZETROS_DIMS.CAB_Z_FRONT - 0.18);
  const airCanister = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.56, 20), mats.bodyTrimDark);
  airCanister.rotation.x = Math.PI / 2;
  airCanister.position.set(-0.74, 1.56, 2.42);
  airCanister.castShadow = true;
  const turboDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.55, 12), mats.aluminum);
  turboDuct.rotation.z = Math.PI / 2;
  turboDuct.position.set(-0.42, 1.5, 2.52);
  airGroup.add(snorkelPipe, snorkelCap, airCanister, turboDuct);
  root.add(airGroup);

  // 3. Forward-Tilting Walkable Engine Hood (ZET-18-HOOD)
  // Pivots forward around front bumper hinge line (0, HOOD_PIVOT_Y, HOOD_PIVOT_Z)
  const hoodExplodeWrapper = new THREE.Group();
  tagComponent(hoodExplodeWrapper, 'ZET-18-HOOD', [0, 1.15, 0.95]);
  root.add(hoodExplodeWrapper);

  const hoodPivotGroup = new THREE.Group();
  hoodPivotGroup.position.set(0, ZETROS_DIMS.HOOD_PIVOT_Y, ZETROS_DIMS.HOOD_PIVOT_Z);
  hoodExplodeWrapper.add(hoodPivotGroup);

  // Helper: coordinates relative to pivot (0, 1.36, 4.02)
  const relZ = (worldZ: number) => worldZ - ZETROS_DIMS.HOOD_PIVOT_Z;
  const relY = (worldY: number) => worldY - ZETROS_DIMS.HOOD_PIVOT_Y;

  const hoodShell = new THREE.Group();

  // Main upper walkable hood deck sloping slightly upward from front grille to cowl
  const hoodDeck = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.1, 1.66), mats.bodyPaint);
  hoodDeck.position.set(0, relY(2.14), relZ(3.2));
  hoodDeck.rotation.x = -0.075;
  hoodDeck.castShadow = true;

  // Hood side walls
  for (const side of [-1, 1]) {
    const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.68, 1.64), mats.bodyPaint);
    sidePanel.position.set(side * 0.74, relY(1.8), relZ(3.2));
    sidePanel.castShadow = true;

    // Swept front wheel-arch fenders integrated with hood
    const fenderTop = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.08, 1.48), mats.bodyPaint);
    fenderTop.position.set(side * 1.0, relY(1.66), relZ(3.05));
    fenderTop.castShadow = true;
    const fenderFlap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.07), mats.bodyTrimDark);
    fenderFlap.position.set(side * 1.0, relY(1.36), relZ(1.94));

    hoodShell.add(sidePanel, fenderTop, fenderFlap);
  }

  // Iconic wide Mercedes-Benz Zetros front grille + center star ring blockout
  const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.72, 0.1), mats.bodyTrimDark);
  grilleFrame.position.set(0, relY(1.76), relZ(4.02));
  grilleFrame.castShadow = true;

  const starRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 10, 24), mats.machinedMetal);
  starRing.position.set(0, relY(1.78), relZ(4.08));

  for (const slatY of [1.62, 1.78, 1.94]) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.035, 0.04), mats.machinedMetal);
    slat.position.set(0, relY(slatY), relZ(4.06));
    hoodShell.add(slat);
  }

  hoodShell.add(hoodDeck, grilleFrame, starRing);
  markCutawayShell(hoodShell);
  hoodPivotGroup.add(hoodShell);

  return { root, hoodPivotGroup };
}
