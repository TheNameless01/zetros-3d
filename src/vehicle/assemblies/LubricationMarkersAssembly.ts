import * as THREE from 'three';
import { ZETROS_DIMS } from '../ZetrosDimensions';
import type { ZetrosMaterialPalette } from '../materials';

function createMarkerMesh(
  pos: [number, number, number],
  mat: THREE.Material,
  radius = 0.042
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 10), mat);
  m.position.set(...pos);
  return m;
}

/**
 * Builds spatial lubrication beacons separating Category A (Confirmed = 10 physical nipples)
 * from Category B (Configuration-Dependent conditional positions).
 */
export function buildLubricationMarkersAssembly(mats: ZetrosMaterialPalette): THREE.Group {
  const root = new THREE.Group();
  root.name = 'lubrication_markers';

  // Category A: 10 Confirmed Nipples (4 Front Kingpins + 6 Drum-Brake S-Cam Brackets)
  const catAGroup = new THREE.Group();
  catAGroup.userData.componentId = 'ZET-LUBE-CAT-A';
  catAGroup.userData.isBlockout = true;

  // 4x Front Axle AL7 Kingpin Bearing Caps (FL/FR Upper & Lower)
  for (const side of [-1, 1]) {
    catAGroup.add(createMarkerMesh([side * 0.82, ZETROS_DIMS.TIRE_RADIUS + 0.21, ZETROS_DIMS.Z_AXLE_1], mats.lubeCatA));
    catAGroup.add(createMarkerMesh([side * 0.82, ZETROS_DIMS.TIRE_RADIUS - 0.21, ZETROS_DIMS.Z_AXLE_1], mats.lubeCatA));
  }

  // 6x Drum-Brake S-Camshaft Bearing Brackets (FL, FR, RL1, RR1, RL2, RR2)
  for (const zAxle of [ZETROS_DIMS.Z_AXLE_1, ZETROS_DIMS.Z_AXLE_2, ZETROS_DIMS.Z_AXLE_3]) {
    for (const side of [-1, 1]) {
      catAGroup.add(createMarkerMesh([side * 0.69, ZETROS_DIMS.TIRE_RADIUS - 0.08, zAxle - 0.08], mats.lubeCatA));
    }
  }
  root.add(catAGroup);

  // Category B: Representative Configuration-Dependent Locations (Propshafts, Steering Ends, Rear Hitch)
  const catBGroup = new THREE.Group();
  catBGroup.userData.componentId = 'ZET-LUBE-CAT-B';
  catBGroup.userData.isBlockout = true;

  const catBPositions: Array<[number, number, number]> = [
    // Propshaft 1-4 U-joints (8x) + slip splines (4x)
    [0, 1.07, 1.2],
    [0, 1.04, 0.8],
    [0, 1.02, 0.38],
    [0, 0.72, -0.05],
    [0, 0.69, 1.15],
    [0, 0.66, 2.3],
    [0, 0.72, -0.25],
    [0, 0.78, -1.05],
    [0, 0.84, -1.86],
    [0, 0.83, -2.44],
    [0, 0.75, -2.88],
    [0, 0.66, -3.32],
    // Rear Ringfeder jaw hitch (main + swivel)
    [0, 1.08, ZETROS_DIMS.Z_REAR_TAIL - 0.04],
    [0, 1.08, ZETROS_DIMS.Z_REAR_TAIL + 0.06],
    // Drag link & tie rod ends (4x)
    [0.68, 0.78, 3.0],
    [0.76, 0.65, 2.6],
    [0.74, 0.56, ZETROS_DIMS.Z_AXLE_1 - 0.22],
    [-0.74, 0.56, ZETROS_DIMS.Z_AXLE_1 - 0.22],
  ];

  for (const pos of catBPositions) {
    catBGroup.add(createMarkerMesh(pos, mats.lubeCatB, 0.036));
  }
  root.add(catBGroup);

  return root;
}
