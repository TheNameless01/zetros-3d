import * as THREE from 'three';
import type { SceneManager } from '../core/SceneManager';
import type { AssemblyGroupId } from '../data/types';

interface ExplodableItem {
  object: THREE.Object3D;
  assemblyId: AssemblyGroupId | 'overlay';
  restPosition: THREE.Vector3;
  explodeVector: THREE.Vector3;
  currentFactor: number;
}

export class ExplodedViewSystem {
  private readonly sceneManager: SceneManager;
  private readonly items: ExplodableItem[] = [];
  private globalTarget = 0;
  private subsystemTargets = new Map<AssemblyGroupId, number>();
  private playing = false;
  private playDirection: 1 | -1 = 1;
  private onProgressChange?: (factor: number, isPlaying: boolean) => void;
  private removeTick: () => void;

  constructor(
    sceneManager: SceneManager,
    onProgressChange?: (factor: number, isPlaying: boolean) => void
  ) {
    this.sceneManager = sceneManager;
    this.onProgressChange = onProgressChange;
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
      const assemblyId = (obj.userData?.assemblyId as AssemblyGroupId | undefined) ?? this.findAncestorAssembly(obj);
      this.items.push({
        object: obj,
        assemblyId,
        restPosition: obj.position.clone(),
        explodeVector: explodeVec,
        currentFactor: 0,
      });
    });
  }

  private findAncestorAssembly(obj: THREE.Object3D): AssemblyGroupId | 'overlay' {
    let cur: THREE.Object3D | null = obj;
    while (cur) {
      if (cur.userData?.assemblyId) {
        return cur.userData.assemblyId as AssemblyGroupId;
      }
      cur = cur.parent;
    }
    return 'overlay';
  }

  public setTargetFactor(factor: number): void {
    this.globalTarget = THREE.MathUtils.clamp(factor, 0, 1);
    this.sceneManager.requestRender();
  }

  public getTargetFactor(): number {
    return this.globalTarget;
  }

  public setSubsystemFactor(assemblyId: AssemblyGroupId, factor: number): void {
    const clamped = THREE.MathUtils.clamp(factor, 0, 1);
    if (clamped <= 0.001) {
      this.subsystemTargets.delete(assemblyId);
    } else {
      this.subsystemTargets.set(assemblyId, clamped);
    }
    this.sceneManager.requestRender();
  }

  public getSubsystemFactor(assemblyId: AssemblyGroupId): number {
    return this.subsystemTargets.get(assemblyId) ?? 0;
  }

  public setPlaying(playing: boolean): void {
    if (this.playing === playing) return;
    this.playing = playing;
    if (playing) {
      if (this.globalTarget >= 0.99) this.playDirection = -1;
      else if (this.globalTarget <= 0.01) this.playDirection = 1;
    }
    this.onProgressChange?.(this.globalTarget, this.playing);
    this.sceneManager.requestRender();
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public reset(): void {
    this.playing = false;
    this.globalTarget = 0;
    this.subsystemTargets.clear();
    this.onProgressChange?.(0, false);
    this.sceneManager.requestRender();
  }

  private update(dt: number): boolean {
    let anyMoving = false;

    if (this.playing) {
      this.globalTarget += this.playDirection * dt * 0.36;
      if (this.globalTarget >= 1) {
        this.globalTarget = 1;
        this.playing = false;
        this.playDirection = -1;
      } else if (this.globalTarget <= 0) {
        this.globalTarget = 0;
        this.playing = false;
        this.playDirection = 1;
      }
      this.onProgressChange?.(this.globalTarget, this.playing);
      anyMoving = true;
    }

    for (const item of this.items) {
      const subTarget =
        item.assemblyId !== 'overlay' ? (this.subsystemTargets.get(item.assemblyId) ?? 0) : 0;
      const desired = Math.max(this.globalTarget, subTarget);

      if (Math.abs(item.currentFactor - desired) < 0.0008) {
        if (item.currentFactor !== desired) {
          item.currentFactor = desired;
          item.object.position
            .copy(item.restPosition)
            .addScaledVector(item.explodeVector, desired);
        }
      } else {
        item.currentFactor = THREE.MathUtils.damp(item.currentFactor, desired, 8.5, dt);
        item.object.position
          .copy(item.restPosition)
          .addScaledVector(item.explodeVector, item.currentFactor);
        anyMoving = true;
      }
    }

    return anyMoving;
  }

  public dispose(): void {
    this.removeTick();
    this.items.length = 0;
    this.subsystemTargets.clear();
  }
}
