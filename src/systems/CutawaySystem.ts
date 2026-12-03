import * as THREE from 'three';
import type { SceneManager } from '../core/SceneManager';
import type { SelectionSystem } from './SelectionSystem';

export class CutawaySystem {
  private readonly sceneManager: SceneManager;
  private readonly selectionSystem: SelectionSystem;
  private readonly ghostedMeshes = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  private shellMeshes: THREE.Mesh[] = [];
  private active = false;

  constructor(sceneManager: SceneManager, selectionSystem: SelectionSystem) {
    this.sceneManager = sceneManager;
    this.selectionSystem = selectionSystem;
  }

  public registerVehicleRoot(root: THREE.Object3D): void {
    this.setEnabled(false);
    this.shellMeshes = [];
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.userData?.cutawayShell) {
        this.shellMeshes.push(obj);
      }
    });
  }

  public isEnabled(): boolean {
    return this.active;
  }

  public setEnabled(enabled: boolean): void {
    if (this.active === enabled) return;
    this.active = enabled;

    // Clear active selection tint before swapping ghost shell materials
    if (enabled) {
      for (const mesh of this.shellMeshes) {
        if (this.ghostedMeshes.has(mesh)) continue;
        const baseMat = mesh.material;
        this.ghostedMeshes.set(mesh, baseMat);
        mesh.userData.isGhostedShell = true;

        const ghostMat = new THREE.MeshStandardMaterial({
          color: 0x6f8ca8,
          roughness: 0.35,
          metalness: 0.15,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        mesh.material = ghostMat;
        mesh.castShadow = false;
      }
    } else {
      for (const [mesh, origMat] of this.ghostedMeshes.entries()) {
        const ghost = mesh.material;
        if (Array.isArray(ghost)) {
          ghost.forEach((m) => m.dispose());
        } else {
          ghost?.dispose();
        }
        mesh.material = origMat;
        mesh.userData.isGhostedShell = false;
        mesh.castShadow = !this.sceneManager.isSoftwareGl;
      }
      this.ghostedMeshes.clear();
    }

    this.selectionSystem.refreshHighlights();
    this.sceneManager.requestRender();
  }

  public dispose(): void {
    this.setEnabled(false);
    this.shellMeshes = [];
  }
}
