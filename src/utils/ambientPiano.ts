// Original minimalist Web Audio felt-piano & music-box ambient loop
// inspired by the warm, wistful, rolling-tide mood of Clannad's piano OSTs.
// Generated completely in-browser (no external MP3 files required).

type MidiNote = number;

interface ScheduledNote {
  beat: number; // in eighth-note steps within an 8-bar (64-step) loop
  midi: MidiNote;
  duration: number; // seconds
  velocity: number; // 0..1
  voice: 'piano' | 'bell';
}

const BPM = 66;
const STEP_SEC = 60 / BPM / 2; // eighth-note duration (~0.4545s)
const STEPS_PER_LOOP = 64; // 8 bars of 4/4 in eighth notes

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 8-bar warm nostalgic progression in F major (Fmaj9 -> C/E -> Dm9 -> Am7 -> Bbmaj7 -> F/A -> Gm9 -> C7sus4/C)
const ARPEGGIO_PATTERN: ScheduledNote[] = [
  // Bar 1: Fmaj9 (F2 C3 F3 G3 A3 G3 F3 C3)
  { beat: 0, midi: 41, duration: 3.8, velocity: 0.48, voice: 'piano' },
  { beat: 1, midi: 48, duration: 2.6, velocity: 0.30, voice: 'piano' },
  { beat: 2, midi: 53, duration: 2.4, velocity: 0.34, voice: 'piano' },
  { beat: 3, midi: 55, duration: 2.4, velocity: 0.32, voice: 'piano' },
  { beat: 4, midi: 57, duration: 3.0, velocity: 0.38, voice: 'piano' },
  { beat: 5, midi: 55, duration: 2.0, velocity: 0.25, voice: 'piano' },
  { beat: 6, midi: 53, duration: 2.2, velocity: 0.28, voice: 'piano' },
  { beat: 7, midi: 48, duration: 1.8, velocity: 0.22, voice: 'piano' },

  // Bar 2: C/E (E2 C3 E3 G3 B3 G3 E3 C3)
  { beat: 8, midi: 40, duration: 3.8, velocity: 0.44, voice: 'piano' },
  { beat: 9, midi: 48, duration: 2.4, velocity: 0.28, voice: 'piano' },
  { beat: 10, midi: 52, duration: 2.4, velocity: 0.32, voice: 'piano' },
  { beat: 11, midi: 55, duration: 2.4, velocity: 0.30, voice: 'piano' },
  { beat: 12, midi: 59, duration: 3.0, velocity: 0.34, voice: 'piano' },
  { beat: 13, midi: 55, duration: 2.0, velocity: 0.24, voice: 'piano' },
  { beat: 14, midi: 52, duration: 2.0, velocity: 0.26, voice: 'piano' },
  { beat: 15, midi: 48, duration: 1.8, velocity: 0.20, voice: 'piano' },

  // Bar 3: Dm9 (D2 A2 D3 E3 F3 E3 D3 A2)
  { beat: 16, midi: 38, duration: 3.8, velocity: 0.46, voice: 'piano' },
  { beat: 17, midi: 45, duration: 2.5, velocity: 0.29, voice: 'piano' },
  { beat: 18, midi: 50, duration: 2.4, velocity: 0.33, voice: 'piano' },
  { beat: 19, midi: 52, duration: 2.4, velocity: 0.32, voice: 'piano' },
  { beat: 20, midi: 53, duration: 3.0, velocity: 0.38, voice: 'piano' },
  { beat: 21, midi: 52, duration: 2.0, velocity: 0.24, voice: 'piano' },
  { beat: 22, midi: 50, duration: 2.2, velocity: 0.26, voice: 'piano' },
  { beat: 23, midi: 45, duration: 1.8, velocity: 0.20, voice: 'piano' },

  // Bar 4: Am7 (A2 E3 G3 B3 C4 B3 G3 E3)
  { beat: 24, midi: 45, duration: 3.8, velocity: 0.42, voice: 'piano' },
  { beat: 25, midi: 52, duration: 2.4, velocity: 0.28, voice: 'piano' },
  { beat: 26, midi: 55, duration: 2.4, velocity: 0.32, voice: 'piano' },
  { beat: 27, midi: 59, duration: 2.2, velocity: 0.30, voice: 'piano' },
  { beat: 28, midi: 60, duration: 3.0, velocity: 0.36, voice: 'piano' },
  { beat: 29, midi: 59, duration: 2.0, velocity: 0.23, voice: 'piano' },
  { beat: 30, midi: 55, duration: 2.0, velocity: 0.25, voice: 'piano' },
  { beat: 31, midi: 52, duration: 1.8, velocity: 0.20, voice: 'piano' },

  // Bar 5: Bbmaj7 (Bb2 F3 A3 C4 D4 C4 A3 F3)
  { beat: 32, midi: 46, duration: 3.8, velocity: 0.48, voice: 'piano' },
  { beat: 33, midi: 53, duration: 2.4, velocity: 0.28, voice: 'piano' },
  { beat: 34, midi: 57, duration: 2.4, velocity: 0.34, voice: 'piano' },
  { beat: 35, midi: 60, duration: 2.4, velocity: 0.32, voice: 'piano' },
  { beat: 36, midi: 62, duration: 3.0, velocity: 0.39, voice: 'piano' },
  { beat: 37, midi: 60, duration: 2.0, velocity: 0.25, voice: 'piano' },
  { beat: 38, midi: 57, duration: 2.2, velocity: 0.26, voice: 'piano' },
  { beat: 39, midi: 53, duration: 1.8, velocity: 0.22, voice: 'piano' },

  // Bar 6: F/A (A2 F3 G3 C4 A3 G3 F3 C3)
  { beat: 40, midi: 45, duration: 3.8, velocity: 0.44, voice: 'piano' },
  { beat: 41, midi: 53, duration: 2.4, velocity: 0.28, voice: 'piano' },
  { beat: 42, midi: 55, duration: 2.4, velocity: 0.31, voice: 'piano' },
  { beat: 43, midi: 60, duration: 2.8, velocity: 0.35, voice: 'piano' },
  { beat: 44, midi: 57, duration: 2.6, velocity: 0.33, voice: 'piano' },
  { beat: 45, midi: 55, duration: 2.0, velocity: 0.24, voice: 'piano' },
  { beat: 46, midi: 53, duration: 2.0, velocity: 0.25, voice: 'piano' },
  { beat: 47, midi: 48, duration: 1.8, velocity: 0.20, voice: 'piano' },

  // Bar 7: Gm9 (G2 D3 F3 A3 Bb3 A3 F3 D3)
  { beat: 48, midi: 43, duration: 3.8, velocity: 0.45, voice: 'piano' },
  { beat: 49, midi: 50, duration: 2.4, velocity: 0.28, voice: 'piano' },
  { beat: 50, midi: 53, duration: 2.4, velocity: 0.32, voice: 'piano' },
  { beat: 51, midi: 57, duration: 2.6, velocity: 0.34, voice: 'piano' },
  { beat: 52, midi: 58, duration: 3.0, velocity: 0.36, voice: 'piano' },
  { beat: 53, midi: 57, duration: 2.0, velocity: 0.24, voice: 'piano' },
  { beat: 54, midi: 53, duration: 2.0, velocity: 0.25, voice: 'piano' },
  { beat: 55, midi: 50, duration: 1.8, velocity: 0.20, voice: 'piano' },

  // Bar 8: C7sus4 -> C9 gentle tide resolution
  { beat: 56, midi: 48, duration: 4.0, velocity: 0.46, voice: 'piano' },
  { beat: 57, midi: 55, duration: 2.5, velocity: 0.28, voice: 'piano' },
  { beat: 58, midi: 58, duration: 2.4, velocity: 0.32, voice: 'piano' },
  { beat: 59, midi: 62, duration: 2.4, velocity: 0.33, voice: 'piano' },
  { beat: 60, midi: 64, duration: 3.2, velocity: 0.36, voice: 'piano' },
  { beat: 62, midi: 60, duration: 2.6, velocity: 0.28, voice: 'piano' },
  { beat: 63, midi: 55, duration: 2.2, velocity: 0.24, voice: 'piano' },
];

// Gentle sparse right-hand singing melody woven over every other cycle
const MELODY_PASS_A: ScheduledNote[] = [
  { beat: 0, midi: 72, duration: 3.6, velocity: 0.30, voice: 'bell' }, // C5
  { beat: 4, midi: 69, duration: 3.0, velocity: 0.26, voice: 'bell' }, // A4
  { beat: 8, midi: 71, duration: 3.2, velocity: 0.25, voice: 'bell' }, // B4
  { beat: 12, midi: 72, duration: 2.8, velocity: 0.26, voice: 'bell' }, // C5
  { beat: 16, midi: 74, duration: 3.8, velocity: 0.30, voice: 'bell' }, // D5
  { beat: 22, midi: 72, duration: 2.4, velocity: 0.22, voice: 'bell' }, // C5
  { beat: 24, midi: 69, duration: 4.0, velocity: 0.28, voice: 'bell' }, // A4
  { beat: 32, midi: 77, duration: 3.4, velocity: 0.29, voice: 'bell' }, // F5
  { beat: 36, midi: 76, duration: 2.4, velocity: 0.25, voice: 'bell' }, // E5
  { beat: 38, midi: 74, duration: 2.8, velocity: 0.24, voice: 'bell' }, // D5
  { beat: 40, midi: 72, duration: 4.0, velocity: 0.29, voice: 'bell' }, // C5
  { beat: 48, midi: 70, duration: 3.2, velocity: 0.27, voice: 'bell' }, // Bb4
  { beat: 52, midi: 69, duration: 2.8, velocity: 0.24, voice: 'bell' }, // A4
  { beat: 56, midi: 67, duration: 4.2, velocity: 0.27, voice: 'bell' }, // G4
  { beat: 62, midi: 69, duration: 2.2, velocity: 0.21, voice: 'bell' }, // A4
];

const MELODY_PASS_B: ScheduledNote[] = [
  { beat: 0, midi: 77, duration: 3.8, velocity: 0.28, voice: 'bell' }, // F5
  { beat: 5, midi: 76, duration: 2.2, velocity: 0.22, voice: 'bell' }, // E5
  { beat: 6, midi: 72, duration: 3.2, velocity: 0.25, voice: 'bell' }, // C5
  { beat: 8, midi: 74, duration: 4.0, velocity: 0.27, voice: 'bell' }, // D5
  { beat: 16, midi: 76, duration: 3.4, velocity: 0.28, voice: 'bell' }, // E5
  { beat: 20, midi: 77, duration: 2.8, velocity: 0.27, voice: 'bell' }, // F5
  { beat: 22, midi: 79, duration: 2.4, velocity: 0.24, voice: 'bell' }, // G5
  { beat: 24, midi: 76, duration: 4.2, velocity: 0.27, voice: 'bell' }, // E5
  { beat: 32, midi: 74, duration: 3.6, velocity: 0.28, voice: 'bell' }, // D5
  { beat: 36, midi: 72, duration: 2.4, velocity: 0.24, voice: 'bell' }, // C5
  { beat: 38, midi: 69, duration: 2.8, velocity: 0.24, voice: 'bell' }, // A4
  { beat: 40, midi: 72, duration: 4.2, velocity: 0.28, voice: 'bell' }, // C5
  { beat: 48, midi: 74, duration: 3.0, velocity: 0.27, voice: 'bell' }, // D5
  { beat: 52, midi: 72, duration: 2.8, velocity: 0.24, voice: 'bell' }, // C5
  { beat: 56, midi: 70, duration: 2.6, velocity: 0.25, voice: 'bell' }, // Bb4
  { beat: 59, midi: 69, duration: 2.4, velocity: 0.22, voice: 'bell' }, // A4
  { beat: 61, midi: 67, duration: 3.4, velocity: 0.24, voice: 'bell' }, // G4
];

function createHallImpulse(ctx: AudioContext, durationSec = 2.6, decay = 2.8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      // Lightly smoothed noise yields a warm wooden recital-hall tail
      const white = Math.random() * 2 - 1;
      last = last * 0.45 + white * 0.55;
      channelData[i] = last * env * 0.52;
    }
  }
  return impulse;
}

class AmbientPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private reverb: ConvolverNode | null = null;

  private isPlaying = false;
  private volume = 0.55;
  private schedulerId: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0;
  private loopCount = 0;

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      const ctx = new Ctx();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);

      const dry = ctx.createGain();
      dry.gain.setValueAtTime(0.68, ctx.currentTime);
      dry.connect(master);

      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.46, ctx.currentTime);

      const reverb = ctx.createConvolver();
      reverb.buffer = createHallImpulse(ctx);
      reverb.connect(wet);
      wet.connect(master);

      this.masterGain = master;
      this.dryBus = dry;
      this.reverb = reverb;
    }
    return this.ctx;
  }

  private triggerNote(note: ScheduledNote, startTime: number) {
    const ctx = this.ctx;
    const dry = this.dryBus;
    const reverb = this.reverb;
    if (!ctx || !dry || !reverb) return;

    const freq = midiToFreq(note.midi);
    const outGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = 'lowpass';
    // Felt piano warmth: soft cutoff that scales gently with pitch
    const baseCutoff = note.voice === 'bell' ? 2800 : 1250 + (note.midi - 40) * 32;
    filter.frequency.setValueAtTime(Math.min(3600, Math.max(850, baseCutoff)), startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(480, baseCutoff * 0.42),
      startTime + note.duration
    );
    filter.Q.setValueAtTime(0.7, startTime);

    const oscMain = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const overGain = ctx.createGain();

    if (note.voice === 'piano') {
      oscMain.type = 'triangle';
      oscMain.frequency.setValueAtTime(freq, startTime);
      oscOver.type = 'sine';
      oscOver.frequency.setValueAtTime(freq * 2, startTime);
      oscOver.detune.setValueAtTime(3.2, startTime);
      overGain.gain.setValueAtTime(0.16, startTime);
    } else {
      // Soft celesta / music-box shimmer
      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(freq, startTime);
      oscOver.type = 'triangle';
      oscOver.frequency.setValueAtTime(freq * 2, startTime);
      oscOver.detune.setValueAtTime(-2.5, startTime);
      overGain.gain.setValueAtTime(0.09, startTime);
    }

    const peak = note.velocity * (note.voice === 'bell' ? 0.36 : 0.42);
    const attack = note.voice === 'bell' ? 0.022 : 0.018;

    outGain.gain.setValueAtTime(0.0001, startTime);
    outGain.gain.linearRampToValueAtTime(peak, startTime + attack);
    outGain.gain.exponentialRampToValueAtTime(peak * 0.38, startTime + Math.min(0.45, note.duration * 0.25));
    outGain.gain.exponentialRampToValueAtTime(0.0001, startTime + note.duration);

    oscMain.connect(filter);
    oscOver.connect(overGain);
    overGain.connect(filter);
    filter.connect(outGain);

    outGain.connect(dry);
    outGain.connect(reverb);

    oscMain.start(startTime);
    oscOver.start(startTime);
    oscMain.stop(startTime + note.duration + 0.08);
    oscOver.stop(startTime + note.duration + 0.08);
  }

  private triggerTidePad(rootMidi: number, fifthMidi: number, startTime: number, duration: number) {
    const ctx = this.ctx;
    const reverb = this.reverb;
    if (!ctx || !reverb) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(360, startTime);
    filter.frequency.linearRampToValueAtTime(520, startTime + duration * 0.5);
    filter.frequency.linearRampToValueAtTime(280, startTime + duration);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.065, startTime + duration * 0.42);
    padGain.gain.linearRampToValueAtTime(0.0001, startTime + duration);

    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.setValueAtTime(midiToFreq(rootMidi), startTime);

    const oscB = ctx.createOscillator();
    oscB.type = 'sine';
    oscB.frequency.setValueAtTime(midiToFreq(fifthMidi), startTime);
    oscB.detune.setValueAtTime(4, startTime);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(padGain);
    padGain.connect(reverb);

    oscA.start(startTime);
    oscB.start(startTime);
    oscA.stop(startTime + duration + 0.1);
    oscB.stop(startTime + duration + 0.1);
  }

  private scheduleAhead = () => {
    if (!this.isPlaying || !this.ctx) return;
    const lookaheadSec = 0.25;

    while (this.nextStepTime < this.ctx.currentTime + lookaheadSec) {
      const step = this.currentStep;
      // Subtle human rubato breath (never mechanical)
      const rubato = Math.sin((step / STEPS_PER_LOOP) * Math.PI * 2) * 0.012;
      const noteTime = this.nextStepTime + rubato;

      for (const note of ARPEGGIO_PATTERN) {
        if (note.beat === step) {
          this.triggerNote(note, noteTime);
        }
      }

      // First loop plays quiet left-hand arpeggio; alternating loops bring in the singing bell melody
      if (this.loopCount % 3 === 1) {
        for (const note of MELODY_PASS_A) {
          if (note.beat === step) {
            this.triggerNote(note, noteTime + 0.008);
          }
        }
      } else if (this.loopCount % 3 === 2) {
        for (const note of MELODY_PASS_B) {
          if (note.beat === step) {
            this.triggerNote(note, noteTime + 0.008);
          }
        }
      }

      // Warm rolling "tide" swells every 2 bars
      if (step === 0) this.triggerTidePad(41, 48, noteTime, STEP_SEC * 16);
      if (step === 16) this.triggerTidePad(38, 45, noteTime, STEP_SEC * 16);
      if (step === 32) this.triggerTidePad(46, 53, noteTime, STEP_SEC * 16);
      if (step === 48) this.triggerTidePad(43, 50, noteTime, STEP_SEC * 16);

      this.nextStepTime += STEP_SEC;
      this.currentStep += 1;
      if (this.currentStep >= STEPS_PER_LOOP) {
        this.currentStep = 0;
        this.loopCount += 1;
      }
    }
  };

  public start() {
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.nextStepTime = ctx.currentTime + 0.08;
    // Start straight on the tender arpeggio+melody entrance after a gentle breath
    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(Math.max(0.0001, this.volume * 0.55), ctx.currentTime, 0.35);

    this.scheduleAhead();
    this.schedulerId = window.setInterval(this.scheduleAhead, 60);
  }

  public stop() {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.22);
    }
  }

  public setVolume(next: number) {
    this.volume = Math.max(0, Math.min(1, next));
    if (this.isPlaying && this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(Math.max(0.0001, this.volume * 0.55), this.ctx.currentTime, 0.08);
    }
  }

  public getVolume(): number {
    return this.volume;
  }
}

export const ambientPiano = new AmbientPianoEngine();
