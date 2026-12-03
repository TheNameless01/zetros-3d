import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import { ZETROS_COMPONENTS } from '../data/components/zetrosComponents';
import { MAINTENANCE_MARKERS, isMarkerActiveInConfig } from '../data/components/maintenanceMarkers';
import { getRelatedEdgesForComponent } from '../data/relationships/systemRelationships';
import type {
  Language,
  MaintenanceCategoryFilter,
  VehicleConfiguration,
} from '../data/types';
import type { SceneManager } from '../core/SceneManager';
import type { CameraManager } from '../core/CameraManager';
import type { SelectionSystem } from '../systems/SelectionSystem';
import type { ZetrosVehicle } from '../vehicle/ZetrosVehicle';

interface ProjectedPin {
  id: string;
  label: string;
  code: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  selected: boolean;
  kind: 'component' | 'marker';
  markerStyle?: 'confirmed' | 'conditional' | 'unknown' | 'maintenance-free' | 'manual-oiling';
  componentId: string;
  markerId?: string;
}

interface ProjectedEdge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
}

interface ViewportOverlayProps {
  sceneManager: SceneManager | null;
  cameraManager: CameraManager | null;
  selectionSystem: SelectionSystem | null;
  vehicle: ZetrosVehicle | null;
  language: Language;
  showCallouts: boolean;
  relationshipMode: boolean;
  maintenanceMode: boolean;
  maintenanceFilter: MaintenanceCategoryFilter;
  config: VehicleConfiguration;
  selectedComponentId: string | null;
  selectedMarkerId: string | null;
  onSelectPin: (componentId: string, markerId?: string) => void;
}

export function ViewportOverlay({
  sceneManager,
  cameraManager,
  selectionSystem,
  vehicle,
  language,
  showCallouts,
  relationshipMode,
  maintenanceMode,
  maintenanceFilter,
  config,
  selectedComponentId,
  selectedMarkerId,
  onSelectPin,
}: ViewportOverlayProps) {
  const [pins, setPins] = useState<ProjectedPin[]>([]);
  const [edges, setEdges] = useState<ProjectedEdge[]>([]);

  useEffect(() => {
    if (!sceneManager || !cameraManager || !selectionSystem || !vehicle) return;
    if (!showCallouts && !relationshipMode && !maintenanceMode) {
      setPins([]);
      setEdges([]);
      return;
    }

    const vec = new THREE.Vector3();
    const vec2 = new THREE.Vector3();
    let lastUpdate = 0;

    const projectToScreen = (worldPos: THREE.Vector3, w: number, h: number) => {
      vec.copy(worldPos).project(cameraManager.camera);
      if (vec.z > 1 || vec.z < -1) return null;
      return {
        x: (vec.x * 0.5 + 0.5) * w,
        y: (-vec.y * 0.5 + 0.5) * h,
      };
    };

    const recompute = () => {
      const el = sceneManager.container;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w < 10 || h < 10) return;

      cameraManager.camera.updateMatrixWorld();

      const nextPins: ProjectedPin[] = [];
      if (maintenanceMode) {
        const activeMarkers = vehicle.markersController.getActiveMarkers(maintenanceFilter, config);
        // Project active markers up to 14 closest/key pins to avoid clutter
        for (let i = 0; i < activeMarkers.length && nextPins.length < 16; i++) {
          const mk = activeMarkers[i];
          const wp = vehicle.markersController.getMarkerWorldPosition(mk.markerId);
          if (!wp) continue;
          const pt = projectToScreen(wp, w, h);
          if (!pt || pt.x < 30 || pt.x > w - 30 || pt.y < 30 || pt.y > h - 30) continue;
          const offsetSide = pt.x > w * 0.5 ? 24 : -24;
          const offsetY = (i % 2 === 0 ? -1 : 1) * 18;
          nextPins.push({
            id: mk.markerId,
            label: mk.title[language],
            code: mk.lubeId ?? mk.filterId ?? mk.fluidId ?? mk.markerId,
            x: pt.x,
            y: pt.y,
            labelX: Math.max(80, Math.min(w - 80, pt.x + offsetSide)),
            labelY: Math.max(36, Math.min(h - 36, pt.y + offsetY)),
            selected: selectedMarkerId === mk.markerId,
            kind: 'marker',
            markerStyle: mk.verificationStyle,
            componentId: mk.linkedComponentId,
            markerId: mk.markerId,
          });
        }
      } else if (showCallouts) {
        const keyManifest = ASSEMBLIES_MANIFEST.filter((a) => {
          const grp = vehicle.assemblyGroups.get(a.id);
          return grp?.visible;
        });
        // Show clean pinned callouts for primary vehicle assemblies (selected + key landmarks)
        keyManifest.forEach((asm, idx) => {
          const comp = ZETROS_COMPONENTS[asm.primaryComponentId];
          if (!comp) return;
          const isSel = selectedComponentId === comp.componentId;
          // Limit uncluttered labels to 9 major landmarks + any currently selected item
          const majorIds = new Set([
            'cabin',
            'engine',
            'cooling-system',
            'transmission',
            'transfer-case',
            'front-axle',
            'rear-axle-1',
            'fuel-system',
            'cargo-platform',
          ]);
          if (!isSel && !majorIds.has(asm.id)) return;

          const anchor = selectionSystem.getComponentWorldAnchor(comp.componentId);
          if (!anchor) return;
          const pt = projectToScreen(anchor, w, h);
          if (!pt || pt.x < 24 || pt.x > w - 24 || pt.y < 24 || pt.y > h - 24) return;
          const dy = idx % 2 === 0 ? -24 : 24;
          const dx = pt.x > w * 0.5 ? 26 : -26;
          nextPins.push({
            id: comp.componentId,
            label: comp.name[language],
            code: comp.componentId,
            x: pt.x,
            y: pt.y,
            labelX: Math.max(84, Math.min(w - 84, pt.x + dx)),
            labelY: Math.max(34, Math.min(h - 34, pt.y + dy)),
            selected: isSel,
            kind: 'component',
            componentId: comp.componentId,
          });
        });
      }

      const nextEdges: ProjectedEdge[] = [];
      if (relationshipMode && selectedComponentId) {
        const rels = getRelatedEdgesForComponent(selectedComponentId);
        for (const rel of rels) {
          const a = selectionSystem.getComponentWorldAnchor(rel.fromComponentId);
          const b = selectionSystem.getComponentWorldAnchor(rel.toComponentId);
          if (!a || !b) continue;
          const pa = projectToScreen(a, w, h);
          vec2.copy(b);
          const pb = projectToScreen(vec2, w, h);
          if (!pa || !pb) continue;
          nextEdges.push({
            id: rel.id,
            x1: pa.x,
            y1: pa.y,
            x2: pb.x,
            y2: pb.y,
            label: rel.label[language],
          });
        }
      }

      setPins(nextPins);
      setEdges(nextEdges);
    };

    recompute();
    const removeTick = sceneManager.addTickCallback(() => {
      const now = performance.now();
      if (now - lastUpdate > 48) {
        lastUpdate = now;
        recompute();
      }
      return false;
    });
    const onCamChange = () => {
      const now = performance.now();
      if (now - lastUpdate > 24) {
        lastUpdate = now;
        recompute();
      }
    };
    cameraManager.controls.addEventListener('change', onCamChange);

    return () => {
      removeTick();
      cameraManager.controls.removeEventListener('change', onCamChange);
    };
  }, [
    sceneManager,
    cameraManager,
    selectionSystem,
    vehicle,
    language,
    showCallouts,
    relationshipMode,
    maintenanceMode,
    maintenanceFilter,
    config,
    selectedComponentId,
    selectedMarkerId,
  ]);

  if (pins.length === 0 && edges.length === 0) return null;

  const badgeColorForMarker = (style?: ProjectedPin['markerStyle']) => {
    switch (style) {
      case 'confirmed':
        return 'border-[#059669] bg-[#ECFDF5] text-[#065F46]';
      case 'conditional':
        return 'border-[#0284C7] bg-[#F0F9FF] text-[#075985]';
      case 'manual-oiling':
        return 'border-[#D97706] bg-[#FFFBEB] text-[#92400E]';
      case 'unknown':
        return 'border-[#7C3AED] bg-[#F5F3FF] text-[#5B21B6]';
      case 'maintenance-free':
        return 'border-[#4B5563] bg-[#F3F4F6] text-[#374151]';
      default:
        return 'border-[#181A1E] bg-white text-[#181A1E]';
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <svg className="h-full w-full">
        {edges.map((edge) => (
          <g key={edge.id}>
            <line
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke="#FF4D1C"
              strokeWidth="1.75"
              strokeDasharray="5 3"
              opacity="0.9"
            />
            <circle cx={edge.x1} cy={edge.y1} r="3.5" fill="#FF4D1C" />
            <circle cx={edge.x2} cy={edge.y2} r="3.5" fill="#181A1E" />
          </g>
        ))}

        {pins.map((pin) => (
          <g key={pin.id}>
            <line
              x1={pin.x}
              y1={pin.y}
              x2={pin.labelX}
              y2={pin.labelY}
              stroke={pin.selected ? '#FF4D1C' : '#181A1E'}
              strokeWidth={pin.selected ? '1.6' : '1'}
              opacity="0.82"
            />
            <circle
              cx={pin.x}
              cy={pin.y}
              r={pin.selected ? '4' : '2.8'}
              fill={pin.selected ? '#FF4D1C' : '#181A1E'}
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>

      {pins.map((pin) => (
        <button
          key={pin.id}
          type="button"
          onClick={() => onSelectPin(pin.componentId, pin.markerId)}
          style={{
            left: `${pin.labelX}px`,
            top: `${pin.labelY}px`,
            transform: 'translate(-50%, -50%)',
          }}
          className={`pointer-events-auto absolute max-w-[190px] truncate rounded-[2px] border px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
            pin.selected
              ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
              : pin.kind === 'marker'
              ? badgeColorForMarker(pin.markerStyle)
              : 'border-[#181A1E]/75 bg-white/95 text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C]'
          }`}
          title={pin.label}
        >
          <span className="font-mono-tech mr-1 opacity-75">{pin.code.replace('ZET-', '')}</span>
          <span className="truncate">{pin.label.split('—')[0].trim()}</span>
        </button>
      ))}
    </div>
  );
}
