export type Language = 'en' | 'fr' | 'ar';

export type ConfidenceLevel = 'VERIFIED' | 'VARIANT-DEPENDENT' | 'UNCONFIRMED';

export type LubeCategoryCode = 'A' | 'B' | 'C' | 'D' | 'E';

export type AssemblyGroupId =
  | 'cab_and_hood'
  | 'chassis_and_frame'
  | 'powertrain'
  | 'axles_suspension_wheels'
  | 'cargo_platform'
  | 'lubrication_markers';

export type CameraPresetId =
  | 'exterior'
  | 'front'
  | 'rear'
  | 'cabin'
  | 'engine'
  | 'underside';

export interface MultilingualText {
  en: string;
  fr: string;
  ar: string;
}

export interface LubricationPointRecord {
  unique_id: string;
  category_code: LubeCategoryCode;
  category_name: string;
  component_en: string;
  component_fr: string;
  component_ar: string;
  subsystem: string;
  exact_location: string;
  position_designation: string;
  quantity_per_vehicle: number;
  status: string;
  applicable_configuration: string;
  lubrication_method: string;
  lubricant_spec: string;
  maintenance_interval: string;
  source_reference: string;
  exact_page_section: string;
  confidence_level: string;
  visual_identification_instructions: string;
  factory_verified_procedure: string;
  general_heavy_truck_guidance: string;
  common_mistakes_and_warnings: string;
  diagram_reference: string;
}

export interface FilterRecord {
  filter_id: string;
  ref_3d: string;
  name_en: string;
  name_fr: string;
  name_ar: string;
  subsystem: string;
  engine_or_system: string;
  physical_location: string;
  mb_oem_part_numbers: string[];
  hifi_filter_pn: string;
  mann_filter_pn: string;
  hengst_pn: string;
  mahle_pn: string;
  dimensions_mm: string;
  replacement_interval: string;
  replacement_procedure: string;
  tools: string[];
  safety_precautions: string;
  source_id: string;
  source_detail: string;
  confidence: ConfidenceLevel;
}

export interface FluidRecord {
  fluid_id: string;
  ref_3d: string;
  system_name_en: string;
  system_name_fr: string;
  system_name_ar: string;
  aggregate_code: string;
  mb_bevo_spec: string;
  viscosity_grade: string;
  documented_capacity: string;
  reservoir_fill_point: string;
  level_inspection_point: string;
  drain_point: string;
  interval: string;
  safety_and_warnings: string;
  source_id: string;
  source_detail: string;
  confidence: ConfidenceLevel;
}

export interface GreaseScenario {
  scenario_id: string;
  name: string;
  configuration_tier: string;
  manual_oiling_points_included: number;
  category_a_confirmed_count: number;
  category_b_conditional_count: number;
  total_actual_grease_nipples: number;
  optional_or_variant_hardware_required: string[];
  real_world_plausibility: string;
  evidence_provenance_summary: string;
  notes: string;
  included_record_ids: string[];
}

export interface VehicleComponentMeta {
  componentId: string;
  assemblyId: AssemblyGroupId;
  researchSubsystemNo: number;
  name: MultilingualText;
  subsystemLabel: MultilingualText;
  summary: MultilingualText;
  exactLocation: string;
  technicalSpecs: string;
  inspectionProcedure: string;
  maintenanceOperation: string;
  safetyPrecautions: string;
  diagramRef: string;
  sourceRef: string;
  confidence: ConfidenceLevel;
  geometryStatus: 'BLOCKOUT' | 'OEM_GLB';
  linkedFilterIds: string[];
  linkedFluidIds: string[];
  linkedLubeIds: string[];
  recommendedCameraPreset: CameraPresetId;
}

export interface AssemblyGroupMeta {
  id: AssemblyGroupId;
  name: MultilingualText;
  description: MultilingualText;
  glbSlotPath: string;
  defaultVisible: boolean;
  supportsCutaway: boolean;
}

export interface CameraPreset {
  id: CameraPresetId;
  label: MultilingualText;
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export interface GuidedTourStep {
  id: string;
  index: number;
  title: MultilingualText;
  description: MultilingualText;
  technicalCallout: MultilingualText;
  cameraPreset: CameraPresetId;
  focusComponentId: string;
  openHood?: boolean;
  cutawayMode?: boolean;
  explodeFactor?: number;
}

export interface AssetSlotStatus {
  assemblyId: AssemblyGroupId;
  glbSlotPath: string;
  status: 'procedural-blockout' | 'loading' | 'glb-loaded';
  note: string;
}
