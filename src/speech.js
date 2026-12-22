// HIRUKO — spoken dialogue through the browser's speech synthesiser.
// Voices differ per character; if a device has no voices the game still plays
// perfectly with subtitles and the radio / whisper sound effects.

const PROFILES = {
  takeda: {
    lang: 'en',
    pitch: 0.78,
    rate: 0.9,
    volume: 0.95,
    names: ['daniel', 'google uk english male', 'ryan', 'guy', 'david', 'george', 'james', 'arthur', 'oliver', 'thomas', 'alex', 'mark', 'brian', 'matthew'],
  },
  mika: {
    lang: 'en',
    pitch: 1.08,
    rate: 1.0,
    volume: 0.95,
    names: ['samantha', 'google uk english female', 'aria', 'jenny', 'zira', 'karen', 'moira', 'tessa', 'victoria', 'serena', 'ava', 'susan', 'fiona', 'libby', 'sonia'],
  },
  ren: {
    lang: 'en',
    pitch: 0.94,
    rate: 1.0,
    volume: 0.9,
    names: ['daniel', 'alex', 'david', 'guy', 'google uk english male', 'ryan', 'mark', 'george'],
  },
  yui: {
    lang: 'en',
    pitch: 1.04,
    rate: 0.95,
    volume: 0.9,
    names: ['samantha', 'google uk english female', 'aria', 'jenny', 'karen', 'moira', 'tessa', 'victoria'],
  },
  hiruko: {
    lang: 'en',
    pitch: 1.42,
    rate: 0.76,
    volume: 0.9,
    names: ['samantha', 'google uk english female', 'aria', 'jenny', 'zira', 'karen', 'moira', 'tessa', 'victoria', 'serena'],
  },
  hirukoJa: {
    lang: 'ja',
    pitch: 1.35,
    rate: 0.68,
    volume: 0.95,
    names: ['kyoko', 'google 日本語', 'nanami', 'haruka', 'ayumi', 'sayaka', 'otoya', 'ichiro', 'mizuki'],
  },
  narrator: {
    lang: 'en',
    pitch: 0.86,
    rate: 0.88,
    volume: 0.9,
    names: ['daniel', 'google uk english male', 'david', 'guy', 'ryan', 'george'],
  },
}

function clean(text) {
  return String(text)
    .replace(/[—–]/g, ', ')
    .replace(/[“”]/g, '')
    .replace(/\.\.\./g, '... ')
    .replace(/\s+/g, ' ')
    .trim()
}

export class Speech {
  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
    this.enabled = true
    this.voices = []
    this.currentId = 0
    if (this.supported) {
      const load = () => {
        try {
          this.voices = window.speechSynthesis.getVoices() || []
        } catch {
          this.voices = []
        }
      }
      load()
      try {
        window.speechSynthesis.addEventListener('voiceschanged', load)
      } catch {
        window.speechSynthesis.onvoiceschanged = load
      }
      // Some engines populate late.
      setTimeout(load, 400)
      setTimeout(load, 1500)
    }
  }

  _pick(profile) {
    const wantLang = profile.lang
    const matches = this.voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(wantLang))
    if (!matches.length) return null
    let best = null
    let bestScore = -1
    for (const v of matches) {
      const name = (v.name || '').toLowerCase()
      let score = 0
      for (let i = 0; i < profile.names.length; i++) {
        if (name.includes(profile.names[i])) {
          score += 50 - i * 2
          break
        }
      }
      if (/natural|neural|premium|enhanced/i.test(name)) score += 8
      if (/en-us/i.test(v.lang) && profile.lang === 'en') score += 2
      if (v.localService) score += 1
      if (score > bestScore) {
        bestScore = score
        best = v
      }
    }
    return best || matches[0]
  }

  speak(text, speakerKey = 'ren', { forceLang = null, pitchMul = 1, rateMul = 1 } = {}) {
    if (!this.supported || !this.enabled) return false
    const base = PROFILES[speakerKey] || PROFILES.ren
    const profile = forceLang === 'ja' ? PROFILES.hirukoJa : base
    const voice = this._pick(profile)
    if (!voice) return false
    try {
      const synth = window.speechSynthesis
      synth.cancel()
      const u = new SpeechSynthesisUtterance(clean(text))
      u.voice = voice
      u.lang = voice.lang || (profile.lang === 'ja' ? 'ja-JP' : 'en-US')
      u.pitch = Math.max(0.1, Math.min(2, profile.pitch * pitchMul))
      u.rate = Math.max(0.1, Math.min(2, profile.rate * rateMul))
      u.volume = profile.volume
      const id = ++this.currentId
      u.onend = () => {
        if (this.currentId === id) this.currentId = 0
      }
      u.onerror = () => {}
      synth.speak(u)
      return true
    } catch {
      return false
    }
  }

  stop() {
    if (!this.supported) return
    try {
      this.currentId++
      window.speechSynthesis.cancel()
    } catch {
      /* noop */
    }
  }

  pause() {
    if (!this.supported) return
    try {
      window.speechSynthesis.pause()
    } catch {
      /* noop */
    }
  }

  resume() {
    if (!this.supported) return
    try {
      window.speechSynthesis.resume()
    } catch {
      /* noop */
    }
  }
}
