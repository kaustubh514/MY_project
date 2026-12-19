let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Light click for page navigation */
export function playPaperClick(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);
  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/** Springy cartoon boing played every time the Submit button dodges */
export function playDodgeBoing(dodgeIndex = 1): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  const base = 240 + dodgeIndex * 28;
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * 2.1, now + 0.09);
  osc.frequency.exponentialRampToValueAtTime(base * 1.45, now + 0.16);
  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.19);
}

/** Dramatic comedic "FAHH!" meme sound synthesized via Web Audio formants */
export function playFahhSound(dodgeIndex = 1): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Shared white noise buffer for "F" attack and breathy "HH" tail
  const noiseDuration = 0.5;
  const sampleCount = Math.floor(ctx.sampleRate * noiseDuration);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  // Master output limiter-friendly gain
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.45, now);
  master.connect(ctx.destination);

  // 1. Crisp "F" fricative onset (0.00s - 0.11s)
  const fNoise = ctx.createBufferSource();
  fNoise.buffer = buffer;
  const fHighpass = ctx.createBiquadFilter();
  fHighpass.type = 'highpass';
  fHighpass.frequency.setValueAtTime(1900, now);
  const fBand = ctx.createBiquadFilter();
  fBand.type = 'bandpass';
  fBand.frequency.setValueAtTime(3400, now);
  fBand.Q.setValueAtTime(1.4, now);
  const fGain = ctx.createGain();
  fGain.gain.setValueAtTime(0.001, now);
  fGain.gain.linearRampToValueAtTime(0.32, now + 0.018);
  fGain.gain.exponentialRampToValueAtTime(0.001, now + 0.115);
  fNoise.connect(fHighpass);
  fHighpass.connect(fBand);
  fBand.connect(fGain);
  fGain.connect(master);
  fNoise.start(now);
  fNoise.stop(now + 0.12);

  // 2. Voiced "AAAH" glottal source with downward dramatic pitch slide (0.065s - 0.44s)
  const voiceStart = now + 0.062;
  const voiceEnd = now + 0.44;
  const basePitch = 198 + (dodgeIndex - 1) * 14;

  const saw = ctx.createOscillator();
  saw.type = 'sawtooth';
  saw.frequency.setValueAtTime(basePitch * 1.18, voiceStart);
  saw.frequency.exponentialRampToValueAtTime(basePitch, voiceStart + 0.06);
  saw.frequency.exponentialRampToValueAtTime(basePitch * 0.56, voiceEnd);

  const sub = ctx.createOscillator();
  sub.type = 'triangle';
  sub.frequency.setValueAtTime(basePitch * 0.59, voiceStart);
  sub.frequency.exponentialRampToValueAtTime(basePitch * 0.28, voiceEnd);

  const voiceEnv = ctx.createGain();
  voiceEnv.gain.setValueAtTime(0.001, voiceStart);
  voiceEnv.gain.linearRampToValueAtTime(0.65, voiceStart + 0.025);
  voiceEnv.gain.setValueAtTime(0.58, voiceStart + 0.16);
  voiceEnv.gain.exponentialRampToValueAtTime(0.001, voiceEnd);

  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.28, voiceStart);

  saw.connect(voiceEnv);
  sub.connect(subGain);
  subGain.connect(voiceEnv);

  // Parallel vocal formant filters tuned for an open "AAH" (/ɑː/)
  const formants = [
    { start: 780, end: 640, q: 4.5, gain: 0.95 },
    { start: 1220, end: 1050, q: 5.5, gain: 0.72 },
    { start: 2520, end: 2300, q: 7.5, gain: 0.25 },
  ];

  for (const fm of formants) {
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(fm.start, voiceStart);
    bp.frequency.exponentialRampToValueAtTime(fm.end, voiceEnd);
    bp.Q.setValueAtTime(fm.q, voiceStart);
    const fg = ctx.createGain();
    fg.gain.setValueAtTime(fm.gain, voiceStart);
    voiceEnv.connect(bp);
    bp.connect(fg);
    fg.connect(master);
  }

  saw.start(voiceStart);
  sub.start(voiceStart);
  saw.stop(voiceEnd + 0.02);
  sub.stop(voiceEnd + 0.02);

  // 3. Breathy "HH" exhale tail (0.24s - 0.49s)
  const hStart = now + 0.24;
  const hNoise = ctx.createBufferSource();
  hNoise.buffer = buffer;
  const hBand = ctx.createBiquadFilter();
  hBand.type = 'bandpass';
  hBand.frequency.setValueAtTime(1150, hStart);
  hBand.Q.setValueAtTime(1.1, hStart);
  const hGain = ctx.createGain();
  hGain.gain.setValueAtTime(0.001, hStart);
  hGain.gain.linearRampToValueAtTime(0.24, hStart + 0.04);
  hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.49);
  hNoise.connect(hBand);
  hBand.connect(hGain);
  hGain.connect(master);
  hNoise.start(hStart);
  hNoise.stop(now + 0.5);
}


/** Goofy cartoon giggle + boing + ta-da fanfare on final submission */
export function playCartoonLaugh(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // 1. Bouncy "boing!" opener
  const boing = ctx.createOscillator();
  const boingGain = ctx.createGain();
  boing.type = 'sine';
  boing.frequency.setValueAtTime(200, now);
  boing.frequency.exponentialRampToValueAtTime(640, now + 0.14);
  boing.frequency.exponentialRampToValueAtTime(340, now + 0.24);
  boingGain.gain.setValueAtTime(0.14, now);
  boingGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
  boing.connect(boingGain);
  boingGain.connect(ctx.destination);
  boing.start(now);
  boing.stop(now + 0.27);

  // 2. Silly bouncing cartoon chuckle ("hee-hee-hee-ha!")
  const laughNotes = [
    { t: 0.28, f1: 680, f2: 880, dur: 0.09 },
    { t: 0.40, f1: 720, f2: 960, dur: 0.09 },
    { t: 0.52, f1: 760, f2: 1040, dur: 0.10 },
    { t: 0.65, f1: 620, f2: 500, dur: 0.13 },
    { t: 0.80, f1: 580, f2: 860, dur: 0.11 },
  ];

  for (const n of laughNotes) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(n.f1, now + n.t);
    osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.t + n.dur);
    gain.gain.setValueAtTime(0.001, now + n.t);
    gain.gain.linearRampToValueAtTime(0.12, now + n.t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + n.t);
    osc.stop(now + n.t + n.dur + 0.02);
  }

  // 3. Slide-whistle "whoo-hoo!" finale
  const whistle = ctx.createOscillator();
  const whistleGain = ctx.createGain();
  whistle.type = 'sine';
  whistle.frequency.setValueAtTime(420, now + 0.96);
  whistle.frequency.exponentialRampToValueAtTime(1180, now + 1.24);
  whistle.frequency.exponentialRampToValueAtTime(880, now + 1.42);
  whistleGain.gain.setValueAtTime(0.001, now + 0.96);
  whistleGain.gain.linearRampToValueAtTime(0.1, now + 1.01);
  whistleGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
  whistle.connect(whistleGain);
  whistleGain.connect(ctx.destination);
  whistle.start(now + 0.96);
  whistle.stop(now + 1.46);
}

export const VASOOLI_DIALOG_LINE = 'Jaldi bol! Kal subah Panvel nikalna hai!';

/** Cancel any active spoken reminder cleanly */
export function stopVasooliSound(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore synthesis errors in restricted environments
    }
  }
}

/** Play an impatient comic horn + spoken Vasooli-style reminder dialog */
export function playVasooliSound(): void {
  const ctx = getCtx();
  if (ctx) {
    const now = ctx.currentTime;
    // Quick impatient double-honk sting before the voice line
    const honks = [
      { t: 0, f: 392, dur: 0.11 },
      { t: 0.15, f: 330, dur: 0.18 },
    ];
    for (const h of honks) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(h.f, now + h.t);
      osc.frequency.exponentialRampToValueAtTime(h.f * 0.92, now + h.t + h.dur);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now + h.t);
      gain.gain.setValueAtTime(0.001, now + h.t);
      gain.gain.linearRampToValueAtTime(0.16, now + h.t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + h.t + h.dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + h.t);
      osc.stop(now + h.t + h.dur + 0.02);
    }
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(VASOOLI_DIALOG_LINE);
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
        voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
        null;
      if (preferred) {
        utterance.voice = preferred;
        utterance.lang = preferred.lang;
      } else {
        utterance.lang = 'hi-IN';
      }
      utterance.rate = 1.08;
      utterance.pitch = 0.84;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    } catch {
      // keep silent fallback if browser blocks synthesis
    }
  }
}

