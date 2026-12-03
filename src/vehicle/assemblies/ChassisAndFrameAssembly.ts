import * as THREE from 'three';
import { ZETROS_DIMS } from '../ZetrosDimensions';
import type { ZetrosMaterialPalette } from '../materials';

function tagComponent(obj: THREE.Object3D, componentId: string, explodeVector?: [number, number, number]): void {
  obj.userData.componentId = componentId;
  obj.userData.isBlockout = true;
  if (explodeVector) {
    obj.userData.explodeVector = explodeVector;
  }
}

export function buildChassisAndFrameAssembly(mats: ZetrosMaterialPalette): THREE.Group {
  const root = new THREE.Group();
  root.name = 'chassis_and_frame';

  const frameGroup = new THREE.Group();
  tagComponent(frameGroup, 'ZET-19-CHASSIS', [0, -0.35, 0]);
  root.add(frameGroup);

  const railLength = ZETROS_DIMS.Z_FRONT_BUMPER - ZETROS_DIMS.Z_REAR_TAIL - 0.14;
  const railCenterZ = (ZETROS_DIMS.Z_FRONT_BUMPER + ZETROS_DIMS.Z_REAR_TAIL) * 0.5;
  const railCenterY = ZETROS_DIMS.FRAME_TOP_Y - ZETROS_DIMS.FRAME_HEIGHT * 0.5;

  // Twin longitudinal C-channel rails (S 500 MC)
  const railGeo = new THREE.BoxGeometry(
    ZETROS_DIMS.FRAME_RAIL_THICKNESS,
    ZETROS_DIMS.FRAME_HEIGHT,
    railLength
  );
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(railGeo, mats.chassisSteel);
    rail.position.set(side * ZETROS_DIMS.FRAME_RAIL_X, railCenterY, railCenterZ);
    rail.castShadow = true;
    rail.receiveShadow = true;
    frameGroup.add(rail);
  }

  // Ladder crossmembers
  const crossZPositions = [3.85, 2.55, 1.15, -0.3, -1.6, -2.9, -4.25, -5.32];
  const crossGeo = new THREE.BoxGeometry(ZETROS_DIMS.FRAME_RAIL_X * 2 - 0.04, 0.16, 0.14);
  for (const zPos of crossZPositions) {
    const cross = new THREE.Mesh(crossGeo, mats.chassisSteel);
    cross.position.set(0, railCenterY, zPos);
    cross.castShadow = true;
    frameGroup.add(cross);
  }

  // Heavy front off-road steel bumper with tow shackle eyes + climbing steps
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.34, 0.24), mats.bodyTrimDark);
  bumper.position.set(0, 1.02, ZETROS_DIMS.Z_FRONT_BUMPER - 0.06);
  bumper.castShadow = true;
  frameGroup.add(bumper);

  // Headlight housings recessed in front bumper
  const lampGeo = new THREE.BoxGeometry(0.28, 0.15, 0.06);
  for (const side of [-1, 1]) {
    const lamp = new THREE.Mesh(lampGeo, mats.headlightGlass);
    lamp.position.set(side * 0.92, 1.03, ZETROS_DIMS.Z_FRONT_BUMPER + 0.05);
    frameGroup.add(lamp);

    const towPin = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.16, 12), mats.amberMarker);
    towPin.position.set(side * 0.44, 1.01, ZETROS_DIMS.Z_FRONT_BUMPER + 0.06);
    frameGroup.add(towPin);
  }

  // Rear hinged underride protection beam (W31.00-1068-00) & tail lamps
  const underride = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.14, 0.12), mats.bodyTrimDark);
  underride.position.set(0, 0.66, ZETROS_DIMS.Z_REAR_TAIL + 0.12);
  underride.castShadow = true;
  frameGroup.add(underride);

  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.38, 0.1), mats.chassisSteel);
    arm.position.set(side * 0.58, 0.84, ZETROS_DIMS.Z_REAR_TAIL + 0.12);
    frameGroup.add(arm);

    const tailLamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.08), mats.tailLightRed);
    tailLamp.position.set(side * 0.94, 1.06, ZETROS_DIMS.Z_REAR_TAIL + 0.08);
    frameGroup.add(tailLamp);
  }

  // Rear Ringfeder / Rockinger heavy jaw trailer coupling on rear crossmember
  const hitchGroup = new THREE.Group();
  const hitchFlange = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.16), mats.castIron);
  hitchFlange.position.set(0, railCenterY, ZETROS_DIMS.Z_REAR_TAIL + 0.02);
  const hitchBell = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.075, 0.18, 16), mats.castIron);
  hitchBell.rotation.x = Math.PI / 2;
  hitchBell.position.set(0, railCenterY, ZETROS_DIMS.Z_REAR_TAIL - 0.11);
  const hitchPin = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.24, 12), mats.amberMarker);
  hitchPin.position.set(0, railCenterY + 0.08, ZETROS_DIMS.Z_REAR_TAIL - 0.07);
  hitchGroup.add(hitchFlange, hitchBell, hitchPin);
  frameGroup.add(hitchGroup);

  // Left-rail (+X) Spare Wheel Carrier & Hand Winch (W40.10-1048-00)
  const spareGroup = new THREE.Group();
  const spareBracket = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.26, 0.55), mats.chassisSteel);
  spareBracket.position.set(0.68, 1.08, -0.55);
  const spareTire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.59, 0.59, 0.34, 24),
    mats.tireRubber
  );
  spareTire.rotation.z = Math.PI / 2;
  spareTire.position.set(0.95, 1.04, -0.55);
  spareTire.castShadow = true;
  const spareRim = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.36, 16), mats.rimSteel);
  spareRim.rotation.z = Math.PI / 2;
  spareRim.position.copy(spareTire.position);
  const handWinch = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 12), mats.machinedMetal);
  handWinch.rotation.z = Math.PI / 2;
  handWinch.position.set(0.75, 0.85, -0.55);
  spareGroup.add(spareBracket, spareTire, spareRim, handWinch);
  frameGroup.add(spareGroup);

  // 300 L Steel Fuel Tank & Primary Water Separator (Right rail -X mid-chassis)
  const fuelGroup = new THREE.Group();
  tagComponent(fuelGroup, 'ZET-03-FUEL-TANK', [-1.05, -0.25, 0]);
  const tankBody = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.52, 1.18), mats.chassisSteel);
  tankBody.position.set(-0.78, 0.96, -0.15);
  tankBody.castShadow = true;
  const tankCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 16), mats.machinedMetal);
  tankCap.position.set(-0.88, 1.24, 0.24);
  // Twin tank mounting straps
  for (const zOff of [-0.45, 0.15]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.04), mats.machinedMetal);
    strap.position.set(-0.78, 0.96, zOff);
    fuelGroup.add(strap);
  }
  // Primary spin-on water separator with transparent lower bowl
  const sepBody = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 14), mats.oilFilterOrange);
  sepBody.position.set(-0.62, 1.02, 0.72);
  const sepBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.07, 14), mats.cabGlass);
  sepBowl.position.set(-0.62, 0.88, 0.72);
  fuelGroup.add(tankBody, tankCap, sepBody, sepBowl);
  root.add(fuelGroup);

  // Left-rail (+X) 24 V Battery Box, NATO X127 Jump-Start & Main Switch (W54.10-1073-00)
  const battGroup = new THREE.Group();
  tagComponent(battGroup, 'ZET-17-BATT-ALT', [1.1, -0.2, 0.2]);
  const battBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 0.74), mats.chassisSteel);
  battBox.position.set(0.76, 0.96, 0.56);
  battBox.castShadow = true;
  const battLid = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.04, 0.76), mats.bodyTrimDark);
  battLid.position.set(0.76, 1.18, 0.56);
  const mainSwitch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.09, 12), mats.tailLightRed);
  mainSwitch.rotation.z = Math.PI / 2;
  mainSwitch.position.set(1.03, 1.02, 0.82);
  const natoSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12), mats.amberMarker);
  natoSocket.rotation.z = Math.PI / 2;
  natoSocket.position.set(1.03, 0.86, 0.82);
  battGroup.add(battBox, battLid, mainSwitch, natoSocket);
  root.add(battGroup);

  // Compressed Air Dryer (TB 1374/13x) & Air Reservoirs (Left rail +X)
  const airGroup = new THREE.Group();
  tagComponent(airGroup, 'ZET-15-FLT-AIRDRY', [0.95, -0.35, -0.2]);
  for (const yOff of [0.88, 1.08]) {
    const airTank = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.68, 18), mats.chassisSteel);
    airTank.rotation.x = Math.PI / 2;
    airTank.position.set(0.68, yOff, -1.25);
    airTank.castShadow = true;
    airGroup.add(airTank);
  }
  const dryerBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.18), mats.aluminum);
  dryerBase.position.set(0.66, 0.96, 1.12);
  const dryerCartridge = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.19, 16), mats.machinedMetal);
  dryerCartridge.position.set(0.66, 1.11, 1.12);
  airGroup.add(dryerBase, dryerCartridge);
  root.add(airGroup);

  return root;
}
