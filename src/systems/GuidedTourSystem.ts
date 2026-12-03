import { GUIDED_TOUR_STEPS } from '../data/configurations/guidedTourSteps';
import type { GuidedTourStep } from '../data/types';

export interface TourCallbacks {
  onStepActivated: (step: GuidedTourStep) => void;
  onStateChanged: (state: { active: boolean; paused: boolean; stepIndex: number }) => void;
}

export class GuidedTourSystem {
  private readonly callbacks: TourCallbacks;
  private active = false;
  private paused = false;
  private stepIndex = 0;
  private timerId: number | null = null;
  private readonly autoAdvanceMs = 6800;

  constructor(callbacks: TourCallbacks) {
    this.callbacks = callbacks;
  }

  public isActive(): boolean {
    return this.active;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public getStepIndex(): number {
    return this.stepIndex;
  }

  public getCurrentStep(): GuidedTourStep {
    return GUIDED_TOUR_STEPS[this.stepIndex] ?? GUIDED_TOUR_STEPS[0];
  }

  public start(startIndex = 0): void {
    this.active = true;
    this.paused = false;
    this.goTo(startIndex);
  }

  public stop(): void {
    this.clearTimer();
    if (!this.active) return;
    this.active = false;
    this.paused = false;
    this.emitState();
  }

  public pause(): void {
    if (!this.active || this.paused) return;
    this.paused = true;
    this.clearTimer();
    this.emitState();
  }

  public resume(): void {
    if (!this.active || !this.paused) return;
    this.paused = false;
    this.scheduleNext();
    this.emitState();
  }

  public togglePause(): void {
    if (this.paused) {
      this.resume();
    } else {
      this.pause();
    }
  }

  public next(): void {
    if (!this.active) return;
    const nextIdx = (this.stepIndex + 1) % GUIDED_TOUR_STEPS.length;
    this.goTo(nextIdx);
  }

  public prev(): void {
    if (!this.active) return;
    const prevIdx =
      (this.stepIndex - 1 + GUIDED_TOUR_STEPS.length) % GUIDED_TOUR_STEPS.length;
    this.goTo(prevIdx);
  }

  public goTo(index: number): void {
    const safeIdx = Math.max(0, Math.min(index, GUIDED_TOUR_STEPS.length - 1));
    this.stepIndex = safeIdx;
    const step = GUIDED_TOUR_STEPS[safeIdx];
    this.callbacks.onStepActivated(step);
    this.emitState();

    this.clearTimer();
    if (this.active && !this.paused) {
      this.scheduleNext();
    }
  }

  private scheduleNext(): void {
    this.clearTimer();
    this.timerId = window.setTimeout(() => {
      if (this.active && !this.paused) {
        this.next();
      }
    }, this.autoAdvanceMs);
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private emitState(): void {
    this.callbacks.onStateChanged({
      active: this.active,
      paused: this.paused,
      stepIndex: this.stepIndex,
    });
  }

  public dispose(): void {
    this.clearTimer();
  }
}
