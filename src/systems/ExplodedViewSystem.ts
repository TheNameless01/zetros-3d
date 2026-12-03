import * as THREE from 'three';
import type { SceneManager } from '../core/SceneManager';

interface ExplodableItem {
  object: THREE.Object3D;
  restPosition: THREE.Vector3;
  explodeVector: THREE.Vector3;
}

export class ExplodedViewSystem {
  private readonly sceneManager: SceneManager;
  private readonly items: ExplodableItem[] = [];
  private targetFactor = 0;
  private currentFactor = 0;
  private removeTick: () => void;

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager;
    this.removeTick = this.sceneManager.addTickCallback((dt) => this.update(dt));
  }

  public registerVehicleRoot(root: THREE.Object3D): void {
    this.items.length = 0;
    root.traverse((obj) => {
      const vec = obj.userData?.explodeVector as THREE.Vector3 | [number, number, number] | undefined;
      if (!vec) return;
      const explodeVec = Array.isArray(vec)
        ? new THREE.Vector3(vec[0], vec[1], vec[2])
        : vec.clone();
      this.items.push({
        object: obj,
        restPosition: obj.position.clone(),
        explodeVector: explodeVec,
      });
    });
  }

  public setTargetFactor(factor: number): void {
    this.targetFactor = THREE.MathUtils.clamp(factor, 0, 1);
    this.sceneManager.requestRender();
  }

  public getTargetFactor(): number {
    return this.targetFactor;
  }

  public reset(): void {
    this.setTargetFactor(0);
  }

  private update(dt: number): boolean {
    if (Math.abs(this.currentFactor - this.targetFactor) < 0.0008) {
      if (this.currentFactor !== this.targetFactor) {
        this.currentFactor = this.targetFactor;
        this.applyPositions();
      }
      return false;
    }

    this.currentFactor = THREE.MathUtils.damp(this.currentFactor, this.targetFactor, 8.5, dt);
    this.applyPositions();
    return true;
  }

  private applyPositions(): void {
    for (const item of this.items) {
      item.object.position
        .copy(item.restPosition)
        .addScaledVector(item.explodeVector, this.currentFactor);
    }
  }

  public dispose(): void {
    this.removeTick();
    this.items.length = 0;
  }
}
