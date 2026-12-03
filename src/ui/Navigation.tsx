import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Crosshair,
  Eye,
  EyeOff,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
} from 'lucide-react';
import { COMPONENT_LIST } from '../data/components/zetrosComponents';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import { TRANSLATIONS } from '../data/translations/i18n';
import type { AssemblyGroupId, Language } from '../data/types';

interface NavigationProps {
  lang: Language;
  selectedComponentId: string | null;
  visibilityMap: Record<AssemblyGroupId, boolean>;
  isolatedAssemblyId: AssemblyGroupId | null;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onSelectComponent: (componentId: string) => void;
  onToggleVisibility: (assemblyId: AssemblyGroupId) => void;
  onIsolateAssembly: (assemblyId: AssemblyGroupId) => void;
  onShowAllAssemblies: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  lang,
  selectedComponentId,
  visibilityMap,
  isolatedAssemblyId,
  collapsed,
  onToggleCollapse,
  onSelectComponent,
  onToggleVisibility,
  onIsolateAssembly,
  onShowAllAssemblies,
}) => {
  const t = TRANSLATIONS[lang];
  const [query, setQuery] = useState('');
  const [expandedAssemblies, setExpandedAssemblies] = useState<Record<AssemblyGroupId, boolean>>({
    cab_and_hood: true,
    powertrain: true,
    axles_suspension_wheels: true,
    chassis_and_frame: true,
    cargo_platform: true,
    lubrication_markers: true,
  });

  const filteredComponentsByAssembly = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<AssemblyGroupId, typeof COMPONENT_LIST>();
    for (const meta of ASSEMBLIES_MANIFEST) {
      map.set(meta.id, []);
    }
    for (const comp of COMPONENT_LIST) {
      if (q) {
        const hay = `${comp.componentId} ${comp.name.en} ${comp.name.fr} ${comp.name.ar} ${comp.diagramRef}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      map.get(comp.assemblyId)?.push(comp);
    }
    return map;
  }, [query]);

  if (collapsed) {
    return (
      <div className="pointer-events-auto">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex items-center gap-2 px-3 py-2 bg-[#12171f] border border-white/12 rounded-md text-xs font-medium text-slate-200 hover:border-amber-500/60 hover:text-amber-300 transition-colors shadow-lg whitespace-nowrap shrink-0"
          title={t.assembliesTitle}
        >
          <PanelLeftOpen className="w-4 h-4 text-amber-400" />
          <span>{t.assembliesTitle}</span>
        </button>
      </div>
    );
  }

  return (
    <aside className="pointer-events-auto w-76 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-9.5rem)] flex flex-col bg-[#12171f]/95 border border-white/12 rounded-md shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-[#161c26]">
        <div className="flex items-center gap-2 min-w-0">
          <Layers className="w-4 h-4 text-amber-400 shrink-0" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-100 truncate">
            {t.assembliesTitle}
          </h2>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onShowAllAssemblies}
            className="px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-amber-300 hover:bg-white/5 rounded transition-colors whitespace-nowrap shrink-0"
          >
            {t.showAll}
          </button>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="p-1 text-slate-400 hover:text-slate-100 hover:bg-white/5 rounded transition-colors shrink-0"
            aria-label="Collapse navigation"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-2.5 border-b border-white/10">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-2.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full ps-8 pe-2.5 py-1.5 bg-[#0c1015] border border-white/10 rounded text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/70"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto tech-scroll p-2 space-y-1.5">
        {ASSEMBLIES_MANIFEST.map((assembly) => {
          const children = filteredComponentsByAssembly.get(assembly.id) ?? [];
          if (query.trim() && children.length === 0) return null;
          const isExpanded = expandedAssemblies[assembly.id] || Boolean(query.trim());
          const isVisible = visibilityMap[assembly.id] ?? true;
          const isIsolated = isolatedAssemblyId === assembly.id;

          return (
            <div
              key={assembly.id}
              className="border border-white/8 rounded bg-[#151b24]"
            >
              <div className="flex items-center gap-1.5 px-2 py-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedAssemblies((prev) => ({
                      ...prev,
                      [assembly.id]: !prev[assembly.id],
                    }))
                  }
                  className="flex items-center gap-1.5 flex-1 min-w-0 text-start text-xs font-semibold text-slate-200 hover:text-amber-300"
                >
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 rtl:rotate-180" />
                  )}
                  <span className="truncate">{assembly.name[lang]}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onIsolateAssembly(assembly.id)}
                  title={isIsolated ? t.unisolate : t.isolate}
                  className={`p-1 rounded transition-colors shrink-0 ${
                    isIsolated
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                  }`}
                >
                  <Crosshair className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleVisibility(assembly.id)}
                  title={isVisible ? t.hide : t.show}
                  className={`p-1 rounded transition-colors shrink-0 ${
                    isVisible
                      ? 'text-slate-300 hover:text-amber-300 hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
              </div>

              {isExpanded && (
                <div className="border-t border-white/6 px-1.5 py-1 space-y-0.5 bg-[#0f141b]">
                  {children.map((comp) => {
                    const active = selectedComponentId === comp.componentId;
                    return (
                      <button
                        key={comp.componentId}
                        type="button"
                        onClick={() => onSelectComponent(comp.componentId)}
                        className={`w-full text-start px-2 py-1.5 rounded text-[11px] transition-colors flex flex-col gap-0.5 ${
                          active
                            ? 'bg-amber-500/18 text-amber-200 border border-amber-500/45'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
                        }`}
                      >
                        <span className="font-medium leading-snug">{comp.name[lang]}</span>
                        <span className="font-mono-tech text-[10px] text-slate-500">
                          {comp.componentId}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="px-3 py-2 border-t border-white/10 bg-[#10151c] text-[11px] text-slate-400">
        {t.selectHint}
      </div>
    </aside>
  );
};
