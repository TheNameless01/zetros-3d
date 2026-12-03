import componentInventoryRaw from '../../research/02_component_inventory.json';
import filterCatalogueRaw from '../../research/05_filter_catalogue.json';
import fluidsRaw from '../../research/06_fluids_and_lubricants.json';
import maintenanceScheduleRaw from '../../research/07_preventive_maintenance_schedule.json';
import sourceBibliographyRaw from '../../research/09_source_bibliography.json';
import unresolvedQuestionsRaw from '../../research/10_unresolved_technical_questions.json';
import lubricationInventoryRaw from '../../research/17_final_lubrication_inventory.json';
import greaseScenariosRaw from '../../research/22_grease_nipple_count_scenarios.json';
import type {
  FilterRecord,
  FluidRecord,
  GreaseScenario,
  LubricationPointRecord,
  LubeCategoryCode,
} from './types';

export interface ResearchInventoryItem {
  subsystem_no: number;
  subsystem_key: string;
  ref_3d: string;
  name_en: string;
  name_fr: string;
  name_ar: string;
  exact_physical_location: string;
  technical_specifications: string;
  maintenance_operation: string;
  inspection_procedure: string;
  required_tools: string[];
  required_materials: string[];
  oil_or_grease_spec: string;
  fluid_quantity: string;
  replacement_interval: string;
  safety_precautions: string;
  source_id: string;
  source_page_or_section: string;
  confidence: 'VERIFIED' | 'VARIANT-DEPENDENT' | 'UNCONFIRMED';
}

export interface PeriodicScheduleItem {
  sched_id: string;
  ref_3d: string;
  operation_en: string;
  operation_fr: string;
  operation_ar: string;
  trigger_hours: string;
  trigger_distance_km: string;
  trigger_calendar: string;
  telligent_monitored: boolean;
  source_id: string;
  confidence: string;
}

export const RESEARCH_SUBSYSTEMS =
  componentInventoryRaw.components as ResearchInventoryItem[];

export const RESEARCH_FILTERS =
  filterCatalogueRaw.filters as FilterRecord[];

export const RESEARCH_FLUIDS =
  fluidsRaw.fluids as FluidRecord[];

export const RESEARCH_MAINTENANCE_PHILOSOPHY =
  maintenanceScheduleRaw.maintenance_philosophy as string;

export const RESEARCH_PERIODIC_SCHEDULE =
  maintenanceScheduleRaw.periodic_schedule as PeriodicScheduleItem[];

export const RESEARCH_SOURCE_BIBLIOGRAPHY = sourceBibliographyRaw;
export const RESEARCH_UNRESOLVED_QUESTIONS = unresolvedQuestionsRaw;

export const RESEARCH_LUBRICATION_POINTS =
  lubricationInventoryRaw.records as LubricationPointRecord[];

export const RESEARCH_GREASE_SCENARIOS =
  greaseScenariosRaw.scenarios as GreaseScenario[];

export const LUBRICATION_CATEGORY_GOVERNANCE =
  lubricationInventoryRaw.counting_governance;

export const SUBSYSTEM_BY_NO = new Map<number, ResearchInventoryItem>(
  RESEARCH_SUBSYSTEMS.map((item) => [item.subsystem_no, item])
);

export const FILTER_BY_ID = new Map<string, FilterRecord>(
  RESEARCH_FILTERS.map((f) => [f.filter_id, f])
);

export const FLUID_BY_ID = new Map<string, FluidRecord>(
  RESEARCH_FLUIDS.map((f) => [f.fluid_id, f])
);

export const LUBE_BY_ID = new Map<string, LubricationPointRecord>(
  RESEARCH_LUBRICATION_POINTS.map((r) => [r.unique_id, r])
);

export function getLubricationCountsSummary() {
  const counts: Record<LubeCategoryCode, { records: number; physicalTotal: number }> = {
    A: { records: 0, physicalTotal: 0 },
    B: { records: 0, physicalTotal: 0 },
    C: { records: 0, physicalTotal: 0 },
    D: { records: 0, physicalTotal: 0 },
    E: { records: 0, physicalTotal: 0 },
  };
  for (const rec of RESEARCH_LUBRICATION_POINTS) {
    counts[rec.category_code].records += 1;
    counts[rec.category_code].physicalTotal += rec.quantity_per_vehicle;
  }
  return counts;
}
