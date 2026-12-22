// HIRUKO — fully procedural soundscape.
// No audio files: rain, drones, creaks, footsteps and stings are all generated
// live with the Web Audio API, so they stay tiny and react to the player.

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const rnd = (a, b) => a + Math.random() * (b - a)

export class AudioEngine {
  constructor() {
    this.ready = false
    this.ctx = null
    this.footSide = false
    this.danger = 0
    this.beatTimer = 0
    this.creakTimer = 6
    this.ghostStepTimer = 0
    this.indoor = false
    this.zone = 'outside'
    this._lastEnv = 0
    this._lastDanger = -1
    this.volume = 0.9
  }

  async start() {
    if (this.ready) {
      if (this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {})
      return
    }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      const ctx = new AC({ latencyHint: 'interactive' })
      this.ctx = ctx
      this.master = ctx.createGain()
      this.master.gain.value = this.volume
      const comp = ctx.createDynamicsCompressor()
      comp.threshold.value = -16
      comp.knee.value = 22
      comp.ratio.value = 5
      comp.attack.value = 0.004
      comp.release.value = 0.22
      this.master.connect(comp)
      comp.connect(ctx.destination)

      // Shared noise bed
      const len = Math.floor(ctx.sampleRate * 3)
      const buf = ctx.createBuffer(1, len, ctx.sampleRate)
      const data = buf.getChannelData(0)
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
      this.noiseBuffer = buf

      // Reverb send bus
      this.reverb = ctx.createConvolver()
      this.reverb.buffer = this._makeImpulse(2.8, 2.6)
      const wet = ctx.createGain()
      wet.gain.value = 0.5
      this.reverb.connect(wet)
      wet.connect(this.master)

      this.sfx = ctx.createGain()
      this.sfx.gain.value = 0.9
      this.sfx.connect(this.master)

      this.ambient = ctx.createGain()
      this.ambient.gain.value = 1
      this.ambient.connect(this.master)

      this._buildAmbient()
      this.ready = true
      if (ctx.state === 'suspended') await ctx.resume().catch(() => {})
    } catch (err) {
      console.warn('[audio] unavailable', err)
      this.ready = false
    }
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx
    const rate = ctx.sampleRate
    const len = Math.floor(rate * seconds)
    const impulse = ctx.createBuffer(2, len, rate)
    for (let c = 0; c < 2; c++) {
      const ch = impulse.getChannelData(c)
      let last = 0
      for (let i = 0; i < len; i++) {
        const t = i / len
        const n = Math.random() * 2 - 1
        // darken the tail with a one-pole lowpass so it reads as a room, not hiss
        last = last * 0.72 + n * 0.28
        ch[i] = last * Math.pow(1 - t, decay) * (c === 0 ? 0.94 : 1)
      }
    }
    return impulse
  }

  _loopNoise(rate = 1) {
    const src = this.ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    src.loop = true
    src.playbackRate.value = rate
    src.start()
    return src
  }

  _lfo(freq, depth, param, offset = 0) {
    const osc = this.ctx.createOscillator()
    osc.frequency.value = freq
    const g = this.ctx.createGain()
    g.gain.value = depth
    osc.connect(g)
    g.connect(param)
    osc.start()
    param.value += offset
    return osc
  }

  _buildAmbient() {
    const ctx = this.ctx
    // ---- Rain (bright outdoor layer + muffled indoor layer)
    const rainSrc = this._loopNoise(1)
    const rainHP = ctx.createBiquadFilter()
    rainHP.type = 'highpass'
    rainHP.frequency.value = 700
    const rainLP = ctx.createBiquadFilter()
    rainLP.type = 'lowpass'
    rainLP.frequency.value = 6200
    this.rainOutGain = ctx.createGain()
    this.rainOutGain.gain.value = 0.085
    rainSrc.connect(rainHP)
    rainHP.connect(rainLP)
    rainLP.connect(this.rainOutGain)
    this.rainOutGain.connect(this.ambient)

    const rainSrc2 = this._loopNoise(0.7)
    const rainLP2 = ctx.createBiquadFilter()
    rainLP2.type = 'lowpass'
    rainLP2.frequency.value = 420
    const rainHP2 = ctx.createBiquadFilter()
    rainHP2.type = 'highpass'
    rainHP2.frequency.value = 110
    this.rainInGain = ctx.createGain()
    this.rainInGain.gain.value = 0
    rainSrc2.connect(rainLP2)
    rainLP2.connect(rainHP2)
    rainHP2.connect(this.rainInGain)
    this.rainInGain.connect(this.ambient)

    // ---- Wind through the courtyard
    const windSrc = this._loopNoise(0.35)
    const windBP = ctx.createBiquadFilter()
    windBP.type = 'bandpass'
    windBP.frequency.value = 280
    windBP.Q.value = 0.9
    this.windGain = ctx.createGain()
    this.windGain.gain.value = 0.04
    windSrc.connect(windBP)
    windBP.connect(this.windGain)
    this.windGain.connect(this.ambient)
    this._lfo(0.07, 110, windBP.frequency)
    this._lfo(0.11, 0.014, this.windGain.gain)

    // ---- Room tone / low rumble
    const roomSrc = this._loopNoise(0.25)
    const roomLP = ctx.createBiquadFilter()
    roomLP.type = 'lowpass'
    roomLP.frequency.value = 160
    this.roomGain = ctx.createGain()
    this.roomGain.gain.value = 0.05
    roomSrc.connect(roomLP)
    roomLP.connect(this.roomGain)
    this.roomGain.connect(this.ambient)

    // ---- Sub drone, changing root by location
    this.droneGain = ctx.createGain()
    this.droneGain.gain.value = 0.05
    const droneLP = ctx.createBiquadFilter()
    droneLP.type = 'lowpass'
    droneLP.frequency.value = 210
    this.droneOscs = [
      { osc: ctx.createOscillator(), gain: 0.04, mul: 1 },
      { osc: ctx.createOscillator(), gain: 0.018, mul: 1.502 },
      { osc: ctx.createOscillator(), gain: 0.008, mul: 2.01 },
    ]
    this.droneOscs.forEach((d, i) => {
      d.osc.type = i === 1 ? 'triangle' : 'sine'
      d.osc.frequency.value = 48 * d.mul
      const g = ctx.createGain()
      g.gain.value = d.gain
      d.osc.connect(g)
      g.connect(droneLP)
      d.osc.start()
    })
    droneLP.connect(this.droneGain)
    this.droneGain.connect(this.ambient)
    this._lfo(0.05, 0.014, this.droneGain.gain)

    // ---- Electrical hum (fluorescent fittings)
    const hum = ctx.createOscillator()
    hum.type = 'sawtooth'
    hum.frequency.value = 100
    const humBP = ctx.createBiquadFilter()
    humBP.type = 'bandpass'
    humBP.frequency.value = 220
    humBP.Q.value = 1.2
    this.humGain = ctx.createGain()
    this.humGain.gain.value = 0
    hum.connect(humBP)
    humBP.connect(this.humGain)
    this.humGain.connect(this.ambient)
    hum.start()

    // ---- Hiruko's presence: dissonant cluster + breathy static
    const ghostLP = ctx.createBiquadFilter()
    ghostLP.type = 'lowpass'
    ghostLP.frequency.value = 520
    this.ghostGain = ctx.createGain()
    this.ghostGain.gain.value = 0
    ;[
      [58.2, 'sine', 0.06],
      [87.1, 'triangle', 0.022],
      [116.7, 'sine', 0.018],
      [174.6, 'sine', 0.008],
    ].forEach(([f, type, g]) => {
      const o = ctx.createOscillator()
      o.type = type
      o.frequency.value = f
      const gn = ctx.createGain()
      gn.gain.value = g
      o.connect(gn)
      gn.connect(ghostLP)
      o.start()
    })
    ghostLP.connect(this.ghostGain)
    this.ghostGain.connect(this.ambient)

    const whSrc = this._loopNoise(1.4)
    const whBP = ctx.createBiquadFilter()
    whBP.type = 'bandpass'
    whBP.frequency.value = 1900
    whBP.Q.value = 5
    const whGain = ctx.createGain()
    whGain.gain.value = 0.55
    whSrc.connect(whBP)
    whBP.connect(whGain)
    const whOut = ctx.createGain()
    whOut.gain.value = 0
    whGain.connect(whOut)
    whOut.connect(this.ghostGain)
    this.whisperBed = whOut
    this._lfo(0.37, 0.9, whOut.gain)
    this._lfo(0.19, 420, whBP.frequency)
  }

  /* -------------------------- footstep synthesis -------------------------- */

  _panNode(pan) {
    if (this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner()
      p.pan.value = clamp(pan, -1, 1)
      return p
    }
    return this.ctx.createGain()
  }

  _burst({ now = 0, dur = 0.08, rate = 1, type = 'bandpass', freq = 500, q = 1, peak = 0.2, attack = 0.004, pan = 0, send = 0.2, sweepTo = null, highpass = null }) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = now || ctx.currentTime
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    src.loop = true
    src.playbackRate.value = rate
    let node = src
    if (highpass) {
      const hp = ctx.createBiquadFilter()
      hp.type = 'highpass'
      hp.frequency.value = highpass
      node.connect(hp)
      node = hp
    }
    const f = ctx.createBiquadFilter()
    f.type = type
    f.frequency.setValueAtTime(freq, t)
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur)
    f.Q.value = q
    node.connect(f)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(peak, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur)
    const p = this._panNode(pan)
    f.connect(g)
    g.connect(p)
    p.connect(this.sfx)
    if (send > 0) {
      const s = ctx.createGain()
      s.gain.value = send
      p.connect(s)
      s.connect(this.reverb)
    }
    src.start(t, Math.random() * 2)
    src.stop(t + attack + dur + 0.05)
  }

  _thump({ now = 0, start = 90, end = 48, dur = 0.11, peak = 0.3, pan = 0, type = 'sine', send = 0.12, attack = 0.004 }) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = now || ctx.currentTime
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(start, t)
    osc.frequency.exponentialRampToValueAtTime(Math.max(18, end), t + dur)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(peak, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur)
    const p = this._panNode(pan)
    osc.connect(g)
    g.connect(p)
    p.connect(this.sfx)
    if (send > 0) {
      const s = ctx.createGain()
      s.gain.value = send
      p.connect(s)
      s.connect(this.reverb)
    }
    osc.start(t)
    osc.stop(t + attack + dur + 0.05)
  }

  footstep(surface = 'wood', mode = 'walk') {
    if (!this.ready) return
    const t = this.ctx.currentTime + 0.005
    const run = mode === 'run'
    const crouch = mode === 'crouch'
    const vol = crouch ? 0.16 : run ? 0.56 : 0.34
    const pitch = rnd(0.9, 1.12)
    const pan = this.footSide ? rnd(0.05, 0.14) : -rnd(0.05, 0.14)
    this.footSide = !this.footSide

    if (surface === 'wood') {
      this._thump({ now: t, start: 108 * pitch, end: 54, dur: 0.1, peak: 0.5 * vol, pan, type: 'triangle', send: 0.16 })
      this._burst({ now: t, dur: 0.055, freq: 250 * pitch, q: 1.1, peak: 0.55 * vol, pan, send: 0.2 })
      this._burst({ now: t, dur: 0.028, type: 'highpass', freq: 1500, q: 0.5, peak: 0.16 * vol, pan, send: 0.12 })
      if (run) {
        this._thump({ now: t + 0.014, start: 78, end: 44, dur: 0.09, peak: 0.26 * vol, pan, type: 'sine', send: 0.1 })
        this._burst({ now: t + 0.012, dur: 0.06, freq: 190, q: 0.9, peak: 0.28 * vol, pan, send: 0.18 })
      }
      if (!crouch && Math.random() < (run ? 0.2 : 0.11)) this.creak(pan, vol * 0.26, t + 0.03)
    } else if (surface === 'tile') {
      this._thump({ now: t, start: 150 * pitch, end: 78, dur: 0.065, peak: 0.34 * vol, pan, send: 0.35 })
      this._burst({ now: t, dur: 0.06, freq: 1750 * pitch, q: 1.2, peak: 0.55 * vol, pan, send: 0.45 })
      this._burst({ now: t, dur: 0.035, type: 'highpass', freq: 3800, q: 0.6, peak: 0.22 * vol, pan, send: 0.3 })
      if (run) this._burst({ now: t + 0.018, dur: 0.07, freq: 1350, q: 1.1, peak: 0.3 * vol, pan, send: 0.4 })
    } else if (surface === 'concrete') {
      this._thump({ now: t, start: 120 * pitch, end: 62, dur: 0.075, peak: 0.4 * vol, pan, send: 0.28 })
      this._burst({ now: t, dur: 0.05, freq: 900 * pitch, q: 0.8, peak: 0.44 * vol, pan, send: 0.3 })
      this._burst({ now: t, dur: 0.025, type: 'highpass', freq: 2200, q: 0.5, peak: 0.2 * vol, pan, send: 0.22 })
      if (run) {
        this._thump({ now: t + 0.015, start: 88, end: 50, dur: 0.08, peak: 0.25 * vol, pan, send: 0.18 })
        this._burst({ now: t + 0.014, dur: 0.055, freq: 650, q: 0.8, peak: 0.28 * vol, pan, send: 0.25 })
      }
    } else if (surface === 'tatami') {
      this._thump({ now: t, start: 86 * pitch, end: 48, dur: 0.11, peak: 0.46 * vol, pan, send: 0.1 })
      this._burst({ now: t, dur: 0.075, type: 'lowpass', freq: 420, q: 0.6, peak: 0.5 * vol, pan, send: 0.08 })
      if (run) this._thump({ now: t + 0.016, start: 66, end: 42, dur: 0.09, peak: 0.24 * vol, pan, send: 0.08 })
    } else {
      // wet asphalt outside
      this._thump({ now: t, start: 92 * pitch, end: 48, dur: 0.09, peak: 0.34 * vol, pan, send: 0.14 })
      this._burst({ now: t, dur: 0.13, type: 'bandpass', freq: 1300 * pitch, q: 0.6, peak: 0.34 * vol, pan, send: 0.25, sweepTo: 520 })
      this._burst({ now: t + 0.006, dur: 0.16, type: 'highpass', freq: 2600, q: 0.5, peak: 0.2 * vol, pan, send: 0.18 })
      if (run) this._burst({ now: t + 0.02, dur: 0.15, type: 'bandpass', freq: 1800, q: 0.6, peak: 0.3 * vol, pan, send: 0.2, sweepTo: 700 })
    }
  }

  creak(pan = 0, vol = 0.18, now = 0) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = now || ctx.currentTime
    const dur = rnd(0.32, 0.6)
    const osc = ctx.createOscillator()
    osc.type = 'sawtooth'
    const base = rnd(55, 95)
    osc.frequency.setValueAtTime(base, t)
    osc.frequency.linearRampToValueAtTime(base * rnd(1.25, 1.9), t + dur * 0.45)
    osc.frequency.linearRampToValueAtTime(base * 0.9, t + dur)
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = rnd(380, 700)
    bp.Q.value = 6
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.06)
    g.gain.setValueAtTime(vol * 0.8, t + dur * 0.65)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    const p = this._panNode(pan)
    osc.connect(bp)
    bp.connect(g)
    g.connect(p)
    p.connect(this.sfx)
    const s = ctx.createGain()
    s.gain.value = 0.35
    p.connect(s)
    s.connect(this.reverb)
    osc.start(t)
    osc.stop(t + dur + 0.05)
  }

  /* ------------------------------ world SFX ------------------------------- */

  flashlightClick(on) {
    if (!this.ready) return
    const t = this.ctx.currentTime
    this._burst({ now: t, dur: 0.018, type: 'highpass', freq: 2700, q: 1, peak: 0.34, pan: 0.1, send: 0.05 })
    this._thump({ now: t, start: 1500, end: 950, dur: 0.018, peak: 0.12, pan: 0.1, send: 0.02 })
    if (on) {
      this._burst({ now: t + 0.07, dur: 0.014, type: 'highpass', freq: 3200, q: 1, peak: 0.22, pan: 0.1, send: 0.04 })
    }
  }

  doorCreak(opening = true, pan = 0) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime
    const dur = 0.95
    const osc = ctx.createOscillator()
    osc.type = 'sawtooth'
    const base = rnd(48, 66)
    osc.frequency.setValueAtTime(base, t)
    osc.frequency.linearRampToValueAtTime(base * (opening ? 1.9 : 1.45), t + dur * 0.3)
    osc.frequency.linearRampToValueAtTime(base * 1.15, t + dur * 0.65)
    osc.frequency.exponentialRampToValueAtTime(base * 1.6, t + dur)
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.setValueAtTime(370, t)
    bp.frequency.linearRampToValueAtTime(760, t + dur * 0.5)
    bp.frequency.linearRampToValueAtTime(480, t + dur)
    bp.Q.value = 7
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.2, t + 0.08)
    g.gain.setValueAtTime(0.16, t + dur * 0.6)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    const p = this._panNode(pan)
    osc.connect(bp)
    bp.connect(g)
    g.connect(p)
    p.connect(this.sfx)
    const s = ctx.createGain()
    s.gain.value = 0.5
    p.connect(s)
    s.connect(this.reverb)
    osc.start(t)
    osc.stop(t + dur + 0.1)
    this._burst({ now: t + dur - 0.05, dur: 0.16, type: 'lowpass', freq: 220, q: 0.8, peak: 0.32, pan, send: 0.4 })
  }

  deviceCreak(pan = 0) {
    if (!this.ready) return
    this.creak(pan, 0.22)
    this._thump({ now: this.ctx.currentTime + 0.02, start: 72, end: 40, dur: 0.25, peak: 0.25, pan, send: 0.3 })
  }

  paperTear() {
    if (!this.ready) return
    const t = this.ctx.currentTime
    for (let i = 0; i < 5; i++) {
      this._burst({ now: t + i * 0.07, dur: 0.09, type: 'bandpass', freq: rnd(1900, 3800), q: 0.8, peak: 0.16, pan: rnd(-0.3, 0.3), send: 0.2 })
    }
  }

  pickup() {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime + 0.01
    ;[523.25, 783.99, 1046.5].forEach((f, i) => {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.value = f * (1 + (i - 1) * 0.002)
      const g = ctx.createGain()
      const st = t + i * 0.055
      g.gain.setValueAtTime(0.0001, st)
      g.gain.linearRampToValueAtTime(0.12 / (i + 1), st + 0.015)
      g.gain.exponentialRampToValueAtTime(0.0001, st + 1.3)
      const p = this._panNode(0.05)
      o.connect(g)
      g.connect(p)
      p.connect(this.sfx)
      const s = ctx.createGain()
      s.gain.value = 0.6
      p.connect(s)
      s.connect(this.reverb)
      o.start(st)
      o.stop(st + 1.4)
    })
    this._thump({ now: t, start: 130, end: 70, dur: 0.12, peak: 0.16, send: 0.25 })
  }

  chime(notes = [392, 523.25, 659.25]) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime + 0.02
    notes.forEach((f, i) => {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.value = f
      const g = ctx.createGain()
      const st = t + i * 0.16
      g.gain.setValueAtTime(0.0001, st)
      g.gain.linearRampToValueAtTime(0.085, st + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, st + 1.8)
      const p = this._panNode(0)
      o.connect(g)
      g.connect(p)
      p.connect(this.sfx)
      const s = ctx.createGain()
      s.gain.value = 0.8
      p.connect(s)
      s.connect(this.reverb)
      o.start(st)
      o.stop(st + 2)
    })
  }

  radioBurst(pan = 0, soft = false) {
    if (!this.ready) return
    const t = this.ctx.currentTime
    this._burst({ now: t, dur: soft ? 0.12 : 0.2, type: 'bandpass', freq: rnd(1700, 2300), q: 2.4, peak: soft ? 0.045 : 0.075, pan, send: 0.1, attack: 0.01 })
    if (!soft) this._thump({ now: t + 0.14, start: 1250, end: 680, dur: 0.035, peak: 0.06, pan, send: 0.06 })
  }

  ghostStep(pan = 0, vol = 0.25) {
    if (!this.ready) return
    const t = this.ctx.currentTime + 0.01
    this._thump({ now: t, start: 72, end: 36, dur: 0.16, peak: vol * 0.8, pan, send: 0.5 })
    this._burst({ now: t, dur: 0.16, type: 'bandpass', freq: 620, q: 0.7, peak: vol * 0.6, pan, send: 0.6, sweepTo: 280 })
    this._burst({ now: t + 0.02, dur: 0.2, type: 'highpass', freq: 2200, q: 0.5, peak: vol * 0.18, pan, send: 0.4 })
  }

  sting(power = 1) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime + 0.01
    const bus = ctx.createGain()
    bus.gain.value = power
    const p = this._panNode(0)
    bus.connect(p)
    p.connect(this.sfx)
    const s = ctx.createGain()
    s.gain.value = 0.6
    p.connect(s)
    s.connect(this.reverb)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(2600, t)
    lp.frequency.exponentialRampToValueAtTime(320, t + 1.8)
    lp.connect(bus)
    ;[55, 58.27, 82.4, 110, 233.1].forEach((f, i) => {
      const o = ctx.createOscillator()
      o.type = i === 4 ? 'triangle' : 'sawtooth'
      o.frequency.setValueAtTime(f, t)
      o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 2.2)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.linearRampToValueAtTime(0.14 / (i * 0.7 + 1), t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4)
      o.connect(g)
      g.connect(lp)
      o.start(t)
      o.stop(t + 2.5)
    })
    // sub drop
    const sub = ctx.createOscillator()
    sub.frequency.setValueAtTime(74, t)
    sub.frequency.exponentialRampToValueAtTime(27, t + 1.4)
    const sg = ctx.createGain()
    sg.gain.setValueAtTime(0.0001, t)
    sg.gain.linearRampToValueAtTime(0.45, t + 0.03)
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 1.7)
    sub.connect(sg)
    sg.connect(p)
    sub.start(t)
    sub.stop(t + 1.8)
    // noise swell
    this._burst({ now: t, dur: 1.2, type: 'bandpass', freq: 500, q: 0.5, peak: 0.24, pan: 0, send: 0.5, sweepTo: 2400, attack: 0.15 })
  }

  jumpscare() {
    if (!this.ready) return
    this.sting(1.8)
    const ctx = this.ctx
    const t = ctx.currentTime + 0.02
    // shrieking strings
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.setValueAtTime(1100 + i * 137, t)
      o.frequency.exponentialRampToValueAtTime(420 + i * 70, t + 0.9)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.linearRampToValueAtTime(0.055, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.05)
      o.connect(g)
      g.connect(this.sfx)
      o.start(t)
      o.stop(t + 1.1)
    }
    this._burst({ now: t, dur: 1.3, type: 'bandpass', freq: 900, q: 0.6, peak: 0.32, send: 0.6, sweepTo: 3200 })
  }

  thunder(power = 0.4) {
    if (!this.ready) return
    const t = this.ctx.currentTime
    this._burst({ now: t, dur: 3.2, type: 'lowpass', freq: 160, q: 0.4, peak: 0.35 * power, send: 0.5, attack: 0.25, sweepTo: 55 })
    this._thump({ now: t, start: 54, end: 25, dur: 2.2, peak: 0.28 * power, send: 0.4, attack: 0.2 })
  }

  whisperBurst(pan = 0, dur = 1.2, vol = 0.06) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    src.loop = true
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.setValueAtTime(1500, t)
    bp.frequency.linearRampToValueAtTime(2500, t + dur * 0.5)
    bp.frequency.linearRampToValueAtTime(1200, t + dur)
    bp.Q.value = 3.5
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.15)
    // syllabic flutter
    for (let i = 0; i < 8; i++) {
      const tt = t + 0.2 + i * (dur - 0.25) / 8
      g.gain.linearRampToValueAtTime(vol * (0.35 + Math.random() * 0.65), tt)
      g.gain.linearRampToValueAtTime(vol * 0.3, tt + 0.06)
    }
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    const p = this._panNode(pan)
    src.connect(bp)
    bp.connect(g)
    g.connect(p)
    p.connect(this.sfx)
    const s = ctx.createGain()
    s.gain.value = 0.8
    p.connect(s)
    s.connect(this.reverb)
    src.start(t, Math.random())
    src.stop(t + dur + 0.1)
  }

  heartbeat(vol = 0.3) {
    if (!this.ready) return
    const t = this.ctx.currentTime + 0.01
    this._thump({ now: t, start: 64, end: 38, dur: 0.13, peak: 0.55 * vol, type: 'sine', send: 0.05 })
    this._thump({ now: t + 0.17, start: 56, end: 34, dur: 0.11, peak: 0.36 * vol, type: 'sine', send: 0.05 })
  }

  killAll() {
    if (!this.ready) return
    // cancel scheduled things gracefully; speech is owned by Game
    this.danger = 0
  }

  /* ------------------------------- per-frame ------------------------------ */

  update(dt, { danger = 0, indoor = false, zone = 'outside' } = {}) {
    if (!this.ready) return
    const ctx = this.ctx
    const now = ctx.currentTime
    this.danger += (danger - this.danger) * Math.min(1, dt * 2.5)
    this.indoor = indoor
    this.zone = zone

    // Environment cross-fades
    const env = indoor ? 1 : 0
    this._lastEnv += (env - this._lastEnv) * Math.min(1, dt * 2.2)
    const e = this._lastEnv
    this.rainOutGain.gain.setTargetAtTime(0.085 * (1 - e) + 0.004, now, 0.35)
    let indoorRain = 0.02
    if (zone === 'lobby' || zone === 'corridor') indoorRain = 0.042
    if (zone === 'wash') indoorRain = 0.06
    if (zone === '404') indoorRain = 0.012
    this.rainInGain.gain.setTargetAtTime(indoorRain * e, now, 0.4)
    this.windGain.gain.setTargetAtTime(0.034 * (1 - e * 0.7), now, 0.5)
    this.roomGain.gain.setTargetAtTime(indoor ? 0.075 : 0.03, now, 0.4)

    // Drone root by room
    const roots = { outside: 46, lobby: 49, corridor: 52, apt203: 47, apt304: 44, apt403: 55, wash: 60, room404: 41 }
    const root = roots[zone] || 48
    if (this._lastRoot !== root) {
      this._lastRoot = root
      for (const d of this.droneOscs) d.osc.frequency.setTargetAtTime(root * d.mul, now, 0.8)
    }
    this.droneGain.gain.setTargetAtTime(indoor ? 0.055 : 0.038, now, 0.6)
    this.humGain.gain.setTargetAtTime(zone === 'wash' ? 0.016 : zone === 'lobby' ? 0.011 : zone === 'corridor' ? 0.004 : 0, now, 0.25)

    // Ghost presence bed
    const gTarget = Math.pow(this.danger, 1.4) * 0.11 + (zone === 'room404' && this.inRitual ? 0.02 : 0)
    this.ghostGain.gain.setTargetAtTime(gTarget, now, 0.3)

    // Creaks
    this.creakTimer -= dt
    if (this.creakTimer <= 0) {
      this.creakTimer = rnd(indoor ? 6 : 11, indoor ? 16 : 22)
      if (Math.random() < 0.75) this.creak(rnd(-0.7, 0.7), rnd(0.06, 0.15))
      else if (indoor) this._burst({ dur: 0.45, type: 'lowpass', freq: 150, q: 0.6, peak: 0.12, pan: rnd(-0.6, 0.6), send: 0.5, attack: 0.06 })
    }

    // Heartbeat
    if (this.danger > 0.14) {
      const interval = 1.12 - this.danger * 0.66
      this.beatTimer -= dt
      if (this.beatTimer <= 0) {
        this.beatTimer = interval
        this.heartbeat(0.25 + this.danger * 0.75)
      }
    } else {
      this.beatTimer = 0
    }
  }
}
