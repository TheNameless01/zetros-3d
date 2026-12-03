import { BookOpen, Check, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ACADEMY_CHAPTERS } from '../data/academy/academyCurriculum';
import type { UIStrings } from '../data/translations/i18n';
import type { Language } from '../data/types';

interface BottomTimelineProps {
  t: UIStrings;
  language: Language;
  activeChapterIndex: number;
  completedChapterIds: string[];
  isPlaying: boolean;
  onSelectChapter: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onOpenAcademy: () => void;
}

export function BottomTimeline({
  t,
  language,
  activeChapterIndex,
  completedChapterIds,
  isPlaying,
  onSelectChapter,
  onPrev,
  onNext,
  onTogglePlay,
  onOpenAcademy,
}: BottomTimelineProps) {
  const activeChapter = ACADEMY_CHAPTERS[activeChapterIndex] ?? ACADEMY_CHAPTERS[0];

  return (
    <footer className="z-20 flex shrink-0 flex-col border-t border-[#D8D5CD] bg-white px-3 py-1.5 text-[#181A1E]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Playback & Chapter Title */}
        <div className="flex min-w-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            disabled={activeChapterIndex <= 0}
            title={t.prevLabel}
            className="rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] p-1 text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className={`flex items-center gap-1 rounded-[2px] border px-2 py-1 text-[10.5px] font-semibold transition-colors ${
              isPlaying
                ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C]'
            }`}
          >
            {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{isPlaying ? t.pauseLabel : t.playLabel}</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={activeChapterIndex >= ACADEMY_CHAPTERS.length - 1}
            title={t.nextLabel}
            className="rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] p-1 text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C] disabled:opacity-40"
          >
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>

          <button
            type="button"
            onClick={onOpenAcademy}
            className="flex min-w-0 items-center gap-2 rounded-[2px] px-1.5 py-0.5 text-start hover:bg-[#FAF9F6]"
          >
            <span className="font-mono-tech shrink-0 bg-[#181A1E] px-1.5 py-0.5 text-[10px] font-bold text-white">
              {String(activeChapter.number).padStart(2, '0')}/10
            </span>
            <span className="truncate text-[11.5px] font-semibold text-[#181A1E]">
              {activeChapter.title[language]}
            </span>
          </button>
        </div>

        {/* Synchronized Scrubber & Chapter Step Dots */}
        <div className="flex flex-1 items-center gap-2 min-w-[260px] max-w-[600px]">
          <input
            type="range"
            min={0}
            max={ACADEMY_CHAPTERS.length - 1}
            step={1}
            value={activeChapterIndex}
            onChange={(e) => onSelectChapter(Number(e.target.value))}
            aria-label={t.chapterLabel}
            className="tech-slider hidden sm:block w-28 shrink-0"
          />
          <div className="flex flex-1 items-center gap-1 overflow-x-auto tech-scroll">
            {ACADEMY_CHAPTERS.map((ch, idx) => {
              const isCurrent = idx === activeChapterIndex;
              const isDone = completedChapterIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(idx)}
                  title={`${ch.number}. ${ch.title[language]}`}
                  className={`flex h-6 min-w-[26px] flex-1 items-center justify-center gap-0.5 rounded-[2px] border font-mono-tech text-[10px] font-semibold transition-colors ${
                    isCurrent
                      ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white'
                      : isDone
                      ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                      : 'border-[#D8D5CD] bg-[#FAF9F6] text-[#525866] hover:border-[#181A1E] hover:text-[#181A1E]'
                  }`}
                >
                  <span>{ch.number}</span>
                  {isDone && !isCurrent && <Check className="h-2.5 w-2.5" />}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={onOpenAcademy}
            className="flex shrink-0 items-center gap-1 rounded-[2px] border border-[#D8D5CD] bg-[#FAF9F6] px-2 py-1 font-mono-tech text-[10px] font-semibold text-[#181A1E] hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
          >
            <BookOpen className="h-3 w-3 text-[#FF4D1C]" />
            <span>
              {completedChapterIds.length}/{ACADEMY_CHAPTERS.length}
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
