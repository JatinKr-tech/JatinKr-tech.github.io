// Subtle, opt-in pentatonic music-box chime inspired by soft visual-novel UI tones.
// Never plays automatically; user must explicitly enable sound via the navbar button.

const PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

let audioCtx: AudioContext | null = null;
let noteCursor = 0;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function playChime(enabled: boolean, indexOffset?: number) {
  if (!enabled) return;
  try {
    const ctx = getContext();
    if (!ctx) return;

    const freq =
      PENTATONIC_FREQS[(indexOffset ?? noteCursor++) % PENTATONIC_FREQS.length];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.06, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.2);
    harmonic.stop(now + 1.2);
  } catch {
    // silently ignore audio errors
  }
}

export function playDangoArpeggio(enabled: boolean) {
  if (!enabled) return;
  const notes = [0, 2, 3, 5];
  notes.forEach((n, idx) => {
    window.setTimeout(() => playChime(true, n), idx * 140);
  });
}
