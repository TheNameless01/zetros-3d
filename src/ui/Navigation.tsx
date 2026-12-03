import { useMemo, useState } from 'react';
import { Crosshair, Eye, EyeOff, Filter, Search, Settings2, Wrench } from 'lucide-react';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import { COMPONENT_LIST } from '../data/components/zetrosComponents';
import type { UIStrings } from '../data/translations/i18n';
import type {
  AssemblyGroupId,
  Language,
  LubeScenarioId,
  MaintenanceCategoryFilter,
  VehicleConfiguration,
} from '../data/types';

interface NavigationProps {
  t: UIStrings;
  language: Language;
  selectedComponentId: string | null;
  isolatedAssemblyId: AssemblyGroupId | null;
  visibility: Record<AssemblyGroupId, boolean>;
  config: VehicleConfiguration;
  maintenanceMode: boolean;
  maintenanceFilter: MaintenanceCategoryFilter;
  onSelectComponent: (componentId: string) => void;
  onToggleAssemblyVisibility: (id: AssemblyGroupId) => void;
  onToggleIsolateAssembly: (id: AssemblyGroupId) => void;
  onShowAllAssemblies: () => void;
  onChangeConfig: (next: VehicleConfiguration) => void;
  onToggleMaintenanceMode: (enabled: boolean) => void;
  onChangeMaintenanceFilter: (filter: MaintenanceCategoryFilter) => void;
}

const MAINT_FILTERS: MaintenanceCategoryFilter[] = [
  'all',
  'lubrication',
  'filters',
  'fluids',
  'inspection',
  'replacement',
  'serviceable',
];

export function Navigation({
  t,
  language,
  selectedComponentId,
  isolatedAssemblyId,
  visibility,
  config,
  maintenanceMode,
  maintenanceFilter,
  onSelectComponent,
  onToggleAssemblyVisibility,
  onToggleIsolateAssembly,
  onShowAllAssemblies,
  onChangeConfig,
  onToggleMaintenanceMode,
  onChangeMaintenanceFilter,
}: NavigationProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'tree' | 'maint' | 'config'>('tree');

  const q = query.trim().toLowerCase();

  const filteredAssemblies = useMemo(() => {
    if (!q) return ASSEMBLIES_MANIFEST;
    return ASSEMBLIES_MANIFEST.filter((asm) => {
      const matchAsm =
        asm.id.toLowerCase().includes(q) ||
        asm.name[language].toLowerCase().includes(q) ||
        asm.description[language].toLowerCase().includes(q);
      const comp = COMPONENT_LIST.find((c) => c.assemblyId === asm.id);
      const matchComp =
        comp &&
        (comp.componentId.toLowerCase().includes(q) ||
          comp.name[language].toLowerCase().includes(q) ||
          comp.linkedFilterIds.some((f) => f.toLowerCase().includes(q)));
      return Boolean(matchAsm || matchComp);
    });
  }, [q, language]);

  return (
    <aside className="flex h-full w-[280px] shrink-0 flex-col border-e border-[#D8D5CD] bg-white text-[#181A1E]">
      {/* Mode Sub-tabs */}
      <div className="grid grid-cols-3 border-b border-[#D8D5CD] bg-[#FAF9F6] text-[10px] font-semibold uppercase tracking-wider">
        <button
          type="button"
          onClick={() => setActiveTab('tree')}
          className={`flex items-center justify-center gap-1 py-2 transition-colors ${
            activeTab === 'tree'
              ? 'border-b-2 border-[#FF4D1C] bg-white text-[#FF4D1C]'
              : 'text-[#525866] hover:text-[#181A1E]'
          }`}
        >
          <Filter className="h-3 w-3" />
          <span>{t.assembliesTitle}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('maint');
            if (!maintenanceMode) onToggleMaintenanceMode(true);
          }}
          className={`flex items-center justify-center gap-1 py-2 transition-colors ${
            activeTab === 'maint'
              ? 'border-b-2 border-[#FF4D1C] bg-white text-[#FF4D1C]'
              : 'text-[#525866] hover:text-[#181A1E]'
          }`}
        >
          <Wrench className="h-3 w-3" />
          <span>{t.maintenanceModeLabel}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('config')}
          className={`flex items-center justify-center gap-1 py-2 transition-colors ${
            activeTab === 'config'
              ? 'border-b-2 border-[#FF4D1C] bg-white text-[#FF4D1C]'
              : 'text-[#525866] hover:text-[#181A1E]'
          }`}
        >
          <Settings2 className="h-3 w-3" />
          <span>VIN</span>
        </button>
      </div>

      {activeTab === 'tree' && (
        <>
          <div className="border-b border-[#D8D5CD] p-2.5">
            <div className="flex items-center justify-between pb-1.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#525866]">
                {t.assembliesCountLabel} · 19
              </span>
              {isolatedAssemblyId && (
                <button
                  type="button"
                  onClick={onShowAllAssemblies}
                  className="rounded-[2px] border border-[#FF4D1C] px-1.5 py-0.5 text-[10px] font-semibold text-[#FF4D1C] hover:bg-[#FF4D1C] hover:text-white"
                >
                  {t.showAll}
                </button>
              )}
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute top-2 start-2 h-3.5 w-3.5 text-[#525866]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] py-1 ps-7 pe-2 text-[11px] text-[#181A1E] placeholder-[#8A909E] focus:border-[#FF4D1C] focus:outline-none"
              />
            </div>
          </div>

          <div className="tech-scroll flex-1 divide-y divide-[#ECEAE4] overflow-y-auto">
            {filteredAssemblies.map((asm, idx) => {
              const comp = COMPONENT_LIST.find((c) => c.assemblyId === asm.id);
              const isSelected = comp && selectedComponentId === comp.componentId;
              const isVisible = visibility[asm.id] ?? true;
              const isIsolated = isolatedAssemblyId === asm.id;

              return (
                <div
                  key={asm.id}
                  className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 transition-colors ${
                    isSelected ? 'bg-[#FFF3EE]' : 'hover:bg-[#FAF9F6]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => comp && onSelectComponent(comp.componentId)}
                    className="min-w-0 flex-1 text-start"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-tech text-[10px] text-[#8A909E]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`truncate text-[11px] font-semibold ${
                          isSelected ? 'text-[#FF4D1C]' : 'text-[#181A1E]'
                        }`}
                      >
                        {asm.name[language]}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 ps-5 text-[9.5px] text-[#525866]">
                      <span className="font-mono-tech">{asm.id}</span>
                      <span>·</span>
                      <span>{t.accuracyLabels[asm.accuracyClass]}</span>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => onToggleIsolateAssembly(asm.id)}
                      title={isIsolated ? t.unisolate : t.isolate}
                      className={`rounded-[2px] border p-1 ${
                        isIsolated
                          ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                          : 'border-[#D8D5CD] text-[#525866] hover:border-[#181A1E] hover:text-[#181A1E]'
                      }`}
                    >
                      <Crosshair className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleAssemblyVisibility(asm.id)}
                      title={isVisible ? t.hide : t.show}
                      className={`rounded-[2px] border p-1 ${
                        isVisible
                          ? 'border-[#D8D5CD] text-[#525866] hover:border-[#181A1E] hover:text-[#181A1E]'
                          : 'border-[#D8D5CD] bg-[#F4F3EF] text-[#9CA3AF]'
                      }`}
                    >
                      {isVisible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {activeTab === 'maint' && (
        <div className="tech-scroll flex-1 space-y-3 overflow-y-auto p-3 text-[11px]">
          <div className="flex items-center justify-between border border-[#D8D5CD] bg-[#FAF9F6] p-2">
            <span className="font-semibold">{t.maintenanceModeLabel}</span>
            <button
              type="button"
              onClick={() => onToggleMaintenanceMode(!maintenanceMode)}
              className={`rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold ${
                maintenanceMode
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#D8D5CD] bg-white text-[#181A1E]'
              }`}
            >
              {maintenanceMode ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="space-y-1">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#525866]">
              Filter Category
            </div>
            <div className="grid grid-cols-2 gap-1">
              {MAINT_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    onChangeMaintenanceFilter(f);
                    if (!maintenanceMode) onToggleMaintenanceMode(true);
                  }}
                  className={`rounded-[2px] border px-2 py-1 text-start text-[10px] font-medium transition-colors ${
                    maintenanceFilter === f
                      ? 'border-[#FF4D1C] bg-[#FFF3EE] text-[#FF4D1C]'
                      : 'border-[#D8D5CD] bg-white text-[#525866] hover:border-[#181A1E] hover:text-[#181A1E]'
                  }`}
                >
                  {t.maintenanceFilterLabels[f]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 border border-[#D8D5CD] bg-[#FAF9F6] p-2.5">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#525866]">
              3D Marker Legend
            </div>
            <div className="flex items-center gap-2 text-[10.5px]">
              <span className="inline-block h-2.5 w-2.5 bg-[#059669]" />
              <span>{t.verificationStyleLabels.confirmed} (Cat. A 10 / Filters / Fluids)</span>
            </div>
            <div className="flex items-center gap-2 text-[10.5px]">
              <span className="inline-block h-2.5 w-2.5 bg-[#0284C7]" />
              <span>{t.verificationStyleLabels.conditional} (Cat. B / Euro 5 / Hitch)</span>
            </div>
            <div className="flex items-center gap-2 text-[10.5px]">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D97706]" />
              <span>{t.verificationStyleLabels['manual-oiling']} (Cat. C — 0 Zerks)</span>
            </div>
            <div className="flex items-center gap-2 text-[10.5px]">
              <span className="inline-block h-2.5 w-2.5 bg-[#7C3AED]" />
              <span>{t.verificationStyleLabels.unknown} (Verify per VIN)</span>
            </div>
            <div className="flex items-center gap-2 text-[10.5px]">
              <span className="inline-block h-2.5 w-2.5 bg-[#4B5563]" />
              <span>{t.verificationStyleLabels['maintenance-free']} (Cat. E Do Not Grease)</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'config' && (
        <div className="tech-scroll flex-1 space-y-3 overflow-y-auto p-3 text-[11px]">
          <div className="border-b border-[#D8D5CD] pb-1.5">
            <div className="font-semibold text-[#181A1E]">{t.configTitle}</div>
            <div className="text-[10px] text-[#525866]">
              Incompatible hardware variants never display together.
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-mono-tech block text-[10px] uppercase text-[#525866]">
              {t.emissionLabel}
            </label>
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => onChangeConfig({ ...config, emissionVariant: 'euro3' })}
                className={`rounded-[2px] border px-2 py-1.5 text-[10.5px] font-semibold ${
                  config.emissionVariant === 'euro3'
                    ? 'border-[#FF4D1C] bg-[#FFF3EE] text-[#FF4D1C]'
                    : 'border-[#D8D5CD] text-[#525866]'
                }`}
              >
                Euro 3 (926.935)
              </button>
              <button
                type="button"
                onClick={() => onChangeConfig({ ...config, emissionVariant: 'euro5' })}
                className={`rounded-[2px] border px-2 py-1.5 text-[10.5px] font-semibold ${
                  config.emissionVariant === 'euro5'
                    ? 'border-[#FF4D1C] bg-[#FFF3EE] text-[#FF4D1C]'
                    : 'border-[#D8D5CD] text-[#525866]'
                }`}
              >
                Euro 5 SCR (926.947)
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-mono-tech block text-[10px] uppercase text-[#525866]">
              {t.transmissionLabel}
            </label>
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => onChangeConfig({ ...config, transmissionVariant: 'g131-9' })}
                className={`rounded-[2px] border px-2 py-1.5 text-[10.5px] font-semibold ${
                  config.transmissionVariant === 'g131-9'
                    ? 'border-[#FF4D1C] bg-[#FFF3EE] text-[#FF4D1C]'
                    : 'border-[#D8D5CD] text-[#525866]'
                }`}
              >
                G 131-9 Manual
              </button>
              <button
                type="button"
                onClick={() => onChangeConfig({ ...config, transmissionVariant: 'allison-3000' })}
                className={`rounded-[2px] border px-2 py-1.5 text-[10.5px] font-semibold ${
                  config.transmissionVariant === 'allison-3000'
                    ? 'border-[#FF4D1C] bg-[#FFF3EE] text-[#FF4D1C]'
                    : 'border-[#D8D5CD] text-[#525866]'
                }`}
              >
                Allison 3000 SP
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-mono-tech block text-[10px] uppercase text-[#525866]">
              {t.lubeScenarioLabel}
            </label>
            <select
              value={config.lubeScenarioId}
              onChange={(e) =>
                onChangeConfig({ ...config, lubeScenarioId: e.target.value as LubeScenarioId })
              }
              className="w-full rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] px-2 py-1.5 text-[11px] text-[#181A1E] focus:border-[#FF4D1C] focus:outline-none"
            >
              <option value="SCN-MIN-10">SCN-MIN-10 — Confirmed Baseline (10 Zerks)</option>
              <option value="SCN-TYP-23">SCN-TYP-23 — Typical Severe-Duty (23 Zerks)</option>
              <option value="SCN-26-STEER">SCN-26-STEER — Field Driver Observation (26 Zerks)</option>
              <option value="SCN-27-STEER">SCN-27-STEER — Field Driver Observation (27 Zerks)</option>
              <option value="SCN-MAX-42">SCN-MAX-42 — Max Supported Hardware (42 Zerks)</option>
            </select>
          </div>

          <label className="flex cursor-pointer items-center justify-between border border-[#D8D5CD] bg-[#FAF9F6] px-2.5 py-2">
            <span className="font-medium text-[#181A1E]">{t.hitchLabel}</span>
            <input
              type="checkbox"
              checked={config.trailerHitchEquipped}
              onChange={(e) =>
                onChangeConfig({ ...config, trailerHitchEquipped: e.target.checked })
              }
              className="accent-[#FF4D1C]"
            />
          </label>
        </div>
      )}

      <div className="border-t border-[#D8D5CD] bg-[#FAF9F6] px-2.5 py-1.5 text-[10px] text-[#525866]">
        {t.selectHint}
      </div>
    </aside>
  );
}
