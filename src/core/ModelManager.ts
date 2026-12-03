import * as THREE from 'three';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import type { AssemblyGroupId, AssetSlotStatus } from '../data/types';

/**
 * ModelManager tracks all 19 procedural Three.js mechanical assembly groups
 * registered in the central Zetros vehicle hierarchy.
 */
export class ModelManager {
  private readonly slots = new Map<AssemblyGroupId, AssetSlotStatus>();
  private readonly slotContainers = new Map<AssemblyGroupId, THREE.Group>();

  constructor() {
    for (const meta of ASSEMBLIES_MANIFEST) {
      this.slots.set(meta.id, {
        assemblyId: meta.id,
        status: 'procedural-3d',
        note: 'Procedural 1:1 metric Three.js mechanical geometry.',
      });
    }
  }

  public registerProceduralSlot(assemblyId: AssemblyGroupId, group: THREE.Group): void {
    this.slotContainers.set(assemblyId, group);
  }

  public getSlot(assemblyId: AssemblyGroupId): THREE.Group | undefined {
    return this.slotContainers.get(assemblyId);
  }

  public getSlotStatuses(): AssetSlotStatus[] {
    return Array.from(this.slots.values());
  }
}
