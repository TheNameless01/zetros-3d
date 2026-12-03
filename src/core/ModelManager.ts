import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import type { AssemblyGroupId, AssetSlotStatus } from '../data/types';

/**
 * ModelManager bridges Three.js GLTFLoader with the Zetros procedural blockout slots.
 * When genuine OEM/workshop .glb assemblies are supplied in `public/models/zetros/`,
 * calling `loadGlbIntoSlot()` replaces the procedural placeholder cleanly while preserving
 * `userData.componentId`, visibility, and explode transforms.
 */
export class ModelManager {
  private readonly loadingManager: THREE.LoadingManager;
  private readonly gltfLoader: GLTFLoader;
  private readonly slots = new Map<AssemblyGroupId, AssetSlotStatus>();
  private readonly slotContainers = new Map<AssemblyGroupId, THREE.Group>();

  constructor() {
    this.loadingManager = new THREE.LoadingManager();
    this.gltfLoader = new GLTFLoader(this.loadingManager);

    for (const meta of ASSEMBLIES_MANIFEST) {
      this.slots.set(meta.id, {
        assemblyId: meta.id,
        glbSlotPath: meta.glbSlotPath,
        status: 'procedural-blockout',
        note: 'Using 1:1 metric procedural blockout; drop OEM .glb into slot to replace.',
      });
    }
  }

  public registerProceduralSlot(assemblyId: AssemblyGroupId, group: THREE.Group): void {
    this.slotContainers.set(assemblyId, group);
  }

  public getSlotStatuses(): AssetSlotStatus[] {
    return Array.from(this.slots.values());
  }

  public async loadGlbIntoSlot(assemblyId: AssemblyGroupId, url: string): Promise<boolean> {
    const targetGroup = this.slotContainers.get(assemblyId);
    if (!targetGroup) return false;

    const current = this.slots.get(assemblyId);
    if (current) {
      current.status = 'loading';
    }

    try {
      const gltf = await this.gltfLoader.loadAsync(url);
      // Clear existing procedural children cleanly
      while (targetGroup.children.length > 0) {
        const child = targetGroup.children[0];
        targetGroup.remove(child);
      }
      gltf.scene.traverse((node) => {
        if (node instanceof THREE.Mesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });
      targetGroup.add(gltf.scene);

      if (current) {
        current.status = 'glb-loaded';
        current.glbSlotPath = url;
        current.note = 'External GLB assembly loaded via GLTFLoader.';
      }
      return true;
    } catch {
      if (current) {
        current.status = 'procedural-blockout';
        current.note = 'GLB unavailable; retained procedural blockout fallback.';
      }
      return false;
    }
  }
}
