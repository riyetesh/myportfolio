"use client";

// Rich synthesized Web Audio API engine for 16-bit adventure background music & studio-grade SFX.
// Zero audio asset files, zero network requests, and safe under browser autoplay policies.

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let sfxBus: GainNode | null = null;
let musicBus: GainNode | null = null;
let echoSend: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;

let soundEnabled = true;
let musicEnabled = true;
let musicTimer: number | null = null;
let musicStep = 0;
let musicBiome: "NEPAL" | "INDIA" | "FLIGHT" | "FINLAND" = "NEPAL";

export function isSoundEnabled() {
  return soundEnabled;
}

export function isMusicEnabled() {
  return musicEnabled;
}

export function setSoundEnabled(next: boolean) {
  soundEnabled = next;
  if (!next) {
    stopBgMusic();
  }
}

export function setMusicEnabled(next: boolean) {
  musicEnabled = next;
  if (!next) {
    stopBgMusic();
  } else if (soundEnabled) {
    startBgMusic();
  }
}

export function setMusicBiome(biome: string) {
  if (biome.includes("FINLAND")) {
    musicBiome = "FINLAND";
  } else if (biome === "FLIGHT") {
    musicBiome = "FLIGHT";
  } else if (biome.includes("INDIA")) {
    musicBiome = "INDIA";
  } else {
    musicBiome = "NEPAL";
  }
}

function ensureAudio(): {
  audio: AudioContext;
  sfx: GainNode;
  music: GainNode;
  echo: GainNode;
} | null {
  if (typeof window === "undefined" || !soundEnabled) return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  if (!ctx) {
    ctx = new Ctor();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(ctx.destination);

    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.9;
    sfxBus.connect(masterGain);

    musicBus = ctx.createGain();
    musicBus.gain.value = 0.38;
    musicBus.connect(masterGain);

    // Subtle warm slapback echo bus for melodic shimmer
    const delay = ctx.createDelay(0.5);
    delay.delayTime.value = 0.145;
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = "lowpass";
    echoFilter.frequency.value = 2400;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.22;
    echoSend = ctx.createGain();
    echoSend.gain.value = 0.26;

    echoSend.connect(delay);
    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(masterGain);

    // Reusable 1.2s white noise buffer for jet whooshes, train chugs, applause & hats
    const len = Math.floor(ctx.sampleRate * 1.2);
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }

  if (!sfxBus || !musicBus || !echoSend) return null;
  return { audio: ctx, sfx: sfxBus, music: musicBus, echo: echoSend };
}

function playTone(
  freqStart: number,
  freqEnd: number,
  duration: number,
  type: OscillatorType = "triangle",
  gainPeak = 0.06,
  delay = 0,
  opts?: {
    bus?: "sfx" | "music";
    useEcho?: boolean;
    attack?: number;
    cutoff?: number;
  },
) {
  const nodes = ensureAudio();
  if (!nodes) return;
  const { audio, sfx, music, echo } = nodes;
  const now = audio.currentTime + delay;
  const attack = opts?.attack ?? 0.01;

  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(28, freqStart), now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(28, freqEnd), now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  let tail: AudioNode = osc;
  if (opts?.cutoff) {
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(opts.cutoff, now);
    osc.connect(filter);
    tail = filter;
  }

  tail.connect(gain);
  const dest = opts?.bus === "music" ? music : sfx;
  gain.connect(dest);
  if (opts?.useEcho) {
    gain.connect(echo);
  }

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

function playNoiseBurst(
  duration: number,
  filterType: BiquadFilterType,
  freqStart: number,
  freqEnd: number,
  gainPeak: number,
  delay = 0,
  bus: "sfx" | "music" = "sfx",
) {
  const nodes = ensureAudio();
  if (!nodes || !noiseBuffer) return;
  const { audio, sfx, music } = nodes;
  const now = audio.currentTime + delay;

  const src = audio.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;

  const filter = audio.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    filter.frequency.exponentialRampToValueAtTime(Math.max(60, freqEnd), now + duration);
  }
  filter.Q.value = filterType === "bandpass" ? 2.2 : 0.9;

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.03, duration * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(bus === "music" ? music : sfx);

  src.start(now);
  src.stop(now + duration + 0.02);
}

// ─── PROCEDURAL 16-BIT ADVENTURE BACKGROUND MUSIC ───
// Upbeat C-major / A-minor bright explorer groove at ~122 BPM (16th step = ~123ms)
const LEAD_MELODY: (number | null)[] = [
  523.25, null, 659.25, null, 783.99, null, 659.25, 783.99,
  880.0, null, 783.99, 659.25, 587.33, null, null, null,
  440.0, null, 523.25, null, 659.25, null, 587.33, 523.25,
  493.88, null, 587.33, 659.25, 523.25, null, null, null,
];

const BASS_LINE: (number | null)[] = [
  130.81, null, 196.0, null, 130.81, null, 196.0, null,
  174.61, null, 220.0, null, 196.0, null, 146.83, null,
  110.0, null, 164.81, null, 110.0, null, 164.81, null,
  196.0, null, 146.83, null, 130.81, null, 196.0, null,
];

const ARP_CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 523.25],
  [349.23, 440.0, 523.25, 659.25],
  [220.0, 261.63, 329.63, 440.0],
  [196.0, 246.94, 293.66, 392.0],
];

function scheduleMusicStep() {
  if (!soundEnabled || !musicEnabled) {
    stopBgMusic();
    return;
  }
  const nodes = ensureAudio();
  if (!nodes) return;

  const step = musicStep % 32;
  const bar = Math.floor(step / 8);

  // Subtle biome color shift: crisp crystalline octave shimmer in Finland, warm adventure in Nepal/India
  const leadMult = musicBiome === "FINLAND" ? 2 : musicBiome === "FLIGHT" ? 1.5 : 1;
  const leadWave: OscillatorType =
    musicBiome === "FINLAND" ? "sine" : musicBiome === "INDIA" ? "triangle" : "triangle";

  const leadFreq = LEAD_MELODY[step];
  if (leadFreq) {
    playTone(
      leadFreq * (leadMult === 1.5 ? 1 : leadMult),
      leadFreq * (leadMult === 1.5 ? 1 : leadMult),
      0.22,
      leadWave,
      musicBiome === "FINLAND" ? 0.048 : 0.058,
      0,
      { bus: "music", useEcho: true, attack: 0.012, cutoff: 3400 },
    );
  }

  const bassFreq = BASS_LINE[step];
  if (bassFreq) {
    playTone(bassFreq, bassFreq * 0.99, 0.16, "triangle", 0.075, 0, {
      bus: "music",
      attack: 0.008,
      cutoff: 900,
    });
  }

  // Gentle 16th shimmer arpeggio
  const chord = ARP_CHORDS[bar];
  const arpNote = chord[step % chord.length];
  if (step % 2 === 1) {
    playTone(arpNote, arpNote, 0.12, "sine", 0.024, 0, {
      bus: "music",
      useEcho: true,
      attack: 0.006,
    });
  }

  // Soft kick on beats 1 & 3, crisp light closed hat on off-beats
  if (step % 4 === 0) {
    playTone(125, 44, 0.085, "sine", 0.08, 0, { bus: "music", attack: 0.004 });
  } else if (step % 2 === 0) {
    playNoiseBurst(0.032, "highpass", 6500, 8200, 0.018, 0, "music");
  }

  musicStep = (musicStep + 1) % 32;
}

export function startBgMusic() {
  if (typeof window === "undefined" || !soundEnabled || !musicEnabled) return;
  ensureAudio();
  if (musicTimer !== null) return;
  scheduleMusicStep();
  musicTimer = window.setInterval(scheduleMusicStep, 125);
}

export function stopBgMusic() {
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

// ─── UPGRADED STUDIO-GRADE GAME SOUND EFFECTS ───

export function playJumpSfx() {
  // Springy retro-modern jump with crisp sub pop + bright upward sweep
  playTone(190, 660, 0.14, "triangle", 0.085, 0, { cutoff: 2800 });
  playTone(380, 920, 0.11, "sine", 0.045, 0.015, { useEcho: true });
}

export function playCoinSfx() {
  // Bright shimmering two-note B5 -> E6 chime with echo tail
  playTone(987.77, 987.77, 0.08, "triangle", 0.075, 0, { useEcho: true });
  playTone(1318.51, 1318.51, 0.28, "triangle", 0.08, 0.07, { useEcho: true });
  playTone(2637.02, 2637.02, 0.18, "sine", 0.028, 0.075);
}

export function playPipeSfx() {
  playTone(540, 160, 0.18, "triangle", 0.07, 0);
  playTone(405, 120, 0.16, "sine", 0.055, 0.08, { useEcho: true });
}

export function playFlagSfx() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, n, 0.18, "triangle", 0.065, idx * 0.075, { useEcho: true });
  });
}

export function playTapSfx() {
  playTone(520, 740, 0.045, "sine", 0.04, 0);
}

export function playStompSfx() {
  playTone(320, 95, 0.11, "triangle", 0.075, 0);
  playTone(620, 880, 0.09, "sine", 0.04, 0.045);
}

export function playAbilitySfx() {
  const notes = [587.33, 739.99, 880, 1174.66];
  notes.forEach((n, idx) => {
    playTone(n, n, 0.16, "triangle", 0.06, idx * 0.065, { useEcho: true });
    playTone(n * 0.5, n * 0.5, 0.16, "sine", 0.035, idx * 0.065);
  });
}

export function playTrainSfx() {
  // Warm dual brass express horn chord + rhythmic rail chug burst
  playTone(392.0, 386.0, 0.24, "triangle", 0.065, 0, { cutoff: 1800, useEcho: true });
  playTone(493.88, 488.0, 0.24, "triangle", 0.05, 0, { cutoff: 2000 });
  playTone(587.33, 582.0, 0.3, "triangle", 0.06, 0.16, { cutoff: 2200, useEcho: true });
  // Chug rhythm
  [0.36, 0.5, 0.64, 0.78].forEach((t, i) => {
    playNoiseBurst(0.08, "bandpass", 420 + i * 35, 220, 0.045, t);
  });
}

export function playPlaneSfx() {
  // Jet turbine spool + soaring wind whoosh + altitude sparkle chime
  playNoiseBurst(0.95, "bandpass", 280, 1450, 0.055, 0);
  playTone(165, 440, 0.52, "sawtooth", 0.035, 0, { cutoff: 1200 });
  playTone(523.25, 783.99, 0.36, "sine", 0.045, 0.18, { useEcho: true });
  playTone(1046.5, 1318.51, 0.32, "triangle", 0.035, 0.32, { useEcho: true });
}

export function playVolunteerSfx() {
  playTone(587.33, 880, 0.14, "triangle", 0.06, 0, { useEcho: true });
  playTone(880, 1174.66, 0.18, "sine", 0.05, 0.08, { useEcho: true });
}

export function playHackathonSfx() {
  // Crisp futuristic synth pulse for Nokia Hackathon
  playTone(440, 660, 0.09, "square", 0.03, 0, { cutoff: 2400 });
  playTone(659.25, 880, 0.11, "triangle", 0.05, 0.07, { useEcho: true });
  playTone(1174.66, 1318.51, 0.2, "sine", 0.045, 0.14, { useEcho: true });
}

export function playFinaleSfx() {
  const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
  playTone(130.81, 130.81, 0.85, "triangle", 0.075, 0, { cutoff: 800 });
  chord.forEach((n, idx) => {
    playTone(n, n, 0.34, "triangle", 0.06, idx * 0.075, { useEcho: true });
  });
}

export function playSchoolBellSfx() {
  // Harmonic brass bell partials
  [1046.5, 1318.5, 2093.0].forEach((freq, i) => {
    playTone(freq, freq * 0.996, 0.32, "sine", 0.05 - i * 0.012, 0, { useEcho: true });
    playTone(freq, freq * 0.996, 0.42, "sine", 0.052 - i * 0.012, 0.16, { useEcho: true });
  });
}

export function playTechBeepSfx() {
  playTone(660, 880, 0.07, "triangle", 0.05, 0, { useEcho: true });
  playTone(990, 1320, 0.11, "sine", 0.045, 0.06, { useEcho: true });
}

export function playWindChimeSfx() {
  [698.46, 880, 1046.5, 1318.51].forEach((n, idx) => {
    playTone(n, n * 1.01, 0.3, "sine", 0.038, idx * 0.065, { useEcho: true });
  });
}

export function playFrostSfx() {
  [1318.51, 1661.22, 1975.53, 2637.02].forEach((n, idx) => {
    playTone(n, n, 0.22, "sine", 0.032, idx * 0.05, { useEcho: true });
  });
}

export function playFlagWaveSfx() {
  playNoiseBurst(0.14, "bandpass", 900, 1600, 0.03, 0);
  playTone(440, 554.37, 0.14, "triangle", 0.055, 0.02, { useEcho: true });
  playTone(659.25, 659.25, 0.22, "triangle", 0.055, 0.1, { useEcho: true });
}

export function playCrowdCheerSfx() {
  // Warm celebration chord + soft noise cheer swell
  playNoiseBurst(0.55, "bandpass", 850, 1400, 0.035, 0.05);
  playTone(261.63, 261.63, 0.5, "triangle", 0.055, 0, { cutoff: 1400 });
  playTone(523.25, 659.25, 0.25, "triangle", 0.055, 0.04, { useEcho: true });
  playTone(659.25, 783.99, 0.3, "triangle", 0.055, 0.12, { useEcho: true });
  playTone(783.99, 1046.5, 0.38, "sine", 0.05, 0.2, { useEcho: true });
}

export function playUpgradeFanfareSfx() {
  // Multi-layered power-up fanfare with warm root + sparkling arpeggio
  playTone(130.81, 196.0, 0.45, "triangle", 0.065, 0, { cutoff: 900 });
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  notes.forEach((n, idx) => {
    playTone(n, n, idx === notes.length - 1 ? 0.36 : 0.12, "triangle", 0.062, idx * 0.06, {
      useEcho: true,
    });
  });
  playTone(1567.98, 2093.0, 0.28, "sine", 0.036, 0.3, { useEcho: true });
}

export function playSkillOrbSfx() {
  playTone(880, 1174.66, 0.1, "sine", 0.048, 0, { useEcho: true });
  playTone(1318.51, 1760.0, 0.16, "triangle", 0.045, 0.05, { useEcho: true });
}
