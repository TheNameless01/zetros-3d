import * as THREE from 'three';
import type { ModelManager } from '../core/ModelManager';
import type { SceneManager } from '../core/SceneManager';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import type {
  AssemblyGroupId,
  MaintenanceCategoryFilter,
  VehicleConfiguration,
} from '../data/types';
import { buildAxlesAndRunningGear } from './assemblies/AxlesRunningGearBuilder';
import { buildCabinAndInterior } from './assemblies/CabinAndInteriorBuilder';
import { buildChassisAndBody } from './assemblies/ChassisAndBodyBuilder';
import { buildEngineAndPowertrain } from './assemblies/EnginePowertrainBuilder';
import {
  buildMaintenanceMarkersOverlay,
  type MaintenanceMarkersController,
} from './assemblies/MaintenanceMarkersBuilder';
import { createZetrosMaterials } from './materials';

export class ZetrosVehicle {
  public readonly root = new THREE.Group();
  public readonly assemblyGroups = new Map<AssemblyGroupId, THREE.Group>();
  public readonly markersController: MaintenanceMarkersController;

  private readonly sceneManager: SceneManager;
  private readonly hoodPivotGroup: THREE.Group;
  private readonly manualG131Group: THREE.Group;
  private readonly allison3000Group: THREE.Group;
  private readonly euro5ScrGroup: THREE.Group;
  private readonly trailerHitchGroup: THREE.Group;
  private readonly materials = createZetrosMaterials();
  private readonly removeTick: () => void;

  private hoodTargetOpen = false;
  private hoodAngle = 0;

  constructor(sceneManager: SceneManager, modelManager: ModelManager) {
    this.sceneManager = sceneManager;
    this.root.name = 'zetros_2733a_6x6';

    const cabData = buildCabinAndInterior(this.materials);
    const bodyData = buildChassisAndBody(this.materials);
    const pwrData = buildEngineAndPowertrain(this.materials);
    const gearData = buildAxlesAndRunningGear(this.materials);
    this.markersController = buildMaintenanceMarkersOverlay(this.materials);

    this.hoodPivotGroup = cabData.hoodPivotGroup;
    this.manualG131Group = pwrData.manualG131Group;
    this.allison3000Group = pwrData.allison3000Group;
    this.euro5ScrGroup = pwrData.euro5ScrGroup;
    this.trailerHitchGroup = bodyData.trailerHitchGroup;

    const slots: Record<AssemblyGroupId, THREE.Group> = {
      cabin: cabData.cabinGroup,
      'cabin-interior': cabData.interiorGroup,
      chassis: bodyData.chassisGroup,
      engine: pwrData.engineGroup,
      'cooling-system': pwrData.coolingGroup,
      'fuel-system': pwrData.fuelGroup,
      'exhaust-system': pwrData.exhaustGroup,
      transmission: pwrData.transmissionGroup,
      'transfer-case': pwrData.transferCaseGroup,
      driveline: pwrData.drivelineGroup,
      'front-axle': gearData.frontAxleGroup,
      'rear-axle-1': gearData.rearAxle1Group,
      'rear-axle-2': gearData.rearAxle2Group,
      'braking-system': gearData.brakingGroup,
      'steering-system': gearData.steeringGroup,
      'suspension-system': gearData.suspensionGroup,
      'electrical-system': gearData.electricalGroup,
      'cargo-platform': bodyData.cargoGroup,
      wheels: gearData.wheelsGroup,
    };

    for (const meta of ASSEMBLIES_MANIFEST) {
      const grp = slots[meta.id];
      grp.visible = meta.defaultVisible;
      grp.userData.assemblyId = meta.id;
      if (meta.explodeVector.some((v) => v !== 0)) {
        grp.userData.explodeVector = meta.explodeVector;
      }
      this.assemblyGroups.set(meta.id, grp);
      modelManager.registerProceduralSlot(meta.id, grp);
      this.root.add(grp);
    }

    this.root.add(this.markersController.root);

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

  public applyConfiguration(
    config: VehicleConfiguration,
    maintenanceMode: boolean,
    maintenanceFilter: MaintenanceCategoryFilter
  ): void {
    // Exclusive transmission rendering — never show both simultaneously
    const isManual = config.transmissionVariant === 'g131-9';
    this.manualG131Group.visible = isManual;
    this.allison3000Group.visible = !isManual;

    // Emission variant — Euro 5 adds SCR/AdBlue; Euro 3 hides SCR/AdBlue
    this.euro5ScrGroup.visible = config.emissionVariant === 'euro5';

    // Optional Ringfeder trailer hitch visibility
    const showHitch =
      config.trailerHitchEquipped ||
      config.lubeScenarioId === 'SCN-26-STEER' ||
      config.lubeScenarioId === 'SCN-27-STEER' ||
      config.lubeScenarioId === 'SCN-MAX-42';
    this.trailerHitchGroup.visible = showHitch;

    // Update 3D maintenance markers visibility & verification filtering
    this.markersController.updateState(maintenanceMode, maintenanceFilter, config);
    this.sceneManager.requestRender();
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
      // Keep cabin-interior visible when isolating cabin, and keep cabin hidden if isolating cabin-interior
      if (targetId === 'cabin' && id === 'cabin-interior') {
        grp.visible = true;
      } else {
        grp.visible = id === targetId;
      }
    }
    this.sceneManager.requestRender();
  }

  private update(dt: number): boolean {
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
