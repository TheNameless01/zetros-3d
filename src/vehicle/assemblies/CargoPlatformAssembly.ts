import * as THREE from 'three';
import { ZETROS_DIMS } from '../ZetrosDimensions';
import type { ZetrosMaterialPalette } from '../materials';

export function buildCargoPlatformAssembly(mats: ZetrosMaterialPalette): THREE.Group {
  const root = new THREE.Group();
  root.name = 'cargo_platform';

  const platformGroup = new THREE.Group();
  platformGroup.userData.componentId = 'ZET-20-CARGO-MOUNT';
  platformGroup.userData.isBlockout = true;
  platformGroup.userData.explodeVector = [0, 1.35, -0.45];
  root.add(platformGroup);

  const bedLen = ZETROS_DIMS.CARGO_Z_FRONT - ZETROS_DIMS.CARGO_Z_REAR; // 6.20 m
  const bedCenterZ = (ZETROS_DIMS.CARGO_Z_FRONT + ZETROS_DIMS.CARGO_Z_REAR) * 0.5; // -2.35 m

  // Subframe longitudinal runners (stays solid in X-Ray cutaway so CR4 mounts remain clear!)
  const runnerGeo = new THREE.BoxGeometry(0.08, 0.14, bedLen - 0.12);
  for (const side of [-1, 1]) {
    const runner = new THREE.Mesh(runnerGeo, mats.chassisSteel);
    runner.position.set(side * ZETROS_DIMS.FRAME_RAIL_X, ZETROS_DIMS.FRAME_TOP_Y + 0.08, bedCenterZ);
    runner.castShadow = true;
    platformGroup.add(runner);
  }

  // CR4 Low-Torsion Disc-Spring Mounting Brackets along frame rails (N60.00-2247-00)
  for (const zBracket of [0.35, -0.95, -2.25, -3.55, -4.95]) {
    for (const side of [-1, 1]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.14), mats.amberMarker);
      bracket.position.set(side * (ZETROS_DIMS.FRAME_RAIL_X + 0.075), ZETROS_DIMS.FRAME_TOP_Y + 0.02, zBracket);
      platformGroup.add(bracket);
    }
  }

  // Cargo deck & dropsides (marked cutawayShell = true so X-Ray reveals rear axles & CR4 mounts!)
  const cargoShell = new THREE.Group();

  const floorDeck = new THREE.Mesh(
    new THREE.BoxGeometry(ZETROS_DIMS.CARGO_WIDTH, 0.08, bedLen),
    mats.bodyTrimDark
  );
  floorDeck.position.set(0, ZETROS_DIMS.CARGO_FLOOR_TOP_Y - 0.04, bedCenterZ);
  floorDeck.castShadow = true;
  floorDeck.receiveShadow = true;
  cargoShell.add(floorDeck);

  // Front steel headboard (cab protection)
  const headboard = new THREE.Mesh(
    new THREE.BoxGeometry(ZETROS_DIMS.CARGO_WIDTH, 0.92, 0.07),
    mats.bodyPaint
  );
  headboard.position.set(0, ZETROS_DIMS.CARGO_FLOOR_TOP_Y + 0.46, ZETROS_DIMS.CARGO_Z_FRONT - 0.035);
  headboard.castShadow = true;
  cargoShell.add(headboard);

  // Left & Right 500 mm dropside panels + hinge pillars
  for (const side of [-1, 1]) {
    const sideBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, ZETROS_DIMS.CARGO_SIDE_HEIGHT, bedLen - 0.08),
      mats.bodyPaint
    );
    sideBoard.position.set(
      side * (ZETROS_DIMS.CARGO_WIDTH * 0.5 - 0.03),
      ZETROS_DIMS.CARGO_FLOOR_TOP_Y + ZETROS_DIMS.CARGO_SIDE_HEIGHT * 0.5,
      bedCenterZ
    );
    sideBoard.castShadow = true;
    cargoShell.add(sideBoard);
  }

  // Rear dropside tailgate
  const tailgate = new THREE.Mesh(
    new THREE.BoxGeometry(ZETROS_DIMS.CARGO_WIDTH, ZETROS_DIMS.CARGO_SIDE_HEIGHT, 0.06),
    mats.bodyPaint
  );
  tailgate.position.set(
    0,
    ZETROS_DIMS.CARGO_FLOOR_TOP_Y + ZETROS_DIMS.CARGO_SIDE_HEIGHT * 0.5,
    ZETROS_DIMS.CARGO_Z_REAR + 0.03
  );
  tailgate.castShadow = true;
  cargoShell.add(tailgate);

  cargoShell.traverse((node) => {
    if (node instanceof THREE.Mesh) {
      node.userData.cutawayShell = true;
    }
  });
  platformGroup.add(cargoShell);

  return root;
}
