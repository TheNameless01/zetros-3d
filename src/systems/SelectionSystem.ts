import * as THREE from 'three';
import type { SceneManager } from '../core/SceneManager';

const SELECT_EMISSIVE = new THREE.Color('#d99b26');
const HOVER_EMISSIVE = new THREE.Color('#4d7fb8');

export class SelectionSystem {
  private readonly sceneManager: SceneManager;
  private readonly componentGroups = new Map<string, THREE.Object3D[]>();
  private readonly highlightedMeshes = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();

  private selectedId: string | null = null;
  private hoveredId: string | null = null;

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager;
  }

  public registerVehicleRoot(root: THREE.Object3D): void {
    this.componentGroups.clear();
    root.traverse((obj) => {
      const cid = obj.userData?.componentId as string | undefined;
      if (cid) {
        const list = this.componentGroups.get(cid) ?? [];
        list.push(obj);
        this.componentGroups.set(cid, list);
      }
    });
  }

  public getSelectedId(): string | null {
    return this.selectedId;
  }

  public getPrimaryObject(componentId: string): THREE.Object3D | null {
    const groups = this.componentGroups.get(componentId);
    return groups && groups.length > 0 ? groups[0] : null;
  }

  public setSelected(componentId: string | null): void {
    if (this.selectedId === componentId) return;
    this.selectedId = componentId;
    this.refreshHighlights();
  }

  public setHovered(componentId: string | null): void {
    if (this.hoveredId === componentId) return;
    this.hoveredId = componentId;
    this.refreshHighlights();
  }

  private clearAllHighlights(): void {
    for (const [mesh, savedMat] of this.highlightedMeshes.entries()) {
      const cloned = mesh.material;
      if (Array.isArray(cloned)) {
        cloned.forEach((m) => m.dispose());
      } else {
        cloned?.dispose();
      }
      mesh.material = savedMat;
    }
    this.highlightedMeshes.clear();
  }

  private applyTint(componentId: string, color: THREE.Color, intensity: number): void {
    const roots = this.componentGroups.get(componentId);
    if (!roots) return;

    for (const root of roots) {
      root.traverse((node) => {
        if (!(node instanceof THREE.Mesh)) return;
        // Skip transparent ghost shells if currently ghosted by CutawaySystem
        if (node.userData?.isGhostedShell) return;
        if (this.highlightedMeshes.has(node)) return;

        const orig = node.material;
        this.highlightedMeshes.set(node, orig);

        const cloneAndTint = (mat: THREE.Material): THREE.Material => {
          const copy = mat.clone();
          if (copy instanceof THREE.MeshStandardMaterial || copy instanceof THREE.MeshPhysicalMaterial) {
            copy.emissive.copy(color);
            copy.emissiveIntensity = intensity;
          }
          return copy;
        };

        node.material = Array.isArray(orig) ? orig.map(cloneAndTint) : cloneAndTint(orig);
      });
    }
  }

  public refreshHighlights(): void {
    this.clearAllHighlights();

    if (this.hoveredId && this.hoveredId !== this.selectedId) {
      this.applyTint(this.hoveredId, HOVER_EMISSIVE, 0.35);
    }
    if (this.selectedId) {
      this.applyTint(this.selectedId, SELECT_EMISSIVE, 0.55);
    }

    this.sceneManager.requestRender();
  }

  public dispose(): void {
    this.clearAllHighlights();
    this.componentGroups.clear();
  }
}
