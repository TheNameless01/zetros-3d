import * as THREE from 'three';
import type { ModelManager } from '../core/ModelManager';
import type { SceneManager } from '../core/SceneManager';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import type { AssemblyGroupId } from '../data/types';
import { buildAxlesSuspensionWheelsAssembly } from './assemblies/AxlesSuspensionWheelsAssembly';
import { buildCabAndHoodAssembly } from './assemblies/CabAndHoodAssembly';
import { buildCargoPlatformAssembly } from './assemblies/CargoPlatformAssembly';
import { buildChassisAndFrameAssembly } from './assemblies/ChassisAndFrameAssembly';
import { buildLubricationMarkersAssembly } from './assemblies/LubricationMarkersAssembly';
import { buildPowertrainAssembly } from './assemblies/PowertrainAssembly';
import { createZetrosMaterials } from './materials';

export class ZetrosVehicle {
  public readonly root = new THREE.Group();
  public readonly assemblyGroups = new Map<AssemblyGroupId, THREE.Group>();

  private readonly sceneManager: SceneManager;
  private readonly hoodPivotGroup: THREE.Group;
  private readonly materials = createZetrosMaterials();
  private readonly removeTick: () => void;

  private hoodTargetOpen = false;
  private hoodAngle = 0;

  constructor(sceneManager: SceneManager, modelManager: ModelManager) {
    this.sceneManager = sceneManager;
    this.root.name = 'zetros_2733a_6x6';

    const chassis = buildChassisAndFrameAssembly(this.materials);
    const cabHood = buildCabAndHoodAssembly(this.materials);
    const powertrain = buildPowertrainAssembly(this.materials);
    const axlesWheels = buildAxlesSuspensionWheelsAssembly(this.materials);
    const cargo = buildCargoPlatformAssembly(this.materials);
    const lubeMarkers = buildLubricationMarkersAssembly(this.materials);

    this.hoodPivotGroup = cabHood.hoodPivotGroup;

    const slots: Record<AssemblyGroupId, THREE.Group> = {
      cab_and_hood: cabHood.root,
      chassis_and_frame: chassis,
      powertrain,
      axles_suspension_wheels: axlesWheels,
      cargo_platform: cargo,
      lubrication_markers: lubeMarkers,
    };

    for (const meta of ASSEMBLIES_MANIFEST) {
      const grp = slots[meta.id];
      grp.visible = meta.defaultVisible;
      this.assemblyGroups.set(meta.id, grp);
      modelManager.registerProceduralSlot(meta.id, grp);
      this.root.add(grp);
    }

    if (sceneManager.isSoftwareGl) {
      this.root.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.castShadow = false;
          obj.receiveShadow = false;
        }
      });
    }

    this.removeTick = this.sceneManager.addTickCallback((dt) => this.update(dt));
  }

  public setHoodOpen(open: boolean): void {
    this.hoodTargetOpen = open;
    this.sceneManager.requestRender();
  }

  public isHoodOpen(): boolean {
    return this.hoodTargetOpen;
  }

  public setAssemblyVisibility(id: AssemblyGroupId, visible: boolean): void {
    const grp = this.assemblyGroups.get(id);
    if (!grp) return;
    grp.visible = visible;
    this.sceneManager.requestRender();
  }

  public getVisibilityState(): Record<AssemblyGroupId, boolean> {
    const state = {} as Record<AssemblyGroupId, boolean>;
    for (const [id, grp] of this.assemblyGroups.entries()) {
      state[id] = grp.visible;
    }
    return state;
  }

  public showAllAssemblies(): void {
    for (const grp of this.assemblyGroups.values()) {
      grp.visible = true;
    }
    this.sceneManager.requestRender();
  }

  public isolateAssembly(targetId: AssemblyGroupId): void {
    for (const [id, grp] of this.assemblyGroups.entries()) {
      grp.visible = id === targetId;
    }
    this.sceneManager.requestRender();
  }

  private update(dt: number): boolean {
    // Forward tilt around +X hinges lifts rear cowl edge cleanly up & forward (+56 deg)
    const targetRad = this.hoodTargetOpen ? THREE.MathUtils.degToRad(56) : 0;
    if (Math.abs(this.hoodAngle - targetRad) < 0.001) {
      if (this.hoodAngle !== targetRad) {
        this.hoodAngle = targetRad;
        this.hoodPivotGroup.rotation.x = this.hoodAngle;
      }
      return false;
    }
    this.hoodAngle = THREE.MathUtils.damp(this.hoodAngle, targetRad, 7.5, dt);
    this.hoodPivotGroup.rotation.x = this.hoodAngle;
    return true;
  }

  public dispose(): void {
    this.removeTick();
    Object.values(this.materials).forEach((m) => m.dispose());
  }
}
