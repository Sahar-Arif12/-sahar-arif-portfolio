import type { SoundId } from "../components/floating-avatar/types";

let ctx: AudioContext | null = null;
let listenerAttached = false;

function wantsQuietUi() {
  if (typeof window === "undefined") return true;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
}

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

async function resumeCtx() {
  const c = getCtx();
  if (c.state === "suspended") await c.resume();
}

/** Short tonal UI tick — cheap Web Audio, no asset files. */
function tone(opts: {
  freqStart: number;
  freqEnd?: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
}) {
  if (wantsQuietUi()) return;
  const c = getCtx();
  const osc = c.createOscillator();
  const g = c.createGain();
  const t0 = c.currentTime;
  const dur = opts.duration;
  const peak = opts.gain ?? 0.06;

  osc.type = opts.type ?? "sine";
  osc.frequency.setValueAtTime(opts.freqStart, t0);
  if (opts.freqEnd != null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, opts.freqEnd), t0 + dur);
  }

  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  osc.connect(g);
  g.connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noiseBurst(duration: number, gain = 0.04) {
  if (wantsQuietUi()) return;
  const c = getCtx();
  const bufferSize = c.sampleRate * duration;
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
  const src = c.createBufferSource();
  src.buffer = buffer;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = 1200;
  f.Q.value = 0.6;
  const g = c.createGain();
  const t0 = c.currentTime;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  src.connect(f);
  f.connect(g);
  g.connect(c.destination);
  src.start(t0);
  src.stop(t0 + duration + 0.02);
}

function playSound(id: SoundId) {
  switch (id) {
    case "boop":
      tone({ freqStart: 420, freqEnd: 360, duration: 0.08, gain: 0.055 });
      break;
    case "pop":
      tone({ freqStart: 880, freqEnd: 1320, duration: 0.055, type: "triangle", gain: 0.045 });
      break;
    case "whoosh":
      noiseBurst(0.11, 0.035);
      tone({ freqStart: 240, freqEnd: 640, duration: 0.1, type: "sine", gain: 0.022 });
      break;
    case "yawn":
      tone({ freqStart: 200, freqEnd: 110, duration: 0.35, type: "sine", gain: 0.04 });
      break;
    default:
      tone({ freqStart: 520, duration: 0.06 });
  }
}

export function setupPortfolioAvatarSfx() {
  if (typeof window === "undefined" || listenerAttached) return;
  listenerAttached = true;

  window.addEventListener(
    "portfolio-avatar-sound",
    ((e: CustomEvent<{ id?: SoundId }>) => {
      const id = e.detail?.id;
      if (!id) return;
      void resumeCtx().then(() => playSound(id));
    }) as EventListener
  );
}
