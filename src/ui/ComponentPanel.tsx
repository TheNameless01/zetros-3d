import React from 'react';
import {
  AlertTriangle,
  Box,
  Droplets,
  Filter,
  Info,
  MapPin,
  Wrench,
  X,
} from 'lucide-react';
import { ZETROS_COMPONENTS } from '../data/components/zetrosComponents';
import {
  FILTER_BY_ID,
  FLUID_BY_ID,
  LUBE_BY_ID,
  RESEARCH_GREASE_SCENARIOS,
  getLubricationCountsSummary,
} from '../data/researchAdapter';
import { TRANSLATIONS } from '../data/translations/i18n';
import type {
  AssetSlotStatus,
  Language,
  LubricationPointRecord,
  LubeCategoryCode,
} from '../data/types';

interface ComponentPanelProps {
  lang: Language;
  selectedComponentId: string | null;
  assetSlots: AssetSlotStatus[];
  onCloseSelection: () => void;
  onSelectComponent: (componentId: string) => void;
}

const CONFIDENCE_STYLE: Record<'VERIFIED' | 'VARIANT-DEPENDENT' | 'UNCONFIRMED', string> = {
  VERIFIED: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  'VARIANT-DEPENDENT': 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  UNCONFIRMED: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
};

const LUBE_CAT_STYLE: Record<LubeCategoryCode, string> = {
  A: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  B: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  C: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  D: 'bg-slate-500/20 text-slate-300 border-slate-500/35',
  E: 'bg-zinc-600/20 text-zinc-300 border-zinc-500/35',
};

export const ComponentPanel: React.FC<ComponentPanelProps> = ({
  lang,
  selectedComponentId,
  assetSlots,
  onCloseSelection,
  onSelectComponent,
}) => {
  const t = TRANSLATIONS[lang];
  const comp = selectedComponentId ? ZETROS_COMPONENTS[selectedComponentId] : undefined;
  const lubeSummary = getLubricationCountsSummary();

  if (!comp) {
    return (
      <aside className="pointer-events-auto w-88 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-9.5rem)] flex flex-col bg-[#12171f]/95 border border-white/12 rounded-md shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/10 bg-[#161c26]">
          <div className="flex items-center gap-2 min-w-0">
            <Info className="w-4 h-4 text-amber-400 shrink-0" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-100 truncate">
              {t.noComponentSelectedTitle}
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto tech-scroll p-3.5 space-y-4 text-xs">
          <p className="text-slate-300 leading-relaxed">{t.noComponentSelectedBody}</p>

          <div className="p-2.5 rounded border border-amber-500/30 bg-amber-500/10 space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-amber-300">
              <Box className="w-3.5 h-3.5 shrink-0" />
              <span>{t.blockoutNoticeTitle}</span>
            </div>
            <p className="text-[11px] text-amber-100/80 leading-relaxed">
              {t.blockoutNoticeBody}
            </p>
          </div>

          <section className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.lubeSummaryTitle}
            </h3>
            <p className="text-[11px] text-slate-400 leading-snug">{t.lubeGovernanceNote}</p>
            <div className="space-y-1.5">
              {(['A', 'B', 'C', 'D', 'E'] as LubeCategoryCode[]).map((cat) => {
                const counts = lubeSummary[cat];
                const clickableId =
                  cat === 'A'
                    ? 'ZET-LUBE-CAT-A'
                    : cat === 'B'
                      ? 'ZET-LUBE-CAT-B'
                      : undefined;
                return (
                  <button
                    key={cat}
                    type="button"
                    disabled={!clickableId}
                    onClick={() => clickableId && onSelectComponent(clickableId)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded border text-start text-[11px] ${
                      LUBE_CAT_STYLE[cat]
                    } ${clickableId ? 'hover:brightness-125 cursor-pointer' : 'cursor-default opacity-90'}`}
                  >
                    <span className="truncate pe-2">{t.lubeCategoryLabels[cat]}</span>
                    <span className="font-mono-tech font-semibold shrink-0">
                      {cat === 'B'
                        ? '0–32'
                        : cat === 'A'
                          ? `${counts.physicalTotal}`
                          : `${counts.records} loc`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.greaseScenariosTitle}
            </h3>
            <div className="space-y-1.5">
              {RESEARCH_GREASE_SCENARIOS.slice(0, 5).map((sc) => (
                <div
                  key={sc.scenario_id}
                  className="px-2.5 py-2 rounded border border-white/8 bg-[#0f141b] space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-200 truncate">{sc.configuration_tier}</span>
                    <span className="font-mono-tech text-amber-300 font-semibold shrink-0">
                      {sc.total_actual_grease_nipples} zerks
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Cat A: {sc.category_a_confirmed_count} · Cat B: {sc.category_b_conditional_count} · Manual: 0
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-1.5 pt-1 border-t border-white/10">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.assetPipelineTitle}
            </h3>
            <p className="text-[11px] text-slate-400">{t.assetPipelineSummary}</p>
            <div className="text-[11px] text-slate-500">
              {assetSlots.length} assembly slots · {t.academyPlaceholderNote}
            </div>
          </section>
        </div>
      </aside>
    );
  }

  const linkedFilters = comp.linkedFilterIds
    .map((id) => FILTER_BY_ID.get(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const linkedFluids = comp.linkedFluidIds
    .map((id) => FLUID_BY_ID.get(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const linkedLubes = comp.linkedLubeIds
    .map((id) => LUBE_BY_ID.get(id))
    .filter((l): l is LubricationPointRecord => Boolean(l));

  const lubeByCategory = new Map<LubeCategoryCode, LubricationPointRecord[]>();
  for (const rec of linkedLubes) {
    const arr = lubeByCategory.get(rec.category_code) ?? [];
    arr.push(rec);
    lubeByCategory.set(rec.category_code, arr);
  }

  return (
    <aside className="pointer-events-auto w-96 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-9.5rem)] flex flex-col bg-[#12171f]/95 border border-white/12 rounded-md shadow-2xl overflow-hidden">
      <div className="flex items-start justify-between gap-2 px-3.5 py-2.5 border-b border-white/10 bg-[#161c26]">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded-sm bg-white/8 text-slate-300 border border-white/10">
              {comp.componentId}
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-sm bg-amber-500/15 text-amber-300 border border-amber-500/35 font-medium">
              {comp.geometryStatus === 'BLOCKOUT' ? 'BLOCKOUT' : 'OEM GLB'}
            </span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-sm border font-medium ${
                CONFIDENCE_STYLE[comp.confidence]
              }`}
            >
              {t.confidenceLabels[comp.confidence]}
            </span>
          </div>
          <h2 className="text-sm font-semibold text-white leading-snug">{comp.name[lang]}</h2>
          <div className="text-[11px] text-slate-400">{comp.subsystemLabel[lang]}</div>
        </div>
        <button
          type="button"
          onClick={onCloseSelection}
          className="p-1 text-slate-400 hover:text-white hover:bg-white/8 rounded transition-colors shrink-0"
          aria-label={t.closeInspector}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto tech-scroll p-3.5 space-y-3.5 text-xs">
        <p className="text-slate-200 leading-relaxed">{comp.summary[lang]}</p>

        <div className="p-2.5 rounded border border-white/8 bg-[#0f141b] space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{t.exactLocation}</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">{comp.exactLocation}</p>
        </div>

        <div className="space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t.technicalSpecs}
          </div>
          <p className="text-[11px] text-slate-200 leading-relaxed bg-[#0f141b] p-2.5 rounded border border-white/8">
            {comp.technicalSpecs}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Wrench className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span>{t.inspectionProcedure}</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">{comp.inspectionProcedure}</p>
        </div>

        <div className="p-2.5 rounded border border-rose-500/35 bg-rose-500/10 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-300">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{t.safetyWarnings}</span>
          </div>
          <p className="text-[11px] text-rose-100/90 leading-relaxed">{comp.safetyPrecautions}</p>
        </div>

        {linkedFilters.length > 0 && (
          <div className="space-y-2 pt-1 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              <Filter className="w-3.5 h-3.5 shrink-0" />
              <span>{t.linkedFilters}</span>
            </div>
            {linkedFilters.map((flt) => (
              <div
                key={flt.filter_id}
                className="p-2.5 rounded border border-white/8 bg-[#0f141b] space-y-1"
              >
                <div className="font-medium text-slate-100">
                  {lang === 'fr' ? flt.name_fr : lang === 'ar' ? flt.name_ar : flt.name_en}
                </div>
                <div className="font-mono-tech text-[10px] text-amber-300">
                  MANN: {flt.mann_filter_pn} · HIFI: {flt.hifi_filter_pn}
                </div>
                <div className="font-mono-tech text-[10px] text-slate-400">
                  MB OEM: {flt.mb_oem_part_numbers.join(', ')}
                </div>
                <div className="text-[11px] text-slate-400">{flt.dimensions_mm}</div>
              </div>
            ))}
          </div>
        )}

        {linkedFluids.length > 0 && (
          <div className="space-y-2 pt-1 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <Droplets className="w-3.5 h-3.5 shrink-0" />
              <span>{t.linkedFluids}</span>
            </div>
            {linkedFluids.map((fld) => (
              <div
                key={fld.fluid_id}
                className="p-2.5 rounded border border-white/8 bg-[#0f141b] space-y-1"
              >
                <div className="font-medium text-slate-100">
                  {lang === 'fr'
                    ? fld.system_name_fr
                    : lang === 'ar'
                      ? fld.system_name_ar
                      : fld.system_name_en}
                </div>
                <div className="text-[11px] text-emerald-300 font-medium">{fld.mb_bevo_spec}</div>
                <div className="text-[11px] text-slate-300">{fld.documented_capacity}</div>
                <div className="text-[10px] text-slate-400">{fld.level_inspection_point}</div>
              </div>
            ))}
          </div>
        )}

        {linkedLubes.length > 0 && (
          <div className="space-y-2 pt-1 border-t border-white/10">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              {t.linkedLubrication}
            </div>
            {(['A', 'B', 'C', 'D', 'E'] as LubeCategoryCode[]).map((cat) => {
              const items = lubeByCategory.get(cat);
              if (!items || items.length === 0) return null;
              return (
                <div key={cat} className="space-y-1">
                  <div
                    className={`px-2 py-1 rounded-sm border text-[10px] font-semibold ${LUBE_CAT_STYLE[cat]}`}
                  >
                    {t.lubeCategoryLabels[cat]} ({items.length})
                  </div>
                  <div className="space-y-1">
                    {items.map((item) => (
                      <div
                        key={item.unique_id}
                        className="px-2 py-1.5 rounded border border-white/6 bg-[#0f141b] space-y-0.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-slate-200">
                            {lang === 'fr'
                              ? item.component_fr
                              : lang === 'ar'
                                ? item.component_ar
                                : item.component_en}
                          </span>
                          <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">
                            {item.unique_id}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">{item.lubricant_spec}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="pt-2 border-t border-white/10 text-[10px] text-slate-500 space-y-0.5">
          <div>
            {t.diagramReference}: <span className="font-mono-tech text-slate-300">{comp.diagramRef}</span>
          </div>
          <div>
            {t.sourceProvenance}: {comp.sourceRef}
          </div>
        </div>
      </div>
    </aside>
  );
};
