import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ScanEye,
  SkipForward,
  SlidersHorizontal,
  Square,
  Wrench,
} from 'lucide-react';
import { CameraManager } from '../core/CameraManager';
import { InteractionManager } from '../core/InteractionManager';
import { ModelManager } from '../core/ModelManager';
import { SceneManager } from '../core/SceneManager';
import { ZETROS_COMPONENTS } from '../data/components/zetrosComponents';
import { CAMERA_PRESET_ORDER, CAMERA_PRESETS } from '../data/configurations/cameraPresets';
import { GUIDED_TOUR_STEPS } from '../data/configurations/guidedTourSteps';
import { TRANSLATIONS } from '../data/translations/i18n';
import type {
  AssemblyGroupId,
  AssetSlotStatus,
  CameraPresetId,
  GuidedTourStep,
  Language,
} from '../data/types';
import { CutawaySystem } from '../systems/CutawaySystem';
import { ExplodedViewSystem } from '../systems/ExplodedViewSystem';
import { GuidedTourSystem } from '../systems/GuidedTourSystem';
import { SelectionSystem } from '../systems/SelectionSystem';
import { ZetrosVehicle } from '../vehicle/ZetrosVehicle';
import { ComponentPanel } from './ComponentPanel';
import { Navigation } from './Navigation';

interface EngineBundle {
  sceneManager: SceneManager;
  cameraManager: CameraManager;
  modelManager: ModelManager;
  vehicle: ZetrosVehicle;
  selection: SelectionSystem;
  explodedView: ExplodedViewSystem;
  cutaway: CutawaySystem;
  interaction: InteractionManager;
  tour: GuidedTourSystem;
}

export const MainInterface: React.FC = () => {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<EngineBundle | null>(null);

  const [lang, setLang] = useState<Language>('en');
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [activeCameraPreset, setActiveCameraPreset] = useState<CameraPresetId>('exterior');
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [hoodOpen, setHoodOpen] = useState(false);
  const [cutawayEnabled, setCutawayEnabled] = useState(false);
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [hudHidden, setHudHidden] = useState(false);
  const [isolatedAssemblyId, setIsolatedAssemblyId] = useState<AssemblyGroupId | null>(null);
  const [visibilityMap, setVisibilityMap] = useState<Record<AssemblyGroupId, boolean>>({
    cab_and_hood: true,
    chassis_and_frame: true,
    powertrain: true,
    axles_suspension_wheels: true,
    cargo_platform: true,
    lubrication_markers: true,
  });
  const [assetSlots, setAssetSlots] = useState<AssetSlotStatus[]>([]);
  const [tourState, setTourState] = useState<{
    active: boolean;
    paused: boolean;
    stepIndex: number;
  }>({ active: false, paused: false, stepIndex: 0 });

  const t = TRANSLATIONS[lang];

  // Sync document direction and language attribute cleanly for EN / FR / AR RTL
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Initialize isolated Three.js engine once
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const sceneManager = new SceneManager(mount);
    const cameraManager = new CameraManager(sceneManager);
    const modelManager = new ModelManager();
    const vehicle = new ZetrosVehicle(sceneManager, modelManager);
    sceneManager.scene.add(vehicle.root);

    const selection = new SelectionSystem(sceneManager);
    selection.registerVehicleRoot(vehicle.root);

    const explodedView = new ExplodedViewSystem(sceneManager);
    explodedView.registerVehicleRoot(vehicle.root);

    const cutaway = new CutawaySystem(sceneManager, selection);
    cutaway.registerVehicleRoot(vehicle.root);

    const interaction = new InteractionManager(
      cameraManager.camera,
      sceneManager.renderer.domElement,
      () => [vehicle.root]
    );

    const applyTourStep = (step: GuidedTourStep) => {
      vehicle.showAllAssemblies();
      setVisibilityMap(vehicle.getVisibilityState());
      setIsolatedAssemblyId(null);

      if (typeof step.openHood === 'boolean') {
        vehicle.setHoodOpen(step.openHood);
        setHoodOpen(step.openHood);
      }
      if (typeof step.cutawayMode === 'boolean') {
        cutaway.setEnabled(step.cutawayMode);
        setCutawayEnabled(step.cutawayMode);
      }
      if (typeof step.explodeFactor === 'number') {
        explodedView.setTargetFactor(step.explodeFactor);
        setExplodeFactor(step.explodeFactor);
      }

      selection.setSelected(step.focusComponentId);
      setSelectedComponentId(step.focusComponentId);
      cameraManager.applyPreset(step.cameraPreset);
      setActiveCameraPreset(step.cameraPreset);
    };

    const tour = new GuidedTourSystem({
      onStepActivated: applyTourStep,
      onStateChanged: (nextState) => setTourState(nextState),
    });

    interaction.onHover = (res) => {
      selection.setHovered(res?.componentId ?? null);
    };

    interaction.onSelect = (res) => {
      if (tour.isActive()) {
        tour.pause();
      }
      const nextId = res?.componentId ?? null;
      selection.setSelected(nextId);
      setSelectedComponentId(nextId);
    };

    const unbindInterrupt = cameraManager.onUserInterrupt(() => {
      if (tour.isActive() && !tour.isPaused()) {
        tour.pause();
      }
    });

    engineRef.current = {
      sceneManager,
      cameraManager,
      modelManager,
      vehicle,
      selection,
      explodedView,
      cutaway,
      interaction,
      tour,
    };

    setAssetSlots(modelManager.getSlotStatuses());
    sceneManager.precompileShaders();
    sceneManager.requestRender();

    return () => {
      unbindInterrupt();
      tour.dispose();
      interaction.dispose();
      cutaway.dispose();
      explodedView.dispose();
      selection.dispose();
      vehicle.dispose();
      cameraManager.dispose();
      sceneManager.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleSelectComponent = useCallback((componentId: string) => {
    const eng = engineRef.current;
    if (!eng) return;
    if (eng.tour.isActive()) eng.tour.pause();

    eng.selection.setSelected(componentId);
    setSelectedComponentId(componentId);

    const obj = eng.selection.getPrimaryObject(componentId);
    const meta = ZETROS_COMPONENTS[componentId];
    if (meta && !eng.vehicle.getVisibilityState()[meta.assemblyId]) {
      eng.vehicle.setAssemblyVisibility(meta.assemblyId, true);
      setVisibilityMap(eng.vehicle.getVisibilityState());
      setIsolatedAssemblyId(null);
    }

    if (obj) {
      eng.cameraManager.focusObject(obj, 2.35);
    } else if (meta) {
      eng.cameraManager.applyPreset(meta.recommendedCameraPreset);
      setActiveCameraPreset(meta.recommendedCameraPreset);
    }
  }, []);

  const handleCloseSelection = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.selection.setSelected(null);
    setSelectedComponentId(null);
  }, []);

  const handleCameraPreset = useCallback((presetId: CameraPresetId) => {
    const eng = engineRef.current;
    if (!eng) return;
    if (eng.tour.isActive()) eng.tour.pause();
    eng.cameraManager.applyPreset(presetId);
    setActiveCameraPreset(presetId);
  }, []);

  const handleExplodeChange = useCallback((val: number) => {
    const eng = engineRef.current;
    if (!eng) return;
    setExplodeFactor(val);
    eng.explodedView.setTargetFactor(val);
  }, []);

  const handleToggleHood = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const next = !eng.vehicle.isHoodOpen();
    eng.vehicle.setHoodOpen(next);
    setHoodOpen(next);
  }, []);

  const handleToggleCutaway = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const next = !eng.cutaway.isEnabled();
    eng.cutaway.setEnabled(next);
    setCutawayEnabled(next);
  }, []);

  const handleToggleVisibility = useCallback((assemblyId: AssemblyGroupId) => {
    const eng = engineRef.current;
    if (!eng) return;
    const current = eng.vehicle.getVisibilityState()[assemblyId] ?? true;
    eng.vehicle.setAssemblyVisibility(assemblyId, !current);
    setVisibilityMap(eng.vehicle.getVisibilityState());
    setIsolatedAssemblyId(null);
  }, []);

  const handleIsolateAssembly = useCallback(
    (assemblyId: AssemblyGroupId) => {
      const eng = engineRef.current;
      if (!eng) return;
      if (isolatedAssemblyId === assemblyId) {
        eng.vehicle.showAllAssemblies();
        setIsolatedAssemblyId(null);
      } else {
        eng.vehicle.isolateAssembly(assemblyId);
        setIsolatedAssemblyId(assemblyId);
        const grp = eng.vehicle.assemblyGroups.get(assemblyId);
        if (grp) eng.cameraManager.focusObject(grp, 1.9);
      }
      setVisibilityMap(eng.vehicle.getVisibilityState());
    },
    [isolatedAssemblyId]
  );

  const handleShowAllAssemblies = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.vehicle.showAllAssemblies();
    setVisibilityMap(eng.vehicle.getVisibilityState());
    setIsolatedAssemblyId(null);
  }, []);

  const handleResetCamera = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.cameraManager.resetCamera();
    setActiveCameraPreset('exterior');
  }, []);

  const handleResetVehicle = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.tour.stop();
    eng.vehicle.showAllAssemblies();
    eng.vehicle.setHoodOpen(false);
    eng.cutaway.setEnabled(false);
    eng.explodedView.reset();
    eng.selection.setSelected(null);
    eng.cameraManager.resetCamera();

    setVisibilityMap(eng.vehicle.getVisibilityState());
    setIsolatedAssemblyId(null);
    setHoodOpen(false);
    setCutawayEnabled(false);
    setExplodeFactor(0);
    setSelectedComponentId(null);
    setActiveCameraPreset('exterior');
  }, []);

  const activeTourStep = tourState.active
    ? GUIDED_TOUR_STEPS[tourState.stepIndex] ?? GUIDED_TOUR_STEPS[0]
    : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0c1015] select-none">
      {/* Isolated Three.js WebGL Mount */}
      <div
        ref={canvasMountRef}
        className="absolute inset-0 w-full h-full"
        aria-label="Zetros 2733A 6x6 Interactive 3D Viewport"
      />

      {/* Top Header Strip */}
      <header className="pointer-events-none absolute top-0 inset-x-0 z-20 flex items-center justify-between gap-3 px-4 py-2.5 bg-gradient-to-b from-[#0c1015]/90 via-[#0c1015]/55 to-transparent">
        <div className="pointer-events-auto flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded bg-amber-500/15 border border-amber-500/45 flex items-center justify-center shrink-0">
            <Wrench className="w-4 h-4 text-amber-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg font-bold tracking-wide text-white leading-none whitespace-nowrap">
                {t.brandTitle}
              </h1>
              <span className="text-[11px] text-slate-400 hidden sm:inline whitespace-nowrap">
                · {t.modelSubtitle}
              </span>
            </div>
            <div className="text-[11px] text-amber-300/90 font-medium truncate">
              {t.phaseBadge}
            </div>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          {/* Trilingual Switcher */}
          <div
            className="flex items-center bg-[#12171f] border border-white/12 rounded-md p-0.5 shrink-0"
            role="group"
            aria-label="Language"
          >
            {(['en', 'fr', 'ar'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2 py-1 text-[11px] font-semibold uppercase rounded transition-colors whitespace-nowrap shrink-0 ${
                  lang === code
                    ? 'bg-amber-500 text-[#0c1015]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setHudHidden((prev) => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#12171f] border border-white/12 rounded-md text-[11px] font-medium text-slate-200 hover:border-amber-500/60 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            {hudHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{hudHidden ? t.showHud : t.hideHud}</span>
          </button>
        </div>
      </header>

      {/* Left & Right Floating Technical Drawers */}
      {!hudHidden && (
        <div className="pointer-events-none absolute top-14 bottom-18 inset-x-3 z-10 flex items-start justify-between gap-3">
          <Navigation
            lang={lang}
            selectedComponentId={selectedComponentId}
            visibilityMap={visibilityMap}
            isolatedAssemblyId={isolatedAssemblyId}
            collapsed={navCollapsed}
            onToggleCollapse={() => setNavCollapsed((p) => !p)}
            onSelectComponent={handleSelectComponent}
            onToggleVisibility={handleToggleVisibility}
            onIsolateAssembly={handleIsolateAssembly}
            onShowAllAssemblies={handleShowAllAssemblies}
          />

          <ComponentPanel
            lang={lang}
            selectedComponentId={selectedComponentId}
            assetSlots={assetSlots}
            onCloseSelection={handleCloseSelection}
            onSelectComponent={handleSelectComponent}
          />
        </div>
      )}

      {/* Guided Tour Callout Card */}
      {!hudHidden && activeTourStep && (
        <div className="pointer-events-none absolute bottom-16 inset-x-4 z-20 flex justify-center">
          <div className="pointer-events-auto w-full max-w-2xl bg-[#12171f]/95 border border-amber-500/45 rounded-md shadow-2xl px-4 py-3 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono-tech text-[11px] px-1.5 py-0.5 rounded-sm bg-amber-500 text-[#0c1015] font-bold shrink-0">
                  {t.tourStepPrefix} {activeTourStep.index + 1}/{GUIDED_TOUR_STEPS.length}
                </span>
                <h3 className="text-sm font-semibold text-white truncate">
                  {activeTourStep.title[lang]}
                </h3>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => engineRef.current?.tour.prev()}
                  className="p-1.5 rounded bg-white/5 hover:bg-white/12 text-slate-200 transition-colors"
                  title={t.tourPrev}
                >
                  <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.tour.togglePause()}
                  className="px-2 py-1 rounded bg-white/5 hover:bg-white/12 text-[11px] font-medium text-slate-200 flex items-center gap-1 whitespace-nowrap"
                >
                  {tourState.paused ? (
                    <>
                      <Play className="w-3 h-3 text-amber-400" />
                      <span>{t.tourResume}</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3 text-amber-400" />
                      <span>{t.tourPause}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.tour.next()}
                  className="p-1.5 rounded bg-white/5 hover:bg-white/12 text-slate-200 transition-colors"
                  title={t.tourNext}
                >
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.tour.stop()}
                  className="px-2 py-1 rounded bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 text-[11px] font-medium flex items-center gap-1 whitespace-nowrap"
                >
                  <Square className="w-3 h-3" />
                  <span>{t.tourStop}</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              {activeTourStep.description[lang]}
            </p>
            <div className="font-mono-tech text-[11px] text-amber-300/95">
              {activeTourStep.technicalCallout[lang]}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Camera & Action Toolbar */}
      <footer className="pointer-events-none absolute bottom-3 inset-x-3 z-20 flex justify-center">
        <div className="pointer-events-auto max-w-full overflow-x-auto tech-scroll bg-[#12171f]/95 border border-white/12 rounded-md shadow-2xl px-2.5 py-1.5 flex items-center gap-2">
          {/* Camera Presets */}
          <div className="flex items-center gap-1 shrink-0">
            <Camera className="w-3.5 h-3.5 text-slate-400 me-1 shrink-0" />
            {CAMERA_PRESET_ORDER.map((presetId) => {
              const preset = CAMERA_PRESETS[presetId];
              const isActive = activeCameraPreset === presetId;
              return (
                <button
                  key={presetId}
                  type="button"
                  onClick={() => handleCameraPreset(presetId)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-amber-500 text-[#0c1015] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {preset.label[lang]}
                </button>
              );
            })}
          </div>

          <div className="w-px h-5 bg-white/12 shrink-0" />

          {/* Exploded View Slider */}
          <div className="flex items-center gap-2 px-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-[11px] font-medium text-slate-300 whitespace-nowrap shrink-0">
              {t.explodeLabel}
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={explodeFactor}
              onChange={(e) => handleExplodeChange(parseFloat(e.target.value))}
              className="tech-slider w-20"
              aria-label={t.explodeLabel}
            />
            <span className="font-mono-tech text-[10px] text-slate-400 w-8 text-end shrink-0">
              {Math.round(explodeFactor * 100)}%
            </span>
          </div>

          <div className="w-px h-5 bg-white/12 shrink-0" />

          {/* Hood Tilt + Cutaway X-Ray + Guided Tour + Resets */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleHood}
              className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                hoodOpen
                  ? 'bg-amber-500/20 border-amber-500/55 text-amber-200'
                  : 'bg-[#171d27] border-white/10 text-slate-200 hover:border-white/25'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{hoodOpen ? t.hoodOpen : t.hoodClosed}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleCutaway}
              className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                cutawayEnabled
                  ? 'bg-sky-500/20 border-sky-400/55 text-sky-200'
                  : 'bg-[#171d27] border-white/10 text-slate-200 hover:border-white/25'
              }`}
            >
              <ScanEye className="w-3.5 h-3.5" />
              <span>{cutawayEnabled ? t.cutawayOn : t.cutawayOff}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (tourState.active) {
                  engineRef.current?.tour.stop();
                } else {
                  engineRef.current?.tour.start(0);
                }
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                tourState.active
                  ? 'bg-emerald-500/20 border-emerald-400/55 text-emerald-200'
                  : 'bg-[#171d27] border-white/10 text-slate-200 hover:border-amber-500/50 hover:text-amber-300'
              }`}
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>{tourState.active ? t.tourStop : t.tourStart}</span>
            </button>

            <button
              type="button"
              onClick={handleResetCamera}
              className="px-2.5 py-1 rounded text-[11px] font-medium bg-[#171d27] border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t.resetCamera}</span>
            </button>

            <button
              type="button"
              onClick={handleResetVehicle}
              className="px-2.5 py-1 rounded text-[11px] font-medium bg-[#171d27] border border-white/10 text-slate-300 hover:text-amber-300 hover:border-amber-500/45 transition-colors whitespace-nowrap shrink-0"
            >
              {t.resetVehicle}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
