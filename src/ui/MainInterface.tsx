import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  BookOpen,
  Camera,
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Scan,
  Scissors,
  SlidersHorizontal,
  Tag,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react';
import { CameraManager } from '../core/CameraManager';
import { InteractionManager } from '../core/InteractionManager';
import { ModelManager } from '../core/ModelManager';
import { SceneManager, type RenderDiagnostics } from '../core/SceneManager';
import { ACADEMY_CHAPTERS } from '../data/academy/academyCurriculum';
import { ZETROS_COMPONENTS } from '../data/components/zetrosComponents';
import { ASSEMBLIES_MANIFEST } from '../data/configurations/assembliesManifest';
import { CAMERA_PRESET_ORDER, CAMERA_PRESETS } from '../data/configurations/cameraPresets';
import { getRelatedComponentIds } from '../data/relationships/systemRelationships';
import { safeGetStorageItem, safeSetStorageItem } from '../data/storage';
import { TRANSLATIONS } from '../data/translations/i18n';
import type {
  AcademyChapter,
  AcademyProgressState,
  AssemblyGroupId,
  CameraPresetId,
  Language,
  MaintenanceCategoryFilter,
  VehicleConfiguration,
} from '../data/types';
import { AudioSystem } from '../systems/AudioSystem';
import { CutawaySystem } from '../systems/CutawaySystem';
import { ExplodedViewSystem } from '../systems/ExplodedViewSystem';
import { SelectionSystem } from '../systems/SelectionSystem';
import { ZetrosVehicle } from '../vehicle/ZetrosVehicle';
import { AcademyDrawer } from './AcademyDrawer';
import { BottomTimeline } from './BottomTimeline';
import { ComponentPanel } from './ComponentPanel';
import { Navigation } from './Navigation';
import { ViewportOverlay } from './ViewportOverlay';

const PROGRESS_STORAGE_KEY = 'zetros_academy_progress_v1';
const SETTINGS_STORAGE_KEY = 'zetros_app_settings_v1';

interface AppSettingsState {
  language: Language;
  config: VehicleConfiguration;
  narrationEnabled: boolean;
  sfxEnabled: boolean;
  audioVolume: number;
  showCallouts: boolean;
}

const DEFAULT_SETTINGS: AppSettingsState = {
  language: 'en',
  config: {
    emissionVariant: 'euro5',
    transmissionVariant: 'g131-9',
    lubeScenarioId: 'SCN-MIN-10',
    trailerHitchEquipped: false,
  },
  narrationEnabled: false,
  sfxEnabled: true,
  audioVolume: 0.7,
  showCallouts: false,
};

function loadAppSettings(): AppSettingsState {
  try {
    const raw = safeGetStorageItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettingsState>;
    return {
      language: parsed.language === 'fr' || parsed.language === 'ar' ? parsed.language : 'en',
      config: parsed.config ?? DEFAULT_SETTINGS.config,
      narrationEnabled: Boolean(parsed.narrationEnabled),
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : true,
      audioVolume:
        typeof parsed.audioVolume === 'number' && parsed.audioVolume >= 0 && parsed.audioVolume <= 1
          ? parsed.audioVolume
          : 0.7,
      showCallouts: Boolean(parsed.showCallouts),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

const DEFAULT_PROGRESS: AcademyProgressState = {
  completedChapterIds: [],
  answeredQuestions: {},
  checkedChecklistIds: [],
  lastChapterIndex: 0,
};

function loadAcademyProgress(): AcademyProgressState {
  try {
    const raw = safeGetStorageItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AcademyProgressState>;
    return {
      completedChapterIds: Array.isArray(parsed.completedChapterIds) ? parsed.completedChapterIds : [],
      answeredQuestions:
        parsed.answeredQuestions && typeof parsed.answeredQuestions === 'object'
          ? parsed.answeredQuestions
          : {},
      checkedChecklistIds: Array.isArray(parsed.checkedChecklistIds) ? parsed.checkedChecklistIds : [],
      lastChapterIndex:
        typeof parsed.lastChapterIndex === 'number' &&
        parsed.lastChapterIndex >= 0 &&
        parsed.lastChapterIndex < ACADEMY_CHAPTERS.length
          ? parsed.lastChapterIndex
          : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function buildInitialVisibility(): Record<AssemblyGroupId, boolean> {
  const map = {} as Record<AssemblyGroupId, boolean>;
  for (const meta of ASSEMBLIES_MANIFEST) {
    map[meta.id] = meta.defaultVisible;
  }
  return map;
}

interface EngineBundle {
  sceneManager: SceneManager;
  cameraManager: CameraManager;
  modelManager: ModelManager;
  vehicle: ZetrosVehicle;
  selection: SelectionSystem;
  explodedView: ExplodedViewSystem;
  cutaway: CutawaySystem;
  interaction: InteractionManager;
  audio: AudioSystem;
}

export function MainInterface() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<EngineBundle | null>(null);
  const [engineReady, setEngineReady] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);

  const [initialSettings] = useState<AppSettingsState>(loadAppSettings);
  const [language, setLanguage] = useState<Language>(initialSettings.language);
  const [hudHidden, setHudHidden] = useState(false);

  const [config, setConfig] = useState<VehicleConfiguration>(initialSettings.config);

  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const [isolatedAssemblyId, setIsolatedAssemblyId] = useState<AssemblyGroupId | null>(null);
  const [visibility, setVisibility] = useState<Record<AssemblyGroupId, boolean>>(buildInitialVisibility);

  const [activeCamera, setActiveCamera] = useState<CameraPresetId>('three-quarter');
  const [hoodOpen, setHoodOpen] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [cutawayMode, setCutawayMode] = useState(false);
  const [sectionOffset, setSectionOffset] = useState(0.14);
  const [relationshipMode, setRelationshipMode] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [maintenanceFilter, setMaintenanceFilter] = useState<MaintenanceCategoryFilter>('all');
  const [showCallouts, setShowCallouts] = useState(initialSettings.showCallouts);

  const [explodeFactor, setExplodeFactor] = useState(0);
  const [explodePlaying, setExplodePlaying] = useState(false);
  const [subsystemExplodeFactors, setSubsystemExplodeFactors] = useState<
    Partial<Record<AssemblyGroupId, number>>
  >({});

  const [academyProgress, setAcademyProgress] = useState<AcademyProgressState>(loadAcademyProgress);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(
    () => loadAcademyProgress().lastChapterIndex
  );
  const [academyOpen, setAcademyOpen] = useState(false);
  const [academyTab, setAcademyTab] = useState<'lessons' | 'checklists' | 'quiz'>('lessons');
  const [timelinePlaying, setTimelinePlaying] = useState(false);

  const [audioPopoverOpen, setAudioPopoverOpen] = useState(false);
  const [narrationEnabled, setNarrationEnabled] = useState(initialSettings.narrationEnabled);
  const [sfxEnabled, setSfxEnabled] = useState(initialSettings.sfxEnabled);
  const [audioVolume, setAudioVolume] = useState(initialSettings.audioVolume);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSpeechPaused, setIsSpeechPaused] = useState(false);

  const [diagnosticsOpen, setDiagnosticsOpen] = useState(false);
  const [diagnostics, setDiagnostics] = useState<RenderDiagnostics | null>(null);

  const t = TRANSLATIONS[language];

  // Keep document dir & lang in sync without resetting any 3D or learning state
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  // Persist Academy progress and app settings safely (supports strict file:// fallback)
  useEffect(() => {
    safeSetStorageItem(PROGRESS_STORAGE_KEY, JSON.stringify(academyProgress));
  }, [academyProgress]);

  useEffect(() => {
    const nextSettings: AppSettingsState = {
      language,
      config,
      narrationEnabled,
      sfxEnabled,
      audioVolume,
      showCallouts,
    };
    safeSetStorageItem(SETTINGS_STORAGE_KEY, JSON.stringify(nextSettings));
  }, [language, config, narrationEnabled, sfxEnabled, audioVolume, showCallouts]);

  // Initialize Three.js engine once
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    let bundle: EngineBundle | null = null;
    try {
      const sceneManager = new SceneManager(mount);
      const cameraManager = new CameraManager(sceneManager);
      const modelManager = new ModelManager();
      const vehicle = new ZetrosVehicle(sceneManager, modelManager);
      sceneManager.scene.add(vehicle.root);

      const selection = new SelectionSystem(sceneManager);
      selection.registerVehicleRoot(vehicle.root);

      const explodedView = new ExplodedViewSystem(sceneManager, (factor, playing) => {
        setExplodeFactor(factor);
        setExplodePlaying(playing);
      });
      explodedView.registerVehicleRoot(vehicle.root);

      const cutaway = new CutawaySystem(sceneManager, selection);
      cutaway.registerVehicleRoot(vehicle.root);

      const audio = new AudioSystem(() => {
        setIsSpeaking(audio.isSpeaking());
        setIsSpeechPaused(audio.isPaused());
      });
      audio.setNarrationEnabled(initialSettings.narrationEnabled);
      audio.setSfxEnabled(initialSettings.sfxEnabled);
      audio.setVolume(initialSettings.audioVolume);

      const interaction = new InteractionManager(
        cameraManager.camera,
        sceneManager.renderer.domElement,
        () => [vehicle.root]
      );

      interaction.onHover = (res) => {
        selection.setHovered(res?.componentId ?? null);
      };

      interaction.onSelect = (res) => {
        setTimelinePlaying(false);
        const cid = res?.componentId ?? null;
        const mid = res?.markerId ?? null;
        selection.setSelected(cid);
        setSelectedComponentId(cid);
        setSelectedMarkerId(mid);
        if (cid) {
          audio.playTone('select');
        }
      };

      const unbindCamInterrupt = cameraManager.onUserInterrupt(() => {
        setTimelinePlaying(false);
      });

      bundle = {
        sceneManager,
        cameraManager,
        modelManager,
        vehicle,
        selection,
        explodedView,
        cutaway,
        interaction,
        audio,
      };
      engineRef.current = bundle;
      vehicle.applyConfiguration(config, false, 'all');
      sceneManager.precompileShaders();
      sceneManager.requestRender();
      setEngineReady(true);

      return () => {
        unbindCamInterrupt();
        interaction.dispose();
        audio.dispose();
        cutaway.dispose();
        explodedView.dispose();
        selection.dispose();
        vehicle.dispose();
        cameraManager.dispose();
        sceneManager.dispose();
        engineRef.current = null;
        setEngineReady(false);
      };
    } catch (err) {
      setWebglError(err instanceof Error ? err.message : 'WebGL initialization failed.');
      return () => {
        bundle?.sceneManager.dispose();
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Synchronize vehicle configuration + maintenance markers
  useEffect(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.vehicle.applyConfiguration(config, maintenanceMode, maintenanceFilter);
  }, [config, maintenanceMode, maintenanceFilter, engineReady]);

  // Synchronize relationship highlights on the 3D truck
  useEffect(() => {
    const eng = engineRef.current;
    if (!eng) return;
    if (relationshipMode && selectedComponentId) {
      eng.selection.setRelatedIds(getRelatedComponentIds(selectedComponentId));
    } else {
      eng.selection.setRelatedIds([]);
    }
  }, [relationshipMode, selectedComponentId, engineReady]);

  // Poll render diagnostics only when panel is open
  useEffect(() => {
    if (!diagnosticsOpen) return;
    const updateDiag = () => {
      const eng = engineRef.current;
      if (eng) setDiagnostics(eng.sceneManager.getDiagnostics());
    };
    updateDiag();
    const id = window.setInterval(updateDiag, 600);
    return () => window.clearInterval(id);
  }, [diagnosticsOpen]);

  const handleSelectComponent = useCallback((componentId: string, markerId?: string) => {
    const eng = engineRef.current;
    if (!eng) return;
    setTimelinePlaying(false);

    const meta = ZETROS_COMPONENTS[componentId];
    if (meta && !eng.vehicle.getVisibilityState()[meta.assemblyId]) {
      eng.vehicle.setAssemblyVisibility(meta.assemblyId, true);
      setVisibility(eng.vehicle.getVisibilityState());
      setIsolatedAssemblyId(null);
    }

    eng.selection.setSelected(componentId);
    setSelectedComponentId(componentId);
    setSelectedMarkerId(markerId ?? null);
    eng.audio.playTone('select');

    if (markerId) {
      const wp = eng.vehicle.markersController.getMarkerWorldPosition(markerId);
      if (wp) {
        eng.cameraManager.focusWorldPoint(wp, 1.85);
        return;
      }
    }
    const obj = eng.selection.getPrimaryObject(componentId);
    if (obj) {
      eng.cameraManager.focusObject(obj, 2.35);
    } else if (meta) {
      eng.cameraManager.applyPreset(meta.recommendedCameraPreset);
      setActiveCamera(meta.recommendedCameraPreset);
    }
  }, []);

  const applyChapterState = useCallback(
    (index: number, speakIfEnabled = true) => {
      const eng = engineRef.current;
      const clamped = Math.max(0, Math.min(ACADEMY_CHAPTERS.length - 1, index));
      const ch = ACADEMY_CHAPTERS[clamped];
      setActiveChapterIndex(clamped);
      setAcademyProgress((prev) => ({ ...prev, lastChapterIndex: clamped }));

      if (!eng || !ch) return;

      eng.vehicle.showAllAssemblies();
      setVisibility(eng.vehicle.getVisibilityState());
      setIsolatedAssemblyId(null);

      const nextHood = Boolean(ch.openHood);
      eng.vehicle.setHoodOpen(nextHood);
      setHoodOpen(nextHood);

      const nextXray = Boolean(ch.xrayMode);
      eng.cutaway.setXRayEnabled(nextXray);
      setXrayMode(nextXray);

      const nextCutaway = Boolean(ch.cutawayMode);
      eng.cutaway.setCutawayEnabled(nextCutaway);
      setCutawayMode(nextCutaway);

      const nextExplode = ch.explodeFactor ?? 0;
      eng.explodedView.setPlaying(false);
      eng.explodedView.setTargetFactor(nextExplode);
      setExplodeFactor(nextExplode);
      setExplodePlaying(false);

      if (typeof ch.maintenanceMode === 'boolean') {
        setMaintenanceMode(ch.maintenanceMode);
      } else {
        setMaintenanceMode(false);
      }
      if (ch.maintenanceFilter) {
        setMaintenanceFilter(ch.maintenanceFilter);
      }

      eng.selection.setSelected(ch.focusComponentId);
      setSelectedComponentId(ch.focusComponentId);
      setSelectedMarkerId(null);

      eng.cameraManager.applyPreset(ch.cameraPreset);
      setActiveCamera(ch.cameraPreset);

      if (speakIfEnabled && eng.audio.isNarrationEnabled()) {
        eng.audio.speak(`${ch.title[language]}. ${ch.objective[language]}`, language);
      }
    },
    [language]
  );

  // Guided timeline playback auto-advance
  useEffect(() => {
    if (!timelinePlaying) return;
    const id = window.setInterval(() => {
      setActiveChapterIndex((prev) => {
        const next = prev + 1;
        if (next >= ACADEMY_CHAPTERS.length) {
          setTimelinePlaying(false);
          return prev;
        }
        applyChapterState(next, true);
        return next;
      });
    }, 6500);
    return () => window.clearInterval(id);
  }, [timelinePlaying, applyChapterState]);

  const handleToggleHood = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const next = !eng.vehicle.isHoodOpen();
    eng.vehicle.setHoodOpen(next);
    setHoodOpen(next);
    eng.audio.playTone('toggle');
  }, []);

  const handleToggleXRay = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const next = !eng.cutaway.isXRayEnabled();
    eng.cutaway.setXRayEnabled(next);
    setXrayMode(next);
    eng.audio.playTone('toggle');
  }, []);

  const handleToggleCutaway = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const next = !eng.cutaway.isCutawayEnabled();
    eng.cutaway.setCutawayEnabled(next);
    setCutawayMode(next);
    eng.audio.playTone('toggle');
  }, []);

  const handleSectionOffsetChange = useCallback((offset: number) => {
    const eng = engineRef.current;
    setSectionOffset(offset);
    eng?.cutaway.setSectionOffset(offset);
  }, []);

  const handleCameraPreset = useCallback((presetId: CameraPresetId) => {
    const eng = engineRef.current;
    if (!eng) return;
    setTimelinePlaying(false);
    eng.cameraManager.applyPreset(presetId);
    setActiveCamera(presetId);
    eng.audio.playTone('toggle');
  }, []);

  const handleExplodeChange = useCallback((val: number) => {
    const eng = engineRef.current;
    if (!eng) return;
    setExplodeFactor(val);
    eng.explodedView.setPlaying(false);
    eng.explodedView.setTargetFactor(val);
  }, []);

  const handleSubsystemExplodeChange = useCallback((assemblyId: AssemblyGroupId, factor: number) => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.explodedView.setSubsystemFactor(assemblyId, factor);
    setSubsystemExplodeFactors((prev) => ({ ...prev, [assemblyId]: factor }));
  }, []);

  const handleToggleIsolateAssembly = useCallback(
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
      setVisibility(eng.vehicle.getVisibilityState());
      eng.audio.playTone('toggle');
    },
    [isolatedAssemblyId]
  );

  const handleToggleAssemblyVisibility = useCallback((assemblyId: AssemblyGroupId) => {
    const eng = engineRef.current;
    if (!eng) return;
    const cur = eng.vehicle.getVisibilityState()[assemblyId] ?? true;
    eng.vehicle.setAssemblyVisibility(assemblyId, !cur);
    setVisibility(eng.vehicle.getVisibilityState());
    setIsolatedAssemblyId(null);
  }, []);

  const handleShowAllAssemblies = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.vehicle.showAllAssemblies();
    setVisibility(eng.vehicle.getVisibilityState());
    setIsolatedAssemblyId(null);
  }, []);

  const handleResetAll = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    setTimelinePlaying(false);
    eng.vehicle.showAllAssemblies();
    eng.vehicle.setHoodOpen(false);
    eng.cutaway.setXRayEnabled(false);
    eng.cutaway.setCutawayEnabled(false);
    eng.cutaway.setSectionOffset(0.14);
    eng.explodedView.reset();
    eng.selection.setSelected(null);
    eng.selection.setRelatedIds([]);
    eng.cameraManager.resetCamera();

    setVisibility(eng.vehicle.getVisibilityState());
    setIsolatedAssemblyId(null);
    setHoodOpen(false);
    setXrayMode(false);
    setCutawayMode(false);
    setSectionOffset(0.14);
    setRelationshipMode(false);
    setMaintenanceMode(false);
    setShowCallouts(false);
    setExplodeFactor(0);
    setExplodePlaying(false);
    setSubsystemExplodeFactors({});
    setSelectedComponentId(null);
    setSelectedMarkerId(null);
    setActiveCamera('three-quarter');
    eng.audio.playTone('toggle');
  }, []);

  const handleOpenRelatedLesson = useCallback(
    (componentId: string) => {
      const idx = ACADEMY_CHAPTERS.findIndex(
        (ch) => ch.focusComponentId === componentId || ch.relevantComponentIds.includes(componentId)
      );
      const targetIdx = idx >= 0 ? idx : 0;
      applyChapterState(targetIdx, false);
      setAcademyTab('lessons');
      setAcademyOpen(true);
    },
    [applyChapterState]
  );

  const handleToggleChecklistItem = useCallback((itemId: string) => {
    setAcademyProgress((prev) => {
      const exists = prev.checkedChecklistIds.includes(itemId);
      const nextIds = exists
        ? prev.checkedChecklistIds.filter((x) => x !== itemId)
        : [...prev.checkedChecklistIds, itemId];
      return { ...prev, checkedChecklistIds: nextIds };
    });
    engineRef.current?.audio.playTone('select');
  }, []);

  const handleResetChecklist = useCallback(() => {
    setAcademyProgress((prev) => ({ ...prev, checkedChecklistIds: [] }));
  }, []);

  const handleSubmitMcqAnswer = useCallback(
    (chapter: AcademyChapter, optionIndex: number): boolean => {
      const correct = optionIndex === chapter.question.correctOptionIndex;
      engineRef.current?.audio.playTone(correct ? 'confirm' : 'error');
      setAcademyProgress((prev) => {
        const completed =
          correct && !prev.completedChapterIds.includes(chapter.id)
            ? [...prev.completedChapterIds, chapter.id]
            : prev.completedChapterIds;
        return {
          ...prev,
          completedChapterIds: completed,
          answeredQuestions: {
            ...prev.answeredQuestions,
            [chapter.question.id]: { correct, selectedAnswer: String(optionIndex) },
          },
        };
      });
      return correct;
    },
    []
  );

  const handleSubmit3dPickAnswer = useCallback(
    (chapter: AcademyChapter, componentId: string): boolean => {
      const targets = chapter.question.targetComponentIds ?? [];
      const correct = targets.includes(componentId);
      engineRef.current?.audio.playTone(correct ? 'confirm' : 'error');
      setAcademyProgress((prev) => {
        const completed =
          correct && !prev.completedChapterIds.includes(chapter.id)
            ? [...prev.completedChapterIds, chapter.id]
            : prev.completedChapterIds;
        return {
          ...prev,
          completedChapterIds: completed,
          answeredQuestions: {
            ...prev.answeredQuestions,
            [chapter.question.id]: { correct, selectedAnswer: componentId },
          },
        };
      });
      return correct;
    },
    []
  );

  const handleSpeakChapter = useCallback(
    (chapter: AcademyChapter) => {
      const audio = engineRef.current?.audio;
      if (!audio) return;
      if (!audio.isNarrationEnabled()) {
        audio.setNarrationEnabled(true);
        setNarrationEnabled(true);
      }
      const script = `${chapter.title[language]}. ${chapter.objective[language]}. ${chapter.introduction[language]} ${chapter.technicalExplanation[language]}`;
      audio.speak(script, language);
    },
    [language]
  );

  const selectedCompMeta = selectedComponentId ? ZETROS_COMPONENTS[selectedComponentId] : null;
  const activeSubsystemExplode = selectedCompMeta
    ? subsystemExplodeFactors[selectedCompMeta.assemblyId] ?? 0
    : 0;
  const activeChapter = ACADEMY_CHAPTERS[activeChapterIndex] ?? ACADEMY_CHAPTERS[0];
  const is3dQuizBannerVisible =
    academyOpen && academyTab === 'quiz' && activeChapter.question.type === '3d-pick';

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#F4F3EF] text-[#181A1E] select-none">
      {/* Top Precision Engineering Toolbar */}
      {!hudHidden && (
        <header className="relative z-30 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#D8D5CD] bg-white px-3 py-1.5">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center border border-[#181A1E] bg-[#FF4D1C] text-white">
              <Wrench className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="font-display text-[15px] font-bold leading-none tracking-wide text-[#181A1E]">
                {t.brandTitle}
              </div>
              <div className="font-mono-tech text-[10px] text-[#525866]">{t.modelSubtitle}</div>
            </div>
          </div>

          {/* 3D Visualization Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            {/* 13 Camera Preset Selector */}
            <div className="flex items-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] px-1.5 py-1">
              <Camera className="h-3.5 w-3.5 text-[#525866]" />
              <select
                value={activeCamera}
                onChange={(e) => handleCameraPreset(e.target.value as CameraPresetId)}
                aria-label={t.cameraLabel}
                className="bg-transparent text-[11px] font-semibold text-[#181A1E] focus:outline-none"
              >
                {CAMERA_PRESET_ORDER.map((id) => (
                  <option key={id} value={id}>
                    {CAMERA_PRESETS[id].label[language]}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleToggleHood}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                hoodOpen
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>{hoodOpen ? t.hoodOpen : t.hoodClosed}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleXRay}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                xrayMode
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              <Scan className="h-3 w-3" />
              <span>{t.xrayLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleCutaway}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                cutawayMode
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              <Scissors className="h-3 w-3" />
              <span>{t.cutawayLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setRelationshipMode((p) => !p)}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                relationshipMode
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              <GitBranch className="h-3 w-3" />
              <span>{t.relationshipModeLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCallouts((p) => !p)}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                showCallouts
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              <Tag className="h-3 w-3" />
              <span>{t.pinsLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMaintenanceMode((p) => !p)}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                maintenanceMode
                  ? 'border-[#059669] bg-[#059669] text-white'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              <Wrench className="h-3 w-3" />
              <span>{t.maintenanceModeLabel}</span>
            </button>

            {/* Global Explode Scrubber */}
            <div className="flex items-center gap-1.5 rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] px-2 py-1">
              <button
                type="button"
                onClick={() => engineRef.current?.explodedView.setPlaying(!explodePlaying)}
                title={explodePlaying ? t.pauseLabel : t.playLabel}
                className="text-[#181A1E] hover:text-[#FF4D1C]"
              >
                {explodePlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              </button>
              <SlidersHorizontal className="h-3 w-3 text-[#FF4D1C]" />
              <span className="hidden xl:inline text-[10.5px] font-semibold text-[#525866]">
                {t.explodeLabel}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(explodeFactor * 100)}
                onChange={(e) => handleExplodeChange(Number(e.target.value) / 100)}
                aria-label={t.explodeLabel}
                className="tech-slider w-20"
              />
              <span className="font-mono-tech w-8 text-end text-[10px] font-semibold">
                {Math.round(explodeFactor * 100)}%
              </span>
            </div>
          </div>

          {/* Right Utilities: Academy, Audio, Diagnostics, Reset, Language, Zen */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAcademyOpen((p) => !p)}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold transition-colors ${
                academyOpen
                  ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                  : 'border-[#181A1E] bg-[#181A1E] text-white hover:bg-[#FF4D1C] hover:border-[#FF4D1C]'
              }`}
            >
              <BookOpen className="h-3 w-3" />
              <span>{t.academyLabel}</span>
              <span className="font-mono-tech text-[10px] opacity-85">
                {academyProgress.completedChapterIds.length}/10
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAudioPopoverOpen((p) => !p);
                setDiagnosticsOpen(false);
              }}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold ${
                audioPopoverOpen || narrationEnabled
                  ? 'border-[#FF4D1C] bg-[#FFF3EE] text-[#FF4D1C]'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              {sfxEnabled || narrationEnabled ? (
                <Volume2 className="h-3 w-3" />
              ) : (
                <VolumeX className="h-3 w-3" />
              )}
              <span className="hidden md:inline">{t.audioLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDiagnosticsOpen((p) => !p);
                setAudioPopoverOpen(false);
              }}
              className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[11px] font-semibold ${
                diagnosticsOpen
                  ? 'border-[#FF4D1C] bg-[#FFF3EE] text-[#FF4D1C]'
                  : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
              }`}
            >
              <Activity className="h-3 w-3" />
              <span className="hidden xl:inline">{t.diagnosticsLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              title={t.resetVehicle}
              className="flex items-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] px-2 py-1 text-[11px] font-semibold text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden lg:inline">{t.resetVehicle}</span>
            </button>

            {/* Trilingual EN / FR / عربي */}
            <div
              className="flex items-center border border-[#D8D5CD] bg-[#FAF9F6] p-0.5"
              role="group"
              aria-label="Language"
            >
              {(['en', 'fr', 'ar'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  className={`px-1.5 py-0.5 text-[10.5px] font-bold transition-colors ${
                    language === code
                      ? 'bg-[#FF4D1C] text-white'
                      : 'text-[#525866] hover:text-[#181A1E]'
                  }`}
                >
                  {code === 'ar' ? 'عربي' : code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setHudHidden(true)}
              title={t.hideHud}
              className="flex items-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] px-2 py-1 text-[11px] font-semibold text-[#525866] hover:border-[#181A1E] hover:text-[#181A1E]"
            >
              <EyeOff className="h-3 w-3" />
            </button>
          </div>

          {/* Audio Controls Popover */}
          {audioPopoverOpen && (
            <div className="absolute top-full end-3 z-40 mt-1 w-64 border border-[#D8D5CD] bg-white p-3 text-[11px]">
              <div className="mb-2 flex items-center justify-between border-b border-[#ECEAE4] pb-1.5">
                <span className="font-semibold">{t.audioLabel}</span>
                <button
                  type="button"
                  onClick={() => setAudioPopoverOpen(false)}
                  className="text-[#525866] hover:text-[#181A1E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-2">
                <label className="flex cursor-pointer items-center justify-between">
                  <span>{t.narrationOn}</span>
                  <input
                    type="checkbox"
                    checked={narrationEnabled}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setNarrationEnabled(next);
                      engineRef.current?.audio.setNarrationEnabled(next);
                    }}
                    className="accent-[#FF4D1C]"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between">
                  <span>{t.sfxOn}</span>
                  <input
                    type="checkbox"
                    checked={sfxEnabled}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setSfxEnabled(next);
                      engineRef.current?.audio.setSfxEnabled(next);
                    }}
                    className="accent-[#FF4D1C]"
                  />
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-[#525866]">{t.volumeLabel}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(audioVolume * 100)}
                    onChange={(e) => {
                      const v = Number(e.target.value) / 100;
                      setAudioVolume(v);
                      engineRef.current?.audio.setVolume(v);
                    }}
                    className="tech-slider flex-1"
                  />
                </div>
                {isSpeaking && (
                  <button
                    type="button"
                    onClick={() => engineRef.current?.audio.togglePauseSpeech()}
                    className="w-full rounded-[2px] border border-[#FF4D1C] bg-[#FFF3EE] py-1 font-semibold text-[#FF4D1C]"
                  >
                    {isSpeechPaused ? t.playLabel : t.pauseLabel}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Performance Diagnostics Popover */}
          {diagnosticsOpen && (
            <div className="absolute top-full end-3 z-40 mt-1 w-72 border border-[#D8D5CD] bg-white p-3 text-[11px]">
              <div className="mb-2 flex items-center justify-between border-b border-[#ECEAE4] pb-1.5">
                <span className="font-semibold">{t.diagnosticsLabel} Telemetry</span>
                <button
                  type="button"
                  onClick={() => setDiagnosticsOpen(false)}
                  className="text-[#525866] hover:text-[#181A1E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              {diagnostics ? (
                <dl className="grid grid-cols-2 gap-1.5 font-mono-tech text-[10.5px]">
                  <dt className="text-[#525866]">FPS</dt>
                  <dd className="text-end font-semibold">{diagnostics.fps}</dd>
                  <dt className="text-[#525866]">Frame Time</dt>
                  <dd className="text-end font-semibold">{diagnostics.frameTimeMs} ms</dd>
                  <dt className="text-[#525866]">Draw Calls</dt>
                  <dd className="text-end font-semibold">{diagnostics.drawCalls}</dd>
                  <dt className="text-[#525866]">Triangles</dt>
                  <dd className="text-end font-semibold">{diagnostics.triangles.toLocaleString()}</dd>
                  <dt className="text-[#525866]">Geometries</dt>
                  <dd className="text-end font-semibold">{diagnostics.geometries}</dd>
                  <dt className="text-[#525866]">Textures</dt>
                  <dd className="text-end font-semibold">{diagnostics.textures}</dd>
                  <dt className="text-[#525866]">Assembly Slots</dt>
                  <dd className="text-end font-semibold">{ASSEMBLIES_MANIFEST.length} / 19</dd>
                  <dt className="text-[#525866]">Renderer</dt>
                  <dd className="text-end font-semibold">
                    {diagnostics.isSoftwareGl ? 'Software GL' : 'Hardware WebGL'}
                  </dd>
                </dl>
              ) : (
                <div className="text-[#525866]">Sampling renderer...</div>
              )}
            </div>
          )}
        </header>
      )}

      {/* Main 3-Column Technical Workspace */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {!hudHidden && (
          <Navigation
            t={t}
            language={language}
            selectedComponentId={selectedComponentId}
            isolatedAssemblyId={isolatedAssemblyId}
            visibility={visibility}
            config={config}
            maintenanceMode={maintenanceMode}
            maintenanceFilter={maintenanceFilter}
            onSelectComponent={(cid) => handleSelectComponent(cid)}
            onToggleAssemblyVisibility={handleToggleAssemblyVisibility}
            onToggleIsolateAssembly={handleToggleIsolateAssembly}
            onShowAllAssemblies={handleShowAllAssemblies}
            onChangeConfig={setConfig}
            onToggleMaintenanceMode={setMaintenanceMode}
            onChangeMaintenanceFilter={setMaintenanceFilter}
          />
        )}

        {/* Center Interactive 3D Viewport */}
        <main className="relative min-w-0 flex-1 bg-[#F4F3EF]">
          <div
            ref={canvasMountRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
            aria-label="Mercedes-Benz Zetros 2733A 6x6 Interactive 3D Viewport"
          />

          {webglError && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#F4F3EF] p-6">
              <div className="max-w-md border border-[#DC2626] bg-white p-4 text-[12px]">
                <div className="font-semibold text-[#991B1B]">3D WebGL Renderer Unavailable</div>
                <p className="mt-1 text-[#525866]">{webglError}</p>
              </div>
            </div>
          )}

          {engineReady && !hudHidden && engineRef.current && (
            <ViewportOverlay
              sceneManager={engineRef.current.sceneManager}
              cameraManager={engineRef.current.cameraManager}
              selectionSystem={engineRef.current.selection}
              vehicle={engineRef.current.vehicle}
              language={language}
              showCallouts={showCallouts}
              relationshipMode={relationshipMode}
              maintenanceMode={maintenanceMode}
              maintenanceFilter={maintenanceFilter}
              config={config}
              selectedComponentId={selectedComponentId}
              selectedMarkerId={selectedMarkerId}
              onSelectPin={(cid, mid) => handleSelectComponent(cid, mid)}
            />
          )}

          {/* Cutaway Section Plane Slider */}
          {!hudHidden && cutawayMode && (
            <div className="absolute bottom-3 start-3 z-20 flex items-center gap-2 border border-[#D8D5CD] bg-white px-2.5 py-1.5 text-[10.5px]">
              <Scissors className="h-3.5 w-3.5 text-[#FF4D1C]" />
              <span className="font-semibold text-[#181A1E]">{t.cutawayLabel} X</span>
              <input
                type="range"
                min={-125}
                max={125}
                value={Math.round(sectionOffset * 100)}
                onChange={(e) => handleSectionOffsetChange(Number(e.target.value) / 100)}
                className="tech-slider w-24"
              />
              <span className="font-mono-tech w-12 text-end text-[#525866]">
                {sectionOffset.toFixed(2)} m
              </span>
            </div>
          )}

          {/* Active 3D Selection Quiz Prompt Banner */}
          {!hudHidden && is3dQuizBannerVisible && (
            <div className="absolute top-3 start-3 z-20 max-w-md border border-[#0284C7] bg-white px-3 py-2 text-[11px]">
              <div className="font-mono-tech text-[9.5px] font-bold uppercase text-[#0284C7]">
                {t.academyTabs.quiz} · {t.chapterLabel} {activeChapter.number}
              </div>
              <div className="mt-0.5 font-semibold text-[#181A1E]">
                {activeChapter.question.prompt[language]}
              </div>
            </div>
          )}

          {/* Zen View Restore Button */}
          {hudHidden && (
            <button
              type="button"
              onClick={() => setHudHidden(false)}
              className="absolute top-3 end-3 z-30 flex items-center gap-1.5 rounded-[2px] border border-[#181A1E] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{t.showHud}</span>
            </button>
          )}
        </main>

        {!hudHidden && (
          <ComponentPanel
            t={t}
            language={language}
            selectedComponentId={selectedComponentId}
            selectedMarkerId={selectedMarkerId}
            isolatedAssemblyId={isolatedAssemblyId}
            xrayMode={xrayMode}
            relationshipMode={relationshipMode}
            subsystemExplodeFactor={activeSubsystemExplode}
            onCloseSelection={() => {
              engineRef.current?.selection.setSelected(null);
              setSelectedComponentId(null);
              setSelectedMarkerId(null);
            }}
            onSelectComponent={(cid) => handleSelectComponent(cid)}
            onFocusSelected={() => {
              if (selectedComponentId) handleSelectComponent(selectedComponentId);
            }}
            onToggleIsolate={handleToggleIsolateAssembly}
            onToggleXRay={handleToggleXRay}
            onToggleRelationshipMode={() => setRelationshipMode((p) => !p)}
            onSubsystemExplodeChange={handleSubsystemExplodeChange}
            onOpenRelatedLesson={handleOpenRelatedLesson}
            onReturnFullTruck={handleResetAll}
          />
        )}

        {!hudHidden && (
          <AcademyDrawer
            open={academyOpen}
            t={t}
            language={language}
            config={config}
            activeChapterIndex={activeChapterIndex}
            selectedComponentId={selectedComponentId}
            progress={academyProgress}
            activeTab={academyTab}
            onTabChange={setAcademyTab}
            onClose={() => setAcademyOpen(false)}
            onSelectChapter={(idx) => applyChapterState(idx, true)}
            onSelectComponent={(cid) => handleSelectComponent(cid)}
            onToggleChecklistItem={handleToggleChecklistItem}
            onResetChecklist={handleResetChecklist}
            onSubmitMcqAnswer={handleSubmitMcqAnswer}
            onSubmit3dPickAnswer={handleSubmit3dPickAnswer}
            onSpeakChapter={handleSpeakChapter}
          />
        )}
      </div>

      {/* Persistent Bottom 10-Chapter Academy Timeline */}
      {!hudHidden && (
        <BottomTimeline
          t={t}
          language={language}
          activeChapterIndex={activeChapterIndex}
          completedChapterIds={academyProgress.completedChapterIds}
          isPlaying={timelinePlaying}
          onSelectChapter={(idx) => {
            setTimelinePlaying(false);
            applyChapterState(idx, true);
          }}
          onPrev={() => {
            setTimelinePlaying(false);
            applyChapterState(activeChapterIndex - 1, true);
          }}
          onNext={() => {
            setTimelinePlaying(false);
            applyChapterState(activeChapterIndex + 1, true);
          }}
          onTogglePlay={() => setTimelinePlaying((p) => !p)}
          onOpenAcademy={() => setAcademyOpen((p) => !p)}
        />
      )}
    </div>
  );
}
