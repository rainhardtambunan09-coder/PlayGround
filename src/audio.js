import { clamp, lerp } from './utils.js';

/**
 * Fully procedural soundscape. No audio files are shipped: rain, wind, surf,
 * ritual bells and eight distinct surface footsteps are synthesized live.
 */
export class HorrorAudio {
  constructor() {
    this.ctx = null;
    this.started = false;
    this.startedAt = 0;
    this.ambienceOn = false;
    this.vol = { master: 0.9, ambience: 0.85, effects: 0.95 };
    this.tension = 0;
    this._beatAt = 0;
    this._eventAt = 0;
    this._whisperAt = 0;
    this._dropAt = 0;
    this._lastHunt = 0;
  }

  async init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC({ latencyHint: 'interactive' }));
    this.master = ctx.createGain();
    this.master.gain.value = this.vol.master;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -17;
    this.comp.knee.value = 22;
    this.comp.ratio.value = 4;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.24;
    this.master.connect(this.comp);
    this.comp.connect(ctx.destination);

    this.ambBus = ctx.createGain();
    this.ambBus.gain.value = 0.0;
    this.ambBus.connect(this.master);
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.92;
    this.sfxBus.connect(this.master);
    this.uiBus = ctx.createGain();
    this.uiBus.gain.value = 0.5;
    this.uiBus.connect(this.master);

    // Open-air reverb.
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._makeImpulse(3.4, 2.6);
    this.reverbIn = ctx.createGain();
    this.reverbIn.gain.value = 1;
    this.reverbReturn = ctx.createGain();
    this.reverbReturn.gain.value = 0.5;
    this.reverbIn.connect(this.reverb);
    this.reverb.connect(this.reverbReturn);
    this.reverbReturn.connect(this.master);

    this.noiseBuf = this._makeNoise(2.5, false);
    this.pinkBuf = this._makeNoise(4.0, true);
    this._buildAmbience();
    this._buildCreep();
  }

  _makeNoise(seconds, pink) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (!pink) {
          d[i] = w * 0.85;
        } else {
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.969 * b2 + w * 0.153852;
          b3 = 0.8665 * b3 + w * 0.3104856;
          b4 = 0.55 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.016898;
          d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
          b6 = w * 0.115926;
        }
      }
    }
    return buf;
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, decay);
        const pre = Math.min(1, i / (ctx.sampleRate * 0.018));
        lp = lp * 0.62 + (Math.random() * 2 - 1) * 0.38;
        d[i] = lp * env * pre;
      }
    }
    return buf;
  }

  _route(node, pan = 0, bus = null, wet = 0.12) {
    const ctx = this.ctx;
    let dest;
    if (ctx.createStereoPanner) {
      dest = ctx.createStereoPanner();
      dest.pan.value = clamp(pan, -1, 1);
      node.connect(dest);
    } else {
      dest = node;
    }
    dest.connect(bus || this.sfxBus);
    if (wet > 0) {
      const send = ctx.createGain();
      send.gain.value = wet;
      dest.connect(send);
      send.connect(this.reverbIn);
    }
  }

  _noise(t, dur, type, freq, q, gain, opts = {}) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = opts.buf === 'pink' ? this.pinkBuf : this.noiseBuf;
    src.loop = true;
    src.playbackRate.value = opts.rate || 1;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, t);
    if (opts.freqEnd) filter.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), t + dur);
    filter.Q.value = q;
    const g = ctx.createGain();
    const attack = Math.min(opts.attack ?? 0.004, dur * 0.45);
    const hold = opts.hold || 0;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    if (hold > 0) g.gain.setValueAtTime(gain, t + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    if (opts.bus) g.connect(opts.bus);
    else this._route(g, opts.pan || 0, opts.bus2 || null, opts.wet ?? 0.16);
    src.start(t, Math.random() * 1.8);
    src.stop(t + dur + 0.1);
  }

  _tone(t, wave, f0, f1, dur, gain, opts = {}) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = wave;
    o.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(8, f1), t + dur);
    if (opts.detune) o.detune.value = opts.detune;
    const g = ctx.createGain();
    const attack = Math.min(opts.attack ?? 0.006, dur * 0.4);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let out = g;
    if (opts.lp) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = opts.lp;
      g.connect(f);
      out = f;
    }
    o.connect(g);
    if (opts.bus) out.connect(opts.bus);
    else this._route(out, opts.pan || 0, opts.bus2 || null, opts.wet ?? 0.18);
    o.start(t);
    o.stop(t + dur + 0.08);
  }

  /** Build looping beds. */
  _buildAmbience() {
    const ctx = this.ctx;
    const mkLoop = (buf, ...chain) => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(chain[0]);
      src.start(0, Math.random() * 2);
      return src;
    };
    // Rain: distant hiss + high patter + low wash.
    {
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 650;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6800;
      const g = ctx.createGain(); g.gain.value = 0.115;
      hp.connect(lp); lp.connect(g); g.connect(this.ambBus);
      mkLoop(this.noiseBuf, hp);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
      const lg = ctx.createGain(); lg.gain.value = 0.025;
      lfo.connect(lg); lg.connect(g.gain); lfo.start();

      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2300; bp.Q.value = 0.6;
      const g2 = ctx.createGain(); g2.gain.value = 0.045;
      bp.connect(g2); g2.connect(this.ambBus);
      mkLoop(this.pinkBuf, bp);

      const lp2 = ctx.createBiquadFilter(); lp2.type = 'lowpass'; lp2.frequency.value = 320;
      const g3 = ctx.createGain(); g3.gain.value = 0.07;
      lp2.connect(g3); g3.connect(this.ambBus);
      mkLoop(this.pinkBuf, lp2);
    }
    // Sea wind, with slow moving filter and swell.
    {
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 300; bp.Q.value = 0.65;
      const g = ctx.createGain(); g.gain.value = 0.17;
      bp.connect(g); g.connect(this.ambBus);
      mkLoop(this.pinkBuf, bp);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.055;
      const lf = ctx.createGain(); lf.gain.value = 130;
      lfo.connect(lf); lf.connect(bp.frequency); lfo.start();
      const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.093;
      const lg = ctx.createGain(); lg.gain.value = 0.07;
      lfo2.connect(lg); lg.connect(g.gain); lfo2.start();
    }
    // Surf.
    {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 70;
      const g = ctx.createGain(); g.gain.value = 0.1;
      lp.connect(hp); hp.connect(g); g.connect(this.ambBus);
      mkLoop(this.pinkBuf, lp);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.102;
      const lg = ctx.createGain(); lg.gain.value = 0.075;
      lfo.connect(lg); lg.connect(g.gain); lfo.start();
    }
    // Sub drone: three detuned low oscillators.
    {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 190; lp.Q.value = 0.7;
      const g = ctx.createGain(); g.gain.value = 0.085;
      lp.connect(g); g.connect(this.ambBus);
      [41.2, 55.0, 82.41, 61.74].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 3 ? 'triangle' : 'sine';
        o.frequency.value = f;
        o.detune.value = i === 1 ? 7 : i === 2 ? -9 : 3;
        const og = ctx.createGain(); og.gain.value = i === 3 ? 0.35 : 0.7;
        o.connect(og); og.connect(lp); o.start();
      });
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.037;
      const lg = ctx.createGain(); lg.gain.value = 0.025;
      lfo.connect(lg); lg.connect(g.gain); lfo.start();
      this.droneGain = g;
    }
    // A thin, uneasy high harmonic that only becomes audible under stress.
    {
      const g = ctx.createGain(); g.gain.value = 0.0;
      g.connect(this.ambBus);
      [233.08, 245.2, 349.23].forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        const og = ctx.createGain(); og.gain.value = i === 2 ? 0.16 : 0.3;
        o.connect(og); og.connect(g); o.start();
      });
      this.dissonanceGain = g;
    }
  }

  _buildCreep() {
    const ctx = this.ctx;
    // Breath / wet presence layer.
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 0.9;
    const g = ctx.createGain(); g.gain.value = 0;
    const trem = ctx.createOscillator(); trem.type = 'sine'; trem.frequency.value = 0.31;
    const tg = ctx.createGain(); tg.gain.value = 0.0;
    trem.connect(tg); tg.connect(g.gain); trem.start();
    bp.connect(g); g.connect(this.sfxBus);
    const src = ctx.createBufferSource(); src.buffer = this.pinkBuf; src.loop = true;
    src.connect(bp); src.start();
    // Sub pressure.
    const sub = ctx.createOscillator(); sub.type = 'sine'; sub.frequency.value = 34;
    const sg = ctx.createGain(); sg.gain.value = 0;
    sub.connect(sg); sg.connect(this.sfxBus); sub.start();
    this.creep = { g, tg, sg, src, bp, base: 0 };
  }

  startAmbience() {
    if (!this.ctx || this.ambienceOn) return;
    this.ambienceOn = true;
    this.startedAt = this.ctx.currentTime;
    const t = this.ctx.currentTime;
    this.ambBus.gain.cancelScheduledValues(t);
    this.ambBus.gain.setValueAtTime(Math.max(0.0001, this.ambBus.gain.value), t);
    this.ambBus.gain.linearRampToValueAtTime(1, t + 3.0);
    this._eventAt = t + 5;
    this._dropAt = t;
    this._beatAt = t;
    this._whisperAt = t + 4;
    // Distant opening bell when the player steps into the village.
    this.farBell(t + 1.2, 0.16);
  }

  setVolumes({ master, ambience, effects }) {
    if (master != null) this.vol.master = master;
    if (ambience != null) this.vol.ambience = ambience;
    if (effects != null) this.vol.effects = effects;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.vol.master, t, 0.08);
    this.ambBus.gain.setTargetAtTime(this.ambienceOn ? this.vol.ambience : 0, t, 0.2);
    this.sfxBus.gain.setTargetAtTime(0.92 * this.vol.effects, t, 0.05);
    this.uiBus.gain.setTargetAtTime(0.5 * this.vol.effects, t, 0.05);
  }

  // ---------------------------------------------------------------------------
  // Footsteps — layered foley, unique per surface.
  // ---------------------------------------------------------------------------
  footstep(surface = 'mud', opts = {}) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.008;
    const vol = clamp(opts.volume ?? 0.62, 0, 1.5);
    const speed = opts.speed || 1;
    const p = (opts.pitch || 1) * (0.94 + Math.random() * 0.12);
    const r = Math.random;

    const bus = ctx.createGain();
    bus.gain.value = vol * (surface === 'water' ? 0.95 : 0.82);
    let tail = bus;
    if (ctx.createStereoPanner) {
      const sp = ctx.createStereoPanner();
      sp.pan.value = clamp(opts.pan || 0, -1, 1);
      bus.connect(sp); tail = sp;
    }
    tail.connect(this.sfxBus);
    const send = ctx.createGain(); send.gain.value = 0.26;
    tail.connect(send); send.connect(this.reverbIn);

    const N = (dur, type, freq, q, gain, o = {}) =>
      this._noise(t + (o.delay || 0), dur, type, freq * p, q, gain, { ...o, freqEnd: o.freqEnd ? o.freqEnd * p : 0, bus, buf: o.pink ? 'pink' : 'white' });
    const T = (wave, f0, f1, dur, gain, o = {}) =>
      this._tone(t + (o.delay || 0), wave, f0 * p, f1 * p, dur, gain, { ...o, bus });

    if (surface === 'mud') {
      T('sine', 86, 42, 0.13, 0.85, { attack: 0.004, wet: 0 });
      N(0.075, 'lowpass', 760, 0.7, 0.5, { attack: 0.003, pink: true });
      N(0.15, 'bandpass', 420, 1.7, 0.42, { freqEnd: 1300, attack: 0.012, delay: 0.016 });
      N(0.09, 'bandpass', 1100, 2.2, 0.2, { freqEnd: 600, delay: 0.085, attack: 0.012 });
      if (r() > 0.55) N(0.055, 'highpass', 2800, 0.8, 0.09, { delay: 0.12, attack: 0.008 });
    } else if (surface === 'grass') {
      T('sine', 74, 46, 0.1, 0.42, { attack: 0.006, wet: 0 });
      N(0.1, 'highpass', 1900, 0.8, 0.26, { attack: 0.014, pink: true });
      N(0.14, 'bandpass', 3800, 0.7, 0.17, { attack: 0.022, delay: 0.055, freqEnd: 2400 });
      N(0.07, 'bandpass', 1400, 1.0, 0.18, { freqEnd: 800, attack: 0.01 });
      if (r() > 0.5) N(0.05, 'highpass', 5200, 0.6, 0.06, { delay: 0.09, attack: 0.01 });
    } else if (surface === 'stone') {
      T('sine', 128, 74, 0.065, 0.6, { attack: 0.002, wet: 0 });
      N(0.028, 'bandpass', 2400, 3.2, 0.52, { attack: 0.001 });
      N(0.06, 'bandpass', 1100, 1.4, 0.32, { attack: 0.003, pink: true });
      N(0.11, 'highpass', 4200, 0.8, 0.2, { attack: 0.018, delay: 0.035, freqEnd: 6200 });
      T('sine', 235, 190, 0.035, 0.16, { attack: 0.001, delay: 0.028, wet: 0 });
      if (r() > 0.45) N(0.12, 'bandpass', 5200, 1.4, 0.12, { delay: 0.065, attack: 0.03, freqEnd: 3100 });
    } else if (surface === 'wood') {
      T('sine', 105, 66, 0.16, 0.86, { attack: 0.003, wet: 0 });
      T('triangle', 186, 142, 0.085, 0.24, { attack: 0.002, wet: 0 });
      N(0.045, 'bandpass', 820, 1.6, 0.42, { attack: 0.002 });
      N(0.03, 'bandpass', 2100, 2.5, 0.2, { attack: 0.001, delay: 0.004 });
      T('sine', 312, 286, 0.045, 0.12, { attack: 0.002, delay: 0.012, wet: 0 });
      if (r() > 0.62) {
        T('sawtooth', 250 + r() * 80, 205, 0.2, 0.055, { attack: 0.04, delay: 0.035, lp: 700 });
      }
    } else if (surface === 'gravel') {
      T('sine', 82, 50, 0.09, 0.44, { attack: 0.004, wet: 0 });
      N(0.085, 'bandpass', 1500, 1.1, 0.4, { pink: true, attack: 0.01 });
      N(0.045, 'highpass', 2800, 0.9, 0.33, { attack: 0.004, delay: 0.008 });
      N(0.05, 'bandpass', 3600, 2.0, 0.24, { attack: 0.006, delay: 0.055, freqEnd: 2300 });
      N(0.032, 'highpass', 4600, 0.7, 0.18, { delay: 0.094, attack: 0.004, freqEnd: 3200 });
    } else if (surface === 'water') {
      T('sine', 96, 52, 0.11, 0.6, { attack: 0.005, wet: 0 });
      N(0.36, 'highpass', 700, 0.65, 0.55, { attack: 0.012, freqEnd: 1700, wet: 0.3 });
      N(0.2, 'bandpass', 1600, 1.1, 0.36, { attack: 0.006, freqEnd: 700, delay: 0.02 });
      N(0.42, 'bandpass', 2600, 0.8, 0.2, { attack: 0.03, delay: 0.075, freqEnd: 3900 });
      for (let i = 0; i < 4; i++) {
        const f = 480 + r() * 900;
        T('sine', f, f * (1.5 + r() * 0.9), 0.035 + r() * 0.03, 0.1 + r() * 0.06, {
          attack: 0.003, delay: 0.04 + r() * 0.17, wet: 0.25
        });
      }
    } else {
      // unknown / default: mud
      T('sine', 86, 42, 0.12, 0.7, { attack: 0.004, wet: 0 });
      N(0.09, 'lowpass', 800, 0.7, 0.4, { attack: 0.004, pink: true });
    }
    // Sprint steps land harder.
    if (speed > 1.15 && (surface === 'mud' || surface === 'gravel' || surface === 'grass')) {
      N(0.13, 'highpass', 2000, 0.7, 0.1, { delay: 0.02, attack: 0.02, freqEnd: 3800 });
    }
  }

  // ---------------------------------------------------------------------------
  // UI & feedback
  // ---------------------------------------------------------------------------
  uiHover() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone(t, 'sine', 880, 660, 0.06, 0.045, { bus: this.uiBus, wet: 0.25, attack: 0.004 });
  }
  uiClick() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone(t, 'triangle', 320, 190, 0.09, 0.1, { bus: this.uiBus, wet: 0.2, attack: 0.003 });
    this._noise(t, 0.05, 'bandpass', 1800, 2, 0.07, { bus: this.uiBus, wet: 0.2 });
  }

  pickup() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.01;
    this._noise(t, 0.24, 'highpass', 2600, 0.7, 0.16, { pan: 0.1, wet: 0.2, freqEnd: 4200, attack: 0.025 });
    this._noise(t + 0.05, 0.2, 'bandpass', 1200, 1.2, 0.1, { pan: -0.1, freqEnd: 600, attack: 0.02 });
    [523.25, 783.99, 1046.5, 1568.0].forEach((f, i) => {
      this._tone(t + 0.06 + i * 0.075, 'sine', f, f * 0.998, 1.6, 0.1 - i * 0.014, { wet: 0.55, attack: 0.008 });
      this._tone(t + 0.06 + i * 0.075, 'sine', f * 2.01, f * 2.01, 0.55, 0.025, { wet: 0.5, attack: 0.005 });
    });
    this._tone(t, 'sine', 58, 46, 0.8, 0.28, { wet: 0.1, attack: 0.03 });
    this.whisper(t + 0.35, 0.22, -0.35);
  }

  deny() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone(t, 'triangle', 130, 92, 0.2, 0.16, { wet: 0.2, lp: 600 });
    this._tone(t + 0.12, 'triangle', 110, 78, 0.24, 0.12, { wet: 0.2, lp: 500 });
  }

  flare() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.01;
    this._noise(t, 0.45, 'bandpass', 380, 0.9, 0.55, { freqEnd: 2700, attack: 0.05, wet: 0.3 });
    this._noise(t, 0.9, 'highpass', 3200, 0.5, 0.22, { freqEnd: 800, attack: 0.06, wet: 0.4 });
    this._tone(t, 'sine', 92, 44, 0.65, 0.55, { wet: 0.15, attack: 0.008 });
    this._tone(t, 'square', 220, 80, 0.25, 0.08, { lp: 1200, wet: 0.2 });
  }

  repel() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.02;
    this._tone(t, 'sawtooth', 420, 60, 0.85, 0.2, { lp: 1600, wet: 0.45, attack: 0.01 });
    this._tone(t, 'sine', 48, 28, 1.2, 0.6, { wet: 0.2, attack: 0.02 });
    this._noise(t, 0.8, 'bandpass', 2400, 2.4, 0.4, { freqEnd: 320, attack: 0.01, wet: 0.4 });
    [880, 1174.7, 1760].forEach((f, i) => this._tone(t + i * 0.05, 'sine', f, f * 0.99, 0.9, 0.06, { wet: 0.55 }));
  }

  heartbeat(strength = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.005;
    this._tone(t, 'sine', 62, 38, 0.14, 0.42 * strength, { attack: 0.008, wet: 0.05 });
    this._tone(t, 'triangle', 110, 70, 0.07, 0.12 * strength, { attack: 0.004, wet: 0, lp: 300 });
    this._tone(t + 0.17, 'sine', 54, 34, 0.17, 0.3 * strength, { attack: 0.01, wet: 0.05 });
  }

  laugh() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 5; i++) {
      const tt = t + i * 0.11 + Math.random() * 0.025;
      this._tone(tt, 'sawtooth', 310 - i * 18, 250 - i * 14, 0.09, 0.055, { lp: 1300, wet: 0.55, pan: -0.25 + Math.random() * 0.5 });
      this._noise(tt, 0.07, 'bandpass', 1700, 3, 0.045, { wet: 0.4 });
    }
  }

  stinger() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.01;
    // Jumpscare: shrieking strings, sub drop and wet impact.
    this._tone(t, 'sine', 82, 24, 1.5, 0.9, { attack: 0.006, wet: 0.25 });
    this._noise(t, 1.25, 'bandpass', 2200, 2.2, 0.6, { freqEnd: 140, attack: 0.005, wet: 0.45 });
    for (let i = 0; i < 7; i++) {
      const f = 310 + i * 143 + Math.random() * 60;
      this._tone(t + i * 0.012, 'sawtooth', f * 1.5, f * 0.42, 1.15 + Math.random() * 0.4, 0.13, {
        lp: 2800, wet: 0.5, attack: 0.008, pan: -0.6 + i * 0.2
      });
    }
    this._tone(t, 'square', 62, 41, 0.7, 0.17, { lp: 500, wet: 0.3 });
    this._noise(t + 0.25, 0.9, 'lowpass', 300, 0.9, 0.5, { pink: true, wet: 0.3 });
  }

  bell() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.03;
    const base = 67;
    const partials = [
      [1, 0.62, 14], [2.0, 0.34, 9], [2.76, 0.24, 7], [3.52, 0.18, 5.5], [4.31, 0.14, 4.6],
      [5.43, 0.1, 3.4], [6.8, 0.075, 2.6], [8.9, 0.05, 1.8], [11.1, 0.035, 1.2]
    ];
    for (const [m, a, d] of partials) {
      this._tone(t, 'sine', base * m * (1 + (Math.random() - 0.5) * 0.004), base * m, d, a * 0.7, { wet: 0.65, attack: 0.012 });
      this._tone(t, 'sine', base * m * 1.003, base * m * 0.998, d * 0.55, a * 0.2, { wet: 0.5, attack: 0.02, pan: 0.2 });
    }
    this._noise(t, 0.3, 'lowpass', 900, 0.8, 0.6, { pink: true, wet: 0.4, attack: 0.002 });
    this._noise(t, 0.12, 'bandpass', 2800, 1.5, 0.3, { wet: 0.4, attack: 0.001 });
    this._tone(t, 'sine', 46, 31, 2.5, 0.8, { wet: 0.2, attack: 0.02 });
    // Beating echo.
    [0.16, 0.31, 0.47].forEach((d, i) => this._tone(t + d, 'sine', base, base * 0.997, 8 - i, 0.11 - i * 0.025, { wet: 0.8, attack: 0.04, pan: i % 2 ? 0.35 : -0.35 }));
  }

  farBell(t, gain = 0.1) {
    if (!this.ctx) return;
    [1, 2.02, 2.71, 3.9].forEach((m, i) => this._tone(t, 'sine', 98 * m, 98 * m, 5 - i * 0.6, gain * (1 - i * 0.2), { wet: 0.9, attack: 0.02, pan: -0.3 + i * 0.1 }));
  }

  thunder(delay = 1, strength = 1) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const gain = 0.5 * strength;
    // Crack then rolling rumble.
    this._noise(t, 0.35, 'highpass', 900, 0.7, gain * 0.7, { wet: 0.7, attack: 0.004, freqEnd: 3200 });
    this._noise(t + 0.03, 1.5, 'lowpass', 540, 0.8, gain, { pink: true, wet: 0.6, attack: 0.02, freqEnd: 90 });
    this._noise(t + 0.5, 3.2, 'lowpass', 160, 0.8, gain * 0.8, { pink: true, wet: 0.55, attack: 0.2, freqEnd: 55 });
    this._tone(t + 0.05, 'sine', 48, 23, 2.2, gain * 0.7, { wet: 0.3, attack: 0.05 });
  }

  whisper(t = null, gain = 0.15, pan = 0) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    if (t == null) t = ctx.currentTime + 0.01;
    const syllables = 4 + Math.floor(Math.random() * 5);
    let cur = t;
    for (let i = 0; i < syllables; i++) {
      const dur = 0.09 + Math.random() * 0.13;
      const f1 = 650 + Math.random() * 900;
      const f2 = f1 * (0.7 + Math.random() * 0.7);
      this._noise(cur, dur, 'bandpass', f1, 6.5, gain * (0.55 + Math.random() * 0.5), {
        freqEnd: f2, attack: 0.025, pan: pan + (Math.random() - 0.5) * 0.9, wet: 0.55
      });
      this._noise(cur + 0.01, dur * 0.8, 'highpass', 3200, 1.2, gain * 0.22, {
        attack: 0.03, pan: pan + (Math.random() - 0.5) * 0.7, wet: 0.4
      });
      cur += dur * 0.72 + Math.random() * 0.08;
      if (Math.random() < 0.35) cur += 0.16;
    }
  }

  crow() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.05;
    for (let k = 0; k < 2 + Math.floor(Math.random() * 2); k++) {
      const tt = t + k * 0.42;
      const pan = (Math.random() - 0.5) * 1.2;
      const f = 500 + Math.random() * 120;
      for (let i = 0; i < 2; i++) {
        const o = ctx.createOscillator(); o.type = 'sawtooth';
        const t0 = tt + i * 0.22;
        o.frequency.setValueAtTime(f * 1.25, t0);
        o.frequency.exponentialRampToValueAtTime(f * 0.62, t0 + 0.17);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1250; bp.Q.value = 2.2;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.11, t0 + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.19);
        o.connect(bp); bp.connect(g); this._route(g, pan, null, 0.75);
        o.start(t0); o.stop(t0 + 0.22);
      }
    }
  }

  creak() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.05;
    const f = 190 + Math.random() * 120;
    this._tone(t, 'sawtooth', f, f * 0.72, 0.9, 0.055, { lp: 650, wet: 0.55, attack: 0.15, pan: (Math.random() - 0.5) * 1.4 });
    this._tone(t + 0.2, 'triangle', f * 1.5, f * 1.12, 0.5, 0.035, { lp: 900, wet: 0.6, attack: 0.08, pan: (Math.random() - 0.5) });
  }

  spiritCall() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.05;
    const f = 190 + Math.random() * 70;
    this._tone(t, 'sine', f * 0.8, f * 1.22, 1.1, 0.09, { wet: 0.85, attack: 0.4, pan: (Math.random() - 0.5) * 1.5 });
    this._tone(t + 0.8, 'sine', f * 1.22, f * 0.7, 1.7, 0.07, { wet: 0.9, attack: 0.3, pan: (Math.random() - 0.5) * 1.5 });
    this._noise(t, 2.4, 'bandpass', 380, 5, 0.06, { freqEnd: 520, attack: 0.7, wet: 0.8 });
  }

  update(dt, info) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.ambienceOn) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const tension = clamp(info.tension || 0, 0, 1);
    this.tension = tension;
    this.creepBase = info.creep || 0;

    // Continuous creeping presence layer.
    if (this.creep) {
      const target = clamp(info.creep || 0, 0, 1);
      this.creep.g.gain.setTargetAtTime(target * 0.22, now, 0.25);
      this.creep.tg.gain.setTargetAtTime(target * 0.11, now, 0.3);
      this.creep.sg.gain.setTargetAtTime(target * 0.16, now, 0.4);
    }
    if (this.dissonanceGain) this.dissonanceGain.gain.setTargetAtTime(tension * tension * 0.045, now, 0.5);

    // Heartbeat: rate rises with tension.
    if (tension > 0.16 && info.state === 'playing') {
      if (now >= this._beatAt) {
        const bpm = lerp(56, 132, tension);
        this.heartbeat(0.5 + tension * 0.5);
        this._beatAt = now + 60 / bpm;
      }
    } else {
      this._beatAt = now + 0.2;
    }

    // Close rain drops.
    if (now >= this._dropAt) {
      this._dropAt = now + 0.04 + Math.random() * 0.12;
      const f = 1600 + Math.random() * 3800;
      this._noise(now, 0.018 + Math.random() * 0.025, 'bandpass', f, 3.5, 0.022 + Math.random() * 0.03, {
        pan: Math.random() * 2 - 1, wet: 0.15, attack: 0.001
      });
    }

    // Ambient one-shots.
    if (now >= this._eventAt) {
      this._eventAt = now + 5.5 + Math.random() * 8;
      const roll = Math.random();
      if (info.state === 'title') {
        if (roll < 0.5) this.farBell(now + 0.1, 0.07);
        else if (roll < 0.75) this.crow();
      } else if (roll < 0.24) this.crow();
      else if (roll < 0.43) this.creak();
      else if (roll < 0.62) this.spiritCall();
      else if (roll < 0.8) this.whisper(now + 0.1, 0.075 + tension * 0.06, Math.random() * 1.2 - 0.6);
      else if (roll < 0.9) this.farBell(now + 0.1, 0.055);
      else this.laugh();
    }

    // Whispers while hunted.
    if (now >= this._whisperAt) {
      const hunted = info.hunted;
      this._whisperAt = now + (hunted ? 1.8 + Math.random() * 2.2 : 5 + Math.random() * 7);
      if (tension > 0.42 || hunted) {
        this.whisper(now + 0.05, 0.09 + tension * 0.11, (Math.random() - 0.5) * 1.5);
      }
    }
  }
}
