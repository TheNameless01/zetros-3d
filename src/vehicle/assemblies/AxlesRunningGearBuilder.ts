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

export interface AxlesRunningGearResult {
  frontAxleGroup: THREE.Group;
  rearAxle1Group: THREE.Group;
  rearAxle2Group: THREE.Group;
  brakingGroup: THREE.Group;
  steeringGroup: THREE.Group;
  suspensionGroup: THREE.Group;
  electricalGroup: THREE.Group;
  wheelsGroup: THREE.Group;
  wheelAssemblies: Array<{ group: THREE.Group; side: number }>;
}

function buildAxleWithDiffAndCutaway(
  zPos: number,
  diffOffsetX: number,
  throughDrive: boolean,
  steerable: boolean,
  mats: ZetrosMaterialPalette,
  componentId: string,
  assemblyId: string
): THREE.Group {
  const { TRACK_HALF_WIDTH, TIRE_RADIUS } = ZETROS_DIMS;
  const grp = new THREE.Group();
  grp.name = `assembly_${assemblyId}`;
  grp.userData.assemblyId = assemblyId;
  grp.userData.componentId = componentId;

  const axleY = TIRE_RADIUS; // 0.637 m wheel centerline

  // Main forged/cast axle beam spanning left to right
  const beam = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, TRACK_HALF_WIDTH * 1.56, 16), mats.castIron),
    componentId
  );
  beam.rotation.z = Math.PI / 2;
  beam.position.set(0, axleY, zPos);
  grp.add(beam);

  // Differential housing bowl + internal illustrative crown gear (exposed when Cutaway removes rear cover)
  const diffBowl = tag(new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), mats.castIron), componentId, {
    cutawayRemove: true,
  });
  diffBowl.position.set(diffOffsetX, axleY, zPos);
  grp.add(diffBowl);

  const ringGear = tag(
    new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.038, 10, 20), mats.machinedMetal),
    componentId
  );
  ringGear.rotation.y = Math.PI / 2;
  ringGear.position.set(diffOffsetX, axleY, zPos);
  grp.add(ringGear);

  // Upper through-drive dropbox on HD7 Rear Axle 1
  if (throughDrive) {
    const dropbox = tag(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.34), mats.castIron), componentId);
    dropbox.position.set(0, axleY + 0.20, zPos);
    grp.add(dropbox);
  }

  // Steerable AL7 front C-yoke knuckles & upper/lower bolted kingpin bearing caps (Cat. A)
  if (steerable) {
    for (const side of [-1, 1] as const) {
      const knuckleX = side * 0.74;
      const yoke = tag(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, 0.16), mats.castIron), componentId);
      yoke.position.set(knuckleX, axleY, zPos);
      grp.add(yoke);

      for (const dy of [-0.19, 0.19]) {
        const cap = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.036, 12), mats.machinedMetal), componentId);
        cap.position.set(knuckleX, axleY + dy, zPos);
        grp.add(cap);
      }
    }
  }

  return grp;
}

export function buildAxlesAndRunningGear(mats: ZetrosMaterialPalette): AxlesRunningGearResult {
  const { Z_AXLE_1, Z_AXLE_2, Z_AXLE_3, TIRE_RADIUS, TIRE_WIDTH, TRACK_HALF_WIDTH, FRAME_RAIL_X, FRAME_TOP_Y } =
    ZETROS_DIMS;

  // ==================== 1, 2, 3. THREE DRIVEN AXLES ====================
  const frontAxleGroup = buildAxleWithDiffAndCutaway(Z_AXLE_1, -0.10, false, true, mats, 'ZET-10-AXLE-AL7', 'front-axle');
  const rearAxle1Group = buildAxleWithDiffAndCutaway(Z_AXLE_2, 0.0, true, false, mats, 'ZET-10-AXLE-HD7', 'rear-axle-1');
  const rearAxle2Group = buildAxleWithDiffAndCutaway(Z_AXLE_3, 0.0, false, false, mats, 'ZET-10-AXLE-HL7', 'rear-axle-2');

  // ==================== 4. BRAKING SYSTEM (410 mm Drums, Shoes, S-Cams, Air Dryer & Tanks) ====================
  const brakingGroup = new THREE.Group();
  brakingGroup.name = 'assembly_braking-system';
  brakingGroup.userData.assemblyId = 'braking-system';
  brakingGroup.userData.componentId = 'ZET-15-BRAKES-AIR';

  const drumProfile = [
    new THREE.Vector2(0.12, -0.09),
    new THREE.Vector2(0.22, -0.09),
    new THREE.Vector2(0.22, 0.09),
    new THREE.Vector2(0.18, 0.09),
    new THREE.Vector2(0.18, -0.06),
  ];
  const drumGeo = new THREE.LatheGeometry(drumProfile, 20);
  drumGeo.rotateZ(Math.PI / 2);

  const axleZs = [Z_AXLE_1, Z_AXLE_2, Z_AXLE_3];
  for (const az of axleZs) {
    for (const side of [-1, 1] as const) {
      const drumX = side * 0.80;
      // Outer 410 mm drum housing (Cutaway removes outer drum so brake shoes & S-cam shine!)
      const drum = tag(new THREE.Mesh(drumGeo, mats.castIron), 'ZET-15-BRAKES-AIR', {
        cutawayRemove: side < 0,
      });
      drum.position.set(drumX, TIRE_RADIUS, az);
      brakingGroup.add(drum);

      // Internal twin curved brake shoes inside every drum
      for (const shoeDir of [-1, 1]) {
        const shoe = tag(
          new THREE.Mesh(
            new THREE.CylinderGeometry(0.195, 0.195, 0.13, 14, 1, true, shoeDir > 0 ? -0.9 : 2.24, 1.8),
            mats.brakeShoeLining
          ),
          'ZET-15-BRAKES-AIR'
        );
        shoe.rotation.z = Math.PI / 2;
        shoe.position.set(drumX, TIRE_RADIUS, az);
        brakingGroup.add(shoe);
      }

      // S-Camshaft, inner bearing bracket (Cat. A nipple site), ASA & pneumatic brake chamber
      const sCamZ = az + (az === Z_AXLE_1 ? -0.14 : 0.14);
      const sCamShaft = tag(
        new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.24, 10), mats.machinedMetal),
        'ZET-15-BRAKES-AIR'
      );
      sCamShaft.rotation.z = Math.PI / 2;
      sCamShaft.position.set(side * 0.65, TIRE_RADIUS - 0.04, sCamZ);
      brakingGroup.add(sCamShaft);

      const sCamBracket = tag(new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.07, 0.07), mats.castIron), 'ZET-15-BRAKES-AIR');
      sCamBracket.position.set(side * 0.64, TIRE_RADIUS - 0.04, sCamZ);
      brakingGroup.add(sCamBracket);

      const chamber = tag(
        new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.15, 14), mats.bodyTrimDark),
        'ZET-15-BRAKES-AIR'
      );
      chamber.rotation.x = Math.PI / 2;
      chamber.position.set(side * 0.56, TIRE_RADIUS + 0.12, sCamZ);
      brakingGroup.add(chamber);
    }
  }

  // Chassis Air Reservoirs + Desiccant Air Dryer TB 1374/13x + Blue Pneumatic Lines
  for (const ty of [0.90, 1.06]) {
    const airTank = tag(
      new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.72, 16), mats.chassisSteel),
      'ZET-15-BRAKES-AIR'
    );
    airTank.rotation.x = Math.PI / 2;
    airTank.position.set(0.62, ty, -0.45);
    brakingGroup.add(airTank);
  }
  const airDryer = tag(
    new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.20, 14), mats.aluminum),
    'ZET-15-BRAKES-AIR'
  );
  airDryer.position.set(0.60, 1.06, -0.96);
  brakingGroup.add(airDryer);

  const airLineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.60, 1.00, -0.82),
    new THREE.Vector3(0.55, 0.96, -1.65),
    new THREE.Vector3(0.54, 0.80, Z_AXLE_2 + 0.14),
  ]);
  brakingGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(airLineCurve, 18, 0.014, 8, false), mats.airLineBlue), 'ZET-15-BRAKES-AIR')
  );

  // ==================== 5. STEERING SYSTEM (LS 8 BK, Drag Link, Tie Rod) ====================
  const steeringGroup = new THREE.Group();
  steeringGroup.name = 'assembly_steering-system';
  steeringGroup.userData.assemblyId = 'steering-system';
  steeringGroup.userData.componentId = 'ZET-14-STEERING';

  const ls8Box = tag(new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.28, 0.30), mats.castIron), 'ZET-14-STEERING');
  ls8Box.position.set(0.52, 1.02, 2.86);
  steeringGroup.add(ls8Box);

  const steerRes = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.20, 14), mats.bodyTrimDark), 'ZET-14-STEERING');
  steerRes.position.set(0.56, 1.48, 2.98);
  steeringGroup.add(steerRes);

  const pitmanArm = tag(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.06), mats.machinedMetal), 'ZET-14-STEERING');
  pitmanArm.position.set(0.64, 0.92, 2.84);
  steeringGroup.add(pitmanArm);

  const dragLink = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.56, 10), mats.machinedMetal), 'ZET-14-STEERING');
  dragLink.rotation.x = Math.PI / 2 - 0.18;
  dragLink.position.set(0.66, 0.78, 2.66);
  steeringGroup.add(dragLink);

  const tieRod = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.42, 12), mats.machinedMetal), 'ZET-14-STEERING');
  tieRod.rotation.z = Math.PI / 2;
  tieRod.position.set(0, TIRE_RADIUS - 0.09, Z_AXLE_1 - 0.19);
  steeringGroup.add(tieRod);

  const interShaft = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.62, 10), mats.chassisSteel), 'ZET-14-STEERING');
  interShaft.rotation.x = 0.55;
  interShaft.position.set(0.54, 1.32, 2.62);
  steeringGroup.add(interShaft);

  // ==================== 6. SUSPENSION SYSTEM (Curved Parabolic Springs + Shocks — Cat. E) ====================
  const suspensionGroup = new THREE.Group();
  suspensionGroup.name = 'assembly_suspension-system';
  suspensionGroup.userData.assemblyId = 'suspension-system';
  suspensionGroup.userData.componentId = 'ZET-13-SUSPENSION';

  const springShape = new THREE.Shape();
  springShape.moveTo(-0.58, 0.05);
  springShape.quadraticCurveTo(0, -0.09, 0.58, 0.05);
  springShape.lineTo(0.58, 0.11);
  springShape.quadraticCurveTo(0, -0.02, -0.58, 0.11);
  springShape.closePath();

  const springGeo = new THREE.ExtrudeGeometry(springShape, { depth: 0.085, bevelEnabled: false });
  springGeo.rotateY(Math.PI / 2);
  springGeo.translate(-0.0425, 0, 0);

  for (const az of axleZs) {
    for (const side of [-1, 1] as const) {
      const spX = side * (FRAME_RAIL_X + 0.08);
      const spring = tag(new THREE.Mesh(springGeo, mats.chassisSteel), 'ZET-13-SUSPENSION');
      spring.position.set(spX, TIRE_RADIUS + 0.14, az);
      suspensionGroup.add(spring);

      // Vertical telescopic shock absorber angled slightly inward
      const shock = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.44, 10), mats.oilFilterOrange), 'ZET-13-SUSPENSION');
      shock.position.set(spX + side * 0.08, TIRE_RADIUS + 0.25, az + 0.10);
      shock.rotation.z = side * 0.14;
      suspensionGroup.add(shock);
    }
  }

  // ==================== 7. ELECTRICAL SYSTEM (24 V Battery Box, Switch, X127, Lights) ====================
  const electricalGroup = new THREE.Group();
  electricalGroup.name = 'assembly_electrical-system';
  electricalGroup.userData.assemblyId = 'electrical-system';
  electricalGroup.userData.componentId = 'ZET-17-BATT-ALT';

  const battBox = tag(new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.44, 0.64), mats.bodyTrimDark), 'ZET-17-BATT-ALT');
  battBox.position.set(0.68, 1.00, 0.65);
  electricalGroup.add(battBox);

  const mainSwitch = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), mats.tailLightRed), 'ZET-17-BATT-ALT');
  mainSwitch.rotation.z = Math.PI / 2;
  mainSwitch.position.set(0.93, 1.08, 0.88);
  electricalGroup.add(mainSwitch);

  const natoSocket = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.07, 12), mats.copperBrass), 'ZET-17-BATT-ALT');
  natoSocket.rotation.z = Math.PI / 2;
  natoSocket.position.set(0.93, 0.96, 0.88);
  electricalGroup.add(natoSocket);

  const harnessCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.44, FRAME_TOP_Y - 0.12, 0.85),
    new THREE.Vector3(0.42, FRAME_TOP_Y - 0.12, 1.95),
    new THREE.Vector3(0.32, FRAME_TOP_Y + 0.18, 2.30),
  ]);
  electricalGroup.add(
    tag(new THREE.Mesh(new THREE.TubeGeometry(harnessCurve, 16, 0.018, 8, false), mats.fuelHoseDark), 'ZET-17-BATT-ALT')
  );

  // ==================== 8. WHEELS (6x 14.00 R20 Lathe Tires, Tread Lugs, 10-Stud Rims, Planetary Hubs) ====================
  const wheelsGroup = new THREE.Group();
  wheelsGroup.name = 'assembly_wheels';
  wheelsGroup.userData.assemblyId = 'wheels';
  wheelsGroup.userData.componentId = 'ZET-19-WHEELS';

  // Sculpted LatheGeometry tire profile for authentic rounded 14.00 R20 shoulders
  const hw = TIRE_WIDTH / 2;
  const rRim = 0.275;
  const rMid = 0.48;
  const rOut = TIRE_RADIUS - 0.015;
  const tirePts = [
    new THREE.Vector2(rRim, -hw * 0.82),
    new THREE.Vector2(rMid, -hw),
    new THREE.Vector2(rOut, -hw * 0.88),
    new THREE.Vector2(rOut, hw * 0.88),
    new THREE.Vector2(rMid, hw),
    new THREE.Vector2(rRim, hw * 0.82),
  ];
  const tireGeo = new THREE.LatheGeometry(tirePts, 32);
  tireGeo.rotateZ(Math.PI / 2);

  const rimGeo = new THREE.CylinderGeometry(rRim + 0.01, rRim + 0.01, TIRE_WIDTH * 0.72, 24);
  rimGeo.rotateZ(Math.PI / 2);

  const hubGeo = new THREE.CylinderGeometry(0.135, 0.155, 0.16, 16);
  hubGeo.rotateZ(Math.PI / 2);

  const lugBlockGeo = new THREE.BoxGeometry(0.025, 0.025, 0.075);
  const wheelStudGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.04, 8);
  wheelStudGeo.rotateZ(Math.PI / 2);

  const wheelAssemblies: Array<{ group: THREE.Group; side: number }> = [];

  for (const az of axleZs) {
    for (const side of [-1, 1] as const) {
      const wGrp = new THREE.Group();
      wGrp.position.set(side * TRACK_HALF_WIDTH, TIRE_RADIUS, az);
      wGrp.userData.componentId = 'ZET-19-WHEELS';
      wGrp.userData.assemblyId = 'wheels';
      // Lateral explosion outward per wheel side
      wGrp.userData.explodeVector = [side * 0.78, 0, az === Z_AXLE_1 ? 0.25 : az === Z_AXLE_3 ? -0.25 : 0];

      wGrp.add(tag(new THREE.Mesh(tireGeo, mats.tireRubber), 'ZET-19-WHEELS', { xray: true }));
      wGrp.add(tag(new THREE.Mesh(rimGeo, mats.rimSteel), 'ZET-19-WHEELS'));

      // Planetary hub cover on outer face
      const hub = tag(new THREE.Mesh(hubGeo, mats.castIron), 'ZET-19-WHEELS');
      hub.position.x = side * 0.12;
      wGrp.add(hub);

      // Instanced 10 wheel studs around planetary hub
      const studs = new THREE.InstancedMesh(wheelStudGeo, mats.machinedMetal, 10);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI * 2) / 10;
        dummy.position.set(side * 0.15, Math.sin(angle) * 0.195, Math.cos(angle) * 0.195);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        studs.setMatrixAt(i, dummy.matrix);
      }
      studs.instanceMatrix.needsUpdate = true;
      tag(studs, 'ZET-19-WHEELS');
      wGrp.add(studs);

      // Instanced 22 off-road tread blocks around tire circumference
      const lugs = new THREE.InstancedMesh(lugBlockGeo, mats.tireRubber, 22);
      for (let i = 0; i < 22; i++) {
        const angle = (i * Math.PI * 2) / 22;
        dummy.position.set(
          i % 2 === 0 ? -0.08 : 0.08,
          Math.sin(angle) * (TIRE_RADIUS - 0.005),
          Math.cos(angle) * (TIRE_RADIUS - 0.005)
        );
        dummy.rotation.set(-angle, 0, 0);
        dummy.updateMatrix();
        lugs.setMatrixAt(i, dummy.matrix);
      }
      lugs.instanceMatrix.needsUpdate = true;
      tag(lugs, 'ZET-19-WHEELS', { xray: true });
      wGrp.add(lugs);

      wheelsGroup.add(wGrp);
      wheelAssemblies.push({ group: wGrp, side });
    }
  }

  return {
    frontAxleGroup,
    rearAxle1Group,
    rearAxle2Group,
    brakingGroup,
    steeringGroup,
    suspensionGroup,
    electricalGroup,
    wheelsGroup,
    wheelAssemblies,
  };
}
