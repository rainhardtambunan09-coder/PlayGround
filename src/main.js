// HIRUKO — game controller.
// Boots the renderer/world, runs the first-person controller, story beats,
// dialogue, chases, documents, mobile controls and the ending.

import * as THREE from 'three'
import '@fontsource/cinzel/latin-400.css'
import '@fontsource/cinzel/latin-600.css'
import '@fontsource/cinzel/latin-700.css'
import '@fontsource/cinzel/latin-800.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-700.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-600-italic.css'
import '@fontsource/cormorant-garamond/latin-700-italic.css'
import './style.css'
import { createTextures } from './textures.js'
import { createWorld, ANCHORS } from './world.js'
import { AudioEngine } from './audio.js'
import { Speech } from './speech.js'

const $ = (id) => document.getElementById(id)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t

function angleLerp(a, b, t) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return a + d * t
}

function fatal(err) {
  console.error('[HIRUKO]', err)
  const el = $('fatal')
  if (!el) return
  el.classList.remove('hidden')
  el.innerHTML = '<div><div style="font-family:var(--title);letter-spacing:.3em;font-size:.7rem;color:#e05a45;margin-bottom:14px">SIGNAL LOST</div><p>HIRUKO could not open its doors.</p><p style="font-size:.9rem;opacity:.7">' +
    String(err?.message || err || 'Unknown error').replace(/</g, '&lt;') + '</p><button class="solid-btn" style="margin-top:18px" onclick="location.reload()">Reload</button></div>'
}

/* ------------------------------------------------------------------ */
/* Narrative documents                                                 */
/* ------------------------------------------------------------------ */

const DOCS = {
  poster: {
    kicker: 'KOBE POLICE · MISSING PERSON',
    title: 'Yui Sato',
    body: `
      <p class="doc-small">行方不明 · LAST SEEN THREE NIGHTS AGO</p>
      <p><strong>Yui Sato, 24.</strong> Last seen at Shirasagi-sō, Room 304, wearing a grey raincoat. She had been researching a local rumour for her university thesis.</p>
      <p>The caretaker reports she asked about <span class="doc-red">Room 404</span> and a children's counting rhyme. She was carrying a red notebook and a small tape recorder.</p>
      <p class="doc-red">“She said the walls were counting.”</p>
      <p class="doc-small">Anyone with information should contact the Kobe Higashinada precinct.</p>`,
  },
  journal: {
    kicker: 'FOUND DOCUMENT · APARTMENT 304',
    title: 'Yui’s Journal',
    body: `
      <p class="doc-small">THREE NIGHTS AGO</p>
      <p><strong>Night 1.</strong> I found the file Takeda keeps behind the counter. In 1998 three children vanished from this block. All of them had been playing the same game: knock four times on the door at the end of the hall.</p>
      <p><strong>Night 2.</strong> The story is older than the building. Hiruko — the leech child — born without limbs and given to the river. Here, someone hid a little girl in 404 and told the others not to answer her counting. <span class="doc-red">Salt for the first night. A taped voice for the second. The doll she loved for the third.</span></p>
      <p><strong>Night 3.</strong> The seals are weakening. If I don't come back, tell him: don't count with her. Give her back her name. The tape is on my desk. The salt is in 203 with Mika. The doll is in 403, with the other children's things.</p>
      <p class="doc-red">If you hear four knocks, do not open your mouth.</p>`,
  },
  board: {
    kicker: 'APARTMENT 304 · PINNED TO THE WALL',
    title: 'Hiruko',
    body: `
      <p class="doc-small">蛭子 · A CHILD GIVEN TO THE RIVER</p>
      <p><strong>Hiruko</strong> — the “leech child” of old folklore, born without limbs and abandoned. In Kobe the story attached itself to this block: <strong>1998, three missing children</strong>, all last seen near the sealed room.</p>
      <p>Every account repeats the same pattern: <span class="doc-red">four rooms, four nights, four counts.</span> She stops at four because nobody ever answers.</p>
      <p>The papers on the right are circled in red: <strong>SALT · 203</strong>, <strong>TAPE · 304</strong>, <strong>DOLL · 403</strong>.</p>
      <p class="doc-red">All three must be brought to the circle in Room 404. Do not open the door alone.</p>
      <p class="doc-small">“Give her a name she can keep.”</p>`,
  },
  drawing: {
    kicker: 'CRAYON ON PAPER · TAPED TO THE WALL',
    title: 'Why won’t you count with me?',
    body: `
      <p class="doc-small">A CHILD'S DRAWING</p>
      <p>A moonlit river under heavy rain. On the bank stands a dark-haired mother, one arm stretched toward the water. In the river, a pale girl in a white dress reaches back with both hands.</p>
      <p class="jp">いち に さん よん</p>
      <p>The numbers are pressed hard into the paper. The fourth is smeared red.</p>
      <p class="doc-red">Underneath, in careful pencil: “why won’t you count with me?”</p>`,
  },
}

/* ------------------------------------------------------------------ */
/* Dialogue lines                                                      */
/* ------------------------------------------------------------------ */

const TAKEDA_FIRST = [
  { who: 'TAKEDA', key: 'takeda', text: 'So. Yui’s brother. She said you would come, eventually.' },
  { who: 'REN', key: 'ren', text: 'Where is she?' },
  { who: 'TAKEDA', key: 'takeda', text: 'Room 304. Third door on the corridor side — though the numbers lie in this building. She was investigating the Hiruko story.' },
  { who: 'TAKEDA', key: 'takeda', text: 'A child born wrong, given to the river. Now she counts doors. When she reaches four...' },
  { who: 'TAKEDA', key: 'takeda', text: 'Salt for the first night. A tape for the second. And the doll Yui left in 403 — the last night belongs to the doll.' },
  { who: 'TAKEDA', key: 'takeda', text: 'I kept 404 sealed for fifty years. Whatever you find in 304, don’t take it into that room unless you mean to finish it.' },
  { who: 'REN', key: 'ren', text: 'And if I don’t?' },
  { who: 'TAKEDA', key: 'takeda', text: 'Then she keeps counting. And you stay here with me.' },
]

const MIKA_FIRST = [
  { who: 'MIKA', key: 'mika', text: 'Don’t— don’t stand in the doorway. You let the counting in.' },
  { who: 'REN', key: 'ren', text: 'You’re Mika. Takeda said you’ve been hiding here.' },
  { who: 'MIKA', key: 'mika', text: 'Three nights. Same as Yui. She was kind. She drew with the children’s crayons on the wall.' },
  { who: 'MIKA', key: 'mika', text: 'She said Hiruko isn’t evil. She’s angry because nobody gave her a proper name or a proper burial. Four is when she stops counting.' },
  { who: 'MIKA', key: 'mika', text: 'Take the salt from the kitchen counter. It’s the only thing in this block that still believes in itself. And if you go to 304, read what Yui wrote.' },
  { who: 'MIKA', key: 'mika', text: 'And stay out of the washroom. The mirrors in this building remember everyone who looks at them.' },
]

const TAPE_LINES = [
  { who: '', key: 'yui', text: '— static —', duration: 1.5, speak: false, audio: 'radio' },
  { who: 'YUI', key: 'yui', text: 'If you’re hearing this, brother, I found the story. Hiruko was a real child. Someone hid her in 404 and left her to count alone.' },
  { who: 'YUI', key: 'yui', text: 'Four nights. Four doors. She counts to four so that somebody will finally answer.' },
  { who: 'HIRUKO', key: 'hiruko', ja: true, text: 'いち... に... さん...', sub: '...one... two... three...', rateMul: 0.82 },
  { who: 'YUI', key: 'yui', text: 'Bring salt, my tape and her doll to the circle in 404. Don’t count with her. Give her a name she can keep.' },
  { who: '', key: 'yui', text: '— the tape clicks off —', duration: 1.4, speak: false, audio: 'radio' },
]

const FINALE_LINES = [
  { who: '', key: 'narrator', text: 'The candles bend toward her. The chalk drinks the light.', duration: 3.2 },
  { who: 'HIRUKO', key: 'hiruko', ja: true, text: 'いち... に... さん... よん...', sub: '...one... two... three... four...', rateMul: 0.78, duration: 5.2 },
  { who: 'REN', key: 'ren', text: 'Yui? ...Yui, I’m here.' },
  { who: 'YUI', key: 'yui', text: 'You came. You always counted after me.' },
  { who: 'HIRUKO', key: 'hiruko', ja: true, text: 'おかあさん... おかあさん...', sub: '...mother... mother...', rateMul: 0.76, duration: 4.8 },
  { who: 'REN', key: 'ren', text: 'She isn’t your mother. But I know what it is to be left waiting.' },
  { who: 'REN', key: 'ren', text: 'Your name was Hiruko. You were a child. You were never a curse.' },
  { who: 'YUI', key: 'yui', text: 'Pour the salt. Give her the doll. Let her hear her own name.' },
  { who: 'HIRUKO', key: 'hiruko', ja: true, text: 'ひるこ...', sub: '...Hiruko...', rateMul: 0.7, duration: 4.0 },
]

/* ------------------------------------------------------------------ */
/* Main game                                                           */
/* ------------------------------------------------------------------ */

async function boot() {
  const canvas = $('scene')
  const isCoarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches
  const isTouch = isCoarse || (navigator.maxTouchPoints > 0 && window.innerWidth < 1024)
  const tier = isTouch ? 'low' : (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 ? 'medium' : 'high')

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: tier !== 'low', alpha: false, stencil: false, powerPreference: 'high-performance' })
  } catch (err) {
    fatal(new Error('WebGL is not available in this browser.'))
    return
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.12
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tier === 'low' ? 1 : tier === 'medium' ? 1.3 : 1.7))
  renderer.setSize(window.innerWidth, window.innerHeight, false)
  renderer.shadowMap.enabled = false

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x050810)
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 190)
  camera.rotation.order = 'YXZ'
  scene.add(camera)

  // Make sure the fonts used inside the procedural canvas textures are ready.
  try {
    await document.fonts.ready
    await Promise.all([
      document.fonts.load('700 24px "Cinzel"'),
      document.fonts.load('700 24px "Shippori Mincho"', '蛭子御札封鎮戻栞白鷺荘塩行方不明佐藤結衣いちにさんよん'),
      document.fonts.load('italic 600 24px "Cormorant Garamond"'),
    ])
  } catch { /* fonts fall back gracefully */ }

  // Let the loading veil paint before the (synchronous) texture/world build.
  await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 20)))

  const T = createTextures(renderer)
  const world = createWorld(scene, T, { tier })
  const audio = new AudioEngine()
  const speech = new Speech()

  // --- flashlight rig (follows the camera)
  const flashLight = new THREE.SpotLight(0xfff0d2, 42, 30, 0.5, 0.55, 1.55)
  flashLight.position.set(0.16, -0.1, 0.05)
  const flashTarget = new THREE.Object3D()
  flashTarget.position.set(0, -0.08, -6)
  camera.add(flashLight, flashTarget)
  flashLight.target = flashTarget
  const fillLight = new THREE.PointLight(0xa9c0dd, 1.1, 5.5, 2)
  fillLight.position.set(0, 0.15, 0.1)
  camera.add(fillLight)

  // --- DOM refs
  const ui = {
    title: $('title-screen'),
    startBtn: $('start-btn'),
    soundBtn: $('sound-btn'),
    loading: $('loading'),
    hud: $('hud'),
    chapterCard: $('chapter-card'),
    chapterNum: $('chapter-num'),
    chapterTitle: $('chapter-title'),
    objChapter: $('objective-chapter'),
    objText: $('objective-text'),
    invItems: {
      salt: document.querySelector('.inv-item[data-item="salt"]'),
      cassette: document.querySelector('.inv-item[data-item="cassette"]'),
      doll: document.querySelector('.inv-item[data-item="doll"]'),
    },
    flashHud: $('flash-hud'),
    flashLabel: $('flash-label'),
    flashBar: $('flash-bar-fill'),
    crosshair: $('crosshair'),
    prompt: $('prompt'),
    promptText: $('prompt-text'),
    subtitle: $('subtitle'),
    subWho: $('subtitle-who'),
    subText: $('subtitle-text'),
    subSub: $('subtitle-sub'),
    toast: $('toast'),
    pause: $('pause-screen'),
    resumeBtn: $('resume-btn'),
    restartBtn: $('restart-btn'),
    doc: $('doc-screen'),
    docKicker: $('doc-kicker'),
    docTitle: $('doc-title'),
    docBody: $('doc-body'),
    docClose: $('doc-close'),
    end: $('end-screen'),
    endKicker: document.querySelector('#end-screen .end-kicker'),
    endTitle: $('end-title'),
    endText: $('end-text'),
    endStats: $('end-stats'),
    againBtn: $('again-btn'),
    jumpscare: $('jumpscare'),
    scareCanvas: $('scare-canvas'),
    danger: $('fx-danger'),
    blackout: $('fx-blackout'),
    white: $('fx-white'),
    mobile: $('mobile-ui'),
    joystick: $('joystick'),
    joystickKnob: $('joystick-knob'),
    btnFlash: $('btn-flash'),
    btnRun: $('btn-run'),
    btnInteract: $('btn-interact'),
    btnPause: $('btn-pause'),
  }
  if (isTouch) document.body.classList.add('touch')

  // --- player + game state
  const EYE = 1.62
  const player = {
    pos: new THREE.Vector3(ANCHORS.spawn[0], 0, ANCHORS.spawn[1]),
    yaw: ANCHORS.yaw,
    pitch: 0,
    vx: 0,
    vz: 0,
    radius: 0.32,
    bobPhase: 0,
    bobAmp: 0,
    stepDist: 0,
  }

  const game = {
    mode: 'loading',
    started: false,
    soundOn: true,
    zone: 'outside',
    prevZone: 'outside',
    entered: false,
    talkedTakeda: false,
    talkedMika: false,
    readJournal: false,
    readBoard: false,
    readPoster: false,
    sawMirror: false,
    items: { salt: false, cassette: false, doll: false },
    allItems: false,
    chasePending: false,
    chaseActive: false,
    chaseGrace: 0,
    chaseStep: 0,
    chaseDist: 99,
    inRitualRoom: false,
    ritualReady: false,
    ritualStarted: false,
    caught: 0,
    danger: 0,
    flashOn: true,
    battery: 100,
    playTime: 0,
    corrSeen: false,
    corrTimer: 0,
    corrHidden: false,
    mirrorCooldown: 0,
    cutscenePhase: '',
    cutsceneTimer: 0,
    caughtTimer: 0,
    respawnIn: 0,
    lastTick: 0,
    finalLinesShown: false,
  }

  const keys = new Set()
  const touch = { joyX: 0, joyY: 0, joyId: null, joyCx: 0, joyCy: 0, run: false, lookId: null, lookX: 0, lookY: 0 }
  let dragging = false
  let dragX = 0
  let dragY = 0
  let chapterTimer = 0
  let toastTimer = 0
  let scareTimer = 0
  let currentTarget = null
  let currentPromptText = ''
  let lastFlashWidth = -1
  const lookDir = new THREE.Vector3()

  /* ----------------------------- dialogue ----------------------------- */

  const dlg = { active: false, lines: [], index: 0, timer: 0, blocking: false, cutscene: false, onDone: null, lock: 0, line: null }

  function hideSubtitle() {
    ui.subtitle.classList.add('hidden')
    ui.subtitle.classList.remove('hiruko', 'yui', 'ren', 'cutscene')
    ui.subWho.textContent = ''
    ui.subText.textContent = ''
    ui.subSub.textContent = ''
  }

  function endDialogueSilently() {
    if (!dlg.active) return
    dlg.active = false
    dlg.lines = []
    dlg.onDone = null
    dlg.line = null
    hideSubtitle()
    speech.stop()
    if (game.mode === 'dialogue') game.mode = 'playing'
  }

  function showDialogueLine() {
    const l = dlg.lines[dlg.index]
    dlg.line = l
    ui.subtitle.classList.remove('hidden', 'hiruko', 'yui', 'ren', 'cutscene')
    if (l.key === 'hiruko' || l.key === 'yui' || l.key === 'ren') ui.subtitle.classList.add(l.key)
    if (dlg.cutscene) ui.subtitle.classList.add('cutscene')
    ui.subWho.textContent = l.who || ''
    ui.subText.textContent = l.text
    ui.subSub.textContent = l.sub || ''
    const base = Math.max(2.1, Math.min(8.0, (l.text.length + (l.sub ? l.sub.length * 0.45 : 0)) * 0.052 + 1.15))
    dlg.timer = l.duration ?? base
    dlg.lock = l.duration && l.duration < 1.8 ? 0.1 : 0.28
    speech.stop()
    if (l.audio === 'radio') audio.radioBurst(0)
    if (game.soundOn && l.speak !== false) {
      if (l.ja) {
        const ok = speech.speak(l.text, 'hiruko', { forceLang: 'ja', rateMul: l.rateMul ?? 1, pitchMul: l.pitchMul ?? 1 })
        if (!ok && l.sub) speech.speak(l.sub, 'hiruko', { rateMul: 0.86, pitchMul: 1.05 })
      } else if (l.who) {
        speech.speak(l.text, l.key || 'narrator', { rateMul: l.rateMul ?? 1, pitchMul: l.pitchMul ?? 1 })
      }
    }
  }

  function startDialogue(lines, opts = {}) {
    if (dlg.active) {
      if (dlg.blocking) return false
      endDialogueSilently()
    }
    if (!lines || !lines.length) return false
    const blocking = opts.blocking !== false
    dlg.active = true
    dlg.lines = lines
    dlg.index = 0
    dlg.blocking = blocking
    dlg.cutscene = !!opts.cutscene
    dlg.onDone = opts.onDone || null
    if (blocking) {
      if (game.mode === 'playing' || game.mode === 'dialogue') game.mode = opts.cutscene ? 'cutscene' : 'dialogue'
      keys.clear()
      clearTouchInput()
      hidePrompt()
    }
    showDialogueLine()
    return true
  }

  function advanceDialogue() {
    if (!dlg.active) return
    if (dlg.lock > 0) return
    dlg.index++
    if (dlg.index >= dlg.lines.length) {
      const done = dlg.onDone
      const wasBlocking = dlg.blocking
      const wasCutscene = dlg.cutscene
      dlg.active = false
      dlg.blocking = false
      dlg.cutscene = false
      dlg.onDone = null
      dlg.line = null
      hideSubtitle()
      speech.stop()
      if (done) {
        done()
      } else if (wasBlocking) {
        game.mode = 'playing'
      }
      if (!done && wasCutscene && game.mode === 'cutscene') game.mode = 'playing'
    } else {
      showDialogueLine()
    }
  }

  function updateDialogue(dt) {
    if (!dlg.active) return
    if (dlg.lock > 0) dlg.lock = Math.max(0, dlg.lock - dt)
    dlg.timer -= dt
    if (dlg.timer <= 0) advanceDialogue()
  }

  /* ------------------------------- HUD -------------------------------- */

  function setObjective(chapter, text) {
    ui.objChapter.textContent = chapter
    ui.objText.textContent = text
  }

  function showChapter(num, title) {
    ui.chapterNum.textContent = num
    ui.chapterTitle.textContent = title
    ui.chapterCard.classList.add('hidden')
    void ui.chapterCard.offsetWidth
    ui.chapterCard.classList.remove('hidden')
    clearTimeout(chapterTimer)
    chapterTimer = setTimeout(() => ui.chapterCard.classList.add('hidden'), 3600)
  }

  function showToast(text, ms = 2500) {
    ui.toast.textContent = text
    ui.toast.classList.remove('hidden')
    ui.toast.style.animation = 'none'
    void ui.toast.offsetWidth
    ui.toast.style.animation = ''
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => ui.toast.classList.add('hidden'), ms)
  }

  function updateInventoryUI() {
    for (const k of ['salt', 'cassette', 'doll']) {
      const el = ui.invItems[k]
      if (el) el.classList.toggle('have', !!game.items[k])
    }
  }

  function refreshObjective() {
    if (!game.started || game.mode === 'ending') return
    if (!game.entered) {
      setObjective('Chapter I · The Gate', 'Enter Shirasagi-sō.')
      return
    }
    if (!game.talkedTakeda) {
      setObjective('Chapter II · The Caretaker', 'Speak with the caretaker behind the counter.')
      return
    }
    if (game.ritualStarted) return
    if (game.inRitualRoom && !game.chaseActive) {
      setObjective('Chapter V · Four', 'Complete the sealing rite at the circle.')
      return
    }
    if (game.allItems) {
      setObjective('Chapter IV · Room 404', 'Run to Room 404. Do not let her catch you.')
      return
    }
    let text
    if (!game.items.cassette) {
      text = game.readJournal
        ? 'Take Yui’s cassette from the desk in Apartment 304.'
        : 'Search Apartment 304 — Yui’s room.'
    } else if (!game.items.salt) {
      text = game.talkedMika
        ? 'Take the salt pouch from the kitchen counter in Apartment 203.'
        : 'Find Mika in Apartment 203 — and the salt.'
    } else if (!game.items.doll) {
      text = 'Find the paper doll in Apartment 403.'
    } else {
      text = 'Return to the corridor.'
    }
    setObjective('Chapter III · What Yui Left Behind', text)
  }

  function updateFlashHud() {
    ui.flashHud.classList.toggle('off', !game.flashOn)
    if (ui.btnFlash) ui.btnFlash.classList.toggle('off', !game.flashOn)
    const w = Math.round(game.battery)
    if (w !== lastFlashWidth) {
      lastFlashWidth = w
      ui.flashBar.style.width = clamp(w, 0, 100) + '%'
    }
    const label = game.flashOn && game.battery < 18 ? 'LOW BATTERY' : 'FLASHLIGHT'
    if (ui.flashLabel.textContent !== label) ui.flashLabel.textContent = label
  }

  function hidePrompt() {
    if (!ui.prompt.classList.contains('hidden')) ui.prompt.classList.add('hidden')
    ui.crosshair.classList.remove('active')
    if (ui.btnInteract) ui.btnInteract.classList.remove('pulse')
    currentTarget = null
    currentPromptText = ''
  }

  function updateFlashlightVisual() {
    let on = game.flashOn && (game.battery > 0 || !game.started)
    if (game.mode === 'title' || game.mode === 'loading') on = false
    if (game.mode === 'ending') on = false
    let boost = 1
    if (on) {
      if (game.battery < 18) {
        const t = performance.now() * 0.001
        boost = 0.5 + 0.32 * Math.sin(t * 31) * Math.sin(t * 7.3) + Math.random() * 0.12
      }
      boost *= 0.96 + Math.sin(performance.now() * 0.017) * 0.04
    }
    flashLight.intensity = on ? 44 * Math.max(0.25, boost) : 0
    fillLight.intensity = on ? 1.15 : 0.35
  }

  function toggleFlashlight() {
    if (game.mode !== 'playing') return
    if (!game.flashOn && game.battery < 5) {
      showToast('The battery needs a moment to recover.', 1800)
      return
    }
    game.flashOn = !game.flashOn
    audio.flashlightClick(game.flashOn)
    updateFlashHud()
  }

  /* ---------------------------- documents ----------------------------- */

  function openDoc(kicker, title, body, onOpen) {
    if (game.mode !== 'playing') return
    if (dlg.active) endDialogueSilently()
    hidePrompt()
    keys.clear()
    clearTouchInput()
    game.mode = 'doc'
    ui.docKicker.textContent = kicker
    ui.docTitle.textContent = title
    ui.docBody.innerHTML = body
    ui.doc.classList.remove('hidden')
    ui.docBody.scrollTop = 0
    speech.stop()
    if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock()
    if (onOpen) onOpen()
  }

  function closeDoc() {
    if (game.mode !== 'doc') return
    ui.doc.classList.add('hidden')
    game.mode = 'playing'
    requestLock()
  }

  /* ----------------------------- pause -------------------------------- */

  function pauseGame() {
    if (game.mode !== 'playing') return
    game.mode = 'paused'
    keys.clear()
    clearTouchInput()
    hidePrompt()
    ui.pause.classList.remove('hidden')
    speech.pause()
    if (audio.ready && audio.ctx && audio.ctx.state === 'running') audio.ctx.suspend().catch(() => {})
    if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock()
  }

  function resumeGame() {
    if (game.mode !== 'paused') return
    ui.pause.classList.add('hidden')
    game.mode = 'playing'
    if (audio.ready && audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume().catch(() => {})
    speech.resume()
    requestLock()
  }

  function requestLock() {
    if (isTouch) return
    if (document.pointerLockElement === canvas) return
    try {
      const p = canvas.requestPointerLock && canvas.requestPointerLock()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    } catch { /* drag-look fallback remains available */ }
  }

  /* ------------------------------ audio ------------------------------- */

  function setSound(on) {
    game.soundOn = on
    ui.soundBtn.textContent = on ? 'Sound: On' : 'Sound: Off'
    ui.soundBtn.setAttribute('aria-pressed', String(on))
    speech.enabled = on
    if (!on) speech.stop()
    if (audio.ready && audio.master && audio.ctx) {
      audio.volume = on ? 0.9 : 0
      audio.master.gain.setTargetAtTime(on ? 0.9 : 0, audio.ctx.currentTime, 0.05)
    }
  }

  /* ------------------------------ jumpscare --------------------------- */

  function drawJumpscare() {
    const c = ui.scareCanvas
    if (!c) return
    const W = 900
    const H = 620
    c.width = W
    c.height = H
    const ctx = c.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#020203'
    ctx.fillRect(0, 0, W, H)
    const cx = W / 2
    const cy = H * 0.52
    // pale face
    const g = ctx.createRadialGradient(cx, cy - 20, 20, cx, cy, 250)
    g.addColorStop(0, '#e7e6da')
    g.addColorStop(0.55, '#b9bdb4')
    g.addColorStop(1, '#3c4341')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(cx, cy, 190, 255, 0, 0, Math.PI * 2)
    ctx.fill()
    // hollow eyes
    for (const sx of [-1, 1]) {
      const ex = cx + sx * 74
      const ey = cy - 38
      const eg = ctx.createRadialGradient(ex, ey, 6, ex, ey, 54)
      eg.addColorStop(0, '#000')
      eg.addColorStop(0.72, '#050607')
      eg.addColorStop(1, 'rgba(5,7,8,0)')
      ctx.fillStyle = eg
      ctx.beginPath()
      ctx.ellipse(ex, ey, 50, 64, sx * 0.1, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(235,238,226,0.92)'
      ctx.beginPath()
      ctx.arc(ex + sx * 4, ey + 6, 5.5, 0, Math.PI * 2)
      ctx.fill()
      // dark tear streak
      ctx.strokeStyle = 'rgba(10,12,12,0.85)'
      ctx.lineWidth = 9
      ctx.beginPath()
      ctx.moveTo(ex, ey + 44)
      ctx.quadraticCurveTo(ex - sx * 8, ey + 110, ex - sx * 4, ey + 180)
      ctx.stroke()
    }
    // gaping mouth
    ctx.fillStyle = '#070506'
    ctx.beginPath()
    ctx.ellipse(cx, cy + 118, 48, 74, 0.02, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(112,16,12,0.75)'
    ctx.beginPath()
    ctx.ellipse(cx, cy + 158, 26, 24, 0, 0, Math.PI * 2)
    ctx.fill()
    // wet black hair
    ctx.strokeStyle = '#040506'
    ctx.lineCap = 'round'
    for (let i = 0; i < 46; i++) {
      const x = cx - 280 + i * 12.6
      ctx.lineWidth = 8 + (i % 5) * 3
      ctx.beginPath()
      ctx.moveTo(x, -20 + (i % 4) * 16)
      ctx.quadraticCurveTo(x + (i % 3 - 1) * 50, cy - 60, x + ((i * 7) % 11 - 5) * 14, cy + 60 + (i % 6) * 38)
      ctx.stroke()
    }
    // pale shoulders
    ctx.fillStyle = 'rgba(185,188,177,0.55)'
    ctx.beginPath()
    ctx.moveTo(cx - 380, H)
    ctx.quadraticCurveTo(cx - 220, cy + 190, cx - 80, cy + 210)
    ctx.lineTo(cx + 80, cy + 210)
    ctx.quadraticCurveTo(cx + 220, cy + 190, cx + 380, H)
    ctx.closePath()
    ctx.fill()
    // glitch slices + grain
    for (let i = 0; i < 16; i++) {
      const y = Math.random() * H
      const h = 2 + Math.random() * 10
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,70,50,0.16)' : 'rgba(120,210,255,0.1)'
      ctx.fillRect(0, y, W, h)
    }
    const vg = ctx.createRadialGradient(cx, cy, 180, cx, cy, 640)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.82)')
    ctx.fillStyle = vg
    ctx.fillRect(0, 0, W, H)
  }

  function showJumpscare() {
    drawJumpscare()
    ui.jumpscare.classList.remove('show')
    void ui.jumpscare.offsetWidth
    ui.jumpscare.classList.add('show')
    clearTimeout(scareTimer)
    scareTimer = setTimeout(() => ui.jumpscare.classList.remove('show'), 1250)
  }

  /* ----------------------------- story -------------------------------- */

  function onEnterLobby() {
    game.entered = true
    world.setFrontDoor(false)
    audio.doorCreak(false, -0.2)
    showChapter('II', 'The Caretaker')
    refreshObjective()
    startDialogue([
      { who: 'TAKEDA', key: 'takeda', text: 'You’re late. Close the door — the rain doesn’t like being let in.', duration: 4.4 },
    ], { blocking: false })
  }

  function talkTakeda() {
    if (!game.talkedTakeda) {
      startDialogue(TAKEDA_FIRST, {
        blocking: true,
        onDone: () => {
          game.talkedTakeda = true
          game.mode = 'playing'
          showChapter('III', 'What Yui Left Behind')
          refreshObjective()
          showToast('Apartments 203, 304 and 403 are unlocked.', 2800)
        },
      })
      return
    }
    let line
    if (!game.items.cassette) line = '304 is down the corridor. Her things are still there. I couldn’t bring myself to move them.'
    else if (!game.items.salt) line = 'The girl in 203 knows about the salt. She’s been hiding there since the second night.'
    else if (!game.items.doll) line = 'The doll is in 403. Yui said the children’s room kept it safe.'
    else line = 'You have all three. Room 404 is at the end of the corridor. Finish it before she finishes counting.'
    startDialogue([{ who: 'TAKEDA', key: 'takeda', text: line }], {
      blocking: true,
      onDone: () => { game.mode = 'playing' },
    })
  }

  function talkMika() {
    if (!game.talkedMika) {
      startDialogue(MIKA_FIRST, {
        blocking: true,
        onDone: () => {
          game.talkedMika = true
          game.mode = 'playing'
          refreshObjective()
        },
      })
      return
    }
    let line
    if (!game.items.salt) line = 'The salt pouch is on the counter by the kettle. Take it. Please.'
    else if (!game.items.cassette) line = 'Yui’s tape is still on her desk in 304. I hear it playing through the wall at night.'
    else if (!game.items.doll) line = 'The doll is in 403, on the dresser. I couldn’t look at it. It has her face.'
    else line = 'You have all three. Go. I’ll keep the lantern lit.'
    startDialogue([{ who: 'MIKA', key: 'mika', text: line }], {
      blocking: true,
      onDone: () => { game.mode = 'playing' },
    })
  }

  function checkAllItems() {
    const all = game.items.salt && game.items.cassette && game.items.doll
    if (all && !game.allItems) {
      game.allItems = true
      game.chasePending = true
      world.unseal404()
      world.setBurst(1)
      audio.doorCreak(true, 0.5)
      audio.sting(0.7)
      showChapter('IV', 'Room 404')
      showToast('The seals on Room 404 have broken.', 3000)
      refreshObjective()
    }
  }

  function pickItem(name) {
    const it = world.items[name]
    if (!it || it.taken || game.items[name]) return
    it.taken = true
    world.hideItem(name)
    game.items[name] = true
    audio.pickup()
    updateInventoryUI()
    if (name === 'salt') showToast('Salt pouch taken — for the first night.', 2400)
    else if (name === 'doll') showToast('Paper doll taken — it is lighter than it should be.', 2600)
    else if (name === 'cassette') {
      showToast('Cassette taken — 3:33 AM.', 2400)
      startDialogue(TAPE_LINES, {
        blocking: true,
        onDone: () => {
          game.mode = 'playing'
          checkAllItems()
          refreshObjective()
        },
      })
      return
    }
    checkAllItems()
    refreshObjective()
  }

  function triggerCorridorGhost() {
    game.corrSeen = true
    game.corrTimer = 2.9
    game.corrHidden = false
    world.setGhost('hidden')
    world.setGhost('corridor', 8.8, 0, -Math.PI / 2)
    world.setBurst(0.8)
    audio.sting(0.42)
    setTimeout(() => audio.ghostStep(-0.15, 0.22), 380)
  }

  function startChase() {
    game.chasePending = false
    game.chaseActive = true
    const spawnX = clamp(player.pos.x - 4.6, -18.2, 17.4)
    world.setGhost('hidden')
    world.setGhost('chase', spawnX, 0.15, Math.PI / 2)
    world.setBurst(1)
    audio.sting(0.85)
    audio.whisperBurst(0.35, 1.3, 0.085)
    game.chaseGrace = 1.1
    game.chaseStep = 0.1
    ui.danger.classList.add('on')
    showToast('RUN TO ROOM 404', 2000)
    refreshObjective()
  }

  function openDoor404(open) {
    const d = world.doors.door404
    if (!d) return
    const opening = open !== undefined ? !!open : !d.open
    if (d.open === opening) return
    world.setDoor('door404', opening)
    audio.doorCreak(opening, 0.3)
  }

  function endChaseEnteredRoom() {
    game.chaseActive = false
    game.chasePending = false
    game.ritualReady = true
    game.inRitualRoom = true
    world.setGhost('hidden')
    ui.danger.classList.remove('on')
    openDoor404(false)
    world.setBurst(0.95)
    audio.sting(0.55)
    showToast('The door slams shut behind you.', 2300)
    startDialogue([
      { who: 'HIRUKO', key: 'hiruko', ja: true, text: '...よん', sub: '...four.', duration: 3.2, rateMul: 0.75 },
    ], { blocking: false })
    refreshObjective()
  }

  function onCaught() {
    game.caught++
    game.chaseActive = false
    game.mode = 'caught'
    game.caughtTimer = 1.65
    keys.clear()
    clearTouchInput()
    hidePrompt()
    ui.danger.classList.remove('on')
    world.setGhost('hidden')
    audio.jumpscare()
    drawJumpscare()
    showJumpscare()
    speech.stop()
    if (dlg.active) endDialogueSilently()
    setTimeout(() => {
      if (game.mode === 'caught' || game.mode === 'playing') ui.blackout.classList.add('on')
    }, 520)
  }

  function updateCaught(dt) {
    game.caughtTimer -= dt
    if (game.caughtTimer <= 0) {
      ui.blackout.classList.remove('on')
      player.pos.set(13.2, 0, 0)
      player.yaw = -Math.PI / 2
      player.pitch = 0
      player.vx = 0
      player.vz = 0
      player.bobAmp = 0
      world.resetChase(3.7, 0.15, Math.PI / 2)
      game.chaseActive = true
      game.chaseGrace = 1.5
      game.chaseStep = 0.1
      ui.danger.classList.add('on')
      game.mode = 'playing'
      showToast('She lets you run. She likes the game.', 2400)
    }
  }

  function startFinale() {
    if (game.mode !== 'playing' || !game.inRitualRoom) return
    game.ritualStarted = true
    game.ritualReady = false
    game.mode = 'cutscene'
    game.cutscenePhase = 'lines'
    keys.clear()
    clearTouchInput()
    hidePrompt()
    world.setGhost('hidden')
    openDoor404(false)
    world.setRitual(1)
    world.setBurst(0.9)
    audio.sting(1.0)
    audio.whisperBurst(0.1, 1.8, 0.08)
    for (const k of ['salt', 'cassette', 'doll']) {
      const el = ui.invItems[k]
      if (el) el.classList.add('have')
    }
    startDialogue(FINALE_LINES, {
      blocking: true,
      cutscene: true,
      onDone: () => {
        game.mode = 'cutscene'
        game.cutscenePhase = 'flash'
        game.cutsceneTimer = 1.05
        world.setBurst(1)
        audio.jumpscare()
        drawJumpscare()
        showJumpscare()
        setTimeout(() => ui.blackout.classList.add('on'), 120)
        setTimeout(() => ui.blackout.classList.remove('on'), 700)
      },
    })
  }

  function updateCutscene(dt) {
    if (game.cutscenePhase === 'flash') {
      game.cutsceneTimer -= dt
      if (game.cutsceneTimer <= 0) {
        game.cutscenePhase = 'white'
        game.cutsceneTimer = 2.0
        world.setRitual(0)
        audio.chime([392, 523.25, 659.25, 783.99])
        ui.white.classList.add('on')
        audio.whisperBurst(-0.1, 1.6, 0.04)
      }
    } else if (game.cutscenePhase === 'white') {
      game.cutsceneTimer -= dt
      if (game.cutsceneTimer <= 0) {
        game.cutscenePhase = ''
        showEndScreen()
      }
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec))
    const m = Math.floor(s / 60)
    return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  }

  function showEndScreen() {
    game.mode = 'ending'
    ui.white.classList.remove('on')
    ui.hud.classList.add('hidden')
    ui.mobile.classList.add('hidden')
    hideSubtitle()
    ui.endKicker.textContent = '4:12 AM · DAWN'
    ui.endTitle.textContent = 'The Fourth Name'
    ui.endText.textContent = 'The rain stopped at 4:12 AM. When the neighbours came at dawn, the door to Room 404 stood open for the first time in fifty years — and two people slept on the tatami, breathing. On the floor, written in salt beside the old chalk circle, were four names. The last one was hers.'
    ui.endStats.innerHTML =
      `<span>Time · ${formatTime(game.playTime)}</span>` +
      `<span>Offerings · 3 / 3</span>` +
      `<span>Caught · ${game.caught}</span>` +
      `<span>Yui · Safe</span>`
    ui.end.classList.remove('hidden')
    speech.stop()
    if (animFrame) cancelAnimationFrame(animFrame)
    animFrame = requestAnimationFrame(frame)
  }

  /* --------------------------- interactables -------------------------- */

  const interactables = [
    {
      id: 'frontdoor',
      pos: new THREE.Vector3(-23.8, 1.2, 5.95),
      r: 2.7,
      dot: 0.25,
      when: () => !game.entered && !world.frontDoor.open,
      prompt: () => 'Enter Shirasagi-sō',
      act: () => {
        audio.doorCreak(true, 0)
        world.setFrontDoor(true)
        showToast('The doors slide open on their own.', 1900)
      },
    },
    {
      id: 'poster',
      pos: new THREE.Vector3(-26.82, 1.55, 6.12),
      r: 2.1,
      dot: 0.25,
      when: () => !game.entered,
      prompt: () => 'Read the missing-person poster',
      act: () => openDoc(DOCS.poster.kicker, DOCS.poster.title, DOCS.poster.body, () => {
        if (!game.readPoster) {
          game.readPoster = true
          startDialogue([{ who: 'REN', key: 'ren', text: 'Three nights in the rain. Someone in this building knows where she went.', duration: 3.6 }], { blocking: false })
        }
      }),
    },
    {
      id: 'vending',
      pos: new THREE.Vector3(-11.3, 1.2, 7.2),
      r: 2.4,
      dot: 0.22,
      when: () => !game.entered,
      prompt: () => 'Inspect the vending machine',
      act: () => {
        audio.deviceCreak(0.2)
        startDialogue([{ who: 'REN', key: 'ren', text: 'Out of order. Something behind the glass is scratching to get out.', duration: 3.8 }], { blocking: false })
      },
    },
    {
      id: 'takeda',
      pos: new THREE.Vector3(-26.95, 1.35, -3.35),
      r: 3.2,
      dot: 0.1,
      prio: 0.25,
      when: () => game.entered && !game.chaseActive,
      prompt: () => 'Talk to the caretaker',
      act: talkTakeda,
    },
    {
      id: 'mika',
      pos: new THREE.Vector3(-13.6, 0.9, -6.05),
      r: 3.2,
      dot: 0.12,
      prio: 0.2,
      when: () => game.talkedTakeda && !game.chaseActive,
      prompt: () => 'Talk to Mika',
      act: talkMika,
    },
    {
      id: 'salt',
      get pos() { return world.items.salt.pos },
      r: 1.9,
      dot: 0.32,
      when: () => game.talkedTakeda && !game.items.salt,
      prompt: () => 'Take the salt pouch',
      act: () => pickItem('salt'),
    },
    {
      id: 'cassette',
      get pos() { return world.items.cassette.pos },
      r: 1.75,
      dot: 0.34,
      when: () => game.talkedTakeda && !game.items.cassette,
      prompt: () => 'Take Yui’s cassette',
      act: () => pickItem('cassette'),
    },
    {
      id: 'doll',
      get pos() { return world.items.doll.pos },
      r: 1.85,
      dot: 0.34,
      when: () => game.talkedTakeda && !game.items.doll,
      prompt: () => 'Take the paper doll',
      act: () => pickItem('doll'),
    },
    {
      id: 'journal',
      pos: new THREE.Vector3(ANCHORS.journal[0], 1.0, ANCHORS.journal[2] - 0.15),
      r: 1.95,
      dot: 0.3,
      when: () => game.talkedTakeda,
      prompt: () => 'Read Yui’s journal',
      act: () => openDoc(DOCS.journal.kicker, DOCS.journal.title, DOCS.journal.body, () => {
        if (!game.readJournal) {
          game.readJournal = true
          refreshObjective()
        }
      }),
    },
    {
      id: 'board',
      pos: new THREE.Vector3(ANCHORS.board[0], ANCHORS.board[1], -8.25),
      r: 2.25,
      dot: 0.42,
      when: () => game.talkedTakeda,
      prompt: () => 'Study the investigation board',
      act: () => openDoc(DOCS.board.kicker, DOCS.board.title, DOCS.board.body, () => {
        if (!game.readBoard) {
          game.readBoard = true
          refreshBoardLine()
        }
      }),
    },
    {
      id: 'drawing203',
      pos: new THREE.Vector3(ANCHORS.drawing[0], ANCHORS.drawing[1], ANCHORS.drawing[2]),
      r: 2.4,
      dot: 0.4,
      when: () => game.talkedTakeda,
      prompt: () => 'Examine the child’s drawing',
      act: () => openDoc(DOCS.drawing.kicker, DOCS.drawing.title, DOCS.drawing.body),
    },
    {
      id: 'washer',
      pos: new THREE.Vector3(-3.72, 0.6, 4.8),
      r: 2.0,
      dot: 0.28,
      when: () => game.talkedTakeda && !game.chaseActive,
      prompt: () => 'Check the washing machine',
      act: () => {
        audio.deviceCreak(-0.25)
        startDialogue([{ who: 'REN', key: 'ren', text: 'The drum is turning. There hasn’t been power in this wing for years.', duration: 3.8 }], { blocking: false })
      },
    },
    {
      id: 'door404',
      pos: new THREE.Vector3(18.82, 1.15, 0),
      r: 2.3,
      dot: 0.22,
      chaseOk: true,
      when: () => game.entered && !game.inRitualRoom && game.mode === 'playing',
      prompt: () => {
        if (!game.allItems) return 'Room 404 — the seals hold'
        if (world.doors.door404.open) return 'Close Room 404'
        return game.chaseActive ? 'Throw open Room 404!' : 'Open Room 404'
      },
      act: () => {
        if (!game.allItems) {
          audio.whisperBurst(-0.1, 0.9, 0.05)
          world.setBurst(0.35)
          showToast('Old talismans seal the door. Three offerings are needed.', 2800)
          return
        }
        openDoor404()
      },
    },
    {
      id: 'ritual',
      pos: new THREE.Vector3(24.0, 1.0, 0),
      r: 3.4,
      dot: 0.28,
      when: () => game.inRitualRoom && game.ritualReady && !game.chaseActive && game.mode === 'playing',
      prompt: () => 'Complete the sealing rite',
      act: startFinale,
    },
  ]

  function refreshBoardLine() {
    if (!dlg.active) {
      startDialogue([{ who: 'REN', key: 'ren', text: 'Salt. Tape. Doll. Everything she circled points to Room 404.', duration: 4.0 }], { blocking: false })
    }
  }

  function addDoorInteract(id, label, opts = {}) {
    const door = world.doors[id]
    if (!door) return
    interactables.push({
      id: 'interact-' + id,
      pos: new THREE.Vector3(door.center[0], 1.15, door.axis === 'x' ? door.center[1] + 0.14 : door.center[1]),
      r: 2.15,
      dot: 0.22,
      when: () => game.entered && !game.chaseActive && game.mode === 'playing',
      prompt: () => {
        if (!game.talkedTakeda) return `${label} — speak with the caretaker first`
        return (door.open ? 'Close ' : 'Open ') + label
      },
      act: () => {
        if (!game.talkedTakeda) {
          startDialogue([{ who: 'TAKEDA', key: 'takeda', text: 'Before you go wandering — talk to me first.', duration: 3.6 }], { blocking: false })
          return
        }
        const opening = !door.open
        world.setDoor(id, opening)
        audio.doorCreak(opening, door.center[0] > 0 ? 0.2 : -0.2)
      },
    })
  }
  addDoorInteract('door203', 'Apartment 203')
  addDoorInteract('door304', 'Apartment 304')
  addDoorInteract('door403', 'Apartment 403')

  function findInteractable() {
    if (game.mode !== 'playing' || !game.started) return null
    camera.getWorldDirection(lookDir)
    const cx = camera.position.x
    const cy = camera.position.y
    const cz = camera.position.z
    let best = null
    let bestScore = -Infinity
    for (const it of interactables) {
      if (game.chaseActive && !it.chaseOk) continue
      if (it.when && !it.when()) continue
      const p = it.pos
      if (!p) continue
      const dx = p.x - cx
      const dy = p.y - cy
      const dz = p.z - cz
      const dist = Math.hypot(dx, dy, dz)
      if (dist > it.r) continue
      const dot = (dx * lookDir.x + dy * lookDir.y + dz * lookDir.z) / (dist || 1)
      if (dot < (it.dot ?? 0.25)) continue
      const score = dot * 1.7 - dist * 0.16 + (it.prio || 0)
      if (score > bestScore) {
        bestScore = score
        best = it
      }
    }
    return best
  }

  function updateInteractUI() {
    if (game.mode !== 'playing') {
      if (currentTarget || currentPromptText) hidePrompt()
      return
    }
    const it = findInteractable()
    currentTarget = it
    if (!it) {
      if (currentPromptText) hidePrompt()
      return
    }
    const text = typeof it.prompt === 'function' ? it.prompt() : it.prompt
    if (text !== currentPromptText) {
      currentPromptText = text
      ui.promptText.textContent = text
      ui.prompt.classList.remove('hidden')
      void ui.prompt.offsetWidth
      ui.prompt.classList.remove('hidden')
    }
    ui.crosshair.classList.add('active')
    if (ui.btnInteract) ui.btnInteract.classList.add('pulse')
  }

  function interact() {
    if (game.mode === 'doc') {
      closeDoc()
      return
    }
    if (dlg.active && dlg.blocking) {
      advanceDialogue()
      return
    }
    if (game.mode !== 'playing') return
    const it = currentTarget || findInteractable()
    if (it && it.act) it.act()
  }

  /* ----------------------------- controls ----------------------------- */

  function clearTouchInput() {
    touch.joyX = 0
    touch.joyY = 0
    touch.joyId = null
    if (ui.joystickKnob) ui.joystickKnob.style.transform = 'translate(0px, 0px)'
    touch.lookId = null
  }

  function applyLook(dx, dy, sens = 0.00225) {
    player.yaw -= dx * sens
    player.pitch = clamp(player.pitch - dy * sens, -1.25, 1.25)
  }

  window.addEventListener('keydown', (e) => {
    const code = e.code
    if (code === 'Escape') {
      if (game.mode === 'doc') {
        closeDoc()
        e.preventDefault()
        return
      }
      if (game.mode === 'paused') {
        resumeGame()
        e.preventDefault()
        return
      }
      if (game.mode === 'playing') {
        pauseGame()
        e.preventDefault()
      }
      return
    }
    if (game.mode === 'doc') {
      if (code === 'KeyE' || code === 'Space' || code === 'Enter') {
        closeDoc()
        e.preventDefault()
      }
      return
    }
    if (game.mode === 'paused' || game.mode === 'title' || game.mode === 'ending') return
    if (code === 'KeyE' || code === 'Space' || code === 'Enter') {
      if (dlg.active && dlg.blocking) {
        if (!e.repeat) advanceDialogue()
        e.preventDefault()
        return
      }
      if (code === 'KeyE' && !e.repeat) {
        interact()
        e.preventDefault()
      }
      return
    }
    if (code === 'KeyF' && !e.repeat) {
      if (game.mode === 'playing') toggleFlashlight()
      return
    }
    if (code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' ||
        code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight' ||
        code === 'ShiftLeft' || code === 'ShiftRight') {
      keys.add(code)
      if (game.started && game.mode !== 'doc') e.preventDefault()
    }
  })

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code)
  })
  window.addEventListener('blur', () => {
    keys.clear()
    clearTouchInput()
  })

  // mouse look: pointer lock, with click-drag fallback when lock is unavailable
  canvas.addEventListener('mousedown', (e) => {
    if (game.mode !== 'playing' || isTouch || e.button !== 0) return
    if (dlg.active && dlg.blocking) {
      advanceDialogue()
      return
    }
    if (document.pointerLockElement === canvas) return
    requestLock()
    dragging = true
    dragX = e.clientX
    dragY = e.clientY
  })
  window.addEventListener('mouseup', () => { dragging = false })
  window.addEventListener('mousemove', (e) => {
    if (game.mode !== 'playing' || isTouch) return
    if (document.pointerLockElement === canvas) {
      applyLook(e.movementX || 0, e.movementY || 0)
    } else if (dragging) {
      applyLook(e.clientX - dragX, e.clientY - dragY)
      dragX = e.clientX
      dragY = e.clientY
    }
  })

  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === canvas
    if (!locked && game.mode === 'playing' && game.started && !isTouch) pauseGame()
  })
  document.addEventListener('pointerlockerror', () => { /* drag fallback stays active */ })

  // touch look on the canvas
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || game.mode !== 'playing') return
    if (touch.lookId !== null) return
    touch.lookId = e.pointerId
    touch.lookX = e.clientX
    touch.lookY = e.clientY
    try { canvas.setPointerCapture(e.pointerId) } catch { /* noop */ }
  })
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'touch' || touch.lookId !== e.pointerId || game.mode !== 'playing') return
    const dx = e.clientX - touch.lookX
    const dy = e.clientY - touch.lookY
    touch.lookX = e.clientX
    touch.lookY = e.clientY
    applyLook(dx * 1.8, dy * 1.8, 0.0024)
  })
  const endTouchLook = (e) => {
    if (e.pointerId === touch.lookId) touch.lookId = null
  }
  canvas.addEventListener('pointerup', endTouchLook)
  canvas.addEventListener('pointercancel', endTouchLook)

  // virtual joystick
  function updateJoystick(e) {
    const dx = e.clientX - touch.joyCx
    const dy = e.clientY - touch.joyCy
    const max = 40
    const len = Math.hypot(dx, dy)
    const k = len > max ? max / len : 1
    const ox = dx * k
    const oy = dy * k
    touch.joyX = ox / max
    touch.joyY = oy / max
    ui.joystickKnob.style.transform = `translate(${ox}px, ${oy}px)`
  }
  ui.joystick.addEventListener('pointerdown', (e) => {
    if (game.mode !== 'playing') return
    e.preventDefault()
    touch.joyId = e.pointerId
    const r = ui.joystick.getBoundingClientRect()
    touch.joyCx = r.left + r.width / 2
    touch.joyCy = r.top + r.height / 2
    try { ui.joystick.setPointerCapture(e.pointerId) } catch { /* noop */ }
    updateJoystick(e)
  })
  ui.joystick.addEventListener('pointermove', (e) => {
    if (touch.joyId !== e.pointerId) return
    e.preventDefault()
    updateJoystick(e)
  })
  const endJoystick = (e) => {
    if (touch.joyId !== e.pointerId) return
    touch.joyId = null
    touch.joyX = 0
    touch.joyY = 0
    ui.joystickKnob.style.transform = 'translate(0px, 0px)'
  }
  ui.joystick.addEventListener('pointerup', endJoystick)
  ui.joystick.addEventListener('pointercancel', endJoystick)

  ui.btnFlash.addEventListener('click', (e) => {
    e.preventDefault()
    toggleFlashlight()
  })
  ui.btnRun.addEventListener('click', (e) => {
    e.preventDefault()
    touch.run = !touch.run
    ui.btnRun.classList.toggle('on', touch.run)
  })
  ui.btnInteract.addEventListener('pointerdown', (e) => {
    e.preventDefault()
    interact()
  })
  ui.btnPause.addEventListener('click', (e) => {
    e.preventDefault()
    pauseGame()
  })

  // UI buttons
  ui.startBtn.addEventListener('click', async () => {
    if (game.started) return
    game.started = true
    ui.title.classList.add('gone')
    ui.loading.classList.add('done')
    ui.hud.classList.remove('hidden')
    if (isTouch) {
      ui.mobile.classList.remove('hidden')
      ui.mobile.setAttribute('aria-hidden', 'false')
    }
    player.pos.set(ANCHORS.spawn[0], 0, ANCHORS.spawn[1])
    player.yaw = ANCHORS.yaw
    player.pitch = 0
    player.vx = player.vz = 0
    player.bobPhase = 0
    player.bobAmp = 0
    player.stepDist = 0
    camera.fov = 70
    camera.updateProjectionMatrix()
    game.mode = 'playing'
    game.playTime = 0
    refreshObjective()
    showChapter('I', 'The Gate')
    updateFlashHud()
    updateFlashlightVisual()
    try {
      await audio.start()
      if (audio.ready && audio.master && audio.ctx) {
        audio.volume = game.soundOn ? 0.9 : 0
        audio.master.gain.setValueAtTime(game.soundOn ? 0.9 : 0, audio.ctx.currentTime)
      }
    } catch { /* audio is optional */ }
    requestLock()
    startDialogue([
      { who: 'REN', key: 'ren', text: 'Shirasagi-sō. 3:33 AM. Three nights of rain, and still no answer from Yui.', duration: 5.0 },
    ], { blocking: false })
  })
  ui.soundBtn.addEventListener('click', () => setSound(!game.soundOn))
  ui.resumeBtn.addEventListener('click', () => resumeGame())
  ui.restartBtn.addEventListener('click', () => location.reload())
  ui.docClose.addEventListener('click', () => closeDoc())
  ui.againBtn.addEventListener('click', () => location.reload())
  ui.end.addEventListener('click', (e) => {
    if (e.target === ui.end) return
  })

  /* ---------------------------- player move --------------------------- */

  function getInput() {
    let fwd = 0
    let strafe = 0
    if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1
    if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1
    if (keys.has('KeyD') || keys.has('ArrowRight')) strafe += 1
    if (keys.has('KeyA') || keys.has('ArrowLeft')) strafe -= 1
    if (Math.abs(touch.joyX) > 0.06 || Math.abs(touch.joyY) > 0.06) {
      strafe += touch.joyX
      fwd += -touch.joyY
    }
    const len = Math.hypot(fwd, strafe)
    if (len > 1) {
      fwd /= len
      strafe /= len
    }
    return { fwd, strafe, mag: Math.min(1, len) }
  }

  function resolveCollisions(pos) {
    const r = player.radius
    for (let iter = 0; iter < 3; iter++) {
      let hit = false
      for (const c of world.colliders) {
        if (!c.enabled) continue
        const minX = c.minX - r
        const maxX = c.maxX + r
        const minZ = c.minZ - r
        const maxZ = c.maxZ + r
        if (pos.x > minX && pos.x < maxX && pos.z > minZ && pos.z < maxZ) {
          const dl = pos.x - minX
          const dr = maxX - pos.x
          const dt = pos.z - minZ
          const db = maxZ - pos.z
          const m = Math.min(dl, dr, dt, db)
          if (m === dl) pos.x = minX
          else if (m === dr) pos.x = maxX
          else if (m === dt) pos.z = minZ
          else pos.z = maxZ
          hit = true
        }
      }
      if (!hit) break
    }
  }

  function surfaceForZone(zone) {
    if (zone === 'outside') return 'asphalt'
    if (zone === 'lobby') return 'tile'
    if (zone === 'wash') return 'tile'
    if (zone === 'room404') return 'tatami'
    return 'wood'
  }

  function updatePlayer(dt) {
    {
      const inp = getInput()
      const running = (keys.has('ShiftLeft') || keys.has('ShiftRight') || touch.run) && inp.fwd > 0.1
      const speed = running ? 3.95 : 2.4
      const sy = Math.sin(player.yaw)
      const cy = Math.cos(player.yaw)
      // camera forward = (-sin yaw, -cos yaw); right = (cos yaw, -sin yaw)
      const tx = (-sy * inp.fwd + cy * inp.strafe) * speed
      const tz = (-cy * inp.fwd - sy * inp.strafe) * speed
      const k = 1 - Math.exp(-dt * 11)
      player.vx += (tx - player.vx) * k
      player.vz += (tz - player.vz) * k
      if (inp.mag < 0.05) {
        const damp = Math.exp(-dt * 14)
        player.vx *= damp
        player.vz *= damp
      }
      const prevX = player.pos.x
      const prevZ = player.pos.z
      player.pos.x += player.vx * dt
      player.pos.z += player.vz * dt
      resolveCollisions(player.pos)
      const moved = Math.hypot(player.pos.x - prevX, player.pos.z - prevZ)
      const movedSpeed = dt > 0 ? moved / dt : 0
      if (moved > 0.0001) {
        const stepLen = running ? 1.08 : 0.78
        player.bobPhase += moved * (Math.PI / stepLen)
        player.stepDist += moved
        if (player.stepDist >= stepLen) {
          player.stepDist -= stepLen
          audio.footstep(surfaceForZone(game.zone), running ? 'run' : 'walk')
        }
      } else {
        player.stepDist = Math.min(player.stepDist, 0.4)
      }
      const targetAmp = clamp(movedSpeed / 2.4, 0, running ? 1.35 : 1)
      player.bobAmp += (targetAmp - player.bobAmp) * Math.min(1, dt * 9)
      // running FOV kick
      const targetFov = running && movedSpeed > 2.6 ? 73.5 : 70
      if (Math.abs(camera.fov - targetFov) > 0.02) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 5)
        camera.updateProjectionMatrix()
      }
    }
  }

  function updateCameraTransform(dt) {
    player.bobAmp += (0 - player.bobAmp) * Math.min(1, dt * 6)
    const bobY = Math.abs(Math.sin(player.bobPhase)) * 0.048 * player.bobAmp
    const roll = Math.sin(player.bobPhase) * 0.013 * player.bobAmp
    camera.position.set(player.pos.x, EYE + bobY, player.pos.z)
    camera.rotation.set(player.pitch, player.yaw, roll)
  }

  function applyCutsceneCamera(dt) {
    player.bobAmp = 0
    const tx = 24.12
    const ty = 1.42
    const tz = 0
    const dx = tx - player.pos.x
    const dz = tz - player.pos.z
    const dy = ty - EYE
    const desiredYaw = Math.atan2(-dx, -dz)
    const desiredPitch = Math.atan2(dy, Math.hypot(dx, dz))
    player.yaw = angleLerp(player.yaw, desiredYaw, Math.min(1, dt * 2.4))
    player.pitch = lerp(player.pitch, desiredPitch, Math.min(1, dt * 2.4))
    const shake = game.cutscenePhase === 'flash' ? (Math.random() - 0.5) * 0.035 : 0
    camera.position.set(player.pos.x + shake * 0.3, EYE + Math.sin(performance.now() * 0.002) * 0.012, player.pos.z)
    camera.rotation.set(player.pitch + shake, player.yaw + shake, shake * 0.6)
  }

  /* ------------------------------ chase ------------------------------- */

  function updateChase(dt) {
    if (!game.chaseActive) return
    if (game.mode !== 'playing') return
    const px = player.pos.x
    const pz = player.pos.z
    // auto-open 404 when the player reaches it during the chase
    const d404 = Math.hypot(px - 19.0, pz - 0.0)
    if (!world.doors.door404.open && d404 < 1.75) openDoor404(true)
    if (game.chaseGrace > 0) game.chaseGrace = Math.max(0, game.chaseGrace - dt)
    const res = world.pursue(dt, px, pz, 2.95)
    const dx = res.x - px
    const dz = res.z - pz
    const dist = Math.hypot(dx, dz)
    game.chaseDist = dist
    const targetDanger = clamp(1 - (dist - 0.9) / 8.5, 0.3, 1)
    game.danger = Math.max(game.danger, targetDanger)
    ui.danger.classList.add('on')
    game.chaseStep -= dt
    if (game.chaseStep <= 0) {
      game.chaseStep = 0.4
      // pan the wet footsteps toward the ghost's side
      const rightX = Math.cos(player.yaw)
      const rightZ = -Math.sin(player.yaw)
      const pan = clamp((dx * rightX + dz * rightZ) / (dist || 1), -0.8, 0.8)
      audio.ghostStep(pan, 0.26 + targetDanger * 0.16)
    }
    if (dist < 0.95 && game.chaseGrace <= 0) onCaught()
  }

  /* ------------------------- world events / story --------------------- */

  function handleWorldEvents(zone) {
    if (world.events.thunder > 0) {
      audio.thunder(world.events.thunder)
      world.events.thunder = 0
    }
    if (world.events.mirror) {
      if (game.mirrorCooldown <= 0) {
        game.mirrorCooldown = 10
        const first = !game.sawMirror
        game.sawMirror = true
        audio.sting(first ? 0.62 : 0.35)
        audio.whisperBurst(0.25, 1.1, 0.065)
        world.setBurst(0.75)
        if (first && !dlg.active) {
          startDialogue([
            { who: 'HIRUKO', key: 'hiruko', ja: true, text: '...みつけた', sub: '...found you.', duration: 3.2, rateMul: 0.7 },
          ], { blocking: false })
        }
      }
    }
  }

  function updateStory(dt, zone) {
    if (game.mirrorCooldown > 0) game.mirrorCooldown = Math.max(0, game.mirrorCooldown - dt)
    if (game.mode !== 'playing') return

    const wasRitual = game.inRitualRoom
    game.inRitualRoom = zone === 'room404'
    if (game.inRitualRoom !== wasRitual) refreshObjective()

    // Entering the lobby/the building for the first time
    if (!game.entered && zone === 'lobby') onEnterLobby()

    // First corridor apparition
    if (game.entered && game.talkedTakeda && !game.corrSeen && zone === 'corridor' && player.pos.x > -12 && !game.chaseActive) {
      triggerCorridorGhost()
    }
    if (game.corrTimer > 0) {
      game.corrTimer -= dt
      const d = Math.hypot(player.pos.x - 8.8, player.pos.z)
      if (game.corrTimer <= 0 || d < 6.2) {
        game.corrTimer = 0
        if (!game.chaseActive) {
          world.setGhost('hidden')
          audio.whisperBurst(0.2, 1.1, 0.06)
          world.setBurst(0.45)
        }
      }
    }

    // The chase begins as soon as the player steps into the corridor with all three offerings
    if (game.chasePending && !game.chaseActive && zone === 'corridor') {
      startChase()
    }

    if (game.chaseActive && game.inRitualRoom) {
      endChaseEnteredRoom()
    }

    if (game.inRitualRoom && game.allItems && !game.chaseActive && !game.ritualReady && !game.ritualStarted) {
      game.ritualReady = true
      refreshObjective()
    }
  }

  /* ----------------------------- title/UI ----------------------------- */

  function setTitleCamera(t) {
    const x = -21.9 + Math.sin(t * 0.065) * 1.1
    const y = 2.05 + Math.sin(t * 0.11) * 0.09
    const z = 15.4 + Math.cos(t * 0.05) * 0.4
    camera.position.set(x, y, z)
    camera.rotation.order = 'YXZ'
    camera.lookAt(-23.8, 2.85, 6.0)
    camera.rotation.z += Math.sin(t * 0.08) * 0.004
  }

  /* ------------------------------ resize ------------------------------ */

  function onResize() {
    const w = window.innerWidth
    const h = window.innerHeight
    camera.aspect = w / Math.max(1, h)
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  window.addEventListener('resize', onResize)
  window.addEventListener('orientationchange', () => setTimeout(onResize, 150))

  // hide mobile UI when paused/doc/ending overlays are on top
  function updateMobileVisibility() {
    if (!isTouch || !game.started) return
    const show = game.mode === 'playing' || game.mode === 'dialogue'
    ui.mobile.classList.toggle('hidden', !show)
    ui.mobile.setAttribute('aria-hidden', String(!show))
  }

  /* ------------------------------ main loop --------------------------- */

  let last = performance.now()
  let elapsed = 0
  let animFrame = 0
  let frameErrorShown = false

  function frame(now) {
    animFrame = requestAnimationFrame(frame)
    const rawDt = (now - last) / 1000
    last = now
    const dt = clamp(rawDt > 0 ? rawDt : 0.016, 0.0001, 0.05)
    elapsed += dt

    try {
      if (game.mode === 'title' || game.mode === 'loading') {
        setTitleCamera(elapsed)
        const focus = { x: ANCHORS.spawn[0], z: ANCHORS.spawn[1] }
        world.update(dt, elapsed, focus, camera)
        world.events.thunder = 0
        world.events.mirror = false
      } else if (game.mode === 'paused' || game.mode === 'doc' || game.mode === 'ending') {
        // frozen simulation; last rendered frame stays underneath the overlay
      } else {
        game.playTime += dt
        updateDialogue(dt)
        if (game.mode === 'playing') {
          updatePlayer(dt)
          updateCameraTransform(dt)
        } else if (game.mode === 'dialogue') {
          player.vx *= Math.exp(-dt * 12)
          player.vz *= Math.exp(-dt * 12)
          updateCameraTransform(dt)
        } else if (game.mode === 'caught') {
          updateCaught(dt)
        } else if (game.mode === 'cutscene') {
          updateCutscene(dt)
          if (game.mode === 'cutscene') applyCutsceneCamera(dt)
        }

        const zone = world.update(dt, elapsed, player.pos, camera)
        game.zone = zone
        if (game.mode !== 'ending') {
          handleWorldEvents(zone)
          updateStory(dt, zone)
          updateInteractUI()
          if (game.mode === 'playing') updateChase(dt)
        }
        // decay danger outside of a chase
        if (!game.chaseActive) {
          const targetDanger = game.inRitualRoom && game.ritualStarted ? 0.55 : 0
          game.danger += (targetDanger - game.danger) * Math.min(1, dt * 1.6)
          if (game.danger < 0.02) game.danger = 0
        }

        // flashlight battery
        if (game.mode === 'playing' || game.mode === 'dialogue' || game.mode === 'cutscene') {
          if (game.flashOn) {
            game.battery = Math.max(0, game.battery - dt * 0.2)
            if (game.battery <= 0 && game.flashOn) {
              game.flashOn = false
              audio.flashlightClick(false)
              showToast('The flashlight dies.', 2000)
            }
          } else {
            game.battery = Math.min(100, game.battery + dt * 0.22)
          }
          updateFlashHud()
          updateFlashlightVisual()
        }

        audio.inRitual = game.ritualStarted
        audio.update(dt, { danger: game.danger, indoor: zone !== 'outside', zone })
      }

      updateMobileVisibility()
      renderer.render(scene, camera)
    } catch (err) {
      if (!frameErrorShown) {
        frameErrorShown = true
        fatal(err)
      }
    }
  }

  // debug / automation hooks (harmless in production)
  window.__HIRUKO__ = {
    game, player, world, audio, speech, camera, renderer, scene, dlg,
    interact, advanceDialogue, pickItem, openDoc, closeDoc, pauseGame, resumeGame,
    startFinale, startChase, onCaught, refreshObjective,
    teleport(x, z, yaw) { player.pos.set(x, 0, z); if (yaw !== undefined) player.yaw = yaw; player.vx = player.vz = 0 },
    get target() { return currentTarget },
    get frameCount() { return Math.round(elapsed * 60) },
  }

  // first render, then lift the loading veil
  last = performance.now()
  setTitleCamera(0)
  world.update(0.016, 0, { x: ANCHORS.spawn[0], z: ANCHORS.spawn[1] }, camera)
  updateFlashHud()
  updateFlashlightVisual()
  renderer.render(scene, camera)
  animFrame = requestAnimationFrame(frame)
  game.mode = 'title'
  ui.loading.classList.add('done')
  window.__HIRUKO_READY__ = true
}

boot().catch(fatal)
