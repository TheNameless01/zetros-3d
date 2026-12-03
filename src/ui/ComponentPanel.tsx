import {
  AlertTriangle,
  BookOpen,
  Crosshair,
  Droplets,
  Eye,
  Filter as FilterIcon,
  Focus,
  GitBranch,
  Layers,
  RotateCcw,
  Wrench,
  X,
} from 'lucide-react';
import { ZETROS_COMPONENTS } from '../data/components/zetrosComponents';
import { MAINTENANCE_MARKERS } from '../data/components/maintenanceMarkers';
import { getRelatedEdgesForComponent } from '../data/relationships/systemRelationships';
import {
  FILTER_BY_ID,
  FLUID_BY_ID,
  LUBE_BY_ID,
  RESEARCH_GREASE_SCENARIOS,
  getLubricationCountsSummary,
} from '../data/researchAdapter';
import type { UIStrings } from '../data/translations/i18n';
import type {
  AccuracyClass,
  AssemblyGroupId,
  Language,
  LubeCategoryCode,
  LubricationPointRecord,
} from '../data/types';

interface ComponentPanelProps {
  t: UIStrings;
  language: Language;
  selectedComponentId: string | null;
  selectedMarkerId: string | null;
  isolatedAssemblyId: AssemblyGroupId | null;
  xrayMode: boolean;
  relationshipMode: boolean;
  subsystemExplodeFactor: number;
  onCloseSelection: () => void;
  onSelectComponent: (componentId: string) => void;
  onFocusSelected: () => void;
  onToggleIsolate: (assemblyId: AssemblyGroupId) => void;
  onToggleXRay: () => void;
  onToggleRelationshipMode: () => void;
  onSubsystemExplodeChange: (assemblyId: AssemblyGroupId, factor: number) => void;
  onOpenRelatedLesson: (componentId: string) => void;
  onReturnFullTruck: () => void;
}

const ACCURACY_BADGE_STYLE: Record<AccuracyClass, string> = {
  Documented: 'border-[#059669] bg-[#ECFDF5] text-[#065F46]',
  Illustrative: 'border-[#2563EB] bg-[#EFF6FF] text-[#1E40AF]',
  Approximate: 'border-[#64748B] bg-[#F8FAFC] text-[#334155]',
  Conditional: 'border-[#D97706] bg-[#FFFBEB] text-[#92400E]',
  Unverified: 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]',
};

const LUBE_ORDER: LubeCategoryCode[] = ['A', 'B', 'C', 'D', 'E'];

export function ComponentPanel({
  t,
  language,
  selectedComponentId,
  selectedMarkerId,
  isolatedAssemblyId,
  xrayMode,
  relationshipMode,
  subsystemExplodeFactor,
  onCloseSelection,
  onSelectComponent,
  onFocusSelected,
  onToggleIsolate,
  onToggleXRay,
  onToggleRelationshipMode,
  onSubsystemExplodeChange,
  onOpenRelatedLesson,
  onReturnFullTruck,
}: ComponentPanelProps) {
  const comp = selectedComponentId ? ZETROS_COMPONENTS[selectedComponentId] : null;
  const activeMarker = selectedMarkerId
    ? MAINTENANCE_MARKERS.find((m) => m.markerId === selectedMarkerId) ?? null
    : null;
  const lubeSummary = getLubricationCountsSummary();

  if (!comp) {
    return (
      <aside className="tech-scroll flex h-full w-[335px] shrink-0 flex-col gap-3 overflow-y-auto border-s border-[#D8D5CD] bg-white p-3 text-[#181A1E]">
        <div className="border-b border-[#D8D5CD] pb-2">
          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#FF4D1C]">
            {t.inspectorTitle}
          </div>
          <h2 className="font-display text-lg font-bold tracking-tight">
            {t.noComponentSelectedTitle}
          </h2>
          <p className="mt-1 text-[11.5px] leading-relaxed text-[#525866]">
            {t.noComponentSelectedBody}
          </p>
        </div>

        <div className="border border-[#D8D5CD] bg-[#FAF9F6] p-2.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold">
            <Wrench className="h-3.5 w-3.5 text-[#FF4D1C]" />
            <span>{t.lubeSummaryTitle}</span>
          </div>
          <p className="mb-2 text-[10px] text-[#525866]">{t.lubeGovernanceNote}</p>
          <div className="space-y-1">
            {LUBE_ORDER.map((code) => (
              <div
                key={code}
                className="flex items-center justify-between border border-[#ECEAE4] bg-white px-2 py-1 text-[10.5px]"
              >
                <span className="truncate font-medium">{t.lubeCategoryLabels[code]}</span>
                <span className="font-mono-tech font-semibold text-[#FF4D1C]">
                  {lubeSummary[code].physicalTotal}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#D8D5CD] bg-[#FAF9F6] p-2.5">
          <div className="mb-1.5 text-[11px] font-semibold">{t.greaseScenariosTitle}</div>
          <div className="space-y-1">
            {RESEARCH_GREASE_SCENARIOS.map((scn) => (
              <div
                key={scn.scenario_id}
                className="flex items-center justify-between border border-[#ECEAE4] bg-white px-2 py-1 text-[10px]"
              >
                <span className="truncate pe-2 text-[#525866]">{scn.name}</span>
                <span className="font-mono-tech shrink-0 font-bold text-[#181A1E]">
                  {scn.total_actual_grease_nipples}
                </span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    );
  }

  const filters = comp.linkedFilterIds.map((id) => FILTER_BY_ID.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const fluids = comp.linkedFluidIds.map((id) => FLUID_BY_ID.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const lubes = comp.linkedLubeIds.map((id) => LUBE_BY_ID.get(id)).filter((x): x is LubricationPointRecord => Boolean(x));

  const lubesByCategory = new Map<LubeCategoryCode, LubricationPointRecord[]>();
  for (const r of lubes) {
    const arr = lubesByCategory.get(r.category_code) ?? [];
    arr.push(r);
    lubesByCategory.set(r.category_code, arr);
  }

  const relationships = getRelatedEdgesForComponent(comp.componentId);
  const isIsolated = isolatedAssemblyId === comp.assemblyId;

  return (
    <aside className="tech-scroll flex h-full w-[335px] shrink-0 flex-col gap-2.5 overflow-y-auto border-s border-[#D8D5CD] bg-white p-3 text-[#181A1E]">
      {/* 1. Identification Header */}
      <div className="border-b border-[#D8D5CD] pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono-tech bg-[#181A1E] px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                {comp.componentId}
              </span>
              <span
                className={`border px-1.5 py-0.5 text-[9.5px] font-semibold ${ACCURACY_BADGE_STYLE[comp.accuracyClass]}`}
              >
                {t.accuracyLabels[comp.accuracyClass]}
              </span>
            </div>
            <h2 className="font-display mt-1 text-[17px] font-bold leading-tight text-[#181A1E]">
              {comp.name[language]}
            </h2>
            <div className="font-mono-tech text-[10px] text-[#525866]">
              {comp.assemblyId} ← {comp.parentAssemblyId} · {comp.categoryLabel[language]}
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseSelection}
            title={t.closeInspector}
            className="rounded-[2px] border border-[#D8D5CD] p-1 text-[#525866] hover:border-[#181A1E] hover:text-[#181A1E]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Highlighted 3D Maintenance Marker Callout */}
        {activeMarker && (
          <div className="mt-2 border border-[#FF4D1C] bg-[#FFF3EE] p-2 text-[10.5px]">
            <div className="font-mono-tech font-bold text-[#FF4D1C]">
              PIN: {activeMarker.lubeId ?? activeMarker.filterId ?? activeMarker.markerId}
            </div>
            <div className="font-semibold text-[#181A1E]">{activeMarker.title[language]}</div>
            <div className="text-[#525866]">{activeMarker.subtitle[language]}</div>
          </div>
        )}
      </div>

      {/* 2. Quick Actions & Subsystem Explosion */}
      <div className="space-y-1.5 border border-[#D8D5CD] bg-[#FAF9F6] p-2">
        <div className="grid grid-cols-3 gap-1 text-[10px] font-semibold">
          <button
            type="button"
            onClick={onFocusSelected}
            className="flex items-center justify-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-white py-1 hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
          >
            <Focus className="h-3 w-3" />
            <span>{t.focusCamera}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleIsolate(comp.assemblyId)}
            className={`flex items-center justify-center gap-1 rounded-[2px] border py-1 ${
              isIsolated
                ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                : 'border-[#D8D5CD] bg-white hover:border-[#181A1E]'
            }`}
          >
            <Crosshair className="h-3 w-3" />
            <span>{isIsolated ? t.unisolate : t.isolate}</span>
          </button>
          <button
            type="button"
            onClick={onToggleXRay}
            className={`flex items-center justify-center gap-1 rounded-[2px] border py-1 ${
              xrayMode
                ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                : 'border-[#D8D5CD] bg-white hover:border-[#181A1E]'
            }`}
          >
            <Eye className="h-3 w-3" />
            <span>{t.xrayLabel}</span>
          </button>
          <button
            type="button"
            onClick={onToggleRelationshipMode}
            className={`flex items-center justify-center gap-1 rounded-[2px] border py-1 ${
              relationshipMode
                ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                : 'border-[#D8D5CD] bg-white hover:border-[#181A1E]'
            }`}
          >
            <GitBranch className="h-3 w-3" />
            <span>{t.relationshipModeLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenRelatedLesson(comp.componentId)}
            className="flex items-center justify-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-white py-1 hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
          >
            <BookOpen className="h-3 w-3" />
            <span>{t.openLessonBtn}</span>
          </button>
          <button
            type="button"
            onClick={onReturnFullTruck}
            className="flex items-center justify-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-white py-1 hover:border-[#181A1E]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t.returnCompleteBtn}</span>
          </button>
        </div>

        {/* Subsystem Explode Slider */}
        <div className="flex items-center gap-2 pt-1">
          <Layers className="h-3 w-3 shrink-0 text-[#FF4D1C]" />
          <span className="text-[10px] font-medium text-[#525866]">{t.subsystemExplodeLabel}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(subsystemExplodeFactor * 100)}
            onChange={(e) => onSubsystemExplodeChange(comp.assemblyId, Number(e.target.value) / 100)}
            className="tech-slider flex-1"
          />
          <span className="font-mono-tech w-8 text-end text-[10px] font-semibold">
            {Math.round(subsystemExplodeFactor * 100)}%
          </span>
        </div>
      </div>

      {/* 3. Overview & Mechanical Function */}
      <div className="space-y-2 border border-[#D8D5CD] bg-[#FAF9F6] p-2.5 text-[11px]">
        <div>
          <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-[#525866]">
            {t.overviewHeading}
          </div>
          <p className="mt-0.5 leading-relaxed text-[#181A1E]">{comp.summary[language]}</p>
        </div>
        <div className="border-t border-[#ECEAE4] pt-1.5">
          <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-[#525866]">
            {t.mechanicalFunctionHeading}
          </div>
          <p className="mt-0.5 leading-relaxed text-[#525866]">{comp.mechanicalFunction[language]}</p>
        </div>
        {comp.configurationNote && (
          <div className="border border-[#D97706]/50 bg-[#FFFBEB] p-1.5 text-[10px] text-[#92400E]">
            {comp.configurationNote[language]}
          </div>
        )}
      </div>

      {/* 4. Structured Technical Specifications */}
      <div className="border border-[#D8D5CD] bg-white p-2.5 text-[10.5px]">
        <div className="font-mono-tech mb-1.5 text-[9.5px] uppercase tracking-wider text-[#525866]">
          {t.technicalSpecsHeading}
        </div>
        <dl className="space-y-1">
          {[
            [t.specDimensions, comp.structuredSpecs.dimensions],
            [t.specWeight, comp.structuredSpecs.weight],
            [t.specMaterial, comp.structuredSpecs.material],
            [t.specCapacity, comp.structuredSpecs.capacity],
            [t.specOperating, comp.structuredSpecs.operatingSpec],
          ].map(([label, val]) => (
            <div key={label} className="grid grid-cols-3 gap-2 border-b border-[#F4F3EF] pb-1 last:border-b-0 last:pb-0">
              <dt className="font-medium text-[#525866]">{label}</dt>
              <dd className="font-mono-tech col-span-2 text-[#181A1E]">
                {val === 'Not documented' ? t.notDocumented : val}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 5. Mechanical Relationships */}
      {relationships.length > 0 && (
        <div className="border border-[#D8D5CD] bg-[#FAF9F6] p-2.5 text-[10.5px]">
          <div className="font-mono-tech mb-1.5 flex items-center gap-1 text-[9.5px] uppercase tracking-wider text-[#525866]">
            <GitBranch className="h-3 w-3 text-[#FF4D1C]" />
            <span>{t.relationshipsHeading}</span>
          </div>
          <div className="space-y-1">
            {relationships.map((rel) => {
              const targetId =
                rel.fromComponentId === comp.componentId ? rel.toComponentId : rel.fromComponentId;
              const targetComp = ZETROS_COMPONENTS[targetId];
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectComponent(targetId)}
                  className="w-full rounded-[2px] border border-[#D8D5CD] bg-white px-2 py-1 text-start transition-colors hover:border-[#FF4D1C]"
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold text-[#181A1E]">
                    <span className="truncate">{targetComp ? targetComp.name[language] : targetId}</span>
                    <span className="font-mono-tech ms-1 text-[9px] text-[#FF4D1C]">→</span>
                  </div>
                  <div className="text-[9.5px] text-[#525866]">{rel.label[language]}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. Maintenance & Safety */}
      <div className="space-y-2 border border-[#D8D5CD] bg-[#FAF9F6] p-2.5 text-[10.5px]">
        <div>
          <span className="font-mono-tech text-[9.5px] uppercase text-[#525866]">{t.exactLocation}: </span>
          <span>{comp.exactLocation}</span>
        </div>
        <div>
          <span className="font-mono-tech text-[9.5px] uppercase text-[#525866]">{t.inspectionProcedure}: </span>
          <span>{comp.inspectionProcedure}</span>
        </div>
        <div>
          <span className="font-mono-tech text-[9.5px] uppercase text-[#525866]">{t.maintenanceOp}: </span>
          <span>{comp.maintenanceOperation}</span>
        </div>
        <div className="flex gap-1.5 border border-[#DC2626]/40 bg-[#FEF2F2] p-1.5 text-[10px] text-[#991B1B]">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{comp.safetyPrecautions}</span>
        </div>
        <div className="font-mono-tech text-[9.5px] text-[#525866]">
          {t.diagramReference}: {comp.diagramRef} · {comp.sourceRef}
        </div>
      </div>

      {/* 7. Linked Filters / Fluids / Lubrication Categories A-E */}
      {filters.length > 0 && (
        <div className="border border-[#D8D5CD] bg-white p-2.5 text-[10.5px]">
          <div className="mb-1.5 flex items-center gap-1 font-semibold">
            <FilterIcon className="h-3.5 w-3.5 text-[#FF4D1C]" />
            <span>{t.linkedFilters}</span>
          </div>
          <div className="space-y-1.5">
            {filters.map((f) => (
              <div key={f.filter_id} className="border border-[#ECEAE4] bg-[#FAF9F6] p-1.5">
                <div className="font-semibold">
                  {language === 'fr' ? f.name_fr : language === 'ar' ? f.name_ar : f.name_en}
                </div>
                <div className="font-mono-tech text-[9.5px] text-[#525866]">
                  OEM: {f.mb_oem_part_numbers.join(', ') || t.notDocumented} · MANN: {f.mann_filter_pn} · HIFI: {f.hifi_filter_pn}
                </div>
                <div className="text-[9.5px] text-[#525866]">{f.replacement_interval}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {fluids.length > 0 && (
        <div className="border border-[#D8D5CD] bg-white p-2.5 text-[10.5px]">
          <div className="mb-1.5 flex items-center gap-1 font-semibold">
            <Droplets className="h-3.5 w-3.5 text-[#0284C7]" />
            <span>{t.linkedFluids}</span>
          </div>
          <div className="space-y-1.5">
            {fluids.map((fl) => (
              <div key={fl.fluid_id} className="border border-[#ECEAE4] bg-[#FAF9F6] p-1.5">
                <div className="font-semibold">
                  {language === 'fr' ? fl.system_name_fr : language === 'ar' ? fl.system_name_ar : fl.system_name_en}
                </div>
                <div className="font-mono-tech text-[9.5px] text-[#FF4D1C]">
                  {fl.documented_capacity} · {fl.mb_bevo_spec}
                </div>
                <div className="text-[9.5px] text-[#525866]">
                  {fl.level_inspection_point} · {fl.interval}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {lubes.length > 0 && (
        <div className="border border-[#D8D5CD] bg-white p-2.5 text-[10.5px]">
          <div className="mb-1 flex items-center gap-1 font-semibold">
            <Wrench className="h-3.5 w-3.5 text-[#059669]" />
            <span>{t.linkedLubrication}</span>
          </div>
          <p className="mb-2 text-[9.5px] text-[#525866]">{t.lubeGovernanceNote}</p>
          <div className="space-y-2">
            {LUBE_ORDER.filter((cat) => lubesByCategory.has(cat)).map((cat) => (
              <div key={cat} className="space-y-1">
                <div className="font-mono-tech text-[9.5px] font-bold text-[#181A1E]">
                  {t.lubeCategoryLabels[cat]}
                </div>
                {lubesByCategory.get(cat)!.map((rec) => (
                  <div key={rec.unique_id} className="border border-[#ECEAE4] bg-[#FAF9F6] p-1.5 text-[9.5px]">
                    <div className="flex items-center justify-between gap-1 font-semibold">
                      <span className="truncate">
                        {language === 'fr' ? rec.component_fr : language === 'ar' ? rec.component_ar : rec.component_en}
                      </span>
                      <span className="font-mono-tech text-[#525866]">{rec.unique_id}</span>
                    </div>
                    <div className="text-[#525866]">
                      {rec.lubricant_spec} · {rec.maintenance_interval} · {rec.status}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
