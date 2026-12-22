import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

import { WORLD, OFUDA_DEFS, SHRINE, POND, isInPond, isPuddle, surfaceAt, walkYAt, getHeight } from './config.js';
import { clamp, lerp, damp, wrapAngle, smoothstep, fmtTime, TAU } from './utils.js';
import { loadTextures, createGfx } from './gfx.js';
import { makeHirukoFaceTexture } from './canvases.js';
import { createWorld, applyEnvironmentMap } from './world.js';
import { Hiruko } from './creature.js';
import { HorrorAudio } from './audio.js';
import { resolveCircle, isFree } from './physics.js';

// ---------------------------------------------------------------------------
// DOM helpers
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const el = {
  canvas: $('scene'),
  fxDread: $('fx-dread'), fxBlood: $('fx-blood'), fxFlash: $('fx-flash'), lookZone: $('look-zone'),
  loadingFill: $('loading-fill'), loadingStatus: $('loading-status'),
  title: $('screen-title'), btnStart: $('btn-start'), btnHowto: $('btn-howto'), btnSettingsTitle: $('btn-settings-title'),
  objectiveLabel: $('objective-label'), objectiveTitle: $('objective-title'), objectiveHint: $('objective-hint'),
  compassStrip: $('compass-strip'), compassMarker: $('compass-marker'), compassKanji: $('compass-marker-kanji'),
  compassDistance: $('compass-distance'), threat: $('threat'), threatText: $('threat-text'),
  sealCount: $('seal-count'), sealSlots: $('seal-slots'),
  reticle: $('reticle'), prompt: $('prompt'), promptKey: $('prompt-key'), promptText: $('prompt-text'), promptSub: $('prompt-sub'),
  staminaFill: $('stamina-fill'), wardChip: $('ward-chip'), wardCount: $('ward-count'),
  btnJournal: $('btn-journal'), btnPause: $('btn-pause'),
  locationCard: $('location-card'),
  toast: $('toast'), toastKanji: $('toast-kanji'), toastLabel: $('toast-label'), toastTitle: $('toast-title'), toastLore: $('toast-lore'),
  endingCaption: $('ending-caption'), endingSkip: null,
  touchUi: $('touch-ui'), joystick: $('joystick'), joystickKnob: $('joystick-knob'),
  tCrouch: $('t-crouch'), tSprint: $('t-sprint'), tWard: $('t-ward'), tWardCount: $('t-ward-count'), tInteract: $('t-interact'),
  modalLayer: $('modal-layer'), modalBackdrop: $('modal-backdrop'),
  modalJournal: $('modal-journal'), modalPause: $('modal-pause'), modalSettings: $('modal-settings'), modalHowto: $('modal-howto'),
  journalList: $('journal-list'), journalFootnote: $('journal-footnote'),
  btnResume: $('btn-resume'), btnPauseJournal: $('btn-pause-journal'), btnSettingsPause: $('btn-settings-pause'),
  btnRestart: $('btn-restart'), btnTitle: $('btn-title'),
  setMaster: $('set-master'), outMaster: $('out-master'),
  setAmbience: $('set-ambience'), outAmbience: $('out-ambience'),
  setEffects: $('set-effects'), outEffects: $('out-effects'),
  setSensitivity: $('set-sensitivity'), outSensitivity: $('out-sensitivity'),
  setGrain: $('set-grain'), outGrain: $('out-grain'),
  setQuality: $('set-quality'), setInvert: $('set-invert'),
  screenDeath: $('screen-death'), deathText: $('death-text'), deathStats: $('death-stats'), btnRetry: $('btn-retry'), btnDeathTitle: $('btn-death-title'),
  screenVictory: $('screen-victory'), victoryStats: $('victory-stats'), btnAgain: $('btn-again'), btnVictoryTitle: $('btn-victory-title'),
  fade: $('fade'), fatal: $('fatal-error')
};

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------
const SETTINGS_KEY = 'hiruko.settings.v1';
const DEFAULT_SETTINGS = {
  master: 90, ambience: 85, effects: 95, sensitivity: 100, grain: 60, quality: 'medium', invert: false
};
let settings = { ...DEFAULT_SETTINGS };
try {
  const raw = localStorage.getItem(SETTINGS_KEY);
  if (raw) settings = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
} catch (err) { /* storage blocked — defaults are fine */ }

function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (err) { /* ignore */ }
}

// ---------------------------------------------------------------------------
// Globals
// ---------------------------------------------------------------------------
let renderer, scene, camera, composer, renderPass, bloomPass, outputPass;
let world, creature, audio, gfx;
let booted = false;
let state = 'loading';
let stateTime = 0;
let tWorld = 0;
let lastNow = performance.now();
let isTouch = false;
let grainEl = null;
let compassW = 340;

const keys = new Set();
const coarse = window.matchMedia('(pointer: coarse)');

// Player
const player = {
  x: WORLD.spawn.x, z: WORLD.spawn.z, y: 0, yT: 0,
  yaw: WORLD.spawn.yaw, pitch: WORLD.spawn.pitch,
  vx: 0, vz: 0, stepDist: 0, bob: 0, bobAmt: 0, kick: 0, eyeOff: 0,
  crouched: false, sprinting: false, exhausted: false, stamina: 1, staminaDelay: 0, moving: false,
  wards: 1, inPond: false
};

// Session statistics & progression
const collected = new Set();
let gameTime = 0;
let deaths = 0;
let wardsUsed = 0;
let checkpoint = null;
let pendingFinal = 0;
let finalStarted = false;
let huntEvents = 0;

// Feedback / transient values
let flashFx = 0;
let shake = 0;
let tensionS = 0;
let creepS = 0;
let toastToken = 0;
let promptSig = '';
let objectiveSig = -1;
let threatSig = '';
let captionText = '';
let wardBurstT = 0;
let stepUiT = 0;

// Title / ending / death timelines
let titleT = 0;
let deathT = 0;
let deathStage = 0;
let endingT = 0;
let endingStage = 0;
let endingFromPos = new THREE.Vector3();
let endingFromQuat = new THREE.Quaternion();
let endingToPos = new THREE.Vector3();
let endingToQuat = new THREE.Quaternion();
let endingLookAt = new THREE.Vector3();
const endingAimMat = new THREE.Matrix4();
const endingAimQuat = new THREE.Quaternion();
const endingLookTmp = new THREE.Vector3();
const endingUp = new THREE.Vector3(0, 1, 0);
const tmpV = new THREE.Vector3();

// Modal management
let activeModal = null;
let modalReturn = null;
let journalOrigin = 'playing';

// Pointer lock
let wasLocked = false;
let expectedUnlock = false;
let lockExitTime = -1e9;
let suppressPauseUntil = 0;

// Touch state
const joyVec = { x: 0, y: 0 };
let joyId = null;
let joyCenter = { x: 0, y: 0 };
let lookPointerId = null;
let lookLast = { x: 0, y: 0 };
let dragLookId = null;
let dragLast = { x: 0, y: 0 };
let touchSprint = false;

// ---------------------------------------------------------------------------
// Small utilities
// ---------------------------------------------------------------------------
function setState(next) {
  state = next;
  stateTime = 0;
  document.body.dataset.state = next;
  if (isTouch && el.lookZone) el.lookZone.style.pointerEvents = next === 'playing' ? 'auto' : 'none';
  if (el.endingSkip) el.endingSkip.style.display = next === 'ending' ? 'block' : 'none';
}

function removeChildren(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

function makeDiv(className, text) {
  const d = document.createElement('div');
  if (className) d.className = className;
  if (text != null) d.textContent = text;
  return d;
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
function setLoading(p, text) {
  if (el.loadingFill) el.loadingFill.style.width = `${Math.round(clamp(p) * 100)}%`;
  if (text && el.loadingStatus) el.loadingStatus.textContent = text;
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

async function boot() {
  try {
    isTouch = coarse.matches || (navigator.maxTouchPoints > 0 && window.innerWidth < 1100);
    setLoading(0.03, 'Raising the moon over Kurose…');

    // WebGL check
    const gl = el.canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL 2 is not available in this browser.');

    renderer = new THREE.WebGLRenderer({ canvas: el.canvas, context: gl, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.08, 460);
    camera.rotation.order = 'YXZ';
    scene.add(camera);

    audio = new HorrorAudio();

    // Fonts (canvas textures depend on them)
    setLoading(0.06, 'Waking the village…');
    try {
      await Promise.race([
        Promise.all([
          document.fonts.load('700 32px "Cinzel"'),
          document.fonts.load('400 32px "Cormorant Garamond"'),
          document.fonts.load('italic 400 32px "Cormorant Garamond"'),
          document.fonts.load('40px "Yuji Syuku"', '蛭子封黒瀬村'),
          document.fonts.ready
        ]),
        new Promise((r) => setTimeout(r, 2500))
      ]);
    } catch (err) { /* fall back to system fonts */ }

    // Textures
    setLoading(0.1, 'Gathering timber and stone…');
    const textures = await loadTextures(renderer, (p) => setLoading(0.1 + p * 0.46));
    gfx = createGfx(textures);
    await nextFrame();

    // World
    setLoading(0.6, 'Drowning the lanterns…');
    await nextFrame();
    world = createWorld(scene, renderer, gfx, audio);
    setLoading(0.84, 'Calling the tide inward…');
    await nextFrame();

    // Environment reflections
    try {
      await applyEnvironmentMap(renderer, scene, RGBELoader);
    } catch (err) { console.warn('Environment map unavailable', err); }
    setLoading(0.93, 'Something stirs beneath the water…');
    await nextFrame();

    // Creature
    creature = new Hiruko(scene, {
      faceTex: makeHirukoFaceTexture(), glowTex: world.glowTex, fogTex: world.fogTex,
      colliders: world.colliders, audio
    });

    // Post-processing chain
    composer = new EffectComposer(renderer);
    renderPass = new RenderPass(scene, camera);
    bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.45, 0.72, 0.8);
    outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    setupGrainLayer();
    applySettingsToScene();
    applyQuality(true);
    bindLookAndTouch();
    resetNewGame();
    setTitleCamera(0);
    renderer.compile(scene, camera);

    setLoading(1, 'Kurose is waiting.');
    await nextFrame();

    booted = true;
    setState('title');
    lastNow = performance.now();
    requestAnimationFrame(frame);
    exposeDebug();
  } catch (err) {
    console.error('Hiruko failed to start:', err);
    el.fatal.hidden = false;
    el.fatal.textContent = `Kurose could not be reached. ${err && err.message ? err.message : 'Your browser may not support WebGL 2.'}`;
    if (el.loadingStatus) el.loadingStatus.textContent = 'The village could not be reached.';
  }
}

function setupGrainLayer() {
  grainEl = document.createElement('div');
  grainEl.setAttribute('aria-hidden', 'true');
  grainEl.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none;mix-blend-mode:overlay;background-repeat:repeat;';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="180" height="180" filter="url(%23n)" opacity="0.85"/></svg>`;
  grainEl.style.backgroundImage = `url("data:image/svg+xml,${svg.replace(/#/g, '%23')}")`;
  grainEl.style.backgroundSize = '180px 180px';
  el.canvas.parentNode.insertBefore(grainEl, el.canvas.nextSibling);

  const skip = document.createElement('div');
  skip.className = 'ending-skip';
  skip.textContent = 'Click or press Space to skip';
  skip.style.display = 'none';
  document.getElementById('hud').appendChild(skip);
  el.endingSkip = skip;
}

function applySettingsToScene() {
  if (!audio) return;
  audio.setVolumes({ master: settings.master / 100, ambience: settings.ambience / 100, effects: settings.effects / 100 });
  if (grainEl) grainEl.style.opacity = String((settings.grain / 100) * 0.28);
}

function applyQuality(force = false) {
  if (!renderer) return;
  const q = settings.quality;
  const dpr = window.devicePixelRatio || 1;
  let pr = Math.min(dpr, 1.5);
  let strength = 0.42;
  let radius = 0.72;
  let threshold = 0.8;
  let shadowSize = 2048;
  const usePost = q !== 'low';
  if (q === 'low') { pr = Math.min(dpr, 1); shadowSize = 1024; }
  else if (q === 'high') { pr = Math.min(dpr, 2); strength = 0.62; radius = 0.8; threshold = 0.74; shadowSize = 3072; }

  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  if (composer) {
    composer.setPixelRatio(pr);
    composer.setSize(window.innerWidth, window.innerHeight);
  }
  if (bloomPass) {
    bloomPass.strength = strength;
    bloomPass.radius = radius;
    bloomPass.threshold = threshold;
  }
  renderer.shadowMap.enabled = true;
  if (world && world.moonLight) {
    const sh = world.moonLight.shadow;
    if (sh.mapSize.x !== shadowSize || force) {
      sh.mapSize.set(shadowSize, shadowSize);
      if (sh.map) { sh.map.dispose(); sh.map = null; }
      sh.needsUpdate = true;
    }
  }
  renderUsePost = usePost;
}
let renderUsePost = true;

function onResize() {
  if (!renderer) return;
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  if (composer) composer.setSize(w, h);
  const win = document.querySelector('.compass-window');
  if (win) compassW = win.clientWidth || 340;
}

// ---------------------------------------------------------------------------
// Title camera & attract mode
// ---------------------------------------------------------------------------
function setTitleCamera() {
  const tc = WORLD.titleCam;
  camera.position.set(tc.x, tc.y, tc.z);
  camera.up.set(0, 1, 0);
  camera.lookAt(tc.lookX, tc.lookY, tc.lookZ);
  camera.fov = 52;
  camera.updateProjectionMatrix();
}

function updateTitle(dt) {
  titleT += dt;
  const tc = WORLD.titleCam;
  camera.position.set(
    tc.x + Math.sin(titleT * 0.055) * 1.7 + Math.sin(titleT * 0.13) * 0.3,
    tc.y + Math.sin(titleT * 0.09) * 0.4,
    tc.z + Math.cos(titleT * 0.045) * 0.7
  );
  camera.lookAt(tc.lookX + Math.sin(titleT * 0.07) * 1.5, tc.lookY + Math.sin(titleT * 0.11) * 0.3, tc.lookZ);
  camera.fov = damp(camera.fov, 52, 2.5, dt);
  camera.updateProjectionMatrix();
  world.update(dt, tWorld, camera);
  audio.update(dt, { state: 'title', tension: 0, creep: 0.05, hunted: false });
  tensionS = damp(tensionS, 0.1, 2, dt);
  el.fxDread.style.opacity = String(Math.max(0.12 * (0.5 + settings.grain / 100), tensionS * 0.5));
  el.fxBlood.style.opacity = '0';
  el.fxFlash.style.opacity = String(flashFx = Math.max(0, flashFx - dt * 2.2));
}

// ---------------------------------------------------------------------------
// New game / reset
// ---------------------------------------------------------------------------
function resetOfuda() {
  for (const o of world.ofuda) {
    o.collected = false;
    o.mesh.visible = true;
    const u = o.mesh.userData;
    if (u.mat) { u.mat.emissiveIntensity = 0.72; u.mat.color.setHex(0xffffff); }
    if (u.beam) u.beam.visible = true;
    if (u.glow) u.glow.visible = true;
    if (u.halo) u.halo.visible = true;
  }
  for (const mat of world.sealMats) {
    mat.color.setHex(0x4e4a41);
    mat.emissiveIntensity = 0.02;
  }
  if (world.ofudaTextures) { /* textures are shared and untouched */ }
}

function resetSealSlots() {
  removeChildren(el.sealSlots);
  OFUDA_DEFS.forEach((def) => {
    const s = makeDiv('seal-slot', def.kanji);
    s.dataset.seal = def.id;
    s.title = def.seal;
    el.sealSlots.appendChild(s);
  });
}

function resetPlayerToSpawn() {
  player.x = WORLD.spawn.x;
  player.z = WORLD.spawn.z;
  player.yaw = WORLD.spawn.yaw;
  player.pitch = WORLD.spawn.pitch;
  player.vx = 0; player.vz = 0;
  player.stepDist = 0; player.bob = 0; player.kick = 0; player.eyeOff = WORLD.eyeHeight;
  player.y = walkYAt(player.x, player.z); player.yT = player.y;
  player.crouched = false; player.sprinting = false; player.exhausted = false;
  player.stamina = 1; player.staminaDelay = 0; player.moving = false;
  updateCrouchButton();
}

function resetNewGame() {
  collected.clear();
  checkpoint = null;
  gameTime = 0; deaths = 0; wardsUsed = 0;
  pendingFinal = 0; finalStarted = false; huntEvents = 0;
  flashFx = 0; shake = 0; tensionS = 0; creepS = 0;
  deathT = 0; deathStage = 0; endingT = 0; endingStage = 0;
  objectiveSig = -1; threatSig = ''; promptSig = '';
  setThreat(false);
  player.wards = 1;
  resetOfuda();
  resetSealSlots();
  resetPlayerToSpawn();
  if (creature) creature.reset();
  if (world) world.setDawn(0);
  el.screenDeath.hidden = true;
  el.screenVictory.hidden = true;
  el.modalLayer.hidden = true;
  activeModal = null; modalReturn = null;
  el.fade.classList.remove('opaque');
  el.fxBlood.style.opacity = '0';
  el.fxFlash.style.opacity = '0';
  el.locationCard.hidden = true;
  el.locationCard.classList.remove('show');
  el.endingCaption.classList.remove('show');
  captionText = '';
  hidePrompt(true);
  clearToast();
  updateObjective();
  updateWards(false);
  updateSealHud();
  updateStaminaHud();
  updateCompass();
  renderJournal();
  clearCaption();
}

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------
function updateWards(burst = false) {
  el.wardCount.textContent = `× ${player.wards}`;
  el.tWardCount.textContent = String(player.wards);
  el.wardChip.classList.toggle('empty', player.wards <= 0);
  if (burst) {
    el.wardChip.classList.remove('burst');
    void el.wardChip.offsetWidth;
    el.wardChip.classList.add('burst');
  }
}

function updateSealHud(popIndex = -1) {
  el.sealCount.textContent = `${collected.size} / 7`;
  const slots = el.sealSlots.children;
  for (let i = 0; i < slots.length; i++) {
    const has = collected.has(i);
    slots[i].classList.toggle('collected', has);
    if (i === popIndex) {
      slots[i].classList.remove('pop');
      void slots[i].offsetWidth;
      slots[i].classList.add('pop');
    }
  }
}

function nearestUncollected(px, pz) {
  let best = null, bestD = Infinity;
  for (const o of world.ofuda) {
    if (collected.has(o.index)) continue;
    const d = Math.hypot(o.def.x - px, o.def.z - pz);
    if (d < bestD) { bestD = d; best = o; }
  }
  return best;
}

function updateObjective() {
  const n = collected.size;
  if (n === objectiveSig) return;
  objectiveSig = n;
  let label, title, hint;
  if (n === 0) {
    label = 'The Seven Seals';
    title = 'Recover the seven seals';
    hint = 'Listen for the paper bells. The first seal waits in the village square.';
  } else if (n < 7) {
    label = `Seal ${n} of 7 recovered`;
    title = n === 1 ? 'The village has noticed you' : 'Recover the seven seals';
    const next = nearestUncollected(player.x, player.z);
    hint = next ? `The next seal: ${next.def.hint}` : 'Search the village for the remaining seals.';
  } else {
    label = 'The Final Seal';
    title = 'Ring the great bell';
    hint = 'Nagi Shrine, at the northern cliff’s edge. Hold your nerve until dawn.';
  }
  el.objectiveLabel.textContent = label;
  el.objectiveTitle.textContent = title;
  el.objectiveHint.textContent = hint;
}

function updateStaminaHud() {
  const pct = Math.round(player.stamina * 100);
  el.staminaFill.style.width = `${pct}%`;
  const meter = el.staminaFill.parentElement;
  if (meter) meter.classList.toggle('low', player.stamina < 0.26);
}

function updateCompass() {
  if (!world) return;
  const halfSpan = 1.16; // radians visible from centre to edge
  const halfW = compassW / 2;
  const ticks = el.compassStrip.children;
  for (let i = 0; i < ticks.length; i++) {
    const tick = ticks[i];
    const rel = wrapAngle(Number(tick.dataset.bearing) + player.yaw);
    const visible = Math.abs(rel) < halfSpan * 1.08;
    if (!visible) {
      if (tick.style.display !== 'none') tick.style.display = 'none';
      continue;
    }
    if (tick.style.display === 'none') tick.style.display = '';
    tick.style.left = `${halfW + (rel / halfSpan) * halfW}px`;
  }

  // Marker: nearest unrecovered seal, or the shrine bell when all seven are held.
  let tx, tz, kanji, dist;
  const next = collected.size >= 7 ? null : nearestUncollected(player.x, player.z);
  if (next) {
    tx = next.def.x; tz = next.def.z; kanji = next.def.kanji;
  } else {
    tx = SHRINE.bell.x; tz = SHRINE.bell.z; kanji = '鐘';
  }
  dist = Math.hypot(tx - player.x, tz - player.z);
  const bearing = Math.atan2(tx - player.x, -(tz - player.z));
  const rel = wrapAngle(bearing + player.yaw);
  const clamped = clamp(rel, -halfSpan * 0.94, halfSpan * 0.94);
  el.compassMarker.style.left = `${50 + (clamped / halfSpan) * 50}%`;
  if (el.compassKanji.textContent !== kanji) el.compassKanji.textContent = kanji;
  el.compassDistance.textContent = `${Math.max(1, Math.round(dist))} m`;
}

function setThreat(show, text, calm) {
  const sig = show ? `${text}|${calm ? 1 : 0}` : 'off';
  if (sig === threatSig) return;
  threatSig = sig;
  if (!show) { el.threat.classList.remove('show'); return; }
  el.threatText.textContent = text;
  el.threat.classList.toggle('calm', !!calm);
  el.threat.classList.add('show');
}

function showToast(kanji, label, title, lore, duration = 6200) {
  const token = ++toastToken;
  el.toastKanji.textContent = kanji;
  el.toastLabel.textContent = label;
  el.toastTitle.textContent = title;
  el.toastLore.textContent = lore;
  el.toast.hidden = false;
  void el.toast.offsetWidth;
  el.toast.classList.add('show');
  setTimeout(() => {
    if (token !== toastToken) return;
    el.toast.classList.remove('show');
    setTimeout(() => { if (token === toastToken) el.toast.hidden = true; }, 550);
  }, duration);
}

function clearToast() {
  toastToken++;
  el.toast.classList.remove('show');
  el.toast.hidden = true;
}

function showLocationCard() {
  el.locationCard.hidden = false;
  el.locationCard.classList.remove('show');
  void el.locationCard.offsetWidth;
  el.locationCard.classList.add('show');
  setTimeout(() => { el.locationCard.hidden = true; el.locationCard.classList.remove('show'); }, 5200);
}

function setPrompt(visible, key, text, sub, deny = false) {
  const sig = visible ? `${key}|${text}|${sub}|${deny ? 1 : 0}` : 'off';
  if (sig === promptSig) return;
  promptSig = sig;
  if (!visible) {
    el.prompt.hidden = true;
    el.reticle.classList.remove('active');
    return;
  }
  el.promptKey.textContent = key;
  el.promptText.textContent = text;
  el.promptSub.textContent = sub || '';
  el.prompt.classList.toggle('deny', !!deny);
  el.prompt.hidden = false;
  el.reticle.classList.toggle('active', !deny);
}

function hidePrompt(force = false) {
  if (force) promptSig = '';
  promptSig = 'off';
  el.prompt.hidden = true;
  el.reticle.classList.remove('active');
}

function renderJournal() {
  removeChildren(el.journalList);
  OFUDA_DEFS.forEach((def, i) => {
    const has = collected.has(i);
    const item = makeDiv(`journal-item${has ? ' collected' : ''}`);
    item.appendChild(makeDiv('journal-kanji', def.kanji));
    const body = makeDiv('journal-body');
    body.appendChild(makeDiv('journal-label', has ? def.seal : 'Unrecovered'));
    body.appendChild(makeDiv('journal-title', def.title));
    body.appendChild(makeDiv('journal-text', has ? def.lore : def.hint));
    item.appendChild(body);
    item.appendChild(makeDiv('journal-order', `0${i + 1}`));
    el.journalList.appendChild(item);
  });
  el.journalFootnote.textContent = collected.size >= 7
    ? 'All seven seals are in your hand. Ring the bell at Nagi Shrine.'
    : `${collected.size} of 7 seals recovered. Recovered seals reveal the words written beneath them.`;
}

function buildCompass() {
  removeChildren(el.compassStrip);
  const labels = ['N', '', 'NE', '', 'E', '', 'SE', '', 'S', '', 'SW', '', 'W', '', 'NW', ''];
  const cardinals = new Set(['N', 'E', 'S', 'W']);
  for (let i = 0; i < 16; i++) {
    const bearing = (i * Math.PI) / 8; // 0 = north, clockwise
    const label = labels[i] || '·';
    const tick = makeDiv(`compass-tick${cardinals.has(label) ? ' cardinal' : ''}`, label);
    tick.dataset.bearing = String(bearing);
    el.compassStrip.appendChild(tick);
  }
}

function statMarkup(stats) {
  return stats.map(([label, value, accent]) =>
    `<div class="stat${accent ? ' accent' : ''}"><span class="stat-label">${label}</span><span class="stat-value">${value}</span></div>`
  ).join('');
}

// ---------------------------------------------------------------------------
// Game flow
// ---------------------------------------------------------------------------
function beginPlayFromTitle() {
  clearCaption();
  if (world) {
    resetNewGame();
    setState('playing');
    player.y = walkYAt(player.x, player.z);
    player.yT = player.y;
    camera.fov = 68;
    camera.updateProjectionMatrix();
    camera.rotation.set(player.pitch, player.yaw, 0);
    const win = document.querySelector('.compass-window');
    if (win) compassW = win.clientWidth || compassW;
    updateObjective();
    updateStaminaHud();
    updateCompass();
    showLocationCard();
    lockPointer();
  }
}

function pauseGame() {
  if (state !== 'playing') return;
  setState('paused');
  keys.clear();
  joyReset();
  touchSprint = false;
  updateSprintButton();
  hidePrompt();
  releasePointerLock();
  activeModal = 'pause';
  modalReturn = null;
  showModal('pause');
  audio.uiClick();
}

function resumeGame() {
  if (state !== 'paused') return;
  hideModalLayer();
  activeModal = null; modalReturn = null;
  setState('playing');
  lockPointer();
  audio.uiClick();
}

function toTitle() {
  releasePointerLock();
  keys.clear();
  joyReset();
  touchSprint = false;
  updateSprintButton();
  hideModalLayer();
  if (world) resetNewGame();
  clearCaption();
  setTitleCamera();
  titleT = 0;
  setState('title');
}

function openModal(id, from = 'title') {
  activeModal = id;
  modalReturn = from;
  showModal(id);
  audio.uiClick();
}

function showModal(id) {
  el.modalLayer.hidden = false;
  for (const m of [el.modalJournal, el.modalPause, el.modalSettings, el.modalHowto]) {
    m.hidden = m.id !== `modal-${id}`;
  }
}

function hideModalLayer() {
  el.modalLayer.hidden = true;
  for (const m of [el.modalJournal, el.modalPause, el.modalSettings, el.modalHowto]) m.hidden = true;
}

function openJournal() {
  if (state === 'playing') {
    journalOrigin = 'playing';
    setState('paused');
    keys.clear();
    joyReset();
    hidePrompt();
    releasePointerLock();
  } else if (state === 'paused' && activeModal === 'pause') {
    journalOrigin = 'paused';
  } else {
    return;
  }
  activeModal = 'journal';
  renderJournal();
  showModal('journal');
  audio.uiClick();
}

function closeTopModal() {
  if (!activeModal) { hideModalLayer(); return; }
  if (activeModal === 'journal') {
    const origin = journalOrigin;
    activeModal = null;
    hideModalLayer();
    audio.uiClick();
    if (origin === 'playing' && state === 'paused') resumeGame();
    else if (origin === 'paused' && state === 'paused') { activeModal = 'pause'; showModal('pause'); }
    return;
  }
  if (activeModal === 'settings' || activeModal === 'howto') {
    const ret = modalReturn;
    activeModal = null;
    audio.uiClick();
    if (ret === 'pause' && state === 'paused') { activeModal = 'pause'; modalReturn = null; showModal('pause'); }
    else { modalReturn = null; hideModalLayer(); }
    return;
  }
  if (activeModal === 'pause') {
    activeModal = null;
    hideModalLayer();
    resumeGame();
  }
}

// ---------------------------------------------------------------------------
// Interaction: seals, bell, wards
// ---------------------------------------------------------------------------
function findCheckpoint(def) {
  const candidates = [
    [def.x, def.z + 1.7], [def.x + 1.7, def.z], [def.x - 1.7, def.z], [def.x, def.z - 1.7],
    [def.x + 2.4, def.z + 2.4], [def.x - 2.4, def.z + 2.4], [def.x + 2.4, def.z - 2.4], [def.x - 2.4, def.z - 2.4]
  ];
  for (const [cx, cz] of candidates) {
    if (isInPond(cx, cz)) continue;
    if (!isFree(cx, cz, 0.42, world.colliders, WORLD.bounds, 1.4)) continue;
    if (walkYAt(cx, cz) < 3.2) continue;
    return { x: cx, z: cz };
  }
  return { x: WORLD.spawn.x, z: WORLD.spawn.z };
}

function takeSeal(o) {
  if (!o || o.collected || state !== 'playing') return;
  o.collected = true;
  collected.add(o.index);
  o.mesh.visible = false;
  world.setSealCollected(o.index);
  audio.pickup();
  flashFx = Math.max(flashFx, 0.5);

  player.wards = Math.min(7, player.wards + 1);
  updateWards(true);

  // Checkpoint just beside the seal for the next waking.
  const cp = findCheckpoint(o.def);
  const faceYaw = Math.atan2(-(o.def.x - cp.x), -(o.def.z - cp.z));
  checkpoint = { x: cp.x, z: cp.z, yaw: Number.isFinite(faceYaw) ? faceYaw : 0 };

  const n = collected.size;
  showToast(o.def.kanji, o.def.seal, o.def.title, o.def.lore, 7000);
  updateSealHud(o.index);
  updateObjective();
  renderJournal();
  updateCompass();

  if (n === 1) {
    creature.activate();
  }
  if (n >= 7) {
    pendingFinal = 1.0;
    finalStarted = false;
    world.lightning.trigger(0.9, 0.5, true);
  } else if (n === 2) {
    // Two seals are enough to wake its hunger — speed the first stalking along.
    if (creature.mode === 'dormant' && creature.armed) creature.timer = Math.min(creature.timer, 4.5);
    else if (creature.mode === 'lurk') creature.lurkTimer = Math.min(creature.lurkTimer, 6);
  }
}

function useWard() {
  if (state !== 'playing') return;
  if (player.wards <= 0) {
    audio.deny();
    showToast('封', 'No wards remain', 'The salt is spent', 'Every seal you recover restores one Ward.', 3600);
    return;
  }
  const ok = creature.repel(player.x, player.z, 9);
  if (!ok) {
    audio.deny();
    // Quick pulse on the ward chip so the key press still registers visually.
    el.wardChip.classList.remove('burst');
    void el.wardChip.offsetWidth;
    showToast('封', 'The ward stirs', 'Nothing near to bind', 'Salt-light only reaches the leech child within about thirteen paces.', 3200);
    return;
  }
  player.wards -= 1;
  wardsUsed += 1;
  updateWards(true);
  audio.flare();
  setTimeout(() => { if (audio) audio.repel(); }, 130);
  flashFx = 1;
  shake = Math.max(shake, 0.8);
  tensionS = Math.min(tensionS, 0.25);
}

function tryInteract(nearest, bellNear) {
  if (nearest) { takeSeal(nearest); return; }
  if (bellNear) {
    if (collected.size >= 7) ringBell();
    else {
      audio.deny();
      showToast('封', 'The bell is bound', `${collected.size} of 7 seals recovered`, 'The rope will not move while even one seal ofuda is missing.', 3600);
    }
  }
}

// ---------------------------------------------------------------------------
// Pointer lock
// ---------------------------------------------------------------------------
function lockPointer() {
  if (isTouch || !el.canvas.requestPointerLock) return;
  suppressPauseUntil = performance.now() + 350;
  try {
    const p = el.canvas.requestPointerLock();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (err) { /* lock unavailable — drag look still works */ }
}

function releasePointerLock() {
  if (document.pointerLockElement) {
    expectedUnlock = true;
    try { document.exitPointerLock(); } catch (err) { /* ignore */ }
  }
}

// ---------------------------------------------------------------------------
// Touch & mouse look
// ---------------------------------------------------------------------------
function applyLook(dx, dy) {
  const s = 0.0021 * (settings.sensitivity / 100);
  player.yaw = wrapAngle(player.yaw - dx * s);
  player.pitch = clamp(player.pitch - dy * s * (settings.invert ? -1 : 1), -1.22, 1.22);
}

function joyReset() {
  joyVec.x = 0; joyVec.y = 0;
  joyId = null;
  if (el.joystickKnob) el.joystickKnob.style.transform = 'translate(0px, 0px)';
}

function updateJoyFromEvent(e) {
  const max = 42;
  let dx = (e.clientX - joyCenter.x) / max;
  let dy = (e.clientY - joyCenter.y) / max;
  const len = Math.hypot(dx, dy);
  if (len > 1) { dx /= len; dy /= len; }
  joyVec.x = dx; joyVec.y = dy;
  el.joystickKnob.style.transform = `translate(${dx * max}px, ${dy * max}px)`;
}

function bindLookAndTouch() {
  const win = el.canvas.parentNode;
  // Joystick
  el.joystick.addEventListener('pointerdown', (e) => {
    if (state !== 'playing') return;
    e.preventDefault();
    const r = el.joystick.getBoundingClientRect();
    joyCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    joyId = e.pointerId;
    try { el.joystick.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    updateJoyFromEvent(e);
  });
  el.joystick.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyId) return;
    e.preventDefault();
    updateJoyFromEvent(e);
  });
  const joyEnd = (e) => { if (e.pointerId === joyId) joyReset(); };
  el.joystick.addEventListener('pointerup', joyEnd);
  el.joystick.addEventListener('pointercancel', joyEnd);
  el.joystick.addEventListener('lostpointercapture', joyEnd);

  // Touch look zone
  el.lookZone.addEventListener('pointerdown', (e) => {
    if (state !== 'playing') return;
    if (lookPointerId !== null) return;
    e.preventDefault();
    lookPointerId = e.pointerId;
    lookLast = { x: e.clientX, y: e.clientY };
    try { el.lookZone.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });
  el.lookZone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookPointerId) return;
    e.preventDefault();
    const dx = (e.clientX - lookLast.x) * 1.35;
    const dy = (e.clientY - lookLast.y) * 1.35;
    lookLast = { x: e.clientX, y: e.clientY };
    applyLook(dx, dy);
  });
  const lookEnd = (e) => { if (e.pointerId === lookPointerId) lookPointerId = null; };
  el.lookZone.addEventListener('pointerup', lookEnd);
  el.lookZone.addEventListener('pointercancel', lookEnd);
  el.lookZone.addEventListener('lostpointercapture', lookEnd);

  // Mouse look while pointer locked
  document.addEventListener('mousemove', (e) => {
    if (state !== 'playing') return;
    if (document.pointerLockElement === el.canvas) {
      applyLook(e.movementX || 0, e.movementY || 0);
    } else if (dragLookId === e.pointerId && dragLookId != null) {
      // Drag fallback if pointer lock is denied.
      applyLook((e.clientX - dragLast.x) * 1.4, (e.clientY - dragLast.y) * 1.4);
      dragLast = { x: e.clientX, y: e.clientY };
    }
  });
  el.canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'playing' || isTouch) return;
    audio.init().then(() => audio.startAmbience()).catch(() => {});
    if (document.pointerLockElement !== el.canvas) {
      lockPointer();
      dragLookId = e.pointerId;
      dragLast = { x: e.clientX, y: e.clientY };
    }
  });
  window.addEventListener('pointerup', (e) => { if (e.pointerId === dragLookId) dragLookId = null; });
  window.addEventListener('pointercancel', (e) => { if (e.pointerId === dragLookId) dragLookId = null; });
}

function updateCrouchButton() {
  if (el.tCrouch) el.tCrouch.classList.toggle('on', player.crouched);
}
function updateSprintButton() {
  if (el.tSprint) el.tSprint.classList.toggle('on', touchSprint);
}

function bindUi() {
  const click = (node, fn) => { if (node) node.addEventListener('click', fn); };
  // UI sound on hover for buttons
  document.querySelectorAll('.btn, .icon-btn, .touch-btn, .modal-close').forEach((b) => {
    b.addEventListener('pointerenter', () => { if (audio && audio.ctx) audio.uiHover(); });
  });
  // Title
  click(el.btnStart, async () => {
    if (state !== 'title') return;
    try { await audio.init(); audio.startAmbience(); applySettingsToScene(); } catch (err) { /* audio optional */ }
    audio.uiClick();
    beginPlayFromTitle();
  });
  click(el.btnHowto, () => openModal('howto', 'title'));
  click(el.btnSettingsTitle, () => openModal('settings', 'title'));
  // HUD
  click(el.btnJournal, () => { if (state === 'playing') openJournal(); });
  click(el.btnPause, () => { if (state === 'playing') pauseGame(); });
  // Modals
  document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeTopModal));
  click(el.modalBackdrop, closeTopModal);
  click(el.btnResume, resumeGame);
  click(el.btnPauseJournal, openJournal);
  click(el.btnSettingsPause, () => { activeModal = 'settings'; modalReturn = 'pause'; showModal('settings'); audio.uiClick(); });
  click(el.btnRestart, () => {
    audio.uiClick();
    hideModalLayer();
    activeModal = null;
    resetNewGame();
    setState('playing');
    player.y = walkYAt(player.x, player.z); player.yT = player.y;
    camera.rotation.set(player.pitch, player.yaw, 0);
    showLocationCard();
    lockPointer();
  });
  click(el.btnTitle, () => { audio.uiClick(); toTitle(); });
  // Death / victory
  click(el.btnRetry, () => { audio.uiClick(); wakeAgain(); });
  click(el.btnDeathTitle, () => { audio.uiClick(); toTitle(); });
  click(el.btnAgain, async () => {
    el.screenVictory.hidden = true;
    try { await audio.init(); audio.startAmbience(); applySettingsToScene(); } catch (err) { /* ignore */ }
    audio.uiClick();
    beginPlayFromTitle();
  });
  click(el.btnVictoryTitle, () => { audio.uiClick(); toTitle(); });

  // Settings inputs
  const bindRange = (input, out, key, fmt) => {
    if (!input) return;
    input.value = String(settings[key]);
    if (out) out.textContent = fmt(settings[key]);
    input.addEventListener('input', () => {
      settings[key] = Number(input.value);
      if (out) out.textContent = fmt(settings[key]);
      applySettingsToScene();
      saveSettings();
    });
  };
  bindRange(el.setMaster, el.outMaster, 'master', (v) => String(v));
  bindRange(el.setAmbience, el.outAmbience, 'ambience', (v) => String(v));
  bindRange(el.setEffects, el.outEffects, 'effects', (v) => String(v));
  bindRange(el.setSensitivity, el.outSensitivity, 'sensitivity', (v) => `${(v / 100).toFixed(1)}×`);
  bindRange(el.setGrain, el.outGrain, 'grain', (v) => String(v));
  if (el.setQuality) {
    el.setQuality.value = settings.quality;
    el.setQuality.addEventListener('change', () => {
      settings.quality = el.setQuality.value;
      applyQuality();
      saveSettings();
    });
  }
  if (el.setInvert) {
    el.setInvert.checked = !!settings.invert;
    el.setInvert.addEventListener('change', () => {
      settings.invert = el.setInvert.checked;
      saveSettings();
    });
  }

  // Touch buttons
  const press = (node, fn) => {
    if (!node) return;
    node.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      fn();
    });
    node.addEventListener('click', (e) => { e.preventDefault(); });
  };
  press(el.tCrouch, () => {
    if (state !== 'playing') return;
    player.crouched = !player.crouched;
    updateCrouchButton();
    audio.uiClick();
  });
  press(el.tSprint, () => {
    if (state !== 'playing') return;
    touchSprint = !touchSprint;
    updateSprintButton();
  });
  press(el.tWard, () => useWard());
  press(el.tInteract, () => { if (state === 'playing') interactNow(); });

  // Keyboard
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', (e) => { keys.delete(e.code); });
  window.addEventListener('blur', () => {
    keys.clear();
    joyReset();
    if (state === 'playing' && document.pointerLockElement === el.canvas) pauseGame();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'playing') pauseGame();
  });

  // Pointer lock events
  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === el.canvas;
    if (locked) {
      wasLocked = true; expectedUnlock = false;
      return;
    }
    const was = wasLocked;
    wasLocked = false;
    if (was && !expectedUnlock && state === 'playing' && !isTouch) {
      lockExitTime = performance.now();
      pauseGame();
    }
    expectedUnlock = false;
  });
  document.addEventListener('pointerlockerror', () => { /* drag fallback takes over */ });

  // Ending skip
  el.canvas.addEventListener('click', () => {
    if (state === 'ending' && endingT > 1.2) skipEnding();
  });

  window.addEventListener('resize', onResize);
  if (coarse.addEventListener) coarse.addEventListener('change', () => { isTouch = coarse.matches || isTouch; });
}

let currentNearest = null;
let currentBellNear = false;

function interactNow() {
  if (state !== 'playing') return;
  // Recompute at press time so touch taps are immediate and accurate.
  findInteraction();
  tryInteract(currentNearest, currentBellNear);
}

function onKeyDown(e) {
  const k = e.code;
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA')) {
    if (k === 'Escape') { e.preventDefault(); closeTopModal(); }
    return;
  }
  if (k === 'Tab') {
    if (state === 'playing' || state === 'paused') {
      e.preventDefault();
      if (activeModal === 'journal') closeTopModal();
      else if (state === 'playing' || activeModal === 'pause') openJournal();
    }
    return;
  }
  if (k === 'Escape') {
    if (performance.now() - lockExitTime < 350) { e.preventDefault(); return; }
    if (activeModal) { e.preventDefault(); closeTopModal(); return; }
    if (state === 'playing') { e.preventDefault(); pauseGame(); }
    return;
  }
  if (k === 'KeyP') {
    if (state === 'playing') pauseGame();
    else if (state === 'paused' && activeModal === 'pause') closeTopModal();
    return;
  }
  if (state === 'ending') {
    if (k === 'Space' || k === 'Enter') { e.preventDefault(); if (endingT > 1.2) skipEnding(); }
    return;
  }
  if (state !== 'playing') return;
  if (k === 'KeyE') { if (!e.repeat) { e.preventDefault(); interactNow(); } return; }
  if (k === 'KeyF') { if (!e.repeat) { e.preventDefault(); useWard(); } return; }
  if (k === 'KeyC') { if (!e.repeat) { player.crouched = !player.crouched; updateCrouchButton(); } return; }
  if (k === 'Space') e.preventDefault();
  keys.add(k);
}

// ---------------------------------------------------------------------------
// Ending
// ---------------------------------------------------------------------------
function setCaption(text) {
  if (text === captionText) return;
  captionText = text;
  if (!text) { el.endingCaption.classList.remove('show'); return; }
  el.endingCaption.textContent = text;
  el.endingCaption.classList.add('show');
}

function clearCaption() {
  captionText = '';
  el.endingCaption.classList.remove('show');
  el.endingCaption.textContent = '';
}

const ENDING_CAPTIONS = [
  [1.1, 'The bell speaks once, and the rain forgets how to fall.'],
  [4.0, 'At the foot of the shrine, something small and pale rises from the wet earth.'],
  [7.2, 'It does not scream. It only looks at you — and then at the light.'],
  [10.2, 'Seven seals. Seven names. The tide goes out.']
];

function ringBell() {
  if (state !== 'playing' || collected.size < 7) return;
  setState('ending');
  endingT = 0; endingStage = 0;
  keys.clear();
  joyReset();
  touchSprint = false;
  updateSprintButton();
  hidePrompt(true);
  releasePointerLock();
  clearToast();

  audio.bell();
  world.shrine.swingBell(0.24);
  world.lightning.trigger(1.0, 0.25, true);

  endingFromPos.copy(camera.position);
  endingFromQuat.copy(camera.quaternion);

  const baseY = SHRINE.padY;
  // Camera settles on the shrine approach, looking under the torii to the bell.
  endingToPos.set(-24.2, baseY + 2.7, -16.6);
  endingLookAt.set(-21.3, baseY + 1.6, -26.2);
  endingAimMat.lookAt(endingToPos, endingLookAt, endingUp);
  endingToQuat.setFromRotationMatrix(endingAimMat);

  // The leech child rises before the shrine steps and dissolves in the dawn.
  creature.beginDissolve(-22.3, -24.4, endingToPos.x, endingToPos.z);
  setCaption('');
  flashFx = 0.7;
}

function skipEnding() {
  if (state !== 'ending') return;
  if (world) world.setDawn(1);
  endingT = 13.45;
}

function showVictory() {
  if (state !== 'ending') return;
  setCaption('');
  el.fade.classList.add('opaque');
  setState('victory');
  el.screenVictory.hidden = false;
  el.victoryStats.innerHTML = statMarkup([
    ['Time Survived', fmtTime(gameTime)],
    ['Seals Returned', '7 / 7', true],
    ['Wards Spent', String(wardsUsed)],
    ['Times Taken', String(deaths)]
  ]);
  audio.farBell(audio.ctx ? audio.ctx.currentTime + 0.2 : 0, 0.15);
  requestAnimationFrame(() => {
    setTimeout(() => el.fade.classList.remove('opaque'), 80);
  });
}

function updateEnding(dt) {
  endingT += dt;
  const t = endingT;
  // Camera glides to a stable vantage over the shrine.
  const k = smoothstep(0, 2.8, t);
  camera.position.lerpVectors(endingFromPos, endingToPos, k);
  camera.position.x += Math.sin(t * 0.16) * 0.22 * k;
  camera.position.y += Math.sin(t * 0.21 + 0.6) * 0.1 * k;
  endingLookTmp.set(endingLookAt.x, endingLookAt.y + Math.sin(t * 0.13) * 0.14, endingLookAt.z);
  endingAimMat.lookAt(camera.position, endingLookTmp, endingUp);
  endingAimQuat.setFromRotationMatrix(endingAimMat);
  camera.quaternion.copy(endingFromQuat).slerp(endingAimQuat, smoothstep(0, 2.4, t));
  camera.fov = damp(camera.fov, 50, 1.6, dt);
  camera.updateProjectionMatrix();

  creature.update(dt, tWorld, { px: camera.position.x, pz: camera.position.z, crouching: false, moving: false, sprinting: false, seals: 7 });
  const flash = world.update(dt, tWorld, camera, { allowLightning: t < 1.5 });
  world.setDawn(Math.max(smoothstep(1.6, 9.6, t), 0));

  // Captions
  let cap = '';
  for (const [at, text] of ENDING_CAPTIONS) if (t >= at) cap = text;
  if (t > 12.4) cap = '';
  setCaption(cap);

  // Audio: bells in the distance, tension draining away.
  if (endingStage === 0 && t > 2.4) { endingStage = 1; if (audio.ctx) audio.farBell(audio.ctx.currentTime + 0.1, 0.12); }
  if (endingStage === 1 && t > 6.8) { endingStage = 2; if (audio.ctx) audio.farBell(audio.ctx.currentTime + 0.1, 0.1); }
  if (endingStage === 2 && t > 10.6) { endingStage = 3; audio.crow(); }
  tensionS = damp(tensionS, 0, 1.8, dt);
  creepS = damp(creepS, 0, 2.0, dt);
  audio.update(dt, { state: 'ending', tension: 0, creep: 0, hunted: false });

  el.fxDread.style.opacity = String(Math.max(0, 0.5 - k * 0.5));
  el.fxBlood.style.opacity = '0';
  flashFx = Math.max(0, flashFx - dt * 1.4);
  el.fxFlash.style.opacity = String(Math.min(0.85, flashFx * 0.7 + Math.max(0, flash) * 0.2));

  if (t >= 13.45) showVictory();
}

// ---------------------------------------------------------------------------
// Death
// ---------------------------------------------------------------------------
const DEATH_TEXTS = [
  'The last thing you see is a small, pale face, smiling without a mouth.',
  'It holds you the way the sea holds a drowning man. Gently. Completely.',
  'You feel the cold of the well, the pond, the tide — all of them at once.',
  'It whispers a name you have not heard since you were small. Your own.',
  'The lanterns go out one by one, and the rain closes over you.'
];

function startDying() {
  if (state !== 'playing') return;
  setState('dying');
  deathT = 0; deathStage = 0;
  deaths += 1;
  keys.clear();
  joyReset();
  touchSprint = false;
  updateCrouchButton();
  updateSprintButton();
  hidePrompt(true);
  releasePointerLock();
  audio.stinger();
  setTimeout(() => { if (state === 'dying') audio.laugh(); }, 380);
  shake = 1.4;
}

function updateDying(dt) {
  deathT += dt;
  // Camera turns to face the thing that caught you, then sinks.
  const dx = creature.x - player.x, dz = creature.z - player.z;
  const targetYaw = Math.atan2(-dx, -dz);
  const dyaw = wrapAngle(targetYaw - player.yaw);
  player.yaw = wrapAngle(player.yaw + dyaw * (1 - Math.exp(-4.5 * dt)));
  player.pitch = damp(player.pitch, -0.02 + Math.min(0.2, deathT * 0.1), 3, dt);

  const s = 0.08 * Math.exp(-deathT * 0.7) + 0.02;
  const slump = smoothstep(0.1, 1.2, deathT) * 0.55;
  const eye = player.yT + player.eyeOff - slump;
  camera.position.set(
    player.x + Math.sin(tWorld * 43) * s,
    eye + Math.sin(tWorld * 51 + 1.3) * s,
    player.z + Math.cos(tWorld * 37) * s
  );
  camera.rotation.set(player.pitch, player.yaw, Math.sin(tWorld * 31) * s * 0.6);
  camera.fov = damp(camera.fov, 74, 3, dt);
  camera.updateProjectionMatrix();

  // Keep the creature looming in frame.
  creature.root.position.y = creature.y + Math.sin(deathT * 14) * 0.03;
  const dist = Math.hypot(dx, dz);
  creature.root.scale.setScalar(creature.baseScale * (1.06 + Math.max(0, 1.1 - dist) * 0.28));

  world.update(dt, tWorld, camera, { allowLightning: false });
  tensionS = 1; creepS = 1;
  audio.update(dt, { state: 'dying', tension: 1, creep: 1, hunted: true });

  el.fxDread.style.opacity = '0.92';
  el.fxBlood.style.opacity = String(clamp(deathT * 1.7, 0, 0.96));
  el.fxFlash.style.opacity = String(Math.max(0, Math.sin(deathT * 22) * 0.18 * Math.exp(-deathT * 2.4)));
  el.endingCaption.classList.remove('show');
  if (deathStage === 0 && deathT > 1.1) { deathStage = 1; el.fade.classList.add('opaque'); }
  if (deathT > 1.65) showDeath();
}

function showDeath() {
  if (state !== 'dead') {
    setState('dead');
    el.fade.classList.remove('opaque');
  }
  el.screenDeath.hidden = false;
  const idx = Math.min(DEATH_TEXTS.length - 1, collected.size);
  el.deathText.textContent = DEATH_TEXTS[idx];
  el.deathStats.innerHTML = statMarkup([
    ['Seals Recovered', `${collected.size} / 7`, true],
    ['Time in Kurose', fmtTime(gameTime)],
    ['Wards Spent', String(wardsUsed)],
    ['Times Taken', String(deaths)]
  ]);
  el.fxBlood.style.opacity = '0.15';
}

function wakeAgain() {
  el.screenDeath.hidden = true;
  el.fxBlood.style.opacity = '0';
  el.fxFlash.style.opacity = '0';
  el.fade.classList.add('opaque');
  const cp = checkpoint || { x: WORLD.spawn.x, z: WORLD.spawn.z, yaw: WORLD.spawn.yaw };
  player.x = cp.x; player.z = cp.z;
  player.yaw = cp.yaw; player.pitch = -0.03;
  player.vx = 0; player.vz = 0;
  player.stepDist = 0; player.kick = 0; player.bob = 0; player.eyeOff = WORLD.eyeHeight;
  player.crouched = false; player.exhausted = false; player.sprinting = false;
  player.stamina = 1; player.staminaDelay = 0;
  // Each recovered seal keeps one ward in your hand on waking.
  player.wards = Math.min(7, 1 + collected.size);
  updateWards(false);
  updateCrouchButton();
  updateSprintButton();
  player.y = walkYAt(player.x, player.z); player.yT = player.y;
  tensionS = 0; creepS = 0; shake = 0; flashFx = 0;
  hidePrompt(true);
  creature.reset();
  creature.armed = true;
  creature.timer = 8 + Math.random() * 4;
  if (collected.size >= 7) {
    // The final pursuit resumes after a breath.
    finalStarted = false;
    creature.finalChase = true;
    pendingFinal = 3.5;
  } else {
    pendingFinal = 0;
  }
  objectiveSig = -1;
  updateObjective();
  updateCompass();
  updateStaminaHud();
  setState('playing');
  camera.fov = 68;
  camera.rotation.set(player.pitch, player.yaw, 0);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => el.fade.classList.remove('opaque'));
  });
  lockPointer();
  if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume().catch(() => {});
}

// ---------------------------------------------------------------------------
// Per-frame gameplay
// ---------------------------------------------------------------------------
function findInteraction() {
  let nearest = null, bestD = 2.85;
  for (const o of world.ofuda) {
    if (o.collected) continue;
    const d = Math.hypot(o.def.x - player.x, o.def.z - player.z);
    if (d < bestD) { bestD = d; nearest = o; }
  }
  const bellD = Math.hypot(SHRINE.bell.x - player.x, SHRINE.bell.z - player.z);
  currentNearest = nearest;
  currentBellNear = bellD < 3.05;
}

function updatePromptAndReticle() {
  if (currentNearest) {
    const o = currentNearest;
    setPrompt(true, 'E', 'Take the seal', `${o.def.seal} · ${collected.size + 1} of 7`);
  } else if (currentBellNear) {
    if (collected.size >= 7) setPrompt(true, 'E', 'Ring the great bell', 'Seven seals hold the rope', false);
    else setPrompt(true, 'E', `The bell is bound`, `${collected.size} of 7 seals recovered`, true);
  } else {
    setPrompt(false);
  }
}

function updatePlaying(dt) {
  stateTime += dt;
  gameTime += dt;

  // --- Input direction ------------------------------------------------------
  let fwd = 0, strafe = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) strafe += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) strafe -= 1;
  fwd -= joyVec.y;
  strafe += joyVec.x;
  const inputLen = Math.hypot(fwd, strafe);
  if (inputLen > 1) { fwd /= inputLen; strafe /= inputLen; }
  const wantMove = inputLen > 0.12;

  const keySprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const wantSprint = (keySprint || touchSprint) && wantMove && !player.crouched && !player.exhausted && player.stamina > 0.02;

  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  // Forward = (-sinY, -cosY); Right = (cosY, -sinY)
  let mvx = -sinY * fwd + cosY * strafe;
  let mvz = -cosY * fwd - sinY * strafe;
  const ml = Math.hypot(mvx, mvz);
  if (ml > 1) { mvx /= ml; mvz /= ml; }

  const inPondNow = isInPond(player.x, player.z);
  const maxSpeed = player.crouched ? WORLD.crouchSpeed : wantSprint ? WORLD.sprintSpeed : WORLD.walkSpeed;
  const speedMul = inPondNow ? 0.58 : 1;
  const targetVx = mvx * maxSpeed * speedMul;
  const targetVz = mvz * maxSpeed * speedMul;
  const accel = wantMove ? 11 : 14;
  player.vx = damp(player.vx, targetVx, accel, dt);
  player.vz = damp(player.vz, targetVz, accel, dt);

  // --- Move & collide -------------------------------------------------------
  const oldX = player.x, oldZ = player.z;
  const nx = player.x + player.vx * dt;
  const nz = player.z + player.vz * dt;
  const res = resolveCircle(nx, nz, 0.36, world.colliders, WORLD.bounds, 1.35);
  player.x = res.x; player.z = res.z;
  const movedDist = Math.hypot(player.x - oldX, player.z - oldZ);
  const actualSpeed = movedDist / Math.max(dt, 0.0001);
  const moving = actualSpeed > 0.25;
  player.moving = moving;
  player.inPond = isInPond(player.x, player.z);

  // --- Stamina --------------------------------------------------------------
  const sprinting = wantSprint && actualSpeed > 2.9 && !player.exhausted;
  player.sprinting = sprinting;
  if (sprinting) {
    player.stamina = Math.max(0, player.stamina - dt * 0.215);
    player.staminaDelay = 0.85;
    if (player.stamina <= 0) { player.exhausted = true; touchSprint = false; updateSprintButton(); }
  } else {
    if (player.staminaDelay > 0) player.staminaDelay -= dt;
    else player.stamina = Math.min(1, player.stamina + dt * 0.155);
    if (player.exhausted && player.stamina > 0.28) player.exhausted = false;
  }

  // --- Footsteps & head bob -------------------------------------------------
  const surface = player.inPond || isPuddle(player.x, player.z) ? 'water' : surfaceAt(player.x, player.z);
  const stride = player.crouched ? 1.05 : sprinting ? 2.25 : 1.62;
  if (moving) player.stepDist += movedDist;
  if (player.stepDist >= stride) {
    player.stepDist -= stride;
    const vol = player.crouched ? 0.32 : sprinting ? 0.8 : 0.58;
    audio.footstep(surface, {
      volume: vol,
      speed: sprinting ? 1.25 : 1,
      pitch: player.crouched ? 0.86 : sprinting ? 1.06 : 1,
      pan: (Math.random() - 0.5) * 0.12
    });
    player.kick = player.crouched ? 0.25 : sprinting ? 1 : 0.6;
  }
  const bobFreq = sprinting ? 11.2 : player.crouched ? 6.0 : 8.1;
  player.bob += dt * bobFreq * (moving ? 1 : 0.22);
  const targetBob = moving ? (sprinting ? 0.058 : player.crouched ? 0.02 : 0.034) : 0.007;
  player.bobAmt = damp(player.bobAmt, targetBob, 7, dt);
  player.kick = damp(player.kick, 0, 11, dt);

  // --- Eye height / ground follow ------------------------------------------
  const targetEyeOff = player.crouched ? WORLD.crouchEye : WORLD.eyeHeight;
  player.eyeOff = damp(player.eyeOff, targetEyeOff, 9, dt);
  let groundY = walkYAt(player.x, player.z);
  if (player.inPond) groundY = Math.max(groundY, POND.waterY - 0.56);
  const groundDelta = groundY - player.y;
  player.y = groundY;
  player.yT = Math.abs(groundDelta) > 0.6 ? groundY : damp(player.yT, groundY, 13, dt);

  // --- Creature -------------------------------------------------------------
  if (collected.size >= 7 && !finalStarted) {
    if (pendingFinal > 0) {
      pendingFinal -= dt;
      if (pendingFinal <= 0) {
        finalStarted = true;
        creature.forceHunt(player.x, player.z);
        audio.stinger();
      }
    }
  }

  creature.update(dt, tWorld, {
    px: player.x, pz: player.z, crouching: player.crouched, moving, sprinting, seals: collected.size
  });

  // Creature events
  let ev;
  while ((ev = creature.consumeEvent())) {
    if (ev === 'spawn') {
      audio.laugh();
      if (audio.ctx) audio.whisper(audio.ctx.currentTime + 0.5, 0.12, Math.random() * 1.2 - 0.6);
    } else if (ev === 'hunt') {
      huntEvents++;
      audio.laugh();
      if (huntEvents === 1) audio.stinger();
    } else if (ev === 'final') {
      audio.stinger();
    } else if (ev === 'repelled') {
      // Sound is triggered from useWard.
    } else if (ev === 'stunEnd') {
      audio.laugh();
    } else if (ev === 'lost') {
      if (audio.ctx) audio.whisper(audio.ctx.currentTime + 0.1, 0.14, Math.random() - 0.5);
    }
  }

  // Tension / dread
  const dist = creature.distanceTo(player.x, player.z);
  const hunting = creature.isHunting();
  let tension = 0, creep = 0.04;
  if (hunting) {
    tension = clamp(1 - (dist - 2.2) / 23, 0, 1);
    if (creature.finalChase) tension = Math.max(tension, 0.5);
    creep = clamp(1 - dist / 22, 0.12, 1);
  } else if (creature.mode === 'lurk' && creature.isPresent()) {
    tension = 0.22; creep = 0.34;
  } else if (creature.mode === 'stunned') {
    tension = 0.12; creep = 0.3;
  } else if (creature.isPresent()) {
    tension = 0.14; creep = 0.2;
  }
  tensionS = damp(tensionS, tension, 3.2, dt);
  creepS = damp(creepS, creep, 2.4, dt);

  // Threat label
  if (creature.mode === 'hunt' && creature.isPresent()) {
    setThreat(true, creature.finalChase ? 'The tide is coming in' : 'It is hunting you', false);
  } else if (creature.mode === 'stunned') {
    setThreat(true, 'It recoils from the salt', true);
  } else if ((creature.mode === 'lurk' || creature.isPresent()) && creature.isPresent()) {
    setThreat(true, 'It is watching', true);
  } else {
    setThreat(false);
  }

  // Caught?
  if (hunting && dist < 1.32) {
    startDying();
    return;
  }

  // --- Camera ---------------------------------------------------------------
  const shakeAmp = (hunting ? (1 - dist / 15) * 0.022 : 0) + shake * 0.03;
  shake = damp(shake, 0, 6, dt);
  flashFx = Math.max(0, flashFx - dt * 1.9);
  const bobY = Math.sin(player.bob * 2) * player.bobAmt + player.kick * 0.025;
  const bobX = Math.cos(player.bob) * player.bobAmt * 0.45;
  camera.position.set(
    player.x + bobX * Math.cos(player.yaw) + Math.sin(tWorld * 71) * shakeAmp,
    player.yT + player.eyeOff + bobY + Math.sin(tWorld * 89 + 0.7) * shakeAmp,
    player.z - bobX * Math.sin(player.yaw) + Math.cos(tWorld * 67) * shakeAmp
  );
  const roll = Math.cos(player.bob) * player.bobAmt * 0.09 + Math.sin(tWorld * 53) * shakeAmp * 0.5;
  camera.rotation.set(player.pitch + Math.sin(tWorld * 79) * shakeAmp * 0.22, player.yaw, roll);
  const targetFov = 68 + (sprinting ? 4.5 : 0) + (creature.finalChase && hunting ? 2 : 0);
  if (Math.abs(camera.fov - targetFov) > 0.02) {
    camera.fov = damp(camera.fov, targetFov, 5, dt);
    camera.updateProjectionMatrix();
  }

  // --- Interaction ----------------------------------------------------------
  findInteraction();
  updatePromptAndReticle();

  // --- World, overlays, audio, HUD -----------------------------------------
  world.update(dt, tWorld, camera);
  const baseDread = 0.1 * (0.5 + settings.grain / 100);
  el.fxDread.style.opacity = String(clamp(Math.max(baseDread, tensionS * 0.72), 0, 0.9));
  el.fxBlood.style.opacity = '0';
  el.fxFlash.style.opacity = String(clamp(flashFx * 0.62, 0, 0.85));

  audio.update(dt, { state: 'playing', tension: tensionS, creep: creepS, hunted: hunting || creature.mode === 'lurk' });

  // HUD meters
  updateStaminaHud();
  updateCompass();
  // Refresh the objective hint when the player wanders (throttled, cheap).
  stepUiT += dt;
  if (stepUiT > 0.5) {
    stepUiT = 0;
    if (collected.size > 0 && collected.size < 7) {
      objectiveSig = -1;
      updateObjective();
    }
  }
}

// ---------------------------------------------------------------------------
// Rendering & main loop
// ---------------------------------------------------------------------------
function renderScene() {
  if (!renderer) return;
  if (renderUsePost && composer) composer.render();
  else renderer.render(scene, camera);
}

function frame(now) {
  requestAnimationFrame(frame);
  if (!booted) return;
  let dt = (now - lastNow) / 1000;
  lastNow = now;
  if (!Number.isFinite(dt) || dt <= 0) dt = 1 / 60;
  dt = Math.min(dt, 0.05);
  tWorld += dt;

  if (state === 'playing') updatePlaying(dt);
  else if (state === 'title') updateTitle(dt);
  else if (state === 'dying') updateDying(dt);
  else if (state === 'ending') updateEnding(dt);
  // paused / dead / victory: world is frozen, frame still renders beneath overlays

  renderScene();
}

// ---------------------------------------------------------------------------
// Debug / verification API (harmless in production; useful for automated checks)
// ---------------------------------------------------------------------------
function exposeDebug() {
  window.__hiruko = {
    get state() { return state; },
    get player() { return player; },
    get collected() { return [...collected]; },
    get creature() { return creature; },
    get world() { return world; },
    get camera() { return camera; },
    get audio() { return audio; },
    get settings() { return settings; },
    teleport(x, z, yaw = player.yaw, pitch = 0) {
      const r = resolveCircle(x, z, 0.36, world.colliders, WORLD.bounds, 1.35);
      player.x = r.x; player.z = r.z; player.yaw = yaw; player.pitch = pitch;
      player.y = walkYAt(player.x, player.z); player.yT = player.y;
    },
    face(x, z) {
      player.yaw = Math.atan2(-(x - player.x), -(z - player.z));
    },
    collect(i) { takeSeal(world.ofuda[i]); },
    collectAll() { world.ofuda.forEach((o) => takeSeal(o)); },
    ward: useWard,
    ringBell,
    skipEnding,
    seekEnding(t) { if (state === 'ending') endingT = t; },
    forceHunt() { creature.forceHunt(player.x, player.z); },
    pause: pauseGame,
    resume: resumeGame,
    closeModal: closeTopModal,
    start: beginPlayFromTitle,
    retry: wakeAgain,
    kill() { startDying(); },
    setQuality(q) { settings.quality = q; applyQuality(); }
  };
}

// ---------------------------------------------------------------------------
// Go
// ---------------------------------------------------------------------------
bindUi();
buildCompass();
resetSealSlots();
boot();
