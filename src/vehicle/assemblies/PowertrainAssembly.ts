import * as THREE from 'three';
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

function createPropshaftSegment(
  start: THREE.Vector3,
  end: THREE.Vector3,
  mats: ZetrosMaterialPalette
): THREE.Group {
  const group = new THREE.Group();
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, Math.max(len - 0.16, 0.12), 14),
    mats.chassisSteel
  );
  tube.castShadow = true;

  // Slip-spline sleeve near front end
  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.056, Math.min(len * 0.25, 0.24), 14),
    mats.castIron
  );
  sleeve.position.y = len * 0.22;

  // Dual U-joint yokes at ends
  const yokeGeo = new THREE.BoxGeometry(0.11, 0.1, 0.11);
  const yokeA = new THREE.Mesh(yokeGeo, mats.machinedMetal);
  yokeA.position.y = len * 0.5 - 0.05;
  const yokeB = new THREE.Mesh(yokeGeo, mats.machinedMetal);
  yokeB.position.y = -len * 0.5 + 0.05;

  group.add(tube, sleeve, yokeA, yokeB);
  group.position.copy(mid);
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return group;
}

export function buildPowertrainAssembly(mats: ZetrosMaterialPalette): THREE.Group {
  const root = new THREE.Group();
  root.name = 'powertrain';

  // 1. Cooling Stack: Radiator, Intercooler, Visco Fan & Expansion Tank (ZET-05-COOLING)
  const coolGroup = new THREE.Group();
  tagComponent(coolGroup, 'ZET-05-COOLING', [0, 0.35, 1.15]);
  const radiatorCore = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.72, 0.12), mats.aluminum);
  radiatorCore.position.set(0, 1.5, 3.68);
  radiatorCore.castShadow = true;
  const intercooler = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.56, 0.08), mats.machinedMetal);
  intercooler.position.set(0, 1.48, 3.8);
  const fanShroud = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.14, 20), mats.bodyTrimDark);
  fanShroud.rotation.x = Math.PI / 2;
  fanShroud.position.set(0, 1.44, 3.54);
  const expansionTank = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.24), mats.coolantBlue);
  expansionTank.position.set(0.42, 1.92, 2.66);
  coolGroup.add(radiatorCore, intercooler, fanShroud, expansionTank);
  root.add(coolGroup);

  // 2. OM 926 LA Inline-6 Engine Block, Valve Cover, PLD Pumps & Filters (ZET-02-OM926LA)
  const engGroup = new THREE.Group();
  tagComponent(engGroup, 'ZET-02-OM926LA', [0, 0.85, 0.25]);
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 1.18), mats.engineBlock);
  block.position.set(0, 1.38, 2.8);
  block.castShadow = true;
  const sump = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.24, 1.06), mats.chassisSteel);
  sump.position.set(0, 0.96, 2.78);
  const valveCover = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 1.12), mats.castIron);
  valveCover.position.set(0, 1.78, 2.8);
  valveCover.castShadow = true;

  // 6 individual PLD unit pumps along left (+X) side of OM 926 LA block
  for (let i = 0; i < 6; i++) {
    const pld = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.18, 10), mats.machinedMetal);
    pld.position.set(0.3, 1.5, 3.24 - i * 0.175);
    engGroup.add(pld);
  }

  // Oil filter housing (HU 945/2x) & Secondary Fuel Filter (PU 1046/1x) on left/front
  const oilFilterCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.25, 14), mats.oilFilterOrange);
  oilFilterCap.position.set(0.36, 1.34, 3.12);
  const fuelFilterSec = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.18, 14), mats.amberMarker);
  fuelFilterSec.position.set(0.36, 1.36, 2.52);

  // Poly-V Belt pulleys at front face of block
  for (const [py, pr] of [
    [1.24, 0.11],
    [1.48, 0.085],
    [1.42, 0.055],
  ]) {
    const pulley = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr, 0.05, 16), mats.machinedMetal);
    pulley.rotation.x = Math.PI / 2;
    pulley.position.set(py === 1.42 ? -0.18 : 0, py, 3.42);
    engGroup.add(pulley);
  }

  // Turbocharger snail on right (-X) exhaust side
  const turbo = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16), mats.castIron);
  turbo.rotation.x = Math.PI / 2;
  turbo.position.set(-0.36, 1.54, 2.66);

  engGroup.add(block, sump, valveCover, oilFilterCap, fuelFilterSec, turbo);
  root.add(engGroup);

  // 3. Exhaust System, Muffler & Euro 5 SCR / AdBlue Tank (ZET-07-EXHAUST-SCR)
  const exhGroup = new THREE.Group();
  tagComponent(exhGroup, 'ZET-07-EXHAUST-SCR', [-0.95, -0.15, 0]);
  const downPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1.05, 12), mats.aluminum);
  downPipe.rotation.x = Math.PI * 0.35;
  downPipe.position.set(-0.38, 1.24, 2.15);
  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.88, 20), mats.aluminum);
  muffler.rotation.x = Math.PI / 2;
  muffler.position.set(-0.72, 1.04, 1.3);
  muffler.castShadow = true;
  // Euro 5 BlueTec AdBlue tank right side behind front fender (-X)
  const adblueTank = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.46), mats.adblueBlue);
  adblueTank.position.set(-0.76, 1.02, 1.98);
  const adblueCap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 12), mats.adblueBlue);
  adblueCap.position.set(-0.84, 1.25, 1.98);
  exhGroup.add(downPipe, muffler, adblueTank, adblueCap);
  root.add(exhGroup);

  // 4. G 131-9 9-Speed Gearbox & 395 mm Clutch Bellhousing (ZET-08-G131-CLUTCH)
  const gbxGroup = new THREE.Group();
  tagComponent(gbxGroup, 'ZET-08-G131-CLUTCH', [0, -0.45, 0.15]);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.32, 18), mats.aluminum);
  bell.rotation.x = Math.PI / 2;
  bell.position.set(0, 1.14, 2.06);
  const gbxMain = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 0.68), mats.aluminum);
  gbxMain.position.set(0, 1.12, 1.58);
  gbxMain.castShadow = true;
  gbxGroup.add(bell, gbxMain);
  root.add(gbxGroup);

  // 5. VG 1700-3W 3-Shaft Drop Transfer Case (ZET-09-VG1700)
  const vgGroup = new THREE.Group();
  tagComponent(vgGroup, 'ZET-09-VG1700', [0, -0.65, 0]);
  const vgBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.48), mats.castIron);
  vgBody.position.set(0, 0.9, 0.12);
  vgBody.castShadow = true;
  const vgLowerDrop = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.56, 16), mats.castIron);
  vgLowerDrop.rotation.x = Math.PI / 2;
  vgLowerDrop.position.set(0, 0.72, 0.1);
  vgGroup.add(vgBody, vgLowerDrop);
  root.add(vgGroup);

  // 6. Four Propeller Shafts (ZET-PS-DRIVELINE) — Zero center carrier bearings!
  const psGroup = new THREE.Group();
  tagComponent(psGroup, 'ZET-PS-DRIVELINE', [0, -0.85, 0]);

  // Shaft 1: G 131-9 -> VG 1700-3W upper input
  psGroup.add(
    createPropshaftSegment(
      new THREE.Vector3(0, 1.08, 1.24),
      new THREE.Vector3(0, 1.02, 0.36),
      mats
    )
  );
  // Shaft 2: VG 1700-3W lower front -> AL7 front axle pinion
  psGroup.add(
    createPropshaftSegment(
      new THREE.Vector3(0, 0.72, -0.14),
      new THREE.Vector3(0, 0.66, 2.34),
      mats
    )
  );
  // Shaft 3: VG 1700-3W lower rear -> HD7 through-drive input (single continuous shaft!)
  psGroup.add(
    createPropshaftSegment(
      new THREE.Vector3(0, 0.72, -0.18),
      new THREE.Vector3(0, 0.84, -1.9),
      mats
    )
  );
  // Shaft 4: HD7 rear through-drive -> HL7 rear axle pinion
  psGroup.add(
    createPropshaftSegment(
      new THREE.Vector3(0, 0.84, -2.4),
      new THREE.Vector3(0, 0.66, -3.35),
      mats
    )
  );

  root.add(psGroup);
  return root;
}
