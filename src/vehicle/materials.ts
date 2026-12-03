import * as THREE from 'three';

export interface ZetrosMaterialPalette {
  bodyPaint: THREE.MeshStandardMaterial;
  bodyTrimDark: THREE.MeshStandardMaterial;
  chassisSteel: THREE.MeshStandardMaterial;
  castIron: THREE.MeshStandardMaterial;
  machinedMetal: THREE.MeshStandardMaterial;
  engineBlock: THREE.MeshStandardMaterial;
  valveCoverRedOrange: THREE.MeshStandardMaterial;
  aluminum: THREE.MeshStandardMaterial;
  copperBrass: THREE.MeshStandardMaterial;
  tireRubber: THREE.MeshStandardMaterial;
  rimSteel: THREE.MeshStandardMaterial;
  cabGlass: THREE.MeshPhysicalMaterial;
  headlightGlass: THREE.MeshStandardMaterial;
  tailLightRed: THREE.MeshStandardMaterial;
  amberMarker: THREE.MeshStandardMaterial;
  adblueBlue: THREE.MeshStandardMaterial;
  oilFilterOrange: THREE.MeshStandardMaterial;
  fuelHoseDark: THREE.MeshStandardMaterial;
  coolantBlue: THREE.MeshStandardMaterial;
  interiorDash: THREE.MeshStandardMaterial;
  interiorSeat: THREE.MeshStandardMaterial;
  brakeShoeLining: THREE.MeshStandardMaterial;
  airLineBlue: THREE.MeshStandardMaterial;
  markerConfirmed: THREE.MeshStandardMaterial;
  markerConditional: THREE.MeshStandardMaterial;
  markerUnknown: THREE.MeshStandardMaterial;
  markerMaintFree: THREE.MeshStandardMaterial;
  markerManualOil: THREE.MeshStandardMaterial;
}

export function createZetrosMaterials(): ZetrosMaterialPalette {
  return {
    // Classic Mercedes-Benz Zetros Sand-Khaki / Olive Industrial body coat
    bodyPaint: new THREE.MeshStandardMaterial({
      color: 0x7c745a,
      roughness: 0.44,
      metalness: 0.24,
    }),
    bodyTrimDark: new THREE.MeshStandardMaterial({
      color: 0x1e2229,
      roughness: 0.62,
      metalness: 0.18,
    }),
    chassisSteel: new THREE.MeshStandardMaterial({
      color: 0x1c2128,
      roughness: 0.52,
      metalness: 0.52,
    }),
    castIron: new THREE.MeshStandardMaterial({
      color: 0x363d47,
      roughness: 0.58,
      metalness: 0.62,
    }),
    machinedMetal: new THREE.MeshStandardMaterial({
      color: 0xaeb7c2,
      roughness: 0.24,
      metalness: 0.9,
    }),
    engineBlock: new THREE.MeshStandardMaterial({
      color: 0x3b4552,
      roughness: 0.5,
      metalness: 0.65,
    }),
    valveCoverRedOrange: new THREE.MeshStandardMaterial({
      color: 0x2c333d,
      roughness: 0.46,
      metalness: 0.35,
    }),
    aluminum: new THREE.MeshStandardMaterial({
      color: 0xc2c9d1,
      roughness: 0.32,
      metalness: 0.84,
    }),
    copperBrass: new THREE.MeshStandardMaterial({
      color: 0xc88e3d,
      roughness: 0.32,
      metalness: 0.8,
    }),
    tireRubber: new THREE.MeshStandardMaterial({
      color: 0x1a1c20,
      roughness: 0.86,
      metalness: 0.05,
    }),
    rimSteel: new THREE.MeshStandardMaterial({
      color: 0x4b535e,
      roughness: 0.42,
      metalness: 0.68,
    }),
    cabGlass: new THREE.MeshPhysicalMaterial({
      color: 0x99b8d4,
      roughness: 0.08,
      metalness: 0.06,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    }),
    headlightGlass: new THREE.MeshStandardMaterial({
      color: 0xf6f3e8,
      emissive: 0xfff3cc,
      emissiveIntensity: 0.25,
      roughness: 0.16,
      metalness: 0.12,
    }),
    tailLightRed: new THREE.MeshStandardMaterial({
      color: 0xc62828,
      emissive: 0x6e1010,
      emissiveIntensity: 0.22,
      roughness: 0.28,
    }),
    amberMarker: new THREE.MeshStandardMaterial({
      color: 0xe08f1b,
      emissive: 0x6b4308,
      emissiveIntensity: 0.22,
      roughness: 0.32,
    }),
    adblueBlue: new THREE.MeshStandardMaterial({
      color: 0x2166ac,
      roughness: 0.42,
      metalness: 0.14,
    }),
    oilFilterOrange: new THREE.MeshStandardMaterial({
      color: 0xff4d1c,
      roughness: 0.4,
      metalness: 0.16,
    }),
    fuelHoseDark: new THREE.MeshStandardMaterial({
      color: 0x16191e,
      roughness: 0.72,
      metalness: 0.1,
    }),
    coolantBlue: new THREE.MeshStandardMaterial({
      color: 0x2b8cbe,
      roughness: 0.32,
      metalness: 0.1,
      transparent: true,
      opacity: 0.72,
    }),
    interiorDash: new THREE.MeshStandardMaterial({
      color: 0x2a2f38,
      roughness: 0.72,
      metalness: 0.12,
    }),
    interiorSeat: new THREE.MeshStandardMaterial({
      color: 0x3b3f46,
      roughness: 0.82,
      metalness: 0.06,
    }),
    brakeShoeLining: new THREE.MeshStandardMaterial({
      color: 0x9b4f2b,
      roughness: 0.7,
      metalness: 0.2,
    }),
    airLineBlue: new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      roughness: 0.5,
      metalness: 0.12,
    }),
    markerConfirmed: new THREE.MeshStandardMaterial({
      color: 0x059669,
      emissive: 0x047857,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.2,
    }),
    markerConditional: new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.42,
      roughness: 0.25,
      metalness: 0.2,
    }),
    markerUnknown: new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.42,
      roughness: 0.28,
      metalness: 0.2,
    }),
    markerMaintFree: new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      emissive: 0x1f2937,
      emissiveIntensity: 0.25,
      roughness: 0.4,
      metalness: 0.3,
    }),
    markerManualOil: new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0xb45309,
      emissiveIntensity: 0.42,
      roughness: 0.28,
      metalness: 0.2,
    }),
  };
}
