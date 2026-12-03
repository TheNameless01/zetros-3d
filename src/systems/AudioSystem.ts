import type { Language } from '../data/types';

const LANG_BCP47: Record<Language, string> = {
  en: 'en-US',
  fr: 'fr-FR',
  ar: 'ar-SA',
};

export class AudioSystem {
  private narrationEnabled = false;
  private sfxEnabled = true;
  private volume = 0.7;
  private speaking = false;
  private paused = false;
  private audioCtx: AudioContext | null = null;
  private onStateChange?: () => void;

  constructor(onStateChange?: () => void) {
    this.onStateChange = onStateChange;
  }

  public isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public isNarrationEnabled(): boolean {
    return this.narrationEnabled;
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public getVolume(): number {
    return this.volume;
  }

  public isSpeaking(): boolean {
    return this.speaking;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public setNarrationEnabled(enabled: boolean): void {
    this.narrationEnabled = enabled;
    if (!enabled) {
      this.stopSpeech();
    }
    this.onStateChange?.();
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    this.onStateChange?.();
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    this.onStateChange?.();
  }

  public playTone(kind: 'select' | 'toggle' | 'confirm' | 'error'): void {
    if (!this.sfxEnabled || this.volume <= 0.01) return;
    if (typeof window === 'undefined') return;
    const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    try {
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtor();
      }
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
      }

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      const peak = 0.045 * this.volume;
      if (kind === 'select') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.05);
      } else if (kind === 'confirm') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
      } else if (kind === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(175, now + 0.11);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
      }

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.12);

      osc.start(now);
      osc.stop(now + 0.13);
    } catch {
      // Fail gracefully when browser blocks Web Audio before user gesture
    }
  }

  public speak(text: string, lang: Language): boolean {
    if (!this.narrationEnabled || !this.isSpeechSupported()) return false;
    try {
      const synth = window.speechSynthesis;
      synth.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      const targetTag = LANG_BCP47[lang];
      utter.lang = targetTag;
      utter.volume = this.volume;
      utter.rate = lang === 'ar' ? 0.94 : 1.0;

      const voices = synth.getVoices();
      const langPrefix = targetTag.slice(0, 2);
      const matchingVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith(targetTag.toLowerCase())) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      if (matchingVoice) {
        utter.voice = matchingVoice;
      }

      utter.onstart = () => {
        this.speaking = true;
        this.paused = false;
        this.onStateChange?.();
      };
      utter.onend = () => {
        this.speaking = false;
        this.paused = false;
        this.onStateChange?.();
      };
      utter.onerror = () => {
        this.speaking = false;
        this.paused = false;
        this.onStateChange?.();
      };

      this.speaking = true;
      this.paused = false;
      synth.speak(utter);
      this.onStateChange?.();
      return true;
    } catch {
      this.speaking = false;
      this.paused = false;
      return false;
    }
  }

  public togglePauseSpeech(): void {
    if (!this.isSpeechSupported() || !this.speaking) return;
    try {
      const synth = window.speechSynthesis;
      if (this.paused) {
        synth.resume();
        this.paused = false;
      } else {
        synth.pause();
        this.paused = true;
      }
      this.onStateChange?.();
    } catch {
      // Ignore fallback errors
    }
  }

  public stopSpeech(): void {
    if (this.isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    this.speaking = false;
    this.paused = false;
    this.onStateChange?.();
  }

  public dispose(): void {
    this.stopSpeech();
    if (this.audioCtx) {
      void this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
  }
}
