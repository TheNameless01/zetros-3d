import * as THREE from 'three';

export interface ZetrosMaterialPalette {
  bodyPaint: THREE.MeshStandardMaterial;
  bodyTrimDark: THREE.MeshStandardMaterial;
  chassisSteel: THREE.MeshStandardMaterial;
  castIron: THREE.MeshStandardMaterial;
  machinedMetal: THREE.MeshStandardMaterial;
  engineBlock: THREE.MeshStandardMaterial;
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
  coolantBlue: THREE.MeshStandardMaterial;
  lubeCatA: THREE.MeshStandardMaterial;
  lubeCatB: THREE.MeshStandardMaterial;
}

export function createZetrosMaterials(): ZetrosMaterialPalette {
  return {
    // Classic Mercedes-Benz Zetros Sand-Khaki / Olive Industrial body coat
    bodyPaint: new THREE.MeshStandardMaterial({
      color: 0x7e765c,
      roughness: 0.46,
      metalness: 0.22,
    }),
    bodyTrimDark: new THREE.MeshStandardMaterial({
      color: 0x20252d,
      roughness: 0.68,
      metalness: 0.15,
    }),
    chassisSteel: new THREE.MeshStandardMaterial({
      color: 0x1a1f27,
      roughness: 0.54,
      metalness: 0.48,
    }),
    castIron: new THREE.MeshStandardMaterial({
      color: 0x313842,
      roughness: 0.62,
      metalness: 0.58,
    }),
    machinedMetal: new THREE.MeshStandardMaterial({
      color: 0x9aa4b2,
      roughness: 0.28,
      metalness: 0.88,
    }),
    engineBlock: new THREE.MeshStandardMaterial({
      color: 0x3b444f,
      roughness: 0.55,
      metalness: 0.62,
    }),
    aluminum: new THREE.MeshStandardMaterial({
      color: 0xb6bec8,
      roughness: 0.34,
      metalness: 0.82,
    }),
    copperBrass: new THREE.MeshStandardMaterial({
      color: 0xc28a3d,
      roughness: 0.36,
      metalness: 0.78,
    }),
    tireRubber: new THREE.MeshStandardMaterial({
      color: 0x16181c,
      roughness: 0.88,
      metalness: 0.04,
    }),
    rimSteel: new THREE.MeshStandardMaterial({
      color: 0x4b535e,
      roughness: 0.44,
      metalness: 0.66,
    }),
    cabGlass: new THREE.MeshPhysicalMaterial({
      color: 0x89a8c4,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    }),
    headlightGlass: new THREE.MeshStandardMaterial({
      color: 0xf4efe0,
      emissive: 0xfff0cc,
      emissiveIntensity: 0.32,
      roughness: 0.18,
      metalness: 0.1,
    }),
    tailLightRed: new THREE.MeshStandardMaterial({
      color: 0xb92b27,
      emissive: 0x701210,
      emissiveIntensity: 0.28,
      roughness: 0.3,
    }),
    amberMarker: new THREE.MeshStandardMaterial({
      color: 0xd99021,
      emissive: 0x6b4308,
      emissiveIntensity: 0.25,
      roughness: 0.35,
    }),
    adblueBlue: new THREE.MeshStandardMaterial({
      color: 0x2968a8,
      roughness: 0.45,
      metalness: 0.12,
    }),
    oilFilterOrange: new THREE.MeshStandardMaterial({
      color: 0xc46d25,
      roughness: 0.45,
      metalness: 0.18,
    }),
    coolantBlue: new THREE.MeshStandardMaterial({
      color: 0x3b8ea5,
      roughness: 0.38,
      metalness: 0.1,
      transparent: true,
      opacity: 0.78,
    }),
    lubeCatA: new THREE.MeshStandardMaterial({
      color: 0x1fbf75,
      emissive: 0x0e6e42,
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.2,
    }),
    lubeCatB: new THREE.MeshStandardMaterial({
      color: 0x3ca0f0,
      emissive: 0x165385,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.2,
    }),
  };
}
