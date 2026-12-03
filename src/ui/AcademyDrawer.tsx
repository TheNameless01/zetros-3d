import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Crosshair,
  HelpCircle,
  RotateCcw,
  Volume2,
  X,
} from 'lucide-react';
import { ACADEMY_CHAPTERS, INSPECTION_CHECKLIST_ITEMS } from '../data/academy/academyCurriculum';
import { ZETROS_COMPONENTS } from '../data/components/zetrosComponents';
import {
  RESEARCH_MAINTENANCE_PHILOSOPHY,
  RESEARCH_PERIODIC_SCHEDULE,
} from '../data/researchAdapter';
import type { UIStrings } from '../data/translations/i18n';
import type {
  AcademyChapter,
  AcademyProgressState,
  Language,
  VehicleConfiguration,
} from '../data/types';

interface AcademyDrawerProps {
  open: boolean;
  t: UIStrings;
  language: Language;
  config: VehicleConfiguration;
  activeChapterIndex: number;
  selectedComponentId: string | null;
  progress: AcademyProgressState;
  activeTab: 'lessons' | 'checklists' | 'quiz';
  onTabChange: (tab: 'lessons' | 'checklists' | 'quiz') => void;
  onClose: () => void;
  onSelectChapter: (index: number) => void;
  onSelectComponent: (componentId: string) => void;
  onToggleChecklistItem: (itemId: string) => void;
  onResetChecklist: () => void;
  onSubmitMcqAnswer: (chapter: AcademyChapter, optionIndex: number) => boolean;
  onSubmit3dPickAnswer: (chapter: AcademyChapter, componentId: string) => boolean;
  onSpeakChapter: (chapter: AcademyChapter) => void;
}

const CHECKLIST_GROUP_LABELS: Record<
  'pre-start' | 'during-op' | 'post-op' | 'periodic',
  Record<Language, string>
> = {
  'pre-start': {
    en: 'Daily Pre-Start Walkaround',
    fr: 'Contrôle Quotidien Avant Départ',
    ar: 'الفحص اليومي قبل التشغيل',
  },
  'during-op': {
    en: 'During Operation',
    fr: 'En Roulage / Tout-Terrain',
    ar: 'أثناء التشغيل والقيادة',
  },
  'post-op': {
    en: 'Post-Operation & Shutdown',
    fr: 'Après Opération & Arrêt',
    ar: 'ما بعد التشغيل والإطفاء',
  },
  periodic: {
    en: 'Periodic & Post-Fording Service',
    fr: 'Maintenance Périodique & Après Gué',
    ar: 'الصيانة الدورية وبعد عبور المياه',
  },
};

export function AcademyDrawer({
  open,
  t,
  language,
  config,
  activeChapterIndex,
  selectedComponentId,
  progress,
  activeTab,
  onTabChange,
  onClose,
  onSelectChapter,
  onSelectComponent,
  onToggleChecklistItem,
  onResetChecklist,
  onSubmitMcqAnswer,
  onSubmit3dPickAnswer,
  onSpeakChapter,
}: AcademyDrawerProps) {
  const chapter = ACADEMY_CHAPTERS[activeChapterIndex] ?? ACADEMY_CHAPTERS[0];
  const [selectedMcqOption, setSelectedMcqOption] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'incorrect' | null>(null);

  useEffect(() => {
    const saved = progress.answeredQuestions[chapter.question.id];
    if (chapter.question.type === 'mcq' && saved) {
      const idx = Number(saved.selectedAnswer);
      setSelectedMcqOption(Number.isFinite(idx) ? idx : null);
      setQuizFeedback(saved.correct ? 'correct' : 'incorrect');
    } else if (chapter.question.type === '3d-pick' && saved) {
      setQuizFeedback(saved.correct ? 'correct' : 'incorrect');
      setSelectedMcqOption(null);
    } else {
      setSelectedMcqOption(null);
      setQuizFeedback(null);
    }
  }, [chapter.id, chapter.question.id, chapter.question.type, progress.answeredQuestions]);

  const visibleChecklistItems = useMemo(
    () =>
      INSPECTION_CHECKLIST_ITEMS.filter(
        (item) => !item.conditionalVariant || item.conditionalVariant === config.emissionVariant
      ),
    [config.emissionVariant]
  );

  const checkedVisibleCount = visibleChecklistItems.filter((item) =>
    progress.checkedChecklistIds.includes(item.id)
  ).length;

  if (!open) return null;

  const isChapterCompleted = progress.completedChapterIds.includes(chapter.id);
  const selectedCompMeta = selectedComponentId ? ZETROS_COMPONENTS[selectedComponentId] : null;

  const handleMcqVerify = () => {
    if (selectedMcqOption === null) return;
    const ok = onSubmitMcqAnswer(chapter, selectedMcqOption);
    setQuizFeedback(ok ? 'correct' : 'incorrect');
  };

  const handle3dVerify = () => {
    if (!selectedComponentId) return;
    const ok = onSubmit3dPickAnswer(chapter, selectedComponentId);
    setQuizFeedback(ok ? 'correct' : 'incorrect');
  };

  return (
    <section
      aria-label={t.academyLabel}
      className="absolute inset-y-0 end-0 z-30 flex w-full max-w-[445px] flex-col border-s border-[#D8D5CD] bg-white text-[#181A1E]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D8D5CD] bg-[#FAF9F6] px-3 py-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#FF4D1C]" />
          <div>
            <div className="font-display text-sm font-bold uppercase tracking-wide">
              {t.academyLabel} · Zetros 2733A 6×6
            </div>
            <div className="font-mono-tech text-[10px] text-[#525866]">
              {progress.completedChapterIds.length}/{ACADEMY_CHAPTERS.length} {t.lessonCompleted}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          title={t.closeInspector}
          className="rounded-[2px] border border-[#D8D5CD] bg-white p-1 text-[#525866] hover:border-[#181A1E] hover:text-[#181A1E]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 border-b border-[#D8D5CD] bg-[#FAF9F6] text-[10.5px] font-semibold uppercase tracking-wider">
        <button
          type="button"
          onClick={() => onTabChange('lessons')}
          className={`flex items-center justify-center gap-1 py-2 transition-colors ${
            activeTab === 'lessons'
              ? 'border-b-2 border-[#FF4D1C] bg-white text-[#FF4D1C]'
              : 'text-[#525866] hover:text-[#181A1E]'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>{t.academyTabs.lessons}</span>
        </button>
        <button
          type="button"
          onClick={() => onTabChange('checklists')}
          className={`flex items-center justify-center gap-1 py-2 transition-colors ${
            activeTab === 'checklists'
              ? 'border-b-2 border-[#FF4D1C] bg-white text-[#FF4D1C]'
              : 'text-[#525866] hover:text-[#181A1E]'
          }`}
        >
          <ClipboardCheck className="h-3.5 w-3.5" />
          <span>{t.academyTabs.checklists}</span>
        </button>
        <button
          type="button"
          onClick={() => onTabChange('quiz')}
          className={`flex items-center justify-center gap-1 py-2 transition-colors ${
            activeTab === 'quiz'
              ? 'border-b-2 border-[#FF4D1C] bg-white text-[#FF4D1C]'
              : 'text-[#525866] hover:text-[#181A1E]'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{t.academyTabs.quiz}</span>
        </button>
      </div>

      {/* LESSONS TAB */}
      {activeTab === 'lessons' && (
        <div className="tech-scroll flex-1 space-y-3 overflow-y-auto p-3 text-[11.5px]">
          {/* Chapter selector strip */}
          <div className="grid grid-cols-5 gap-1">
            {ACADEMY_CHAPTERS.map((ch, idx) => {
              const done = progress.completedChapterIds.includes(ch.id);
              const active = idx === activeChapterIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(idx)}
                  title={ch.title[language]}
                  className={`flex items-center justify-center gap-1 rounded-[2px] border py-1 font-mono-tech text-[10.5px] font-semibold transition-colors ${
                    active
                      ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                      : done
                      ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                      : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#181A1E]'
                  }`}
                >
                  <span>CH{String(ch.number).padStart(2, '0')}</span>
                  {done && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Active Chapter Card */}
          <div className="border border-[#D8D5CD] bg-[#FAF9F6] p-3 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono-tech text-[10px] font-semibold uppercase text-[#FF4D1C]">
                  {t.chapterLabel} {chapter.number} / {ACADEMY_CHAPTERS.length}
                </div>
                <h3 className="font-display text-[17px] font-bold leading-tight text-[#181A1E]">
                  {chapter.title[language]}
                </h3>
              </div>
              <span
                className={`shrink-0 border px-1.5 py-0.5 text-[9.5px] font-semibold ${
                  isChapterCompleted
                    ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                    : 'border-[#D97706] bg-[#FFFBEB] text-[#92400E]'
                }`}
              >
                {isChapterCompleted ? t.lessonCompleted : t.lessonPendingQuiz}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onSelectChapter(activeChapterIndex)}
                className="flex items-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-white px-2 py-1 text-[10px] font-semibold hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
              >
                <Crosshair className="h-3 w-3" />
                <span>{t.focusCamera} 3D</span>
              </button>
              <button
                type="button"
                onClick={() => onSpeakChapter(chapter)}
                className="flex items-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-white px-2 py-1 text-[10px] font-semibold hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
              >
                <Volume2 className="h-3 w-3" />
                <span>{t.speakLesson}</span>
              </button>
              <button
                type="button"
                onClick={() => onTabChange('quiz')}
                className="flex items-center gap-1 rounded-[2px] border border-[#FF4D1C] bg-[#FFF3EE] px-2 py-1 text-[10px] font-semibold text-[#FF4D1C] hover:bg-[#FF4D1C] hover:text-white"
              >
                <HelpCircle className="h-3 w-3" />
                <span>{t.academyTabs.quiz}</span>
              </button>
            </div>

            <div className="border-t border-[#ECEAE4] pt-2">
              <div className="font-mono-tech text-[9.5px] uppercase text-[#525866]">
                {t.lessonObjective}
              </div>
              <p className="mt-0.5 font-medium text-[#181A1E]">{chapter.objective[language]}</p>
            </div>

            <div className="space-y-1.5 text-[#374151] leading-relaxed">
              <p>{chapter.introduction[language]}</p>
              <p>{chapter.technicalExplanation[language]}</p>
            </div>

            <div className="border border-[#D8D5CD] bg-white p-2.5">
              <div className="font-mono-tech mb-1.5 text-[9.5px] uppercase text-[#525866]">
                {t.lessonProcedure}
              </div>
              <ol className="space-y-1.5 list-decimal ps-4 text-[11px] text-[#181A1E]">
                {chapter.procedureSteps.map((step, i) => (
                  <li key={i}>{step[language]}</li>
                ))}
              </ol>
            </div>

            <div className="flex gap-1.5 border border-[#DC2626]/40 bg-[#FEF2F2] p-2 text-[10.5px] text-[#991B1B]">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{chapter.warnings[language]}</span>
            </div>

            {/* Relevant 3D Components */}
            <div>
              <div className="font-mono-tech mb-1 text-[9.5px] uppercase text-[#525866]">
                3D Assemblies
              </div>
              <div className="flex flex-wrap gap-1">
                {chapter.relevantComponentIds.map((cid) => {
                  const meta = ZETROS_COMPONENTS[cid];
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => onSelectComponent(cid)}
                      className={`rounded-[2px] border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                        selectedComponentId === cid
                          ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                          : 'border-[#D8D5CD] bg-white text-[#181A1E] hover:border-[#FF4D1C]'
                      }`}
                    >
                      {meta ? meta.name[language] : cid}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="font-mono-tech text-[9.5px] text-[#525866]">
              {t.sourceProvenance}: {chapter.sourceRef}
            </div>
          </div>
        </div>
      )}

      {/* CHECKLISTS TAB */}
      {activeTab === 'checklists' && (
        <div className="tech-scroll flex-1 space-y-3 overflow-y-auto p-3 text-[11px]">
          <div className="flex items-center justify-between border border-[#D8D5CD] bg-[#FAF9F6] p-2">
            <div>
              <div className="font-semibold text-[#181A1E]">
                {checkedVisibleCount} / {visibleChecklistItems.length}
              </div>
              <div className="font-mono-tech text-[9.5px] text-[#525866]">
                {config.emissionVariant === 'euro5' ? 'Euro 5 SCR Active' : 'Euro 3 Active (SCR Hidden)'}
              </div>
            </div>
            <button
              type="button"
              onClick={onResetChecklist}
              className="flex items-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-white px-2 py-1 text-[10px] font-semibold hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>

          {(['pre-start', 'during-op', 'post-op', 'periodic'] as const).map((grp) => {
            const items = visibleChecklistItems.filter((item) => item.group === grp);
            if (items.length === 0) return null;
            return (
              <div key={grp} className="space-y-1.5">
                <div className="font-mono-tech border-b border-[#D8D5CD] pb-1 text-[10px] font-bold uppercase tracking-wider text-[#525866]">
                  {CHECKLIST_GROUP_LABELS[grp][language]}
                </div>
                {items.map((item) => {
                  const checked = progress.checkedChecklistIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`border p-2 transition-colors ${
                        checked
                          ? 'border-[#059669]/60 bg-[#ECFDF5]/60'
                          : 'border-[#D8D5CD] bg-white'
                      }`}
                    >
                      <label className="flex cursor-pointer items-start gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleChecklistItem(item.id)}
                          className="mt-0.5 accent-[#FF4D1C]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-[#181A1E]">{item.title[language]}</div>
                          <p className="mt-0.5 text-[10.5px] text-[#525866]">{item.detail[language]}</p>
                        </div>
                      </label>
                      <div className="mt-1.5 flex items-center justify-between gap-2 ps-5">
                        <button
                          type="button"
                          onClick={() => onSelectComponent(item.linkedComponentId)}
                          className="font-mono-tech rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] px-1.5 py-0.5 text-[9.5px] font-medium text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                        >
                          3D: {item.ref3d}
                        </button>
                        <span className="font-mono-tech text-[9px] text-[#525866]">
                          {item.sourceRef}
                        </span>
                      </div>
                      <div className="mt-1 ps-5 text-[9.5px] text-[#991B1B]">
                        {item.safety}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {/* Periodic Maintenance Schedule (07_preventive_maintenance_schedule.json) */}
          <div className="space-y-1.5 pt-1">
            <div className="font-mono-tech border-b border-[#D8D5CD] pb-1 text-[10px] font-bold uppercase tracking-wider text-[#FF4D1C]">
              Periodic Maintenance Schedule (PM-01 – PM-09)
            </div>
            <p className="text-[10px] text-[#525866]">{RESEARCH_MAINTENANCE_PHILOSOPHY}</p>
            <div className="space-y-1.5">
              {RESEARCH_PERIODIC_SCHEDULE.map((pm) => (
                <div key={pm.sched_id} className="border border-[#D8D5CD] bg-[#FAF9F6] p-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech font-bold text-[#181A1E]">{pm.sched_id}</span>
                    <span className="font-mono-tech text-[9px] text-[#525866]">{pm.source_id}</span>
                  </div>
                  <div className="mt-0.5 font-semibold text-[#181A1E]">
                    {language === 'fr' ? pm.operation_fr : language === 'ar' ? pm.operation_ar : pm.operation_en}
                  </div>
                  <div className="mt-1 space-y-0.5 text-[10px] text-[#525866]">
                    <div>Hours: {pm.trigger_hours}</div>
                    <div>Distance: {pm.trigger_distance_km}</div>
                    <div>Calendar: {pm.trigger_calendar}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* KNOWLEDGE CHECK QUIZ TAB */}
      {activeTab === 'quiz' && (
        <div className="tech-scroll flex-1 space-y-3 overflow-y-auto p-3 text-[11.5px]">
          <div className="flex items-center justify-between border border-[#D8D5CD] bg-[#FAF9F6] px-2.5 py-2">
            <span className="font-mono-tech text-[10px] font-bold uppercase text-[#525866]">
              {t.chapterLabel} {chapter.number} / {ACADEMY_CHAPTERS.length}
            </span>
            <span className="font-mono-tech text-[10px] font-semibold text-[#181A1E]">
              Score: {progress.completedChapterIds.length}/{ACADEMY_CHAPTERS.length}
            </span>
          </div>

          <div className="border border-[#D8D5CD] bg-white p-3 space-y-3">
            <div className="font-semibold text-[#181A1E]">{chapter.title[language]}</div>
            <p className="text-[12px] font-medium leading-relaxed text-[#181A1E]">
              {chapter.question.prompt[language]}
            </p>

            {chapter.question.type === 'mcq' && chapter.question.options && (
              <div className="space-y-1.5">
                {chapter.question.options.map((opt, idx) => (
                  <label
                    key={idx}
                    className={`flex cursor-pointer items-start gap-2 border p-2 text-[11px] transition-colors ${
                      selectedMcqOption === idx
                        ? 'border-[#FF4D1C] bg-[#FFF3EE]'
                        : 'border-[#D8D5CD] bg-[#FAF9F6] hover:border-[#181A1E]'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`quiz-${chapter.id}`}
                      checked={selectedMcqOption === idx}
                      onChange={() => setSelectedMcqOption(idx)}
                      className="mt-0.5 accent-[#FF4D1C]"
                    />
                    <span>{opt[language]}</span>
                  </label>
                ))}
                <button
                  type="button"
                  disabled={selectedMcqOption === null}
                  onClick={handleMcqVerify}
                  className="w-full rounded-[2px] border border-[#FF4D1C] bg-[#FF4D1C] py-1.5 text-[11px] font-semibold text-white disabled:opacity-45"
                >
                  {t.submitAnswer}
                </button>
              </div>
            )}

            {chapter.question.type === '3d-pick' && (
              <div className="space-y-2">
                <div className="border border-[#0284C7]/50 bg-[#F0F9FF] p-2 text-[10.5px] text-[#075985]">
                  {t.click3dPromptHint}
                </div>
                <div className="border border-[#D8D5CD] bg-[#FAF9F6] p-2 text-[10.5px]">
                  <span className="font-mono-tech text-[#525866]">Selected 3D: </span>
                  <span className="font-semibold text-[#181A1E]">
                    {selectedCompMeta ? selectedCompMeta.name[language] : 'None'}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={!selectedComponentId}
                  onClick={handle3dVerify}
                  className="w-full rounded-[2px] border border-[#FF4D1C] bg-[#FF4D1C] py-1.5 text-[11px] font-semibold text-white disabled:opacity-45"
                >
                  {t.submitAnswer}
                </button>
              </div>
            )}

            {quizFeedback && (
              <div
                className={`border p-2.5 text-[11px] ${
                  quizFeedback === 'correct'
                    ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                    : 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]'
                }`}
              >
                <div className="font-semibold">
                  {quizFeedback === 'correct' ? t.correctFeedback : t.incorrectFeedback}
                </div>
                <p className="mt-1 leading-relaxed">{chapter.question.explanation[language]}</p>
                <div className="font-mono-tech mt-1 text-[9.5px] opacity-80">
                  {chapter.question.sourceRef}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
