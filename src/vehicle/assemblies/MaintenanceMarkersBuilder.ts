import * as THREE from 'three';
import { MAINTENANCE_MARKERS, isMarkerActiveInConfig } from '../../data/components/maintenanceMarkers';
import type {
  MaintenanceCategoryFilter,
  MaintenanceMarkerMeta,
  MarkerVerificationStyle,
  VehicleConfiguration,
} from '../../data/types';
import type { ZetrosMaterialPalette } from '../materials';

export interface MaintenanceMarkersController {
  root: THREE.Group;
  updateState: (
    visible: boolean,
    filter: MaintenanceCategoryFilter,
    config: VehicleConfiguration
  ) => void;
  getActiveMarkers: (
    filter: MaintenanceCategoryFilter,
    config: VehicleConfiguration
  ) => MaintenanceMarkerMeta[];
  getMarkerWorldPosition: (markerId: string) => THREE.Vector3 | null;
}

export function buildMaintenanceMarkersOverlay(
  mats: ZetrosMaterialPalette
): MaintenanceMarkersController {
  const root = new THREE.Group();
  root.name = 'maintenance_markers_overlay';

  const markerGroups = new Map<string, { meta: MaintenanceMarkerMeta; group: THREE.Group }>();

  // Shared geometries for fast instanced-style reuse
  const confirmedGeo = new THREE.OctahedronGeometry(0.055, 0);
  const conditionalGeo = new THREE.ConeGeometry(0.048, 0.11, 4);
  const manualGeo = new THREE.SphereGeometry(0.048, 12, 12);
  const unknownGeo = new THREE.BoxGeometry(0.075, 0.075, 0.075);
  const maintFreeGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.025, 6);
  const stemGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.12, 6);

  const styleMap: Record<
    MarkerVerificationStyle,
    { geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial }
  > = {
    confirmed: { geo: confirmedGeo, mat: mats.markerConfirmed },
    conditional: { geo: conditionalGeo, mat: mats.markerConditional },
    'manual-oiling': { geo: manualGeo, mat: mats.markerManualOil },
    unknown: { geo: unknownGeo, mat: mats.markerUnknown },
    'maintenance-free': { geo: maintFreeGeo, mat: mats.markerMaintFree },
  };

  for (const meta of MAINTENANCE_MARKERS) {
    const grp = new THREE.Group();
    grp.name = meta.markerId;
    grp.position.set(...meta.position);
    grp.userData.componentId = meta.linkedComponentId;
    grp.userData.markerId = meta.markerId;

    const { geo, mat } = styleMap[meta.verificationStyle];
    const head = new THREE.Mesh(geo, mat);
    head.position.y = 0.08;
    head.userData.componentId = meta.linkedComponentId;
    head.userData.markerId = meta.markerId;

    const stem = new THREE.Mesh(stemGeo, mats.machinedMetal);
    stem.position.y = 0.02;
    stem.userData.componentId = meta.linkedComponentId;
    stem.userData.markerId = meta.markerId;

    grp.add(head, stem);
    root.add(grp);
    markerGroups.set(meta.markerId, { meta, group: grp });
  }

  function matchesFilter(meta: MaintenanceMarkerMeta, filter: MaintenanceCategoryFilter): boolean {
    if (filter === 'all') return true;
    if (meta.category === filter) return true;
    // Also map replacement/serviceable/inspection sensibly
    if (filter === 'lubrication' && (meta.verificationStyle === 'confirmed' || meta.verificationStyle === 'conditional' || meta.verificationStyle === 'manual-oiling')) {
      return meta.category === 'lubrication' || meta.category === 'serviceable';
    }
    if (filter === 'inspection' && (meta.verificationStyle === 'maintenance-free' || meta.verificationStyle === 'unknown')) {
      return true;
    }
    return false;
  }

  function updateState(
    visible: boolean,
    filter: MaintenanceCategoryFilter,
    config: VehicleConfiguration
  ): void {
    root.visible = visible;
    for (const { meta, group } of markerGroups.values()) {
      const configOk = isMarkerActiveInConfig(meta, config);
      const filterOk = matchesFilter(meta, filter);
      group.visible = visible && configOk && filterOk;
    }
  }

  function getActiveMarkers(
    filter: MaintenanceCategoryFilter,
    config: VehicleConfiguration
  ): MaintenanceMarkerMeta[] {
    return MAINTENANCE_MARKERS.filter(
      (m) => isMarkerActiveInConfig(m, config) && matchesFilter(m, filter)
    );
  }

  function getMarkerWorldPosition(markerId: string): THREE.Vector3 | null {
    const entry = markerGroups.get(markerId);
    if (!entry) return null;
    entry.group.updateWorldMatrix(true, false);
    const v = new THREE.Vector3();
    entry.group.getWorldPosition(v);
    return v;
  }

  return {
    root,
    updateState,
    getActiveMarkers,
    getMarkerWorldPosition,
  };
}
