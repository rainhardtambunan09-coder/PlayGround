// ============================================================
// ReFarm — Procedural audio
// Every sound in the game is synthesised live with Web Audio:
// layered, surface-aware footsteps, gentle farm ambience and a
// soft hand-plucked soundtrack. No audio files are downloaded.
// ============================================================

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

const CHORDS = [
  [48, 52, 55, 60, 64, 67], // Cmaj7
  [45, 48, 52, 57, 60, 64], // Am7
  [41, 48, 53, 57, 60, 64], // Fmaj7
  [43, 47, 50, 55, 59, 62], // G6
];
const PICK_PATTERN = [1, 3, 2, 4, 3, 2, 5, 4];
const MELODY_NOTES = [72, 74, 76, 79, 81, 84, 86];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.started = false;
    this.enabled = true;
    this.musicEnabled = true;
    this.master = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.ambientBus = null;
    this.noiseBuffer = null;
    this.brownBuffer = null;
    this.pluckCache = new Map();
    this.musicTimer = null;
    this.nextNoteTime = 0;
    this.beat = 0;
    this.windGain = null;
    this.pondGain = null;
    this.rainGain = null;
    this.rainWashGain = null;
    this.pondSearch = 0;
    this.ambientState = {
      hour: 9, pondDist: 30,
      weather: { rain: 0, wind: 0.8, cloud: 0.34, cover: 0, mist: 0, storm: 0 },
    };
    this.birdTimer = 3;
    this.cricketTimer = 1;
    this.frogTimer = 4;
    this.stepSide = 1;
  }

  async start() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
    } catch (err) {
      console.warn('ReFarm: Web Audio unavailable', err);
      return;
    }
    const ctx = this.ctx;
    this.started = true;

    // Master chain: gentle glue compression keeps sounds cozy, never harsh.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 24;
    comp.ratio.value = 3;
    comp.attack.value = 0.004;
    comp.release.value = 0.25;
    this.master = ctx.createGain();
    this.master.gain.value = this.enabled ? 0.86 : 0.0001;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.95;
    this.sfxBus.connect(this.master);

    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicEnabled ? 0.4 : 0.0001;
    const musicWarmth = ctx.createBiquadFilter();
    musicWarmth.type = 'lowpass';
    musicWarmth.frequency.value = 3400;
    musicWarmth.Q.value = 0.4;
    this.musicBus.connect(musicWarmth);
    musicWarmth.connect(this.master);

    this.ambientBus = ctx.createGain();
    this.ambientBus.gain.value = 0.7;
    this.ambientBus.connect(this.master);

    this.noiseBuffer = this.makeNoise(2.2, 'white');
    this.brownBuffer = this.makeNoise(3.5, 'brown');
    this.buildAmbience();
    this.nextNoteTime = ctx.currentTime + 0.35;
    this.musicTimer = setInterval(() => this.scheduleMusic(), 90);
    if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended' && this.enabled) this.ctx.resume().catch(() => {});
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (!this.master) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(this.enabled ? 0.86 : 0.0001, t, 0.04);
    if (this.enabled) this.resume();
  }

  setMusicEnabled(on) {
    this.musicEnabled = !!on;
    if (!this.musicBus) return;
    const t = this.ctx.currentTime;
    this.musicBus.gain.cancelScheduledValues(t);
    this.musicBus.gain.setTargetAtTime(this.musicEnabled ? 0.4 : 0.0001, t, 0.12);
    if (this.musicEnabled && this.nextNoteTime < t) this.nextNoteTime = t + 0.2;
  }

  // ------------------------------------------------------------
  // Buffers & primitives
  // ------------------------------------------------------------
  makeNoise(seconds, kind = 'white') {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    if (kind === 'brown') {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        data[i] = last * 3.2;
      }
    } else {
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  panner(pan = 0) {
    const ctx = this.ctx;
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -1, 1);
      return p;
    }
    return ctx.createGain();
  }

  tone({ type = 'sine', f0 = 440, f1 = null, dur = 0.2, gain = 0.1, attack = 0.005, pan = 0, when = 0, bus = null, curve = 'exp' }) {
    if (!this.started) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f0), t);
    if (f1 !== null) {
      if (curve === 'exp') osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      else osc.frequency.linearRampToValueAtTime(Math.max(20, f1), t + dur);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + Math.max(0.002, attack));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this.panner(pan);
    osc.connect(g);
    g.connect(p);
    p.connect(bus || this.sfxBus);
    osc.start(t);
    osc.stop(t + dur + 0.03);
    osc.onended = () => { try { osc.disconnect(); g.disconnect(); p.disconnect(); } catch (e) {} };
  }

  noise({ dur = 0.15, gain = 0.1, attack = 0.005, type = 'bandpass', freq = 900, q = 0.9, freqEnd = null, pan = 0, when = 0, offset = null, rate = 1, bus = null, buffer = null }) {
    if (!this.started) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    const buf = buffer || this.noiseBuffer;
    src.buffer = buf;
    src.playbackRate.value = rate;
    const startOffset = offset !== null ? offset : Math.random() * Math.max(0.01, buf.duration - dur * rate - 0.05);
    const filt = ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.setValueAtTime(freq, t);
    if (freqEnd !== null) filt.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t + dur);
    filt.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0003, gain), t + Math.max(0.002, attack));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this.panner(pan);
    src.connect(filt);
    filt.connect(g);
    g.connect(p);
    p.connect(bus || this.sfxBus);
    src.start(t, startOffset, dur * rate + 0.08);
    src.stop(t + dur + 0.05);
    src.onended = () => { try { src.disconnect(); filt.disconnect(); g.disconnect(); p.disconnect(); } catch (e) {} };
  }

  // ------------------------------------------------------------
  // Footsteps — the heart of feeling grounded in the world.
  // Each surface layers a soft body thump, filtered noise "scuff"
  // and tiny granular details, with natural random variation.
  // ------------------------------------------------------------
  footstep(surface = 'grass', running = false) {
    if (!this.started || !this.enabled) return;
    const speed = running ? 1 : 0;
    const v = rand(0.88, 1.12) * (running ? 1.22 : 0.92);
    this.stepSide *= -1;
    const pan = this.stepSide * 0.18;
    const when = 0.004;
    const p = pan;

    // shared soft body weight
    const thumpGain = { grass: 0.11, dirt: 0.17, soil: 0.16, gravel: 0.1, wood: 0.15, stone: 0.1, sand: 0.1 }[surface] ?? 0.12;
    this.tone({ type: 'sine', f0: rand(74, 92) + speed * 6, f1: rand(38, 48), dur: 0.12, gain: thumpGain * v, attack: 0.006, pan: p * 0.4, when });

    switch (surface) {
      case 'grass': {
        // soft, feathery compression of lawn + slight high rustle
        this.noise({ dur: 0.2, gain: 0.1 * v, attack: 0.012, type: 'bandpass', freq: rand(950, 1350), freqEnd: rand(600, 850), q: 0.55, pan: p, when });
        this.noise({ dur: 0.12, gain: 0.038 * v, attack: 0.008, type: 'highpass', freq: rand(2800, 3800), q: 0.4, pan: p * 0.8, when: when + 0.012 });
        if (running) this.noise({ dur: 0.1, gain: 0.05 * v, attack: 0.01, type: 'bandpass', freq: rand(1700, 2300), q: 0.7, pan: -p * 0.5, when: when + 0.045 });
        break;
      }
      case 'dirt':
      case 'soil': {
        // dry earth path / tilled field: low crumble with gritty grains
        const lo = surface === 'soil' ? 520 : 760;
        this.noise({ dur: surface === 'soil' ? 0.2 : 0.17, gain: 0.135 * v, attack: 0.006, type: 'lowpass', freq: rand(lo, lo + 230), freqEnd: lo * 0.55, q: 1.1, pan: p, when });
        this.noise({ dur: 0.09, gain: 0.062 * v, attack: 0.004, type: 'bandpass', freq: rand(1900, 2600), freqEnd: rand(1100, 1500), q: 0.9, pan: p * 0.7, when: when + 0.008 });
        for (let i = 0; i < (running ? 3 : 2); i++) {
          this.noise({ dur: rand(0.022, 0.04), gain: rand(0.028, 0.052) * v, attack: 0.002, type: 'bandpass', freq: rand(2400, 4600), q: 1.6, pan: rand(-0.35, 0.35), when: when + rand(0.025, 0.085) });
        }
        if (surface === 'soil') this.noise({ dur: 0.16, gain: 0.035 * v, attack: 0.03, type: 'bandpass', freq: 320, q: 0.8, pan: p, when: when + 0.03 });
        break;
      }
      case 'gravel': {
        this.noise({ dur: 0.09, gain: 0.08 * v, attack: 0.005, type: 'bandpass', freq: rand(1000, 1400), freqEnd: 550, q: 0.7, pan: p, when });
        const clicks = running ? 4 : 3;
        for (let i = 0; i < clicks; i++) {
          this.noise({ dur: rand(0.018, 0.035), gain: rand(0.04, 0.075) * v, attack: 0.0015, type: 'bandpass', freq: rand(2200, 4400), q: 2.4, pan: rand(-0.4, 0.4), when: when + rand(0, 0.075) });
        }
        break;
      }
      case 'wood': {
        // hollow porch boards: woody knock + small creak
        this.tone({ type: 'triangle', f0: rand(150, 185), f1: rand(112, 130), dur: 0.1, gain: 0.12 * v, attack: 0.004, pan: p * 0.5, when });
        this.tone({ type: 'sine', f0: rand(320, 390), f1: 300, dur: 0.07, gain: 0.035 * v, attack: 0.003, pan: p * 0.5, when });
        this.noise({ dur: 0.055, gain: 0.085 * v, attack: 0.002, type: 'bandpass', freq: rand(620, 900), q: 1.4, pan: p, when });
        this.noise({ dur: 0.14, gain: 0.022 * v, attack: 0.02, type: 'bandpass', freq: rand(1300, 1900), q: 1.2, pan: -p * 0.4, when: when + 0.02 });
        break;
      }
      case 'stone': {
        this.noise({ dur: 0.045, gain: 0.09 * v, attack: 0.002, type: 'bandpass', freq: rand(1500, 2300), q: 1.8, pan: p, when });
        this.noise({ dur: 0.11, gain: 0.05 * v, attack: 0.004, type: 'lowpass', freq: 700, q: 0.8, pan: p * 0.5, when });
        break;
      }
      default: {
        this.noise({ dur: 0.16, gain: 0.1 * v, attack: 0.01, type: 'bandpass', freq: rand(700, 1000), q: 0.6, pan: p, when });
      }
    }
  }

  // ------------------------------------------------------------
  // Tool & interaction one-shots
  // ------------------------------------------------------------
  hoe() {
    if (!this.started || !this.enabled) return;
    this.tone({ type: 'sine', f0: 96, f1: 42, dur: 0.17, gain: 0.3, attack: 0.004 });
    this.noise({ dur: 0.15, gain: 0.21, attack: 0.004, type: 'lowpass', freq: 1100, freqEnd: 380, q: 0.9, when: 0.008 });
    this.noise({ dur: 0.075, gain: 0.09, attack: 0.004, type: 'bandpass', freq: 2500, freqEnd: 1200, q: 0.8, when: 0.02 });
    for (let i = 0; i < 3; i++) this.noise({ dur: rand(0.025, 0.045), gain: rand(0.035, 0.065), attack: 0.002, type: 'bandpass', freq: rand(1800, 3800), q: 1.8, pan: rand(-0.3, 0.3), when: rand(0.07, 0.17) });
    this.tone({ type: 'triangle', f0: 520, f1: 300, dur: 0.06, gain: 0.03, when: 0.005, pan: -0.15 });
  }

  plant() {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.12, gain: 0.075, attack: 0.01, type: 'bandpass', freq: 700, freqEnd: 1500, q: 0.8 });
    this.tone({ type: 'sine', f0: 330, f1: 560, dur: 0.1, gain: 0.075, attack: 0.006, when: 0.045 });
    this.tone({ type: 'sine', f0: 720, f1: 900, dur: 0.07, gain: 0.028, attack: 0.005, when: 0.08 });
  }

  water() {
    if (!this.started || !this.enabled) return;
    // pouring stream: swelling band of filtered noise
    this.noise({ dur: 0.62, gain: 0.145, attack: 0.07, type: 'bandpass', freq: 1450, freqEnd: 900, q: 0.75 });
    this.noise({ dur: 0.58, gain: 0.06, attack: 0.08, type: 'highpass', freq: 3600, q: 0.5, when: 0.02 });
    for (let i = 0; i < 7; i++) {
      const when = rand(0.06, 0.58);
      this.tone({ type: 'sine', f0: rand(600, 1000), f1: rand(1200, 1900), dur: rand(0.035, 0.07), gain: rand(0.022, 0.05), attack: 0.005, when, pan: rand(-0.35, 0.35) });
    }
  }

  refill() {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.55, gain: 0.12, attack: 0.08, type: 'bandpass', freq: 520, freqEnd: 820, q: 1.2 });
    for (let i = 0; i < 6; i++) {
      this.tone({ type: 'sine', f0: rand(280, 420), f1: rand(620, 900), dur: rand(0.06, 0.12), gain: rand(0.035, 0.065), attack: 0.01, when: rand(0.05, 0.5), pan: rand(-0.25, 0.25) });
    }
  }

  // ------------------------------------------------------------
  // Fishing
  // ------------------------------------------------------------
  fishingCast() {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.34, gain: 0.09, attack: 0.03, type: 'bandpass', freq: 480, freqEnd: 2200, q: 1.1 });
    this.tone({ type: 'sine', f0: 520, f1: 900, dur: 0.12, gain: 0.025, attack: 0.01, pan: 0.2 });
  }

  splash(size = 1) {
    if (!this.started || !this.enabled) return;
    const s = clamp(size, 0.4, 2.2);
    this.noise({ dur: 0.34 * s, gain: 0.14 * s, attack: 0.006, type: 'bandpass', freq: 1500, freqEnd: 420, q: 0.7 });
    this.noise({ dur: 0.22 * s, gain: 0.06 * s, attack: 0.015, type: 'highpass', freq: 2800, q: 0.5, when: 0.025 });
    this.tone({ type: 'sine', f0: 330, f1: 110, dur: 0.2 * s, gain: 0.12 * s, attack: 0.004 });
    for (let i = 0; i < 4; i++) {
      this.tone({ type: 'sine', f0: rand(500, 900), f1: rand(1100, 1600), dur: rand(0.03, 0.065), gain: rand(0.02, 0.045), attack: 0.004, when: rand(0.03, 0.3 * s), pan: rand(-0.35, 0.35) });
    }
  }

  // Soft wet paddling sounds while swimming in Willow Pond: a scooping slosh,
  // a paddle-catch slap, fizzy spray and little droplets/plips.
  swim(strength = 1, idle = false) {
    if (!this.started || !this.enabled) return;
    const s = clamp(strength, 0.35, 1.6);
    const quiet = idle ? 0.55 : 1;
    this.noise({ dur: 0.54 * s, gain: 0.105 * s * quiet, attack: 0.045, type: 'bandpass', freq: rand(440, 640), freqEnd: rand(180, 280), q: 0.85, pan: rand(-0.22, 0.22) });
    this.noise({ dur: 0.26 * s, gain: 0.085 * s * quiet, attack: 0.012, type: 'bandpass', freq: rand(1000, 1500), freqEnd: rand(420, 620), q: 0.7, when: 0.025, pan: rand(-0.28, 0.28) });
    this.noise({ dur: 0.19 * s, gain: 0.04 * s * quiet, attack: 0.02, type: 'highpass', freq: rand(2400, 3400), q: 0.55, when: 0.055, pan: rand(-0.2, 0.2) });
    const drops = idle ? 2 : 5;
    for (let i = 0; i < drops; i++) {
      this.tone({ type: 'sine', f0: rand(420, 760), f1: rand(860, 1500), dur: rand(0.035, 0.07), gain: rand(0.028, 0.05) * s * quiet, attack: 0.004, when: rand(0.04, 0.43), pan: rand(-0.45, 0.45) });
    }
    for (let i = 0; i < (idle ? 1 : 3); i++) {
      this.tone({ type: 'sine', f0: rand(190, 300), f1: rand(380, 620), dur: rand(0.07, 0.11), gain: rand(0.022, 0.038) * s * quiet, attack: 0.01, when: rand(0.07, 0.34), pan: rand(-0.3, 0.3) });
    }
  }

  // Plunging under the surface — a muffled rush followed by rising bubbles.
  dive(strength = 1) {
    if (!this.started || !this.enabled) return;
    const s = clamp(strength, 0.5, 1.5);
    this.noise({ dur: 0.55 * s, gain: 0.13 * s, attack: 0.03, type: 'lowpass', freq: rand(900, 1200), freqEnd: 160, q: 0.8 });
    this.noise({ dur: 0.34 * s, gain: 0.075 * s, attack: 0.012, type: 'bandpass', freq: rand(1500, 2100), freqEnd: 500, q: 0.75 });
    for (let i = 0; i < 7; i++) {
      this.tone({ type: 'sine', f0: rand(160, 280), f1: rand(420, 720), dur: rand(0.07, 0.13), gain: rand(0.03, 0.055) * s, attack: 0.01, when: rand(0.08, 0.52), pan: rand(-0.35, 0.35) });
    }
  }

  // Soft underwater bubble chatter while holding your breath below the pond.
  bubbles(level = 0.7) {
    if (!this.started || !this.enabled) return;
    const l = clamp(level, 0.2, 1.2);
    const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      this.tone({ type: 'sine', f0: rand(180, 340), f1: rand(460, 860), dur: rand(0.06, 0.12), gain: rand(0.022, 0.042) * l, attack: 0.008, when: rand(0, 0.3), pan: rand(-0.4, 0.4) });
    }
    this.noise({ dur: 0.45, gain: 0.028 * l, attack: 0.08, type: 'lowpass', freq: rand(360, 520), freqEnd: 220, q: 0.8 });
  }

  fishBite() {
    if (!this.started || !this.enabled) return;
    this.splash(0.55);
    this.tone({ type: 'triangle', f0: 880, f1: 1320, dur: 0.1, gain: 0.085, attack: 0.004, when: 0.02, pan: 0.15 });
    this.tone({ type: 'triangle', f0: 1175, f1: 1568, dur: 0.12, gain: 0.07, attack: 0.004, when: 0.13, pan: 0.15 });
  }

  fishCatch(rarity = 'Common') {
    if (!this.started || !this.enabled) return;
    this.splash(1.25);
    const rare = rarity === 'Rare' || rarity === 'Legendary';
    const notes = rarity === 'Legendary' ? [60, 64, 67, 72, 76, 79, 84] : rare ? [64, 67, 72, 76, 79] : [67, 72, 76];
    notes.forEach((n, i) => {
      const f = midiToFreq(n);
      const when = 0.12 + i * 0.085;
      this.tone({ type: 'triangle', f0: f, dur: 0.55, gain: rare ? 0.095 : 0.08, attack: 0.006, when, pan: (i % 2 ? 0.18 : -0.18) });
      this.tone({ type: 'sine', f0: f * 2, dur: 0.36, gain: rare ? 0.035 : 0.024, attack: 0.005, when, pan: (i % 2 ? 0.18 : -0.18) });
    });
  }

  fishMiss() {
    if (!this.started || !this.enabled) return;
    this.tone({ type: 'sine', f0: 330, f1: 196, dur: 0.22, gain: 0.065, attack: 0.01 });
    this.noise({ dur: 0.2, gain: 0.04, attack: 0.02, type: 'bandpass', freq: 700, freqEnd: 380, q: 0.8 });
  }

  // ------------------------------------------------------------
  // Cottage interior one-shots
  // ------------------------------------------------------------
  door() {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.28, gain: 0.09, attack: 0.03, type: 'bandpass', freq: 340, freqEnd: 210, q: 2.2 });
    this.tone({ type: 'triangle', f0: 150, f1: 96, dur: 0.24, gain: 0.075, attack: 0.02 });
    this.tone({ type: 'sine', f0: 640, f1: 430, dur: 0.08, gain: 0.03, attack: 0.01, when: 0.24 });
  }

  radio(on = true) {
    if (!this.started || !this.enabled) return;
    this.tone({ type: 'triangle', f0: 520, f1: 360, dur: 0.05, gain: 0.055, attack: 0.003 });
    if (on) {
      this.noise({ dur: 0.18, gain: 0.035, attack: 0.02, type: 'bandpass', freq: 2100, q: 0.9, when: 0.04 });
      [67, 72, 76, 79].forEach((n, i) => {
        this.tone({ type: 'sine', f0: midiToFreq(n), dur: 0.46, gain: 0.05, attack: 0.02, when: 0.12 + i * 0.11, pan: -0.15 + i * 0.1 });
      });
    }
  }

  hearth() {
    if (!this.started || !this.enabled) return;
    for (let i = 0; i < 5; i++) {
      this.noise({ dur: rand(0.03, 0.07), gain: rand(0.035, 0.07), attack: 0.003, type: 'bandpass', freq: rand(900, 2800), q: 1.6, when: rand(0, 0.35), pan: rand(-0.3, 0.3) });
    }
    this.tone({ type: 'sine', f0: 180, f1: 110, dur: 0.34, gain: 0.04, attack: 0.08, when: 0.04 });
  }

  tea() {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.42, gain: 0.075, attack: 0.06, type: 'bandpass', freq: 620, freqEnd: 980, q: 1.4 });
    this.tone({ type: 'sine', f0: 660, f1: 560, dur: 0.32, gain: 0.045, attack: 0.03, when: 0.18 });
    this.tone({ type: 'sine', f0: 990, dur: 0.36, gain: 0.03, attack: 0.02, when: 0.28 });
  }

  harvest(kind = 'wheat') {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.18, gain: 0.115, attack: 0.015, type: 'bandpass', freq: 1500, freqEnd: 900, q: 0.7 });
    this.noise({ dur: 0.11, gain: 0.05, attack: 0.01, type: 'highpass', freq: 3200, q: 0.5, when: 0.03 });
    const notes = kind === 'pumpkin' ? [67, 71, 74, 79] : kind === 'carrot' ? [72, 76, 79] : [69, 72, 76];
    notes.forEach((n, i) => {
      const f = midiToFreq(n);
      const when = 0.08 + i * 0.075;
      this.tone({ type: 'sine', f0: f, dur: 0.42, gain: 0.11, attack: 0.006, when, pan: (i - 1) * 0.22 });
      this.tone({ type: 'triangle', f0: f * 2, dur: 0.22, gain: 0.035, attack: 0.004, when, pan: (i - 1) * 0.22 });
    });
  }

  coins(count = 1) {
    if (!this.started || !this.enabled) return;
    const n = Math.min(8, Math.max(1, count));
    for (let i = 0; i < n; i++) {
      const when = i * 0.055 + rand(0, 0.012);
      const base = i % 2 === 0 ? 1318.5 : 1568;
      this.tone({ type: 'triangle', f0: base, f1: base * 1.003, dur: 0.2, gain: 0.075, attack: 0.003, when, pan: rand(-0.35, 0.35) });
      this.tone({ type: 'sine', f0: base * 1.5, dur: 0.12, gain: 0.03, attack: 0.002, when, pan: rand(-0.3, 0.3) });
    }
  }

  purchase() {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.13, gain: 0.055, attack: 0.02, type: 'bandpass', freq: 1300, q: 0.8 });
    this.tone({ type: 'sine', f0: 784, dur: 0.22, gain: 0.085, attack: 0.005, when: 0.02 });
    this.tone({ type: 'sine', f0: 1046.5, dur: 0.3, gain: 0.075, attack: 0.005, when: 0.1 });
  }

  uiClick() {
    if (!this.started || !this.enabled) return;
    this.tone({ type: 'sine', f0: 660, f1: 780, dur: 0.055, gain: 0.055, attack: 0.003 });
  }

  uiOpen() {
    if (!this.started || !this.enabled) return;
    this.tone({ type: 'sine', f0: 420, f1: 640, dur: 0.14, gain: 0.055, attack: 0.01 });
    this.tone({ type: 'sine', f0: 640, f1: 840, dur: 0.16, gain: 0.04, attack: 0.01, when: 0.07 });
  }

  nope() {
    if (!this.started || !this.enabled) return;
    this.tone({ type: 'triangle', f0: 220, f1: 170, dur: 0.14, gain: 0.07, attack: 0.008 });
  }

  step() {
    if (!this.started || !this.enabled) return;
    this.noise({ dur: 0.07, gain: 0.06, attack: 0.004, type: 'bandpass', freq: 500, freqEnd: 340, q: 0.8 });
    this.tone({ type: 'sine', f0: 120, f1: 70, dur: 0.08, gain: 0.055, attack: 0.004 });
  }

  questDone() {
    if (!this.started || !this.enabled) return;
    [72, 76, 79].forEach((n, i) => {
      this.tone({ type: 'sine', f0: midiToFreq(n), dur: 0.5, gain: 0.09, attack: 0.006, when: i * 0.1 });
      this.tone({ type: 'triangle', f0: midiToFreq(n + 12), dur: 0.3, gain: 0.025, attack: 0.004, when: i * 0.1 });
    });
  }

  levelUp() {
    if (!this.started || !this.enabled) return;
    [60, 64, 67, 72, 76].forEach((n, i) => {
      const f = midiToFreq(n);
      const when = i * 0.11;
      this.tone({ type: 'triangle', f0: f, dur: 0.7, gain: 0.1, attack: 0.008, when, pan: (i - 2) * 0.16 });
      this.tone({ type: 'sine', f0: f * 2, dur: 0.5, gain: 0.04, attack: 0.006, when, pan: (i - 2) * 0.16 });
    });
  }

  // ------------------------------------------------------------
  // Ambience beds
  // ------------------------------------------------------------
  buildAmbience() {
    const ctx = this.ctx;
    // Breeze through leaves — slowly breathing brown noise.
    const wind = ctx.createBufferSource();
    wind.buffer = this.brownBuffer;
    wind.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 0.5;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.11;
    wind.connect(windFilter);
    windFilter.connect(this.windGain);
    this.windGain.connect(this.ambientBus);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.045;
    lfo.connect(lfoGain);
    lfoGain.connect(this.windGain.gain);
    lfo.start();
    wind.start();

    // Leafy hiss layer
    const leaves = ctx.createBufferSource();
    leaves.buffer = this.noiseBuffer;
    leaves.loop = true;
    const leafFilter = ctx.createBiquadFilter();
    leafFilter.type = 'bandpass';
    leafFilter.frequency.value = 1600;
    leafFilter.Q.value = 0.55;
    const leafGain = ctx.createGain();
    leafGain.gain.value = 0.014;
    leaves.connect(leafFilter);
    leafFilter.connect(leafGain);
    leafGain.connect(this.ambientBus);
    const lfo2 = ctx.createOscillator();
    lfo2.frequency.value = 0.13;
    const lfo2Gain = ctx.createGain();
    lfo2Gain.gain.value = 0.009;
    lfo2.connect(lfo2Gain);
    lfo2Gain.connect(leafGain.gain);
    lfo2.start();
    leaves.start();

    // Pond lapping — gain follows distance to water.
    const pond = ctx.createBufferSource();
    pond.buffer = this.noiseBuffer;
    pond.loop = true;
    const pondFilter = ctx.createBiquadFilter();
    pondFilter.type = 'lowpass';
    pondFilter.frequency.value = 620;
    pondFilter.Q.value = 0.7;
    this.pondGain = ctx.createGain();
    this.pondGain.gain.value = 0.0;
    pond.connect(pondFilter);
    pondFilter.connect(this.pondGain);
    this.pondGain.connect(this.ambientBus);
    const lfo3 = ctx.createOscillator();
    lfo3.frequency.value = 0.24;
    const lfo3Gain = ctx.createGain();
    lfo3Gain.gain.value = 0.03;
    lfo3.connect(lfo3Gain);
    lfo3Gain.connect(this.pondGain.gain);
    lfo3.start();
    pond.start();

    // Rain — a bright hiss for falling drops and a soft brown wash for the
    // distant roar on the roof and fields. Both stay silent in fair weather.
    const rain = ctx.createBufferSource();
    rain.buffer = this.noiseBuffer;
    rain.loop = true;
    const rainHP = ctx.createBiquadFilter();
    rainHP.type = 'highpass';
    rainHP.frequency.value = 950;
    rainHP.Q.value = 0.4;
    const rainLP = ctx.createBiquadFilter();
    rainLP.type = 'lowpass';
    rainLP.frequency.value = 5600;
    this.rainGain = ctx.createGain();
    this.rainGain.gain.value = 0.0;
    rain.connect(rainHP);
    rainHP.connect(rainLP);
    rainLP.connect(this.rainGain);
    this.rainGain.connect(this.ambientBus);
    const lfo4 = ctx.createOscillator();
    lfo4.frequency.value = 0.31;
    const lfo4Gain = ctx.createGain();
    lfo4Gain.gain.value = 0.03;
    lfo4.connect(lfo4Gain);
    lfo4Gain.connect(this.rainGain.gain);
    lfo4.start();
    rain.start();

    const wash = ctx.createBufferSource();
    wash.buffer = this.brownBuffer;
    wash.loop = true;
    const washLP = ctx.createBiquadFilter();
    washLP.type = 'lowpass';
    washLP.frequency.value = 460;
    washLP.Q.value = 0.5;
    this.rainWashGain = ctx.createGain();
    this.rainWashGain.gain.value = 0.0;
    wash.connect(washLP);
    washLP.connect(this.rainWashGain);
    this.rainWashGain.connect(this.ambientBus);
    wash.start();
  }

  // Distant rolling thunder, optionally delayed after the lightning flash.
  thunder(delay = 0, power = 1) {
    if (!this.started || !this.enabled) return;
    const p = clamp(power, 0.4, 1.5);
    const when = clamp(delay, 0, 4);
    const pan = rand(-0.35, 0.35);
    this.noise({ dur: 2.3 + p * 0.9, gain: 0.34 * p, attack: 0.09, type: 'lowpass', freq: 230, freqEnd: 52, q: 0.8, pan, when, buffer: this.brownBuffer });
    this.noise({ dur: 0.5, gain: 0.14 * p, attack: 0.015, type: 'bandpass', freq: 560, freqEnd: 130, q: 0.7, pan: -pan, when: when + 0.02 });
    this.tone({ type: 'sine', f0: 64, f1: 29, dur: 1.25, gain: 0.18 * p, attack: 0.06, pan, when: when + 0.05 });
  }

  chirpBurst() {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + 0.05;
    const notes = 2 + Math.floor(Math.random() * 4);
    const base = rand(2100, 3400);
    const pan = rand(-0.75, 0.75);
    const p = this.panner(pan);
    p.connect(this.ambientBus);
    for (let i = 0; i < notes; i++) {
      const t = t0 + i * rand(0.085, 0.14);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      const f = base * rand(0.9, 1.25);
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * rand(1.18, 1.55), t + 0.035);
      osc.frequency.exponentialRampToValueAtTime(f * rand(0.9, 1.05), t + 0.08);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(rand(0.016, 0.036), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.07, 0.11));
      osc.connect(g);
      g.connect(p);
      osc.start(t);
      osc.stop(t + 0.14);
    }
    setTimeout(() => { try { p.disconnect(); } catch (e) {} }, 1400);
  }

  cricketBurst() {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + 0.03;
    const pan = rand(-0.15, 0.15) + (Math.random() < 0.4 ? rand(-0.5, 0.5) : 0);
    const p = this.panner(pan);
    p.connect(this.ambientBus);
    const f = rand(4050, 4550);
    const pulses = 4 + Math.floor(Math.random() * 4);
    for (let i = 0; i < pulses; i++) {
      const t = t0 + i * 0.052;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.018, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.036);
      osc.connect(g);
      g.connect(p);
      osc.start(t);
      osc.stop(t + 0.06);
    }
    setTimeout(() => { try { p.disconnect(); } catch (e) {} }, 900);
  }

  frogCall() {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const pan = rand(0.15, 0.65);
    const p = this.panner(pan);
    p.connect(this.ambientBus);
    const t = ctx.currentTime + 0.04;
    for (let i = 0; i < 2; i++) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      const tt = t + i * 0.24;
      osc.frequency.setValueAtTime(rand(105, 130), tt);
      osc.frequency.linearRampToValueAtTime(rand(150, 178), tt + 0.1);
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 520;
      filt.Q.value = 3;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, tt);
      g.gain.exponentialRampToValueAtTime(0.035, tt + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.16);
      osc.connect(filt);
      filt.connect(g);
      g.connect(p);
      osc.start(tt);
      osc.stop(tt + 0.2);
    }
    setTimeout(() => { try { p.disconnect(); } catch (e) {} }, 1000);
  }

  update(dt, state = {}) {
    if (!this.started) return;
    if (state.hour !== undefined) this.ambientState.hour = state.hour;
    if (state.pondDist !== undefined) this.ambientState.pondDist = state.pondDist;
    if (state.weather) this.ambientState.weather = state.weather;
    const { hour, pondDist, weather } = this.ambientState;
    const isNight = hour >= 20.5 || hour < 5.2;
    const isDusk = hour >= 18.5 && hour < 20.5;
    const rain = clamp(weather.rain || 0, 0, 1);
    const wind = clamp(weather.wind == null ? 0.8 : weather.wind, 0.2, 2.3);
    const cover = clamp(weather.cover || 0, 0, 1);
    const wet = clamp(rain * 0.9 + (weather.mist || 0) * 0.25 + cover * 0.12, 0, 1);
    const now = this.ctx.currentTime;

    // Pond volume: only noticeable when you wander close.
    if (this.pondGain) {
      const closeness = clamp(1 - (pondDist - 5) / 15, 0, 1);
      this.pondGain.gain.setTargetAtTime(closeness * 0.17 * (1 - rain * 0.3), now, 0.4);
    }
    if (this.windGain) {
      const gust = 0.072 + wind * 0.075;
      this.windGain.gain.setTargetAtTime((isNight ? 0.75 : 1) * gust, now, 0.8);
    }
    if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime(rain * 0.21 + (weather.mist || 0) * 0.015, now, 0.5);
    }
    if (this.rainWashGain) {
      this.rainWashGain.gain.setTargetAtTime(rain * 0.16 + cover * 0.02, now, 0.7);
    }

    // Daytime birdsong — quieter when clouds gather and nearly silent in rain.
    if (!isNight && !isDusk && rain < 0.2) {
      this.birdTimer -= dt;
      if (this.birdTimer <= 0) {
        this.birdTimer = rand(2.4, 6.5) * (1 + cover * 1.6 + wet * 1.5);
        this.chirpBurst();
        if (Math.random() < 0.28 * (1 - wet)) setTimeout(() => this.chirpBurst(), rand(350, 800));
      }
    } else {
      this.birdTimer = Math.max(this.birdTimer, 1.5);
    }

    // Night crickets and the occasional frog by the pond
    if ((isNight || isDusk) && rain < 0.55) {
      this.cricketTimer -= dt;
      if (this.cricketTimer <= 0) {
        this.cricketTimer = rand(0.55, 1.5);
        this.cricketBurst();
        if (Math.random() < 0.3) setTimeout(() => this.cricketBurst(), rand(160, 380));
      }
      this.frogTimer -= dt;
      if (this.frogTimer <= 0) {
        this.frogTimer = rand(4, 10);
        if (pondDist < 19) this.frogCall();
      }
    }
  }

  // ------------------------------------------------------------
  // Gentle hand-plucked soundtrack
  // ------------------------------------------------------------
  makePluck(midi) {
    const cacheKey = midi;
    if (this.pluckCache.has(cacheKey)) return this.pluckCache.get(cacheKey);
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    const freq = midiToFreq(midi);
    const seconds = 2.4;
    const len = Math.floor(sr * seconds);
    const N = Math.max(2, Math.round(sr / freq));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    // Excite the string with soft warmth, not harsh white noise.
    let lp = 0;
    for (let i = 0; i < N; i++) {
      const w = Math.random() * 2 - 1;
      lp = lp * 0.55 + w * 0.45;
      data[i] = lp * 0.9;
    }
    const decayPerPeriod = 0.9945 - clamp((midi - 48) / 48, 0, 1) * 0.003;
    const coef = Math.pow(decayPerPeriod, 1 / N);
    for (let i = N + 1; i < len; i++) {
      data[i] = coef * 0.5 * (data[i - N] + data[i - N - 1]);
    }
    // Fade the tail to zero so buffers never click
    const fade = Math.floor(sr * 0.08);
    for (let i = 0; i < fade; i++) data[len - 1 - i] *= i / fade;
    this.pluckCache.set(cacheKey, buf);
    return buf;
  }

  playPluck(midi, when, gain = 0.2, pan = 0) {
    const ctx = this.ctx;
    const t = when;
    const src = ctx.createBufferSource();
    src.buffer = this.makePluck(midi);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    const p = this.panner(pan);
    src.connect(g);
    g.connect(p);
    p.connect(this.musicBus);
    src.start(t);
    src.stop(t + 2.45);
    src.onended = () => { try { src.disconnect(); g.disconnect(); p.disconnect(); } catch (e) {} };
  }

  playPad(chord, when) {
    const ctx = this.ctx;
    const padBus = ctx.createGain();
    padBus.gain.setValueAtTime(0.0001, when);
    padBus.gain.linearRampToValueAtTime(0.055, when + 1.3);
    padBus.gain.linearRampToValueAtTime(0.04, when + 2.6);
    padBus.gain.linearRampToValueAtTime(0.0001, when + 4.4);
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 780;
    filt.Q.value = 0.4;
    padBus.connect(filt);
    filt.connect(this.musicBus);
    [chord[1], chord[2], chord[3]].forEach((midi, i) => {
      for (const detune of [-5, 6]) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = midiToFreq(midi);
        osc.detune.value = detune + i * 1.5;
        const g = ctx.createGain();
        g.gain.value = 0.28;
        osc.connect(g);
        g.connect(padBus);
        osc.start(when);
        osc.stop(when + 4.6);
      }
    });
    const cleanup = setTimeout(() => { try { padBus.disconnect(); filt.disconnect(); } catch (e) {} }, (when - ctx.currentTime + 5) * 1000);
    if (cleanup.unref) cleanup.unref();
  }

  goodie(kind = 'egg') {
    if (!this.started || !this.enabled) return;
    const base = kind === 'wool' ? 60 : kind === 'feather' ? 76 : 72;
    this.noise({ dur: 0.13, gain: 0.06, attack: 0.01, type: 'bandpass', freq: 1250, freqEnd: 760, q: 0.9 });
    [base, base + 4, base + 7].forEach((n, i) => {
      const f = midiToFreq(n);
      this.tone({ type: 'sine', f0: f, dur: 0.36, gain: 0.085, attack: 0.006, when: 0.03 + i * 0.075, pan: (i - 1) * 0.2 });
      this.tone({ type: 'triangle', f0: f * 2, dur: 0.16, gain: 0.024, attack: 0.006, when: 0.04 + i * 0.075, pan: (i - 1) * 0.2 });
    });
  }

  pet(type = 'chicken') {
    if (!this.started || !this.enabled) return;
    if (type === 'duck') {
      this.tone({ type: 'triangle', f0: 520, f1: 370, dur: 0.11, gain: 0.075, attack: 0.012 });
      this.tone({ type: 'triangle', f0: 480, f1: 335, dur: 0.1, gain: 0.058, attack: 0.012, when: 0.13 });
      this.tone({ type: 'sine', f0: 760, f1: 880, dur: 0.16, gain: 0.022, attack: 0.02, when: 0.27 });
    } else if (type === 'sheep') {
      this.noise({ dur: 0.3, gain: 0.045, attack: 0.04, type: 'bandpass', freq: 760, freqEnd: 520, q: 2.2 });
      this.tone({ type: 'triangle', f0: 270, f1: 235, dur: 0.36, gain: 0.068, attack: 0.05, pan: 0 });
      this.tone({ type: 'sine', f0: 540, f1: 470, dur: 0.32, gain: 0.038, attack: 0.05, when: 0.01 });
      this.tone({ type: 'sine', f0: 790, f1: 880, dur: 0.18, gain: 0.024, attack: 0.02, when: 0.3 });
    } else {
      this.tone({ type: 'triangle', f0: 690, f1: 520, dur: 0.07, gain: 0.07, attack: 0.004 });
      this.tone({ type: 'triangle', f0: 630, f1: 500, dur: 0.08, gain: 0.056, attack: 0.004, when: 0.12 });
      this.tone({ type: 'sine', f0: 880, f1: 1040, dur: 0.18, gain: 0.024, attack: 0.02, when: 0.24 });
    }
  }

  playBass(midi, when) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = midiToFreq(midi);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(0.17, when + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 1.5);
    osc.connect(g);
    g.connect(this.musicBus);
    osc.start(when);
    osc.stop(when + 1.6);
    osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (e) {} };
  }

  scheduleMusic() {
    if (!this.ctx || !this.musicEnabled || !this.enabled) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') return;
    const eighth = 60 / 70 / 2; // 70 bpm, gentle and unhurried
    const horizon = ctx.currentTime + 0.3;
    if (this.nextNoteTime < ctx.currentTime - 0.2) this.nextNoteTime = ctx.currentTime + 0.08;
    let guard = 0;
    while (this.nextNoteTime < horizon && guard++ < 8) {
      const beat = this.beat;
      const bar = Math.floor(beat / 8) % CHORDS.length;
      const step = beat % 8;
      const chord = CHORDS[bar];
      const t = this.nextNoteTime;

      if (step === 0) {
        this.playPad(chord, t);
        this.playBass(chord[0] - 12, t);
        if (bar % 2 === 0 && Math.random() < 0.85) {
          // A sparse, singable top-line phrase that answers the chords.
          const phrase = bar === 0 ? [76, 79, 76, 72] : bar === 2 ? [76, 74, 72, 69] : [72, 76, 79, 81];
          phrase.forEach((n, i) => this.playPluck(n, t + (i + 1.5) * eighth, 0.075, 0.18 + i * 0.04));
        }
      }
      if (step === 4) {
        this.playBass(chord[0], t + 0.012);
      }
      // Fingerpicked pattern with breathing space on the last eighth
      if (step !== 7) {
        const note = chord[PICK_PATTERN[step] % chord.length] + 12;
        const humanize = (Math.random() - 0.5) * 0.014;
        this.playPluck(note, t + humanize, step === 0 || step === 4 ? 0.16 : 0.12, -0.28 + (step % 2) * 0.56);
        if (step === 3 || step === 6) {
          // occasional soft upper harmonic
          if (Math.random() < 0.35) {
            const n2 = MELODY_NOTES[Math.floor(Math.random() * MELODY_NOTES.length)];
            this.playPluck(n2, t + eighth * 0.5, 0.06, rand(-0.4, 0.4));
          }
        }
      }
      this.nextNoteTime += eighth;
      this.beat++;
    }
  }
}
