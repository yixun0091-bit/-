/**
 * Dual-mode background music engine:
 * 1) Default track: user-uploaded MP3 (media/bgm.mp3, 《有我呢》 · 郭一凡)
 *    played via HTML5 <audio> with seamless looping.
 * 2) Custom uploaded audio file (MP3/WAV/M4A/OGG) replacing the default track.
 * 3) Graceful Web Audio chime fallback only if the MP3 ever fails to load/decode.
 */

function resolveDefaultBgmUrl(): string {
  if (typeof document !== 'undefined' && document.baseURI) {
    return new URL('media/bgm.mp3', document.baseURI).href;
  }
  return `${import.meta.env.BASE_URL}media/bgm.mp3`;
}

export const DEFAULT_BGM_URL = resolveDefaultBgmUrl();

const NOTE_HZ: Record<string, number> = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
};

interface BarEvent {
  pad: string[];
  arp: string[];
  melody: Array<{ note: string; beat: number; dur: number }>;
}

const FALLBACK_BARS: BarEvent[] = [
  {
    pad: ['C3', 'G3', 'E4'],
    arp: ['C4', 'G4', 'C5', 'G4'],
    melody: [
      { note: 'E5', beat: 0, dur: 1.5 },
      { note: 'D5', beat: 1.5, dur: 0.5 },
      { note: 'C5', beat: 2.0, dur: 1.8 },
    ],
  },
  {
    pad: ['B3', 'G3', 'D4'],
    arp: ['G3', 'D4', 'G4', 'B4'],
    melody: [
      { note: 'D5', beat: 0, dur: 1.2 },
      { note: 'G4', beat: 1.5, dur: 1.2 },
      { note: 'B4', beat: 3.0, dur: 1.0 },
    ],
  },
  {
    pad: ['A3', 'E3', 'C4'],
    arp: ['A3', 'E4', 'A4', 'C5'],
    melody: [
      { note: 'C5', beat: 0, dur: 1.5 },
      { note: 'B4', beat: 1.5, dur: 0.5 },
      { note: 'A4', beat: 2.0, dur: 1.9 },
    ],
  },
  {
    pad: ['F3', 'C4', 'A3'],
    arp: ['F3', 'C4', 'F4', 'A4'],
    melody: [
      { note: 'A4', beat: 0, dur: 1.2 },
      { note: 'C5', beat: 1.5, dur: 1.0 },
      { note: 'D5', beat: 2.5, dur: 1.4 },
    ],
  },
];

export class BackgroundMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private audioEl: HTMLAudioElement;
  private activeUrl: string = DEFAULT_BGM_URL;
  private fallbackActive = false;
  private timerId: number | null = null;
  private barIdx = 0;
  private playing = false;
  private volume = 0.65;
  private muted = false;

  constructor(defaultUrl: string = DEFAULT_BGM_URL) {
    this.activeUrl = defaultUrl;
    this.audioEl = new Audio();
    this.audioEl.loop = true;
    this.audioEl.preload = 'metadata';
    this.audioEl.src = defaultUrl;
    this.audioEl.volume = this.volume;
    this.audioEl.addEventListener('error', this.handleAudioError);
  }

  private handleAudioError = () => {
    // Only fall back if the audio source truly failed to load
    if (this.activeUrl === DEFAULT_BGM_URL && !this.fallbackActive) {
      this.fallbackActive = true;
      if (this.playing) {
        void this.playFallbackSynth();
      }
    }
  };

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.08
      );
    }
    this.audioEl.volume = this.muted ? 0 : this.volume;
  }

  public setMuted(m: boolean) {
    this.muted = m;
    this.setVolume(this.volume);
  }

  public setCustomTrack(blobUrl: string | null) {
    const wasPlaying = this.playing;
    this.stopSynth();
    this.fallbackActive = false;
    this.audioEl.pause();
    this.activeUrl = blobUrl || DEFAULT_BGM_URL;
    this.audioEl.src = this.activeUrl;
    this.audioEl.currentTime = 0;
    this.audioEl.volume = this.muted ? 0 : this.volume;
    this.audioEl.load();
    if (wasPlaying) {
      void this.play();
    }
  }

  public async play(): Promise<boolean> {
    this.playing = true;

    if (!this.fallbackActive) {
      try {
        this.audioEl.volume = this.muted ? 0 : this.volume;
        await this.audioEl.play();
        return true;
      } catch (err) {
        // Autoplay restriction throws NotAllowedError; do NOT switch to synth fallback for that
        const isNotAllowed =
          err instanceof DOMException &&
          (err.name === 'NotAllowedError' || err.name === 'AbortError');
        if (isNotAllowed) {
          this.playing = false;
          return false;
        }
        // Genuine decode/load error -> fall back to synth
        this.fallbackActive = true;
      }
    }

    return this.playFallbackSynth();
  }

  private async playFallbackSynth(): Promise<boolean> {
    try {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (this.ctx && this.ctx.state !== 'running') {
        this.playing = false;
        return false;
      }
      this.startSynth();
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public pause() {
    this.playing = false;
    this.stopSynth();
    this.audioEl.pause();
  }

  private startSynth() {
    if (this.timerId !== null) return;
    const barDurationMs = 3600;
    const scheduleBar = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime + 0.05;
      const bar = FALLBACK_BARS[this.barIdx % FALLBACK_BARS.length];
      this.barIdx += 1;
      const beatSec = barDurationMs / 1000 / 4;

      for (const n of bar.pad) {
        const freq = NOTE_HZ[n];
        if (freq) this.playPadNote(freq, now, beatSec * 4.1);
      }
      bar.arp.forEach((n, idx) => {
        const freq = NOTE_HZ[n];
        if (freq) this.playChimeNote(freq, now + idx * beatSec, beatSec * 2.2, 0.055);
      });
      for (const ev of bar.melody) {
        const freq = NOTE_HZ[ev.note];
        if (freq) this.playChimeNote(freq, now + ev.beat * beatSec, ev.dur * beatSec * 1.4, 0.11);
      }
    };

    scheduleBar();
    this.timerId = window.setInterval(scheduleBar, barDurationMs);
  }

  private stopSynth() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private playPadNote(freq: number, start: number, dur: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    filter.type = 'lowpass';
    filter.frequency.value = 920;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.038, start + 0.85);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + dur + 0.08);
  }

  private playChimeNote(freq: number, start: number, dur: number, peak: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.value = freq;
    osc2.type = 'triangle';
    osc2.frequency.value = freq * 2;
    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(peak * 0.42, start + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc1.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(start);
    osc2.start(start);
    osc1.stop(start + dur + 0.08);
    osc2.stop(start + dur + 0.08);
  }

  public dispose() {
    this.pause();
    this.audioEl.removeEventListener('error', this.handleAudioError);
    this.audioEl.src = '';
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
