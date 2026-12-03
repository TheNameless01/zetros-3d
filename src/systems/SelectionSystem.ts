import * as THREE from 'three';
import type { SceneManager } from '../core/SceneManager';

const SELECT_EMISSIVE = new THREE.Color('#FF4D1C');
const HOVER_EMISSIVE = new THREE.Color('#2563eb');
const RELATED_EMISSIVE = new THREE.Color('#d97706');

export class SelectionSystem {
  private readonly sceneManager: SceneManager;
  private readonly componentGroups = new Map<string, THREE.Object3D[]>();
  private readonly highlightedMeshes = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();

  private selectedId: string | null = null;
  private hoveredId: string | null = null;
  private relatedIds = new Set<string>();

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

  public getComponentWorldAnchor(componentId: string): THREE.Vector3 | null {
    const obj = this.getPrimaryObject(componentId);
    if (!obj) return null;
    obj.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(obj);
    if (box.isEmpty()) {
      const p = new THREE.Vector3();
      obj.getWorldPosition(p);
      return p;
    }
    const center = new THREE.Vector3();
    box.getCenter(center);
    return center;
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

  public setRelatedIds(ids: string[]): void {
    this.relatedIds = new Set(ids);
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

    for (const relId of this.relatedIds) {
      if (relId !== this.selectedId) {
        this.applyTint(relId, RELATED_EMISSIVE, 0.34);
      }
    }
    if (this.hoveredId && this.hoveredId !== this.selectedId) {
      this.applyTint(this.hoveredId, HOVER_EMISSIVE, 0.32);
    }
    if (this.selectedId) {
      this.applyTint(this.selectedId, SELECT_EMISSIVE, 0.48);
    }

    this.sceneManager.requestRender();
  }

  public dispose(): void {
    this.clearAllHighlights();
    this.componentGroups.clear();
    this.relatedIds.clear();
  }
}
