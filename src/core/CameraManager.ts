import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CAMERA_PRESETS } from '../data/configurations/cameraPresets';
import type { CameraPresetId } from '../data/types';
import type { SceneManager } from './SceneManager';

export class CameraManager {
  public readonly camera: THREE.PerspectiveCamera;
  public readonly controls: OrbitControls;

  private readonly sceneManager: SceneManager;
  private readonly goalPos = new THREE.Vector3();
  private readonly goalTarget = new THREE.Vector3();
  private goalFov = 42;
  private isTransitioning = false;
  private activePreset: CameraPresetId = 'three-quarter';
  private userInterruptCallbacks = new Set<() => void>();
  private removeTick: () => void;

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager;
    const width = Math.max(sceneManager.container.clientWidth, 1);
    const height = Math.max(sceneManager.container.clientHeight, 1);

    const ext = CAMERA_PRESETS['three-quarter'];
    this.camera = new THREE.PerspectiveCamera(ext.fov ?? 42, width / height, 0.1, 160);
    this.camera.position.set(...ext.position);

    this.controls = new OrbitControls(this.camera, sceneManager.renderer.domElement);
    this.controls.target.set(...ext.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.085;
    this.controls.minDistance = 1.05;
    this.controls.maxDistance = 26;
    this.controls.minPolarAngle = 0.04;
    this.controls.maxPolarAngle = Math.PI * 0.64;
    this.controls.update();

    this.goalPos.copy(this.camera.position);
    this.goalTarget.copy(this.controls.target);
    this.goalFov = this.camera.fov;

    this.controls.addEventListener('change', () => {
      this.sceneManager.requestRender();
    });

    this.controls.addEventListener('start', () => {
      this.isTransitioning = false;
      for (const cb of this.userInterruptCallbacks) {
        cb();
      }
    });

    this.sceneManager.setCamera(this.camera);
    this.removeTick = this.sceneManager.addTickCallback((dt) => this.update(dt));
  }

  public onUserInterrupt(cb: () => void): () => void {
    this.userInterruptCallbacks.add(cb);
    return () => {
      this.userInterruptCallbacks.delete(cb);
    };
  }

  public getActivePreset(): CameraPresetId {
    return this.activePreset;
  }

  public applyPreset(presetId: CameraPresetId): void {
    const preset = CAMERA_PRESETS[presetId];
    if (!preset) return;
    this.activePreset = presetId;
    this.goalPos.set(...preset.position);
    this.goalTarget.set(...preset.target);
    this.goalFov = preset.fov ?? 42;
    this.isTransitioning = true;
    this.sceneManager.requestRender();
  }

  public focusObject(object: THREE.Object3D, distanceScale = 2.35): void {
    const box = new THREE.Box3().setFromObject(object);
    if (box.isEmpty()) return;

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    const maxDim = Math.max(size.x, size.y, size.z, 0.8);
    const offsetDir = this.camera.position.clone().sub(this.controls.target);
    if (offsetDir.lengthSq() < 0.01) {
      offsetDir.set(1, 0.45, 1);
    }
    offsetDir.normalize();

    const dist = Math.min(Math.max(maxDim * distanceScale, 1.85), 14.5);
    this.goalTarget.copy(center);
    this.goalPos.copy(center).addScaledVector(offsetDir, dist);
    this.goalPos.y = Math.max(this.goalPos.y, 0.35);
    this.goalFov = 42;
    this.isTransitioning = true;
    this.sceneManager.requestRender();
  }

  public focusWorldPoint(point: THREE.Vector3, distance = 1.95): void {
    const offsetDir = this.camera.position.clone().sub(this.controls.target);
    if (offsetDir.lengthSq() < 0.01) {
      offsetDir.set(1, 0.35, 1);
    }
    offsetDir.normalize();

    this.goalTarget.copy(point);
    this.goalPos.copy(point).addScaledVector(offsetDir, distance);
    this.goalPos.y = Math.max(this.goalPos.y, 0.32);
    this.goalFov = 40;
    this.isTransitioning = true;
    this.sceneManager.requestRender();
  }

  public resetCamera(): void {
    this.applyPreset('three-quarter');
  }

  private update(dt: number): boolean {
    let active = false;

    if (this.isTransitioning) {
      const lambda = 7.8;
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this.goalPos.x, lambda, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this.goalPos.y, lambda, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this.goalPos.z, lambda, dt);

      this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.goalTarget.x, lambda, dt);
      this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.goalTarget.y, lambda, dt);
      this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.goalTarget.z, lambda, dt);

      if (Math.abs(this.camera.fov - this.goalFov) > 0.05) {
        this.camera.fov = THREE.MathUtils.damp(this.camera.fov, this.goalFov, lambda, dt);
        this.camera.updateProjectionMatrix();
        active = true;
      }

      const posDist = this.camera.position.distanceToSquared(this.goalPos);
      const tgtDist = this.controls.target.distanceToSquared(this.goalTarget);
      if (posDist < 0.0004 && tgtDist < 0.0004) {
        this.camera.position.copy(this.goalPos);
        this.controls.target.copy(this.goalTarget);
        this.camera.fov = this.goalFov;
        this.camera.updateProjectionMatrix();
        this.isTransitioning = false;
      } else {
        active = true;
      }
    }

    if (this.controls.update()) {
      active = true;
    }

    return active;
  }

  public dispose(): void {
    this.removeTick();
    this.controls.dispose();
  }
}
