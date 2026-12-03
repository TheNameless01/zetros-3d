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

function buildPlanetaryAxleCore(
  zCenter: number,
  mats: ZetrosMaterialPalette,
  hasThroughDrive: boolean
): THREE.Group {
  const g = new THREE.Group();
  const axleY = ZETROS_DIMS.TIRE_RADIUS;

  // Axle tube
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, 1.88, 16),
    mats.castIron
  );
  tube.rotation.z = Math.PI / 2;
  tube.position.set(0, axleY, zCenter);
  tube.castShadow = true;

  // Differential banjo bowl
  const diffBowl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), mats.castIron);
  diffBowl.position.set(0, axleY, zCenter);
  diffBowl.castShadow = true;

  g.add(tube, diffBowl);

  if (hasThroughDrive) {
    const tdBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.44), mats.castIron);
    tdBox.position.set(0, axleY + 0.19, zCenter);
    tdBox.castShadow = true;
    g.add(tdBox);
  }
  return g;
}

function buildWheelWithPlanetaryHub(
  side: -1 | 1,
  zCenter: number,
  mats: ZetrosMaterialPalette
): THREE.Group {
  const g = new THREE.Group();
  const axleY = ZETROS_DIMS.TIRE_RADIUS;
  const xPos = side * ZETROS_DIMS.TRACK_HALF_WIDTH;

  // Main 14.00 R20 tire cylinder
  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(
      ZETROS_DIMS.TIRE_RADIUS,
      ZETROS_DIMS.TIRE_RADIUS,
      ZETROS_DIMS.TIRE_WIDTH,
      28
    ),
    mats.tireRubber
  );
  tire.rotation.z = Math.PI / 2;
  tire.position.set(xPos, axleY, zCenter);
  tire.castShadow = true;
  tire.receiveShadow = true;
  g.add(tire);

  // Off-road circumferential lug bars for crisp visual silhouette
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const lug = new THREE.Mesh(
      new THREE.BoxGeometry(ZETROS_DIMS.TIRE_WIDTH * 0.92, 0.035, 0.09),
      mats.tireRubber
    );
    lug.position.set(
      xPos,
      axleY + Math.cos(ang) * (ZETROS_DIMS.TIRE_RADIUS - 0.005),
      zCenter + Math.sin(ang) * (ZETROS_DIMS.TIRE_RADIUS - 0.005)
    );
    lug.rotation.x = ang;
    g.add(lug);
  }

  // 10.00 V20 steel wheel rim
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.31, ZETROS_DIMS.TIRE_WIDTH + 0.015, 20),
    mats.rimSteel
  );
  rim.rotation.z = Math.PI / 2;
  rim.position.set(xPos, axleY, zCenter);
  g.add(rim);

  // Protruding planetary hub reduction housing & 10 wheel studs
  const hubCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.175, 0.14, 16),
    mats.castIron
  );
  hubCap.rotation.z = Math.PI / 2;
  hubCap.position.set(xPos + side * (ZETROS_DIMS.TIRE_WIDTH * 0.5 + 0.04), axleY, zCenter);
  g.add(hubCap);

  const hubPlug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.03, 8),
    mats.amberMarker
  );
  hubPlug.rotation.z = Math.PI / 2;
  hubPlug.position.set(xPos + side * (ZETROS_DIMS.TIRE_WIDTH * 0.5 + 0.11), axleY, zCenter + 0.06);
  g.add(hubPlug);

  return g;
}

export function buildAxlesSuspensionWheelsAssembly(mats: ZetrosMaterialPalette): THREE.Group {
  const root = new THREE.Group();
  root.name = 'axles_suspension_wheels';

  // 1. Front Steerable Axle AL7/56 DS-9 (ZET-10-AXLE-AL7)
  const al7Group = new THREE.Group();
  tagComponent(al7Group, 'ZET-10-AXLE-AL7', [0, -0.35, 0.45]);
  al7Group.add(buildPlanetaryAxleCore(ZETROS_DIMS.Z_AXLE_1, mats, false));
  for (const side of [-1, 1] as const) {
    const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.18), mats.castIron);
    knuckle.position.set(side * 0.82, ZETROS_DIMS.TIRE_RADIUS, ZETROS_DIMS.Z_AXLE_1);
    al7Group.add(knuckle);
  }
  root.add(al7Group);

  // 2. 1st Rear Through-Drive Axle HD7/56 DS-13 (ZET-10-AXLE-HD7)
  const hd7Group = new THREE.Group();
  tagComponent(hd7Group, 'ZET-10-AXLE-HD7', [0, -0.35, -0.15]);
  hd7Group.add(buildPlanetaryAxleCore(ZETROS_DIMS.Z_AXLE_2, mats, true));
  root.add(hd7Group);

  // 3. 2nd Rear Axle HL7/56 DS-13 (ZET-10-AXLE-HL7)
  const hl7Group = new THREE.Group();
  tagComponent(hl7Group, 'ZET-10-AXLE-HL7', [0, -0.35, -0.55]);
  hl7Group.add(buildPlanetaryAxleCore(ZETROS_DIMS.Z_AXLE_3, mats, false));
  root.add(hl7Group);

  // 4. Longitudinal Parabolic Leaf Springs & Shock Absorbers (ZET-13-SUSPENSION — Cat. E)
  const suspGroup = new THREE.Group();
  tagComponent(suspGroup, 'ZET-13-SUSPENSION', [0, -0.2, 0]);
  for (const zAxle of [ZETROS_DIMS.Z_AXLE_1, ZETROS_DIMS.Z_AXLE_2, ZETROS_DIMS.Z_AXLE_3]) {
    for (const side of [-1, 1]) {
      const springPack = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 1.24), mats.castIron);
      springPack.position.set(side * 0.43, 0.82, zAxle);
      springPack.castShadow = true;

      const shock = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.48, 10), mats.bodyTrimDark);
      shock.position.set(side * 0.52, 0.88, zAxle + 0.16);
      shock.rotation.x = 0.25;

      suspGroup.add(springPack, shock);
    }
  }
  root.add(suspGroup);

  // 5. LS 8 BK Power Steering Gear, Drag Link & Tie Rod (ZET-14-STEERING)
  const steerGroup = new THREE.Group();
  tagComponent(steerGroup, 'ZET-14-STEERING', [0.85, -0.15, 0.45]);
  const ls8Box = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.24, 0.28), mats.castIron);
  ls8Box.position.set(0.55, 1.04, 3.05);
  const pitman = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.08), mats.machinedMetal);
  pitman.position.set(0.66, 0.86, 3.05);
  const dragLink = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.65, 10), mats.machinedMetal);
  dragLink.rotation.x = Math.PI / 2 - 0.18;
  dragLink.position.set(0.72, 0.72, 2.8);
  const tieRod = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.56, 10), mats.machinedMetal);
  tieRod.rotation.z = Math.PI / 2;
  tieRod.position.set(0, 0.56, ZETROS_DIMS.Z_AXLE_1 - 0.22);
  const psReservoir = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.2, 14), mats.chassisSteel);
  psReservoir.position.set(0.54, 1.46, 2.66);
  steerGroup.add(ls8Box, pitman, dragLink, tieRod, psReservoir);
  root.add(steerGroup);

  // 6. 410 mm Drum Brakes, S-Cam Brackets & Brake Chambers (ZET-15-BRAKES-AIR)
  const brkGroup = new THREE.Group();
  tagComponent(brkGroup, 'ZET-15-BRAKES-AIR', [0, -0.35, 0]);
  for (const zAxle of [ZETROS_DIMS.Z_AXLE_1, ZETROS_DIMS.Z_AXLE_2, ZETROS_DIMS.Z_AXLE_3]) {
    for (const side of [-1, 1]) {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 18), mats.castIron);
      drum.rotation.z = Math.PI / 2;
      drum.position.set(side * 0.82, ZETROS_DIMS.TIRE_RADIUS, zAxle);

      const chamber = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, 0.2, 14),
        mats.chassisSteel
      );
      chamber.rotation.x = Math.PI / 2;
      chamber.position.set(side * 0.64, ZETROS_DIMS.TIRE_RADIUS + 0.12, zAxle - 0.18);

      const sCamTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 0.28, 10),
        mats.machinedMetal
      );
      sCamTube.rotation.z = Math.PI / 2;
      sCamTube.position.set(side * 0.72, ZETROS_DIMS.TIRE_RADIUS - 0.08, zAxle - 0.08);

      brkGroup.add(drum, chamber, sCamTube);
    }
  }
  root.add(brkGroup);

  // 7. 6× 14.00 R20 Wheels & Planetary Wheel Ends (ZET-19-WHEELS)
  const wheelsGroup = new THREE.Group();
  tagComponent(wheelsGroup, 'ZET-19-WHEELS', [0, -0.15, 0]);
  for (const zAxle of [ZETROS_DIMS.Z_AXLE_1, ZETROS_DIMS.Z_AXLE_2, ZETROS_DIMS.Z_AXLE_3]) {
    for (const side of [-1, 1] as const) {
      const singleWheel = buildWheelWithPlanetaryHub(side, zAxle, mats);
      singleWheel.userData.explodeVector = [side * 0.75, 0, 0];
      wheelsGroup.add(singleWheel);
    }
  }
  root.add(wheelsGroup);

  return root;
}
