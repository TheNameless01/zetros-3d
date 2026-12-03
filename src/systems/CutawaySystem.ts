import * as THREE from 'three';
import type { SceneManager } from '../core/SceneManager';
import type { SelectionSystem } from './SelectionSystem';

/**
 * Manages two distinct educational visualization modes:
 * 1) X-Ray Mode: Exterior shells (`userData.xrayShell`) become semi-transparent (`depthWrite: false`)
 *    to reveal internal engine, cockpit, and drivetrain components simultaneously.
 * 2) Cutaway Mode: Real Three.js clipping plane (`localClippingEnabled = true`) slicing exterior cab,
 *    hood, valve cover, and brake drums along X = +0.18 m plus controlled cutaway panel removal
 *    (`userData.cutawayRemovePanel`) so internal cylinder head, brake shoes, S-cams, and seats show cleanly.
 */
export class CutawaySystem {
  private readonly sceneManager: SceneManager;
  private readonly selectionSystem: SelectionSystem;

  private readonly xraySavedMats = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  private readonly cutawayClippedMats = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  private readonly hiddenCutawayPanels: THREE.Object3D[] = [];

  private xrayMeshes: THREE.Mesh[] = [];
  private clippableMeshes: THREE.Mesh[] = [];
  private cutawayPanels: THREE.Object3D[] = [];

  private readonly sectionPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), -0.14);
  private sectionOffset = 0.14;

  private xrayActive = false;
  private cutawayActive = false;

  constructor(sceneManager: SceneManager, selectionSystem: SelectionSystem) {
    this.sceneManager = sceneManager;
    this.selectionSystem = selectionSystem;
  }

  public registerVehicleRoot(root: THREE.Object3D): void {
    this.setXRayEnabled(false);
    this.setCutawayEnabled(false);
    this.xrayMeshes = [];
    this.clippableMeshes = [];
    this.cutawayPanels = [];

    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        if (obj.userData?.xrayShell || obj.userData?.cutawayShell) {
          this.xrayMeshes.push(obj);
        }
        if (obj.userData?.cutawayClippable) {
          this.clippableMeshes.push(obj);
        }
      }
      if (obj.userData?.cutawayRemovePanel) {
        this.cutawayPanels.push(obj);
      }
    });
  }

  public isXRayEnabled(): boolean {
    return this.xrayActive;
  }

  public isCutawayEnabled(): boolean {
    return this.cutawayActive;
  }

  public getSectionOffset(): number {
    return this.sectionOffset;
  }

  public setSectionOffset(offsetMeters: number): void {
    this.sectionOffset = THREE.MathUtils.clamp(offsetMeters, -1.25, 1.25);
    this.sectionPlane.constant = -this.sectionOffset;
    if (this.cutawayActive) {
      this.sceneManager.requestRender();
    }
  }

  public setXRayEnabled(enabled: boolean): void {
    if (this.xrayActive === enabled) return;
    this.xrayActive = enabled;
    this.recomputeMaterials();
  }

  public setCutawayEnabled(enabled: boolean): void {
    if (this.cutawayActive === enabled) return;
    this.cutawayActive = enabled;
    this.recomputeMaterials();
  }

  private restoreAllOverrides(): void {
    for (const [mesh, origMat] of this.xraySavedMats.entries()) {
      const mat = mesh.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else mat?.dispose();
      mesh.material = origMat;
      mesh.userData.isGhostedShell = false;
      mesh.castShadow = !this.sceneManager.isSoftwareGl;
    }
    this.xraySavedMats.clear();

    for (const [mesh, origMat] of this.cutawayClippedMats.entries()) {
      const mat = mesh.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else mat?.dispose();
      mesh.material = origMat;
    }
    this.cutawayClippedMats.clear();

    for (const panel of this.hiddenCutawayPanels) {
      panel.visible = true;
    }
    this.hiddenCutawayPanels.length = 0;
  }

  private recomputeMaterials(): void {
    this.restoreAllOverrides();

    if (this.cutawayActive) {
      this.sectionPlane.constant = -this.sectionOffset;
      for (const panel of this.cutawayPanels) {
        if (panel.visible) {
          panel.visible = false;
          this.hiddenCutawayPanels.push(panel);
        }
      }
      for (const mesh of this.clippableMeshes) {
        const orig = mesh.material;
        this.cutawayClippedMats.set(mesh, orig);
        const cloneWithClip = (m: THREE.Material): THREE.Material => {
          const copy = m.clone();
          copy.clippingPlanes = [this.sectionPlane];
          copy.clipShadows = true;
          copy.side = THREE.DoubleSide;
          return copy;
        };
        mesh.material = Array.isArray(orig) ? orig.map(cloneWithClip) : cloneWithClip(orig);
      }
    }

    if (this.xrayActive) {
      for (const mesh of this.xrayMeshes) {
        if (this.xraySavedMats.has(mesh)) continue;
        // If already cloned by cutaway, restore/save cleanly
        const currentMat = mesh.material;
        this.xraySavedMats.set(mesh, currentMat);
        mesh.userData.isGhostedShell = true;

        const ghostMat = new THREE.MeshStandardMaterial({
          color: 0x6c7a89,
          roughness: 0.35,
          metalness: 0.12,
          transparent: true,
          opacity: 0.18,
          depthWrite: false,
          side: THREE.DoubleSide,
          clippingPlanes: this.cutawayActive && mesh.userData?.cutawayClippable ? [this.sectionPlane] : null,
        });
        mesh.material = ghostMat;
        mesh.castShadow = false;
      }
    }

    this.selectionSystem.refreshHighlights();
    this.sceneManager.requestRender();
  }

  public dispose(): void {
    this.xrayActive = false;
    this.cutawayActive = false;
    this.restoreAllOverrides();
    this.xrayMeshes = [];
    this.clippableMeshes = [];
    this.cutawayPanels = [];
  }
}
