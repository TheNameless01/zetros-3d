export type Language = 'en' | 'fr' | 'ar';

export type ConfidenceLevel = 'VERIFIED' | 'VARIANT-DEPENDENT' | 'UNCONFIRMED';

export type AccuracyClass =
  | 'Documented'
  | 'Illustrative'
  | 'Approximate'
  | 'Conditional'
  | 'Unverified';

export type LubeCategoryCode = 'A' | 'B' | 'C' | 'D' | 'E';

export type AssemblyGroupId =
  | 'cabin'
  | 'cabin-interior'
  | 'chassis'
  | 'engine'
  | 'cooling-system'
  | 'fuel-system'
  | 'exhaust-system'
  | 'transmission'
  | 'transfer-case'
  | 'driveline'
  | 'front-axle'
  | 'rear-axle-1'
  | 'rear-axle-2'
  | 'braking-system'
  | 'steering-system'
  | 'suspension-system'
  | 'electrical-system'
  | 'cargo-platform'
  | 'wheels';

export type CameraPresetId =
  | 'three-quarter'
  | 'front'
  | 'rear'
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'
  | 'cabin-interior'
  | 'engine'
  | 'underside'
  | 'front-axle'
  | 'rear-axles'
  | 'cargo-platform';

export type MaintenanceCategoryFilter =
  | 'all'
  | 'lubrication'
  | 'filters'
  | 'fluids'
  | 'inspection'
  | 'replacement'
  | 'serviceable';

export type MarkerVerificationStyle =
  | 'confirmed'
  | 'conditional'
  | 'unknown'
  | 'maintenance-free'
  | 'manual-oiling';

export type EmissionVariant = 'euro3' | 'euro5';
export type TransmissionVariant = 'g131-9' | 'allison-3000';
export type LubeScenarioId =
  | 'SCN-MIN-10'
  | 'SCN-TYP-23'
  | 'SCN-26-STEER'
  | 'SCN-27-STEER'
  | 'SCN-MAX-42';

export interface VehicleConfiguration {
  emissionVariant: EmissionVariant;
  transmissionVariant: TransmissionVariant;
  lubeScenarioId: LubeScenarioId;
  trailerHitchEquipped: boolean;
}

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

export interface StructuredTechnicalSpecs {
  dimensions: string;
  weight: string;
  material: string;
  capacity: string;
  operatingSpec: string;
}

export interface VehicleComponentMeta {
  componentId: string;
  assemblyId: AssemblyGroupId;
  parentAssemblyId: AssemblyGroupId | 'vehicle-root';
  researchSubsystemNo: number;
  name: MultilingualText;
  subsystemLabel: MultilingualText;
  categoryLabel: MultilingualText;
  accuracyClass: AccuracyClass;
  summary: MultilingualText;
  mechanicalFunction: MultilingualText;
  structuredSpecs: StructuredTechnicalSpecs;
  exactLocation: string;
  technicalSpecs: string;
  inspectionProcedure: string;
  maintenanceOperation: string;
  safetyPrecautions: string;
  configurationNote?: MultilingualText;
  diagramRef: string;
  sourceRef: string;
  confidence: ConfidenceLevel;
  maintenanceCategories: MaintenanceCategoryFilter[];
  linkedFilterIds: string[];
  linkedFluidIds: string[];
  linkedLubeIds: string[];
  relatedComponentIds: string[];
  recommendedCameraPreset: CameraPresetId;
}

export interface AssemblyGroupMeta {
  id: AssemblyGroupId;
  parentId: AssemblyGroupId | 'vehicle-root';
  primaryComponentId: string;
  name: MultilingualText;
  description: MultilingualText;
  explodeVector: [number, number, number];
  defaultVisible: boolean;
  supportsXRay: boolean;
  supportsCutaway: boolean;
  accuracyClass: AccuracyClass;
}

export interface CameraPreset {
  id: CameraPresetId;
  label: MultilingualText;
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export interface RelationshipEdge {
  id: string;
  fromComponentId: string;
  toComponentId: string;
  relationType: 'mechanical-drive' | 'fluid-circuit' | 'pneumatic' | 'electrical' | 'structural' | 'steering';
  label: MultilingualText;
  sourceRef: string;
}

export interface MaintenanceMarkerMeta {
  markerId: string;
  lubeId?: string;
  filterId?: string;
  fluidId?: string;
  linkedComponentId: string;
  assemblyId: AssemblyGroupId;
  category: MaintenanceCategoryFilter;
  verificationStyle: MarkerVerificationStyle;
  position: [number, number, number];
  title: MultilingualText;
  subtitle: MultilingualText;
  conditionalFlag?: 'hitch' | 'euro5' | 'propshaft-zerk' | 'steering-zerk' | 'brake-asa' | 'brake-outer';
}

export interface AcademyQuestion {
  id: string;
  type: 'mcq' | '3d-pick';
  prompt: MultilingualText;
  options?: MultilingualText[];
  correctOptionIndex?: number;
  targetComponentIds?: string[];
  explanation: MultilingualText;
  sourceRef: string;
}

export interface AcademyChapter {
  id: string;
  number: number;
  title: MultilingualText;
  objective: MultilingualText;
  introduction: MultilingualText;
  technicalExplanation: MultilingualText;
  procedureSteps: MultilingualText[];
  warnings: MultilingualText;
  sourceRef: string;
  relevantComponentIds: string[];
  focusComponentId: string;
  cameraPreset: CameraPresetId;
  openHood?: boolean;
  xrayMode?: boolean;
  cutawayMode?: boolean;
  explodeFactor?: number;
  maintenanceMode?: boolean;
  maintenanceFilter?: MaintenanceCategoryFilter;
  question: AcademyQuestion;
}

export interface ChecklistItemDef {
  id: string;
  group: 'pre-start' | 'during-op' | 'post-op' | 'periodic';
  ref3d: string;
  linkedComponentId: string;
  title: MultilingualText;
  detail: MultilingualText;
  safety: string;
  sourceRef: string;
  confidence: ConfidenceLevel;
  conditionalVariant?: 'euro5';
}

export interface AcademyProgressState {
  completedChapterIds: string[];
  answeredQuestions: Record<string, { correct: boolean; selectedAnswer: string }>;
  checkedChecklistIds: string[];
  lastChapterIndex: number;
}

export interface AssetSlotStatus {
  assemblyId: AssemblyGroupId;
  status: 'procedural-3d' | 'glb-loaded';
  note: string;
}
