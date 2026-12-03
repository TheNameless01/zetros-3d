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

export interface ChassisAndBodyResult {
  chassisGroup: THREE.Group;
  cargoGroup: THREE.Group;
  trailerHitchGroup: THREE.Group;
}

export function buildChassisAndBody(mats: ZetrosMaterialPalette): ChassisAndBodyResult {
  const {
    Z_FRONT_BUMPER,
    Z_REAR_TAIL,
    FRAME_TOP_Y,
    FRAME_HEIGHT,
    FRAME_RAIL_X,
    FRAME_RAIL_THICKNESS,
    CARGO_Z_FRONT,
    CARGO_Z_REAR,
    CARGO_WIDTH,
    CARGO_FLOOR_TOP_Y,
    CARGO_SIDE_HEIGHT,
    TIRE_RADIUS,
    TIRE_WIDTH,
  } = ZETROS_DIMS;

  // ==================== 1. S 500 MC LADDER FRAME CHASSIS ====================
  const chassisGroup = new THREE.Group();
  chassisGroup.name = 'assembly_chassis';
  chassisGroup.userData.assemblyId = 'chassis';
  chassisGroup.userData.componentId = 'ZET-19-CHASSIS';

  const frameLength = Z_FRONT_BUMPER - Z_REAR_TAIL - 0.14;
  const frameMidZ = (Z_FRONT_BUMPER + Z_REAR_TAIL) / 2;
  const railCenterY = FRAME_TOP_Y - FRAME_HEIGHT / 2;

  // Twin C-profile longitudinal frame rails built via ExtrudeGeometry
  const cProfile = new THREE.Shape();
  const halfH = FRAME_HEIGHT / 2;
  const flangeW = FRAME_RAIL_THICKNESS;
  const webT = 0.016;
  cProfile.moveTo(0, -halfH);
  cProfile.lineTo(flangeW, -halfH);
  cProfile.lineTo(flangeW, -halfH + webT);
  cProfile.lineTo(webT, -halfH + webT);
  cProfile.lineTo(webT, halfH - webT);
  cProfile.lineTo(flangeW, halfH - webT);
  cProfile.lineTo(flangeW, halfH);
  cProfile.lineTo(0, halfH);
  cProfile.closePath();

  const railGeo = new THREE.ExtrudeGeometry(cProfile, {
    depth: frameLength,
    bevelEnabled: false,
  });
  railGeo.translate(0, 0, -frameLength / 2);

  for (const side of [-1, 1] as const) {
    const rail = tag(new THREE.Mesh(railGeo, mats.chassisSteel), 'ZET-19-CHASSIS');
    if (side < 0) {
      rail.position.set(-FRAME_RAIL_X, railCenterY, frameMidZ);
    } else {
      rail.rotation.y = Math.PI;
      rail.position.set(FRAME_RAIL_X, railCenterY, frameMidZ);
    }
    chassisGroup.add(rail);
  }

  // Instanced structural frame rivets / gusset bolts along both rails
  const rivetGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.025, 8);
  rivetGeo.rotateZ(Math.PI / 2);
  const rivetPositionsZ = [3.6, 3.0, 2.4, 1.6, 0.8, 0.0, -0.8, -1.6, -2.4, -3.2, -4.0, -4.8];
  const rivets = new THREE.InstancedMesh(rivetGeo, mats.machinedMetal, rivetPositionsZ.length * 4);
  const dummy = new THREE.Object3D();
  let rIdx = 0;
  for (const rz of rivetPositionsZ) {
    for (const side of [-1, 1]) {
      for (const dy of [-0.07, 0.07]) {
        dummy.position.set(side * (FRAME_RAIL_X + 0.008), railCenterY + dy, rz);
        dummy.updateMatrix();
        rivets.setMatrixAt(rIdx++, dummy.matrix);
      }
    }
  }
  rivets.instanceMatrix.needsUpdate = true;
  tag(rivets, 'ZET-19-CHASSIS');
  chassisGroup.add(rivets);

  // Seven tubular & channel crossmembers
  const crossGeo = new THREE.CylinderGeometry(0.058, 0.058, FRAME_RAIL_X * 2, 14);
  crossGeo.rotateZ(Math.PI / 2);
  const crossZPositions = [3.95, 2.95, 1.85, 0.55, -1.35, -2.85, -4.45];
  for (const cz of crossZPositions) {
    const cross = tag(new THREE.Mesh(crossGeo, mats.chassisSteel), 'ZET-19-CHASSIS');
    cross.position.set(0, railCenterY, cz);
    chassisGroup.add(cross);
  }

  // Rear heavy towing crossmember plate
  const rearEndMember = tag(
    new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.30, 0.14), mats.chassisSteel),
    'ZET-19-CHASSIS'
  );
  rearEndMember.position.set(0, railCenterY - 0.02, Z_REAR_TAIL + 0.10);
  chassisGroup.add(rearEndMember);

  // Rear hinged underride guard bar (Cat. C pivots)
  const underrideBar = tag(
    new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.12, 0.11), mats.chassisSteel),
    'ZET-19-CHASSIS'
  );
  underrideBar.position.set(0, 0.58, Z_REAR_TAIL + 0.08);
  chassisGroup.add(underrideBar);
  for (const ux of [-0.42, 0.42]) {
    const hanger = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.08), mats.chassisSteel),
      'ZET-19-CHASSIS'
    );
    hanger.position.set(ux, 0.78, Z_REAR_TAIL + 0.12);
    chassisGroup.add(hanger);
  }

  // Left-rail Spare Wheel Carrier, Hand Winch & 14.00 R20 Spare Tire
  const spareGroup = new THREE.Group();
  spareGroup.position.set(0.84, 0.88, -1.18);
  spareGroup.userData.componentId = 'ZET-19-CHASSIS';

  const spareBracket = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.64), mats.chassisSteel);
  spareBracket.position.set(-0.25, 0.22, 0);
  spareGroup.add(spareBracket);

  const winchGear = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.18, 12), mats.castIron);
  winchGear.rotation.z = Math.PI / 2;
  winchGear.position.set(-0.08, 0.10, -0.06);
  spareGroup.add(winchGear);

  const spareTire = new THREE.Mesh(
    new THREE.CylinderGeometry(TIRE_RADIUS * 0.96, TIRE_RADIUS * 0.96, TIRE_WIDTH * 0.95, 24),
    mats.tireRubber
  );
  spareTire.rotation.z = Math.PI / 2;
  spareTire.rotation.x = 0.06;
  spareGroup.add(spareTire);

  const spareRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, TIRE_WIDTH * 0.98, 16),
    mats.rimSteel
  );
  spareRim.rotation.z = Math.PI / 2;
  spareRim.rotation.x = 0.06;
  spareGroup.add(spareRim);
  chassisGroup.add(spareGroup);

  // Optional Rear Trailer Coupling (Ringfeder 4040 / Rockinger RO 400) — toggled by VehicleConfiguration
  const trailerHitchGroup = new THREE.Group();
  trailerHitchGroup.name = 'optional_trailer_hitch';
  trailerHitchGroup.position.set(0, railCenterY - 0.04, Z_REAR_TAIL + 0.01);
  trailerHitchGroup.userData.componentId = 'ZET-19-CHASSIS';

  const hitchFlange = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.19, 0.06), mats.castIron);
  trailerHitchGroup.add(hitchFlange);
  const bellmouth = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.18, 14), mats.castIron);
  bellmouth.rotation.x = Math.PI / 2;
  bellmouth.position.z = -0.10;
  trailerHitchGroup.add(bellmouth);
  const jawLever = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), mats.oilFilterOrange);
  jawLever.position.set(0.09, 0.12, -0.08);
  jawLever.rotation.z = -0.35;
  trailerHitchGroup.add(jawLever);
  chassisGroup.add(trailerHitchGroup);

  // ==================== 2. 6.20 m DROPSIDE CARGO PLATFORM & CR4 MOUNTS ====================
  const cargoGroup = new THREE.Group();
  cargoGroup.name = 'assembly_cargo-platform';
  cargoGroup.userData.assemblyId = 'cargo-platform';
  cargoGroup.userData.componentId = 'ZET-20-CARGO-MOUNT';

  const cargoLength = CARGO_Z_FRONT - CARGO_Z_REAR; // 6.20 m
  const cargoCenterZ = (CARGO_Z_FRONT + CARGO_Z_REAR) / 2; // -2.35 m

  // Longitudinal subframe beams resting on CR4 mounts
  for (const sx of [-0.43, 0.43]) {
    const subBeam = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.14, cargoLength - 0.12), mats.chassisSteel),
      'ZET-20-CARGO-MOUNT'
    );
    subBeam.position.set(sx, FRAME_TOP_Y + 0.20, cargoCenterZ);
    cargoGroup.add(subBeam);
  }

  // 8× CR4 Torsion-free disc-spring mounting consoles (Cat. E — never grease!)
  const cr4Z = [0.35, -1.20, -2.75, -4.45];
  for (const cz of cr4Z) {
    for (const side of [-1, 1] as const) {
      const cr4 = new THREE.Group();
      cr4.position.set(side * 0.45, FRAME_TOP_Y + 0.09, cz);
      cr4.userData.componentId = 'ZET-20-CARGO-MOUNT';

      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.14), mats.castIron);
      cr4.add(bracket);
      const discPack = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 12), mats.copperBrass);
      discPack.position.set(side * 0.06, 0.01, 0);
      cr4.add(discPack);
      cargoGroup.add(cr4);
    }
  }

  // Ribbed cargo platform deck
  const deck = tag(
    new THREE.Mesh(new THREE.BoxGeometry(CARGO_WIDTH, 0.085, cargoLength), mats.chassisSteel),
    'ZET-20-CARGO-MOUNT',
    { cutawayRemove: true }
  );
  deck.position.set(0, CARGO_FLOOR_TOP_Y - 0.042, cargoCenterZ);
  cargoGroup.add(deck);

  // Front bulkhead cab-guard headboard
  const headboard = tag(
    new THREE.Mesh(new THREE.BoxGeometry(CARGO_WIDTH, 1.06, 0.075), mats.bodyPaint),
    'ZET-20-CARGO-MOUNT',
    { xray: true, clippable: true }
  );
  headboard.position.set(0, CARGO_FLOOR_TOP_Y + 0.53, CARGO_Z_FRONT - 0.04);
  cargoGroup.add(headboard);

  // Left & Right dropside panels (cutaway removes right dropside to inspect interior bed & CR4 subframe)
  for (const side of [-1, 1] as const) {
    const sideWall = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.055, CARGO_SIDE_HEIGHT, cargoLength - 0.12), mats.bodyPaint),
      'ZET-20-CARGO-MOUNT',
      { xray: true, cutawayRemove: side < 0 }
    );
    sideWall.position.set(side * (CARGO_WIDTH / 2 - 0.03), CARGO_FLOOR_TOP_Y + CARGO_SIDE_HEIGHT / 2, cargoCenterZ);
    cargoGroup.add(sideWall);
  }

  // Rear tailgate dropside panel
  const tailPanel = tag(
    new THREE.Mesh(new THREE.BoxGeometry(CARGO_WIDTH - 0.06, CARGO_SIDE_HEIGHT, 0.055), mats.bodyPaint),
    'ZET-20-CARGO-MOUNT',
    { xray: true, clippable: true }
  );
  tailPanel.position.set(0, CARGO_FLOOR_TOP_Y + CARGO_SIDE_HEIGHT / 2, CARGO_Z_REAR + 0.03);
  cargoGroup.add(tailPanel);

  // Instanced corner/mid stanchion posts & toggle latches along dropsides
  const stakeGeo = new THREE.BoxGeometry(0.07, CARGO_SIDE_HEIGHT + 0.04, 0.07);
  const stakeZs = [CARGO_Z_FRONT - 0.05, -0.8, -2.35, -3.9, CARGO_Z_REAR + 0.05];
  const stakes = new THREE.InstancedMesh(stakeGeo, mats.bodyTrimDark, stakeZs.length * 2);
  let sIdx = 0;
  for (const sz of stakeZs) {
    for (const side of [-1, 1]) {
      dummy.position.set(side * (CARGO_WIDTH / 2 - 0.02), CARGO_FLOOR_TOP_Y + CARGO_SIDE_HEIGHT / 2, sz);
      dummy.updateMatrix();
      stakes.setMatrixAt(sIdx++, dummy.matrix);
    }
  }
  stakes.instanceMatrix.needsUpdate = true;
  tag(stakes, 'ZET-20-CARGO-MOUNT', { xray: true });
  cargoGroup.add(stakes);

  // Rear tail-light clusters & mudguards
  for (const side of [-1, 1] as const) {
    const lampBox = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.08), mats.bodyTrimDark),
      'ZET-20-CARGO-MOUNT'
    );
    lampBox.position.set(side * 0.94, 1.24, Z_REAR_TAIL + 0.06);
    cargoGroup.add(lampBox);

    const redLens = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.10, 0.025), mats.tailLightRed),
      'ZET-20-CARGO-MOUNT'
    );
    redLens.position.set(side * 0.88, 1.24, Z_REAR_TAIL + 0.015);
    cargoGroup.add(redLens);

    const amberLens = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.10, 0.025), mats.amberMarker),
      'ZET-20-CARGO-MOUNT'
    );
    amberLens.position.set(side * 1.04, 1.24, Z_REAR_TAIL + 0.015);
    cargoGroup.add(amberLens);

    // Dual-axle rear mudguard arch over HD7 + HL7
    const mudguard = tag(
      new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 2.75), mats.bodyTrimDark),
      'ZET-20-CARGO-MOUNT'
    );
    mudguard.position.set(side * 1.04, 1.38, -2.88);
    cargoGroup.add(mudguard);
  }

  return { chassisGroup, cargoGroup, trailerHitchGroup };
}
