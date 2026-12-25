// ============================================================
// ReFarm — Main game: state, controls, UI, simulation loop
// ============================================================
import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource-variable/nunito/index.css';
import './style.css';
import * as THREE from 'three';
import { createWorld } from './world.js';
import { AudioEngine } from './audio.js';
import { LAYOUT, CROPS, TOOLS, GOODS, ANIMALS, FISH, WEATHERS } from './layout.js';
import { createFishingRig } from './fishing.js';

// ------------------------------------------------------------
// Tiny helpers
// ------------------------------------------------------------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
const pad2 = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svgUse = (name, cls = '') => `<svg${cls ? ` class="${cls}"` : ''}><use href="#i-${name}"/></svg>`;
const setText = (el, text) => { if (el && el.textContent !== String(text)) el.textContent = String(text); };
const angleDiff = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from));
const num = (v, fallback, min = -Infinity, max = Infinity) => {
  const n = typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  return clamp(n, min, max);
};

// ------------------------------------------------------------
// Constants
// ------------------------------------------------------------
const SAVE_KEY = 'refarm.save.v1';
const TIME_SCALE = 1 / 20; // 1 real second = 3 in-game minutes (1 hour = 20s)
const ACTION_TIME = 0.46;
const SEASONS = ['Spring', 'Late Spring', 'Early Summer', 'High Summer', 'Late Summer', 'Harvest Time'];

// Weather schedule — each in-game day has four 6-hour weather bands and
// each season leans toward its own weather. Everything is deterministic
// from (day, band, season), so reloads always match the sky overhead.
const WEATHER_POOLS = [
  [['sunny', 30], ['partly', 24], ['cloudy', 12], ['rain', 22], ['mist', 8], ['storm', 4]],
  [['sunny', 34], ['partly', 24], ['cloudy', 10], ['rain', 18], ['mist', 8], ['storm', 6]],
  [['sunny', 40], ['partly', 24], ['cloudy', 8], ['rain', 12], ['storm', 12], ['mist', 4]],
  [['sunny', 46], ['partly', 22], ['cloudy', 6], ['rain', 10], ['storm', 14], ['mist', 2]],
  [['sunny', 34], ['partly', 24], ['cloudy', 12], ['rain', 16], ['storm', 8], ['mist', 6]],
  [['sunny', 22], ['partly', 22], ['cloudy', 16], ['rain', 20], ['mist', 14], ['storm', 6]],
];
function weatherHash(day, band, seasonIdx) {
  let s = (Math.imul(day + 17, 2654435761) ^ Math.imul(band + 3, 2246822519) ^ Math.imul(seasonIdx + 1, 3266489917)) >>> 0;
  s ^= s >>> 15; s = Math.imul(s, 2246822519) >>> 0;
  s ^= s >>> 13; s = Math.imul(s, 3266489917) >>> 0;
  s ^= s >>> 16;
  return (s >>> 0) / 4294967296;
}
function weatherIdForTime(day, time) {
  const d = Math.max(1, Math.floor(day || 1));
  const h = ((Number(time) % 24) + 24) % 24;
  const band = Math.floor(((((h - 5) % 24) + 24) % 24) / 6); // 5–11, 11–17, 17–23, 23–5
  if (d === 1 && band === 0) return 'sunny';
  const seasonIdx = Math.floor((d - 1) / 4) % WEATHER_POOLS.length;
  const pool = WEATHER_POOLS[seasonIdx];
  let r = weatherHash(d, band, seasonIdx);
  // Nights tend to stay calmer than afternoons.
  if (band === 3) r = r * 0.82 + 0.08;
  const total = pool.reduce((a, p) => a + p[1], 0);
  let acc = 0;
  for (const [id, w] of pool) {
    acc += w / total;
    if (r <= acc) return WEATHERS[id] ? id : 'sunny';
  }
  return 'sunny';
}

const TOOL_ICON = { hoe: 'hoe', water: 'water', wheat: 'wheat', carrot: 'carrot', pumpkin: 'pumpkin', fishing: 'rod', lantern: 'lantern', hand: 'hand' };
const FISH_BY_ID = Object.fromEntries(FISH.map((f) => [f.id, f]));
const TOOL_CAPTION = {
  hoe: 'Hoe in hand — till wild soil into soft beds',
  water: 'Watering can — keep thirsty sprouts happy',
  wheat: 'Wheat seeds — golden stalks in no time',
  carrot: 'Carrot seeds — sweet, crunchy and quick to sell',
  pumpkin: 'Pumpkin seeds — slow growers, big rewards',
  fishing: 'Bamboo rod — cast at Willow Pond and watch the bobber',
  lantern: 'Warm lantern — a golden glow for evening strolls',
  hand: 'Empty hands — harvest, pet friends and pick things up',
};

// 16-slot Harvest Satchel shown in the HUD. Counts are read lazily so the
// grid stays in sync with crops, animal goodies, fish, water and upgrades.
const INV_SLOTS = [
  { key: 'seed-wheat', kind: 'seed', tool: 'wheat', name: 'Wheat Seeds', short: 'Wheat Seed', icon: 'wheat', get: () => state.seeds.wheat || 0, tip: () => `Wheat seeds · ${CROPS.wheat.seedPack} per pack · grows in ${CROPS.wheat.growTime}s` },
  { key: 'seed-carrot', kind: 'seed', tool: 'carrot', name: 'Carrot Seeds', short: 'Carrot Seed', icon: 'carrot', get: () => state.seeds.carrot || 0, tip: () => `Carrot seeds · ${CROPS.carrot.seedPack} per pack · grows in ${CROPS.carrot.growTime}s` },
  { key: 'seed-pumpkin', kind: 'seed', tool: 'pumpkin', name: 'Pumpkin Seeds', short: 'Pumpkin Seed', icon: 'pumpkin', get: () => state.seeds.pumpkin || 0, tip: () => `Pumpkin seeds · ${CROPS.pumpkin.seedPack} per pack · grows in ${CROPS.pumpkin.growTime}s` },
  { key: 'crop-wheat', kind: 'crop', id: 'wheat', name: 'Wheat', short: 'Wheat', icon: 'wheat', tone: 'gold', get: () => state.inventory.wheat || 0, tip: () => `${CROPS.wheat.name} · sells for ${CROPS.wheat.sell} coins` },
  { key: 'crop-carrot', kind: 'crop', id: 'carrot', name: 'Carrot', short: 'Carrot', icon: 'carrot', tone: 'gold', get: () => state.inventory.carrot || 0, tip: () => `${CROPS.carrot.name} · sells for ${CROPS.carrot.sell} coins` },
  { key: 'crop-pumpkin', kind: 'crop', id: 'pumpkin', name: 'Pumpkin', short: 'Pumpkin', icon: 'pumpkin', tone: 'gold', get: () => state.inventory.pumpkin || 0, tip: () => `${CROPS.pumpkin.name} · sells for ${CROPS.pumpkin.sell} coins` },
  { key: 'good-egg', kind: 'good', id: 'egg', name: 'Fresh Egg', short: 'Egg', icon: 'egg', tone: 'egg', get: () => state.inventory.egg || 0, tip: () => `${GOODS.egg.name} · sells for ${goodSell('egg')} coins` },
  { key: 'good-wool', kind: 'good', id: 'wool', name: 'Fluffy Wool', short: 'Wool', icon: 'wool', tone: 'wool', get: () => state.inventory.wool || 0, tip: () => `${GOODS.wool.name} · sells for ${goodSell('wool')} coins` },
  { key: 'good-feather', kind: 'good', id: 'feather', name: 'Soft Feather', short: 'Feather', icon: 'feather', tone: 'feather', get: () => state.inventory.feather || 0, tip: () => `${GOODS.feather.name} · sells for ${goodSell('feather')} coins` },
  ...FISH.map((f) => ({
    key: 'fish-' + f.id, kind: 'fish', id: f.id, name: f.name, short: f.name.split(' ').pop(), icon: 'fish',
    rarity: f.rarity.toLowerCase(), get: () => (state.fish && state.fish[f.id]) || 0,
    tip: () => `${f.name} · ${f.rarity} · sells for ${f.sell} coins — ${f.desc}`,
  })),
  { key: 'tool-water', kind: 'tool', tool: 'water', name: 'Watering Can', short: 'Water', icon: 'water', tone: 'water', get: () => state.water || 0, display: () => `${state.water}/${maxWater()}`, tip: () => `Copper Watering Can · ${state.water}/${maxWater()} splashes ready` },
  { key: 'charm-lure', kind: 'charm', name: 'Lucky Lure', short: 'Lure', icon: 'fish', tone: 'lure', get: () => (state.upgrades.lure ? 1 : 0), tip: () => 'Carved Lucky Lure · rare & legendary fish are twice as likely to bite' },
];

const UPGRADES = [
  { id: 'can', name: 'Copper Watering Can', desc: 'Holds 4 more splashes of water.', icon: 'water', maxLevel: 2, cost: (lvl) => 70 + lvl * 50 },
  { id: 'boots', name: 'Springy Garden Boots', desc: 'Walk 15% faster around the farm.', icon: 'sparkle', maxLevel: 1, cost: () => 55 },
  { id: 'basket', name: 'Woven Harvest Basket', desc: 'Every harvest gives +1 extra crop.', icon: 'bag', maxLevel: 1, cost: () => 95 },
  { id: 'satchel', name: 'Forager Satchel', desc: 'Animal goodies sell for 30% more coins.', icon: 'egg', maxLevel: 1, cost: () => 115 },
  { id: 'lure', name: 'Carved Lucky Lure', desc: 'Rare and legendary pond fish are twice as likely to bite.', icon: 'fish', maxLevel: 1, cost: () => 120 },
];

// Animal care shelf — treats are a reusable treat, cozy nest is a comfort upgrade.
const CARE = [
  { id: 'treats', name: 'Bag of Farm Treats', icon: 'treat', tone: 'treat', cost: 16, desc: 'A crunchy snack that makes every resting friend ready to share right now.' },
  { id: 'cozy', name: 'Deep Straw Nest', icon: 'home', tone: 'compost', cost: 70, maxLevel: 1, upgrade: true, desc: 'Cozy naps help friends share eggs, wool & feathers 30% sooner.' },
];

const ANIMAL_COOLDOWN = { egg: 24, wool: 52, feather: 32 };
const ANIMAL_XP = { egg: 3, wool: 7, feather: 2 };
const CROP_KEYS = ['wheat', 'carrot', 'pumpkin'];
const GOODS_KEYS = Object.keys(GOODS);
const LEVEL_TITLES = ['Sprouting Farmer', 'Seed Keeper', 'Field Tender', 'Harvest Hand', 'Meadow Steward', 'Homestead Heart', 'Golden Harvester'];

function levelTitle(level) {
  if (level <= LEVEL_TITLES.length) return LEVEL_TITLES[Math.max(0, level - 1)];
  return 'Country Legend';
}
function createAnimalStates() {
  const out = {};
  ANIMALS.forEach((a, i) => {
    out[a.id] = i < 3 ? { ready: true, t: 0 } : { ready: false, t: 10 + i * 4 };
  });
  return out;
}
function animalState(id) {
  if (!state.animals) state.animals = createAnimalStates();
  if (!state.animals[id]) state.animals[id] = { ready: false, t: ANIMAL_COOLDOWN[(ANIMALS.find((a) => a.id === id) || {}).product] || 24 };
  return state.animals[id];
}
function animalCooldown(product) {
  return (ANIMAL_COOLDOWN[product] || 24) * (state.upgrades.cozy ? 0.7 : 1);
}
function goodSell(key) {
  const base = GOODS[key] ? GOODS[key].sell : 0;
  return Math.round(base * (state.upgrades.satchel ? 1.3 : 1));
}
function syncAnimalReady() {
  for (const a of world.animals) {
    const st = animalState(a.def.id);
    world.setAnimalReady(a.def.id, !!st.ready);
  }
}

const QUEST_POOL = [
  { type: 'till', targets: [2, 3], rewards: [12, 16], text: (n) => `Till ${n} wild beds` },
  { type: 'sow', targets: [3, 4], rewards: [16, 20], text: (n) => `Sow ${n} seeds` },
  { type: 'water', targets: [2, 3], rewards: [10, 14], text: (n) => `Water ${n} beds` },
  { type: 'harvest', targets: [2, 3], rewards: [20, 26], text: (n) => `Harvest ${n} crops` },
];

function seasonName(day = state.day) {
  return SEASONS[Math.floor((day - 1) / 4) % SEASONS.length];
}

function timePhase(h) {
  if (h < 5) return 'Night';
  if (h < 8) return 'Morning';
  if (h < 12) return 'Late morning';
  if (h < 15) return 'Afternoon';
  if (h < 18) return 'Golden afternoon';
  if (h < 20) return 'Dusk';
  return 'Night';
}

function makeQuests(day) {
  if (day <= 1) {
    return [
      { id: 'd1-till', type: 'till', target: 2, reward: 12, label: 'Till 2 wild beds', claimed: false },
      { id: 'd1-sow', type: 'sow', target: 3, reward: 16, label: 'Sow 3 seeds', claimed: false },
      { id: 'd1-harvest', type: 'harvest', target: 1, reward: 20, label: 'Harvest your first crop', claimed: false },
    ];
  }
  let s = (day * 2654435761) >>> 0;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const pool = QUEST_POOL.slice();
  const picks = [];
  while (picks.length < 3 && pool.length) picks.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  if (!picks.some((p) => p.type === 'harvest')) picks[2] = QUEST_POOL.find((p) => p.type === 'harvest');
  const bonus = day > 3 ? Math.min(8, Math.floor(day / 2)) : 0;
  return picks.map((tpl, i) => {
    const ti = Math.floor(rnd() * tpl.targets.length);
    const target = tpl.targets[ti];
    return { id: `d${day}-${tpl.type}-${i}`, type: tpl.type, target, reward: tpl.rewards[ti] + bonus, label: tpl.text(target), claimed: false };
  });
}

function xpNeeded(level) { return 36 + (level - 1) * 28; }
function maxWater() { return 8 + 4 * (state.upgrades.can || 0); }
function speedMul() { return 1 + (state.upgrades.boots ? 0.15 : 0); }
function crateTotal() {
  let sum = CROP_KEYS.reduce((acc, k) => acc + (state.inventory[k] || 0) * CROPS[k].sell, 0);
  for (const k of GOODS_KEYS) sum += (state.inventory[k] || 0) * goodSell(k);
  if (state.fish) for (const f of FISH) sum += (state.fish[f.id] || 0) * f.sell;
  return sum;
}
function fishTotal() {
  let n = 0;
  if (state.fish) for (const f of FISH) n += state.fish[f.id] || 0;
  return n;
}

function freshState() {
  const st = {
    day: 1, time: 8.25,
    coins: 60, xp: 0, level: 1,
    seeds: { wheat: 6, carrot: 4, pumpkin: 2 },
    inventory: { wheat: 0, carrot: 0, pumpkin: 0, egg: 0, wool: 0, feather: 0 },
    fish: Object.fromEntries(FISH.map((f) => [f.id, 0])),
    water: 8,
    upgrades: { can: 0, boots: 0, basket: 0, satchel: 0, cozy: 0, lure: 0 },
    tool: 'hoe',
    weather: weatherIdForTime(1, 8.25),
    animals: createAnimalStates(),
    daily: { till: 0, sow: 0, water: 0, harvest: 0 },
    quests: makeQuests(1),
    stats: { harvested: 0, sold: 0, earned: 0, tilled: 0, planted: 0, watered: 0, goodies: 0, fishCaught: 0 },
    settings: { sound: true, music: true, quality: 'auto', view: 'body' },
    player: { x: LAYOUT.START.x, z: LAYOUT.START.z },
    inside: false,
    radio: true,
    enteredCottage: false,
  };
  st.water = maxWaterFor(st);
  return st;
}
function maxWaterFor(st) { return 8 + 4 * ((st.upgrades && st.upgrades.can) || 0); }

function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object' || !d.state) return null;
    return d;
  } catch (err) { return null; }
}

// ------------------------------------------------------------
// Quality presets
// ------------------------------------------------------------
function detectSoftwareRenderer() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch (err) { return false; }
}
const SOFTWARE_RENDERER = detectSoftwareRenderer();

function qualityConfig(q) {
  const dpr = window.devicePixelRatio || 1;
  const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const lowDevice = coarse || cores <= 4 || mem <= 4 || SOFTWARE_RENDERER;
  if (q === 'high') {
    return { shadows: true, shadowSize: 2048, tufts: 960, flowers: 76, pixelRatio: Math.min(dpr, 2), antialias: true, label: 'High' };
  }
  if (q === 'low' || (SOFTWARE_RENDERER && q !== 'high')) {
    return { shadows: false, shadowSize: 512, tufts: 330, flowers: 28, pixelRatio: Math.min(dpr, 1), antialias: false, label: 'Lite' };
  }
  if (lowDevice) {
    return { shadows: false, shadowSize: 1024, tufts: 460, flowers: 38, pixelRatio: Math.min(dpr, 1.45), antialias: true, label: 'Auto · Lite' };
  }
  return { shadows: true, shadowSize: 2048, tufts: 820, flowers: 64, pixelRatio: Math.min(dpr, 1.75), antialias: true, label: 'Auto · Balanced' };
}

// ------------------------------------------------------------
// DOM references
// ------------------------------------------------------------
const elLoader = $('#loader');
const elTitle = $('#title-screen');
const elHud = $('#hud');
const canvas = $('#game-canvas');
const elStartSub = $('#start-sub');
const elDayLabel = $('#day-label');
const elTimeLabel = $('#time-label');
const elDayProgress = $('#day-progress-fill');
const elDayChip = $('#day-chip');
const elWeatherIcon = $('#weather-icon');
const elWeatherLabel = $('#weather-label');
const elCoins = $('#coins-label');
const elShopCoins = $('#shop-coins');
const elLevelBadge = $('#level-badge');
const elXpFill = $('#xp-fill');
const elBtnSound = $('#btn-sound');
const elSoundIcon = $('#sound-icon');
const elBtnMenu = $('#btn-menu');
const elBtnView = $('#btn-view');
const elViewIcon = $('#view-icon');
const elSceneFade = $('#scene-fade');
const elQuestCard = $('#quest-card');
const elQuestToggle = $('#quest-toggle');
const elQuestList = $('#quest-list');
const elHintText = $('#hint-text');
const elToastStack = $('#toast-stack');
const elWorldLabel = $('#world-label');
const elWlName = $('#wl-name');
const elWlStatus = $('#wl-status');
const elWlAction = $('#wl-action');
const elHotbar = $('#hotbar');
const elCaption = $('#hotbar-caption');
const elWaterCount = $('#water-count');
const elWaterFill = $('#water-fill');
const elJoystick = $('#joystick');
const joyRing = $('.joystick-ring', elJoystick);
const joyKnob = $('#joystick-knob');
const elActionBtn = $('#action-btn');
const elActionIcon = $('#action-icon');
const elActionName = $('#action-name');
const elModalShop = $('#modal-shop');
const elModalMenu = $('#modal-menu');
const elCrateList = $('#crate-list');
const elCrateTotal = $('#crate-total');
const elBtnSell = $('#btn-sell');
const elSeedList = $('#seed-list');
const elUpgradeList = $('#upgrade-list');
const elToggleSound = $('#toggle-sound');
const elToggleMusic = $('#toggle-music');
const elQualitySeg = $('#quality-seg');
const elMenuStats = $('#menu-stats');
const elMenuChips = $('#menu-chips');
const elMenuLevelBadge = $('#menu-level-badge');
const elMenuLevelTitle = $('#menu-level-title');
const elMenuLevelSub = $('#menu-level-sub');
const elMenuXpFill = $('#menu-xp-fill');
const elMenuFriends = $('#menu-friends');
const elMenuFriendsNote = $('#menu-friends-note');
const elCareList = $('#care-list');
const elBtnToTitle = $('#btn-to-title');
const elBtnReset = $('#btn-reset');
const elBtnResume = $('#btn-resume');
const elSleepOverlay = $('#sleep-overlay');
const elSleepText = $('#sleep-text');
const elPondTint = $('#pond-tint');
const elInventoryPanel = $('#inventory-panel');
const elInvToggle = $('#inv-toggle');
const elInvBody = $('#inv-body');
const elInvGrid = $('#inv-grid');
const elInvSub = $('#inv-sub');
const elInvTotal = $('#inv-total');
const elInvSeedNote = $('#inv-seed-note');
let invCache = '';
let invCollapsed = false;

// ------------------------------------------------------------
// Boot data (saved state read before world creation)
// ------------------------------------------------------------
const savedRaw = readSave();
const savedSettings = (savedRaw && savedRaw.state && savedRaw.state.settings) || {};
let state = freshState();
if (savedSettings.sound === false) state.settings.sound = false;
if (savedSettings.music === false) state.settings.music = false;
if (['auto', 'high', 'low'].includes(savedSettings.quality)) state.settings.quality = savedSettings.quality;

let activeQuality = qualityConfig(state.settings.quality);

// ------------------------------------------------------------
// Renderer / scene / camera
// ------------------------------------------------------------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: activeQuality.antialias, powerPreference: 'high-performance', alpha: false, stencil: false });
} catch (err) {
  const p = $('#loader p');
  if (p) p.textContent = 'ReFarm needs WebGL to run — please enable hardware acceleration or try another browser.';
  throw err;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, activeQuality.pixelRatio));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.12, 260);
camera.position.set(14.5, 7.2, 13.5);
camera.lookAt(-1.8, 1.6, -2.6);

const world = createWorld(scene, renderer, activeQuality);
const audio = new AudioEngine();

// ------------------------------------------------------------
// Player character (procedural low-poly farmer)
// ------------------------------------------------------------
function buildFarmer() {
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);
  const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0, flatShading: true, ...opts });
  const skin = mat(0xf0bd92);
  const shirt = mat(0xf6ead2);
  const denim = mat(0x43707e);
  const denimDark = mat(0x335660);
  const bootMat = mat(0x6b4630);
  const straw = mat(0xe8c37c);
  const strawDark = mat(0xc59a52);
  const bandMat = mat(0xa94f33);
  const hairMat = mat(0x5a3a26);
  const darkMat = mat(0x2c211b);
  const blushMat = mat(0xe8a58c);
  const metalMat = mat(0xaebbc1, { metalness: 0.35, roughness: 0.55 });
  const woodMat = mat(0xb07f4d);
  const canMat = mat(0x6fa3a5, { metalness: 0.25, roughness: 0.5 });
  const canDark = mat(0x4d7f83, { metalness: 0.25, roughness: 0.55 });
  const sackMat = mat(0xd8b884);
  const seedBandMat = mat(0xe9b554);
  const leafMat = mat(0x6d9652);

  const addShadow = (obj) => { obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); return obj; };

  // Legs (pivot at hips)
  const legs = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.15, 0.72, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.32, 3, 8), denim);
    thigh.position.y = -0.3;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.112, 0.08, 8), denimDark);
    cuff.position.y = -0.55;
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.19, 0.31), bootMat);
    boot.position.set(0, -0.625, 0.045);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), bootMat);
    toe.scale.set(1, 0.72, 1.15);
    toe.position.set(0, -0.67, 0.2);
    leg.add(thigh, cuff, boot, toe);
    addShadow(leg);
    visual.add(leg);
    legs.push(leg);
  }

  // Torso
  const torso = new THREE.Group();
  torso.position.y = 1.02;
  visual.add(torso);
  const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.24, 4, 10), denim);
  belly.position.y = 0.05;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), shirt);
  chest.scale.set(1.06, 0.82, 0.86);
  chest.position.y = 0.32;
  const bib = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.08), denim);
  bib.position.set(0, 0.2, 0.225);
  const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.03), denimDark);
  pocket.position.set(0, 0.1, 0.27);
  torso.add(belly, chest, bib, pocket);
  for (const side of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.3, 0.05), denimDark);
    strap.position.set(side * 0.12, 0.4, 0.205);
    strap.rotation.x = -0.15;
    const button = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 5), straw);
    button.position.set(side * 0.11, 0.31, 0.27);
    torso.add(strap, button);
  }
  addShadow(torso);

  // Neck + scarf
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.14, 8), skin);
  neck.position.y = 1.41;
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.055, 6, 12), mat(0xcf7a45));
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 1.42, 0.01);
  visual.add(neck, scarf);
  addShadow(neck); addShadow(scarf);

  // Head
  const head = new THREE.Group();
  head.position.set(0, 1.62, 0);
  visual.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 11), skin);
  skull.scale.set(1, 1.03, 0.98);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.236, 12, 9, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
  hair.position.set(0, 0.035, -0.018);
  hair.rotation.x = -0.22;
  const fringe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), hairMat);
  fringe.scale.set(1.6, 0.6, 0.7);
  fringe.position.set(0, 0.15, 0.145);
  head.add(skull, hair, fringe);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.027, 7, 6), darkMat);
    eye.position.set(side * 0.085, 0.02, 0.205);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.009, 5, 4), mat(0xffffff));
    glint.position.set(side * 0.085 + 0.012, 0.033, 0.228);
    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.042, 7, 5), blushMat);
    blush.scale.set(1, 0.62, 0.32);
    blush.position.set(side * 0.135, -0.05, 0.17);
    head.add(eye, glint, blush);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 5), mat(0xe6a67c));
  nose.position.set(0, -0.015, 0.235);
  const smile = new THREE.Mesh(new THREE.SphereGeometry(0.028, 7, 5), mat(0xa9634d));
  smile.scale.set(1.5, 0.48, 0.4);
  smile.position.set(0, -0.095, 0.205);
  head.add(nose, smile);
  // Straw hat
  const hat = new THREE.Group();
  hat.position.set(0, 0.21, 0);
  hat.rotation.z = -0.05;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.05, 16), straw);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.27, 0.2, 12), straw);
  crown.position.y = 0.11;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.275, 0.065, 12), bandMat);
  band.position.y = 0.045;
  const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.2, 0.03, 12), strawDark);
  hatTop.position.y = 0.22;
  hat.add(brim, crown, band, hatTop);
  head.add(hat);
  addShadow(head);

  // Arms
  const makeArm = (side) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.34, 1.36, 0);
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.125, 8, 7), shirt);
    puff.scale.set(1, 0.9, 1);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.28, 3, 8), shirt);
    sleeve.position.y = -0.21;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 7), skin);
    hand.position.y = -0.46;
    arm.add(puff, sleeve, hand);
    addShadow(arm);
    visual.add(arm);
    return arm;
  };
  const armL = makeArm(1);
  const armR = makeArm(-1);

  // Tools held in the right arm
  const toolRoot = new THREE.Group();
  toolRoot.position.set(0, -0.48, 0.07);
  armR.add(toolRoot);

  // Hoe
  const hoe = new THREE.Group();
  const hoeHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 1.25, 7), woodMat);
  hoeHandle.position.set(0, 0.26, 0.3);
  hoeHandle.rotation.x = 0.7;
  const hoeNeck = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.07), metalMat);
  hoeNeck.position.set(0, 0.79, 0.76);
  hoeNeck.rotation.x = 0.7;
  const hoeBlade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.26), metalMat);
  hoeBlade.position.set(0, 0.66, 0.86);
  hoeBlade.rotation.x = 0.22;
  hoe.add(hoeHandle, hoeNeck, hoeBlade);
  addShadow(hoe);
  toolRoot.add(hoe);

  // Watering can
  const can = new THREE.Group();
  can.position.set(0, -0.26, 0.18);
  const canBody = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.165, 0.28, 10), canMat);
  const canRim = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.035, 10), canDark);
  canRim.position.y = 0.14;
  const canSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.055, 0.36, 7), canMat);
  canSpout.position.set(0, 0.06, 0.22);
  canSpout.rotation.x = 1.05;
  const canRose = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.035, 0.06, 8), canDark);
  canRose.position.set(0, 0.17, 0.36);
  canRose.rotation.x = 1.05;
  const canHandle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.026, 6, 12, Math.PI), canDark);
  canHandle.position.set(0, 0.14, -0.06);
  can.add(canBody, canRim, canSpout, canRose, canHandle);
  addShadow(can);
  toolRoot.add(can);

  // Seed pouch
  const pouch = new THREE.Group();
  pouch.position.set(0, -0.28, 0.18);
  const sack = new THREE.Mesh(new THREE.SphereGeometry(0.17, 9, 7), sackMat);
  sack.scale.set(0.95, 1.05, 0.78);
  const sackTie = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.09, 8), canDark);
  sackTie.position.y = 0.17;
  const seedBand = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.168, 0.1, 10), seedBandMat);
  seedBand.position.y = 0.0;
  seedBand.scale.set(0.95, 1, 0.78);
  const sprout = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 5), leafMat);
  sprout.position.set(0.04, 0.26, 0);
  sprout.rotation.z = -0.35;
  pouch.add(sack, sackTie, seedBand, sprout);
  addShadow(pouch);
  toolRoot.add(pouch);

  // Evening lantern, carried in the same hand as the hoe and can.
  const lantern = new THREE.Group();
  lantern.position.set(0, -0.24, 0.2);
  const lanternGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffd08a, emissive: 0xffa43c, emissiveIntensity: 0.7,
    roughness: 0.35, transparent: true, opacity: 0.9,
  });
  const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.09, 8), metalMat);
  lanternCap.position.y = 0.13;
  const lanternGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.18, 8), lanternGlassMat);
  lanternGlass.position.y = 0.005;
  const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.05, 8), metalMat);
  lanternBase.position.y = -0.11;
  const lanternHandle = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.014, 5, 12, Math.PI), metalMat);
  lanternHandle.position.y = 0.145;
  lantern.add(lanternCap, lanternGlass, lanternBase, lanternHandle);
  addShadow(lantern);
  toolRoot.add(lantern);

  root.scale.setScalar(0.9);
  root.traverse((o) => { if (o.isMesh) o.frustumCulled = true; });
  return { root, visual, torso, legs, armL, armR, head, toolRoot, tools: { hoe, can, pouch, lantern }, seedBandMat, lanternGlassMat };
}

const playerModel = buildFarmer();
scene.add(playerModel.root);
playerModel.root.visible = false;

// ------------------------------------------------------------
// First-person body-cam tool rig (attached to the camera)
// ------------------------------------------------------------
function buildFirstPersonRig(cam) {
  const root = new THREE.Group();
  root.name = 'body-cam-rig';
  root.visible = false;
  cam.add(root);

  const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.84, metalness: 0, flatShading: true, ...opts });
  const skin = mat(0xf0bd92, { roughness: 0.9 });
  const shirt = mat(0xf6ead2, { roughness: 0.94 });
  const denim = mat(0x43707e, { roughness: 0.92 });
  const wood = mat(0xb07f4d, { roughness: 0.8 });
  const metal = mat(0xaebbc1, { roughness: 0.48, metalness: 0.42 });
  const canMat = mat(0x6fa3a5, { roughness: 0.5, metalness: 0.22 });
  const canDark = mat(0x4d7f83, { roughness: 0.55, metalness: 0.22 });
  const sack = mat(0xd8b884, { roughness: 0.96 });
  const seedBandMat = mat(0xe9b554, { roughness: 0.86 });
  const leaf = mat(0x6d9652, { roughness: 0.9 });

  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  function segment(a, b, r1, r2, material, seg = 8) {
    const start = V3(...a), end = V3(...b);
    const len = start.distanceTo(end);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, seg), material);
    mesh.position.copy(start).add(end).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().sub(start).normalize());
    return mesh;
  }
  function ball(r, material, pos, scale = [1, 1, 1], ws = 10, hs = 8) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), material);
    m.position.set(...pos);
    m.scale.set(...scale);
    return m;
  }

  // Arms + hands (right hand holds everything; left hand steadies the seed pouch)
  const armR = new THREE.Group();
  armR.add(segment([0.50, -0.62, -0.12], [0.34, -0.31, -0.47], 0.09, 0.075, shirt, 9));
  armR.add(segment([0.37, -0.37, -0.42], [0.33, -0.29, -0.52], 0.082, 0.072, denim, 9));
  armR.add(ball(0.078, skin, [0.31, -0.255, -0.58], [1.05, 0.9, 1.2], 10, 8));
  armR.add(ball(0.038, skin, [0.245, -0.23, -0.62], [0.85, 0.8, 1.5]));
  root.add(armR);

  const armL = new THREE.Group();
  armL.add(segment([-0.50, -0.62, -0.12], [-0.31, -0.35, -0.47], 0.09, 0.075, shirt, 9));
  armL.add(segment([-0.34, -0.41, -0.42], [-0.27, -0.32, -0.53], 0.082, 0.072, denim, 9));
  armL.add(ball(0.076, skin, [-0.24, -0.285, -0.6], [1.05, 0.9, 1.2], 10, 8));
  armL.add(ball(0.036, skin, [-0.175, -0.26, -0.64], [0.85, 0.8, 1.5]));
  root.add(armL);

  // Hoe — long handle rising from the right hand toward the upper-left view
  const hoe = new THREE.Group();
  hoe.add(segment([0.41, -0.5, -0.28], [0.12, 0.25, -1.13], 0.024, 0.021, wood, 8));
  hoe.add(segment([0.15, 0.18, -1.04], [0.12, 0.25, -1.13], 0.036, 0.034, metal, 8));
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.045, 0.24), metal);
  blade.position.set(0.085, 0.17, -1.16);
  blade.rotation.set(0.38, 0.1, -0.28);
  hoe.add(blade);
  root.add(hoe);

  // Watering can
  const can = new THREE.Group();
  can.position.set(0.26, -0.34, -0.64);
  can.rotation.set(0.16, -0.22, 0.1);
  const canBody = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.145, 0.24, 12), canMat);
  const canRim = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.03, 12), canDark);
  canRim.position.y = 0.12;
  const spout = segment([0.08, 0.02, -0.04], [0.32, 0.16, -0.16], 0.035, 0.055, canMat, 8);
  const rose = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.04, 0.055, 10), canDark);
  rose.position.set(0.345, 0.175, -0.175);
  rose.rotation.z = -0.95;
  rose.rotation.y = 0.5;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.025, 6, 12, Math.PI), canDark);
  handle.position.set(-0.03, 0.15, 0.02);
  handle.rotation.y = 0.3;
  can.add(canBody, canRim, spout, rose, handle);
  root.add(can);

  // Seed pouch (held in both hands)
  const pouch = new THREE.Group();
  pouch.position.set(0.015, -0.38, -0.68);
  const sackMesh = new THREE.Mesh(new THREE.SphereGeometry(0.17, 11, 9), sack);
  sackMesh.scale.set(0.98, 1.06, 0.8);
  const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.1, 0.09, 9), canDark);
  tie.position.y = 0.173;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.171, 0.166, 0.095, 12), seedBandMat);
  band.scale.set(0.98, 1, 0.8);
  const sprout = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 5), leaf);
  sprout.position.set(0.045, 0.265, 0);
  sprout.rotation.z = -0.35;
  pouch.add(sackMesh, tie, band, sprout);
  root.add(pouch);

  // Small hand lantern for evening strolls.
  const lantern = new THREE.Group();
  lantern.position.set(0.25, -0.34, -0.66);
  lantern.rotation.z = -0.12;
  const lMetal = metal;
  const lGlassMat = new THREE.MeshStandardMaterial({ color: 0xffb65c, emissive: 0xff8a22, emissiveIntensity: 0.6, roughness: 0.42, transparent: true, opacity: 0.84 });
  const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.075, 8), lMetal); lCap.position.y = 0.095;
  const lGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.14, 8), lGlassMat); lGlass.position.y = 0.005;
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.04, 8), lMetal); lBase.position.y = -0.085;
  const lHandle = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.011, 5, 12, Math.PI), lMetal); lHandle.position.y = 0.11;
  lantern.add(lCap, lGlass, lBase, lHandle);
  root.add(lantern);

  root.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return { root, hoe, can, pouch, lantern, lanternGlassMat: lGlassMat, armL, armR, seedBandMat };
}

const bodyRig = buildFirstPersonRig(camera);
const fishingRig = createFishingRig(scene, camera, playerModel.toolRoot);

const player = {
  x: LAYOUT.START.x, z: LAYOUT.START.z, y: 0,
  heading: Math.PI, speed: 0, vx: 0, vz: 0,
  faceYaw: 0, faceTimer: 0,
  swimming: false, sink: 0,
  dive: 0, diving: false, submerged: 0, floatY: 0,
};

// Soft lantern light carried when the lantern tool is selected.
const lanternLight = new THREE.PointLight(0xffc47a, 0, 9, 2);
scene.add(lanternLight);
let swimStrokeT = 0;
let swimWasIn = false;
let swimToastT = 0;
let pondToastShown = false;
let diveTouch = false;
let diveWasHeld = false;
let swimIdleT = 0;
let swimUnderWas = false;
let bubbleT = 0.3;
let underwaterAlpha = 0;

function clearSwimState() {
  diveTouch = false;
  diveWasHeld = false;
  swimUnderWas = false;
  swimIdleT = 0;
  bubbleT = 0.3;
  player.dive = 0;
  player.diving = false;
  player.submerged = 0;
}

let movePhase = 0;
let animAmp = 0;
let actionTimer = 0;
let actionCooldown = 0;
let lastSurface = 'grass';

let viewMode = 'body';

function refreshViewVisibility() {
  const playing = mode === 'playing';
  const body = viewMode === 'body';
  const fishing = state.tool === 'fishing' && !world.inside;
  playerModel.root.visible = playing && !body;
  if (bodyRig) {
    // Tools and hands stay tucked away inside the cottage so the cozy room
    // and its furniture get the full view (the eye-level body cam remains).
    bodyRig.root.visible = playing && body && !sleeping && !fishing && !world.inside;
  }
  if (fishingRig) {
    fishingRig.setRodVisible(playing && !sleeping && fishing, body);
  }
  if (elBtnView) {
    elBtnView.classList.toggle('cam-body', body);
    elBtnView.classList.toggle('cam-third', !body);
    elBtnView.setAttribute('aria-label', body ? 'Body cam active — switch to classic view' : 'Classic view active — switch to body cam');
    elBtnView.title = body ? 'Body cam (V) — click for classic view' : 'Classic view (V) — click for body cam';
  }
}

function updateHeldToolModel() {
  const t = state.tool;
  playerModel.tools.hoe.visible = t === 'hoe';
  playerModel.tools.can.visible = t === 'water';
  const isSeed = t === 'wheat' || t === 'carrot' || t === 'pumpkin';
  const emptyHands = t === 'hand';
  playerModel.tools.pouch.visible = isSeed;
  playerModel.tools.lantern.visible = t === 'lantern';
  if (isSeed) playerModel.seedBandMat.color.set(CROPS[t].color);
  if (t === 'lantern') playerModel.lanternGlassMat.emissiveIntensity = 0.65 + world.nightFactor * 1.2;

  if (bodyRig) {
    bodyRig.hoe.visible = t === 'hoe';
    bodyRig.can.visible = t === 'water';
    bodyRig.pouch.visible = isSeed;
    bodyRig.lantern.visible = t === 'lantern';
    bodyRig.armL.visible = isSeed || emptyHands;
    bodyRig.armR.visible = t === 'hoe' || t === 'water' || isSeed || t === 'lantern' || emptyHands;
    if (isSeed) bodyRig.seedBandMat.color.set(CROPS[t].color);
    if (t === 'lantern') bodyRig.lanternGlassMat.emissiveIntensity = 0.55 + world.nightFactor * 1.15;
  }
  refreshViewVisibility();
}

function setViewMode(next, silent = false) {
  const m = next === 'third' ? 'third' : 'body';
  if (viewMode === m) return;
  viewMode = m;
  state.settings.view = m;
  if (m === 'body') cam.pitch = clamp(cam.pitch, -1.05, 1.05);
  else cam.pitch = clamp(cam.pitch, 0.08, 0.92);
  refreshViewVisibility();
  snapCamera();
  updateFocusUI();
  if (!silent) {
    audio.uiClick();
    toast(m === 'body' ? 'Body-cam on' : 'Classic camera on', {
      sub: m === 'body' ? 'First-person view — drag to look around and tap V to swap back.' : 'Third-person view — drag to orbit and tap V to return to body-cam.',
      icon: 'cam',
    });
  }
  queueSave();
}
function toggleView() {
  if (mode !== 'playing' || sleeping || transitioning) return;
  setViewMode(viewMode === 'body' ? 'third' : 'body');
}

// ------------------------------------------------------------
// Hydrate / reset state <-> world plots
// ------------------------------------------------------------
let hasSave = false;

function resetPlotsWild() {
  for (const p of world.plots) {
    p.state = 'wild'; p.crop = null; p.progress = 0; p.moisture = 0; p.popT = 0; p.visibleStage = -1; p.visibleCrop = null;
    world.refreshPlot(p, false);
  }
}

function applySavedPlots(list) {
  for (let i = 0; i < world.plots.length; i++) {
    const p = world.plots[i];
    const sp = Array.isArray(list) ? list[i] : null;
    if (sp && sp.state === 'tilled') {
      p.state = 'tilled';
      p.crop = CROPS[sp.crop] ? sp.crop : null;
      p.progress = p.crop ? num(sp.progress, 0, 0, 1) : 0;
      p.moisture = p.crop ? num(sp.moisture, 0, 0, 1) : 0;
    } else {
      p.state = 'wild'; p.crop = null; p.progress = 0; p.moisture = 0;
    }
    p.popT = 0; p.visibleStage = -1; p.visibleCrop = null;
    world.refreshPlot(p, false);
  }
}

function hydrateState(d) {
  const st = freshState();
  if (!d || typeof d !== 'object') { state = st; hasSave = false; return; }
  const seedNum = st.seeds, invNum = st.inventory, upgNum = st.upgrades, statNum = st.stats, dailyNum = st.daily;
  st.day = Math.floor(num(d.day, 1, 1, 9999));
  st.time = num(d.time, 8.25, 5.5, 23.99);
  st.weather = weatherIdForTime(st.day, st.time);
  st.coins = Math.floor(num(d.coins, 60, 0, 9999999));
  st.level = Math.floor(num(d.level, 1, 1, 999));
  st.xp = Math.max(0, Math.floor(num(d.xp, 0, 0, 999999)));
  for (const k of Object.keys(seedNum)) st.seeds[k] = Math.floor(num(d.seeds && d.seeds[k], seedNum[k], 0, 9999));
  for (const k of Object.keys(invNum)) st.inventory[k] = Math.floor(num(d.inventory && d.inventory[k], invNum[k], 0, 99999));
  for (const f of FISH) st.fish[f.id] = Math.floor(num(d.fish && d.fish[f.id], 0, 0, 9999));
  for (const k of Object.keys(upgNum)) st.upgrades[k] = Math.floor(num(d.upgrades && d.upgrades[k], upgNum[k], 0, 2));
  st.upgrades.can = Math.min(2, st.upgrades.can); st.upgrades.boots = Math.min(1, st.upgrades.boots); st.upgrades.basket = Math.min(1, st.upgrades.basket);
  st.upgrades.satchel = Math.min(1, st.upgrades.satchel); st.upgrades.cozy = Math.min(1, st.upgrades.cozy); st.upgrades.lure = Math.min(1, st.upgrades.lure);
  for (const k of Object.keys(statNum)) st.stats[k] = Math.floor(num(d.stats && d.stats[k], statNum[k], 0, 99999999));
  for (const k of Object.keys(dailyNum)) st.daily[k] = Math.floor(num(d.daily && d.daily[k], 0, 0, 99999));
  st.animals = createAnimalStates();
  const savedAnimals = d.animalCare && typeof d.animalCare === 'object' ? d.animalCare : (d.animals && typeof d.animals === 'object' ? d.animals : null);
  if (savedAnimals) {
    ANIMALS.forEach((a, i) => {
      const saved = savedAnimals[a.id];
      if (saved && typeof saved === 'object') {
        const ready = saved.ready !== false;
        const t = ready ? 0 : Math.max(0, num(saved.t, ANIMAL_COOLDOWN[a.product] || 24, 0, 9999));
        st.animals[a.id] = ready || t <= 0 ? { ready: true, t: 0 } : { ready: false, t };
      } else {
        st.animals[a.id] = i < 3 ? { ready: true, t: 0 } : { ready: false, t: 10 + i * 4 };
      }
    });
  }
  st.tool = TOOLS.includes(d.tool) ? d.tool : 'hoe';
  st.settings = {
    sound: d.settings ? d.settings.sound !== false : true,
    music: d.settings ? d.settings.music !== false : true,
    quality: d.settings && ['auto', 'high', 'low'].includes(d.settings.quality) ? d.settings.quality : 'auto',
    view: d.settings && d.settings.view === 'third' ? 'third' : 'body',
  };
  st.inside = !!d.inside;
  st.radio = d.radio !== false;
  st.enteredCottage = !!d.enteredCottage || st.inside;
  if (st.inside) {
    st.player.x = LAYOUT.INTERIOR.entry.x;
    st.player.z = LAYOUT.INTERIOR.entry.z;
  }
  st.water = Math.floor(num(d.water, maxWaterFor(st), 0, maxWaterFor(st)));
  if (Array.isArray(d.quests) && d.quests.length) {
    const qs = d.quests.filter((q) => q && typeof q === 'object' && typeof q.type === 'string' && typeof q.label === 'string' && typeof q.target === 'number')
      .slice(0, 4)
      .map((q, i) => ({ id: String(q.id || `q${i}`), type: q.type, target: Math.max(1, Math.floor(q.target)), reward: Math.max(0, Math.floor(num(q.reward, 10, 0))), label: q.label, claimed: !!q.claimed }));
    st.quests = qs.length ? qs : makeQuests(st.day);
  } else {
    st.quests = makeQuests(st.day);
  }
  // if quests were already all claimed and saved day matches, keep; else fine
  if (d.player && Number.isFinite(d.player.x) && Number.isFinite(d.player.z)) {
    if (st.inside) {
      const I = LAYOUT.INTERIOR;
      st.player.x = clamp(d.player.x, I.minX + 0.45, I.maxX - 0.45);
      st.player.z = clamp(d.player.z, I.minZ + 0.45, I.maxZ - 0.45);
    } else {
      st.player.x = clamp(d.player.x, -31, 31);
      st.player.z = clamp(d.player.z, -31, 31);
    }
  }
  state = st;
  if (d.plots) { applySavedPlots(d.plots); hasSave = true; }
  else { resetPlotsWild(); hasSave = false; }
}

// ------------------------------------------------------------
// Runtime UI state
// ------------------------------------------------------------
let mode = 'loading'; // loading | title | playing
let sleeping = false;
let transitioning = false;
let transitionTimers = [];
let hasEnteredCottage = false;
let currentFocus = null;
let currentDesc = null;
let saveDirty = false;
let saveAcc = 0;
let hintAcc = 0;
let resetArmedTimer = 0;
let clockCache = { key: '', pct: -1, weather: '' };
let questCache = '';
let hintCache = '';
let labelCache = '';
let actionCache = '';
let actionIconCache = '';
let shopCache = '';
let titleSubCache = '';
let activeShopTab = 'seeds';
let activeMenuTab = 'settings';

function setShopTab(name) {
  const valid = ['seeds', 'care', 'upgrades'].includes(name) ? name : 'seeds';
  activeShopTab = valid;
  $$('.shop-tab', elModalShop).forEach((btn) => {
    const on = btn.dataset.shopTab === valid;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', String(on));
  });
  $$('.shop-panel', elModalShop).forEach((panel) => panel.classList.toggle('hidden', panel.dataset.shopPanel !== valid));
}
function setMenuTab(name) {
  const valid = ['settings', 'journal', 'guide'].includes(name) ? name : 'settings';
  activeMenuTab = valid;
  $$('.menu-tab', elModalMenu).forEach((btn) => {
    const on = btn.dataset.menuTab === valid;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', String(on));
  });
  $$('.menu-panel', elModalMenu).forEach((panel) => panel.classList.toggle('hidden', panel.dataset.menuPanel !== valid));
}

function isPaused() {
  return mode !== 'playing' || sleeping || transitioning || !elModalShop.classList.contains('hidden') || !elModalMenu.classList.contains('hidden');
}

// ------------------------------------------------------------
// Scene transitions: the blue door into Rosewood Cottage
// ------------------------------------------------------------
function cancelSceneTransition() {
  for (const id of transitionTimers) clearTimeout(id);
  transitionTimers = [];
  clearTimeout(doorCloseTimer);
  transitioning = false;
  if (elSceneFade) elSceneFade.classList.remove('show');
  world.setDoorOpen(false, true);
}

let doorCloseTimer = 0;
function beginSceneTransition(midpoint, done) {
  if (transitioning) return;
  transitioning = true;
  clearTimeout(doorCloseTimer);
  world.setDoorOpen(true);
  player.vx = 0; player.vz = 0; player.speed = 0;
  clearFocusUI();
  keys.clear();
  resetJoy();
  fishingCancel(false, true);
  if (elSceneFade) elSceneFade.classList.add('show');
  transitionTimers.push(setTimeout(() => {
    midpoint();
    transitionTimers.push(setTimeout(() => {
      if (elSceneFade) elSceneFade.classList.remove('show');
      transitioning = false;
      transitionTimers = [];
      done();
      // Let the blue door swing softly shut behind the player.
      doorCloseTimer = setTimeout(() => { world.setDoorOpen(false); }, 420);
    }, 430));
  }, 360));
}

function enterCottage() {
  if (world.inside || transitioning || mode !== 'playing' || sleeping) return;
  const I = LAYOUT.INTERIOR;
  beginSceneTransition(() => {
    state.inside = true;
    state.enteredCottage = true;
    hasEnteredCottage = true;
    world.setInterior(true);
    world.setRadio(state.radio);
    player.x = I.entry.x; player.z = I.entry.z;
    player.vx = 0; player.vz = 0; player.speed = 0; player.faceTimer = 0;
    player.swimming = false; player.sink = 0; swimWasIn = false; swimStrokeT = 0; clearSwimState();
    player.y = world.heightAt(player.x, player.z);
    player.heading = I.entry.yaw + Math.PI;
    cam.yaw = I.entry.yaw;
    cam.pitch = viewMode === 'body' ? 0.06 : 0.34;
    if (viewMode !== 'body') cam.dist = Math.min(cam.dist, 4.2);
    playerModel.root.position.set(player.x, player.y, player.z);
    playerModel.root.rotation.y = player.heading;
    refreshViewVisibility();
    snapCamera();
    lastAppliedHour = -999;
    applyTimeIfNeeded(true);
    audio.door();
    updateAllHUD();
    queueSave();
  }, () => {
    updateFocusUI();
    updateHint();
    toast('Welcome home', { sub: 'The hearth is crackling. Rest, make tea, tune the radio, or sleep until morning.', icon: 'home', tone: 'gold' });
  });
}

function exitCottage() {
  if (!world.inside || transitioning || mode !== 'playing' || sleeping) return;
  const I = LAYOUT.INTERIOR;
  beginSceneTransition(() => {
    state.inside = false;
    world.setInterior(false);
    player.x = I.exit.x; player.z = I.exit.z;
    player.vx = 0; player.vz = 0; player.speed = 0; player.faceTimer = 0;
    player.swimming = false; player.sink = 0; swimWasIn = false; swimStrokeT = 0; clearSwimState();
    world.resolve(player, 0.42);
    player.y = world.heightAt(player.x, player.z);
    player.heading = I.exit.yaw + Math.PI;
    cam.yaw = I.exit.yaw;
    cam.pitch = viewMode === 'body' ? 0.06 : 0.32;
    playerModel.root.position.set(player.x, player.y, player.z);
    playerModel.root.rotation.y = player.heading;
    refreshViewVisibility();
    snapCamera();
    lastAppliedHour = -999;
    applyTimeIfNeeded(true);
    audio.door();
    updateAllHUD();
    queueSave();
  }, () => {
    updateFocusUI();
    updateHint();
    toast('Back on the farm', { sub: 'Fresh air, open fields, and plenty to grow.', icon: 'leaf' });
  });
}

function toast(text, { sub = '', icon = 'leaf', tone = '' } = {}) {
  if (!elToastStack) return;
  const el = document.createElement('div');
  el.className = 'toast' + (tone ? ' ' + tone : '');
  el.innerHTML = `<span class="toast-icon">${svgUse(icon)}</span><div class="toast-copy"><span>${esc(text)}</span>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`;
  elToastStack.appendChild(el);
  while (elToastStack.children.length > 3) elToastStack.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 360);
  }, 2900);
}

function syncSettingsUI() {
  const s = state.settings;
  elToggleSound.setAttribute('aria-checked', String(!!s.sound));
  elToggleMusic.setAttribute('aria-checked', String(!!s.music));
  $$('button', elQualitySeg).forEach((b) => b.classList.toggle('active', b.dataset.quality === s.quality));
  elBtnSound.classList.toggle('muted', !s.sound);
  elBtnSound.setAttribute('aria-label', s.sound ? 'Mute sound' : 'Unmute sound');
  elSoundIcon.innerHTML = `<use href="#i-${s.sound ? 'sound' : 'mute'}"/>`;
  const qNote = $('#quality-note');
  if (qNote) setText(qNote, activeQuality.label.startsWith('Auto') ? `${activeQuality.label} · chosen for this device` : `${activeQuality.label} quality`);
  audio.setEnabled(!!s.sound);
  audio.setMusicEnabled(!!s.music);
}

function updateTitleScreen() {
  const text = hasSave ? `Continue your farm · Day ${state.day}` : 'Begin a fresh farm';
  if (titleSubCache !== text) { titleSubCache = text; setText(elStartSub, text); }
}

function updateCoins(animate = false) {
  setText(elCoins, state.coins);
  setText(elShopCoins, state.coins);
  if (animate) {
    const pill = elCoins.closest('.coin-pill');
    if (pill) {
      pill.classList.remove('pop');
      void pill.offsetWidth;
      pill.classList.add('pop');
      setTimeout(() => pill.classList.remove('pop'), 450);
    }
  }
}

function updateWaterUI() {
  const max = maxWater();
  state.water = clamp(state.water, 0, max);
  setText(elWaterCount, `${state.water}/${max}`);
  if (elWaterFill) elWaterFill.style.width = `${(state.water / max) * 100}%`;
}

function updateSeedsUI() {
  for (const k of ['wheat', 'carrot', 'pumpkin']) {
    const el = $('#count-' + k);
    if (!el) continue;
    setText(el, state.seeds[k] || 0);
    el.classList.toggle('empty', (state.seeds[k] || 0) <= 0);
  }
  const fishEl = $('#count-fish');
  if (fishEl) {
    const n = fishTotal();
    setText(fishEl, n);
    fishEl.classList.toggle('empty', n <= 0);
  }
}

function updateToolUI() {
  $$('#hotbar .slot').forEach((b) => {
    const on = b.dataset.slot === state.tool;
    b.classList.toggle('selected', on);
    b.setAttribute('aria-pressed', String(on));
  });
  setText(elCaption, TOOL_CAPTION[state.tool] || '');
  updateHeldToolModel();
  actionCache = '';
}

function updateLevelUI() {
  setText(elLevelBadge, state.level);
  const need = xpNeeded(state.level);
  if (elXpFill) elXpFill.style.width = `${clamp(state.xp / need, 0, 1) * 100}%`;
}

function updateClockUI(force = false) {
  const h = ((state.time % 24) + 24) % 24;
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  const dayText = `Day ${state.day} · ${seasonName()}`;
  const timeText = `${pad2(hh)}:${pad2(mm)} · ${timePhase(h)}`;
  const key = dayText + '|' + timeText;
  if (force || key !== clockCache.key) {
    clockCache.key = key;
    setText(elDayLabel, dayText);
    setText(elTimeLabel, timeText);
  }
  const pct = Math.round(clamp((h - 6) / 18, 0, 1) * 1000) / 10;
  if (force || pct !== clockCache.pct) {
    clockCache.pct = pct;
    elDayProgress.style.width = `${pct}%`;
  }
  const wdef = WEATHERS[state.weather] || WEATHERS.sunny;
  let icon = wdef.icon, cls = '';
  if (h >= 20 || h < 5.2) {
    cls = ' night';
    if (icon === 'sun') icon = 'moon';
    else if (icon === 'cloud-sun') icon = 'cloud-moon';
  } else if (h >= 18) {
    cls = ' dusk';
    if (icon === 'sun') icon = 'sun';
    else if (icon === 'cloud-sun') icon = 'cloud-moon';
  }
  const wkey = `${icon}|${cls}|${state.weather}|${wdef.label}`;
  if (force || wkey !== clockCache.weather) {
    clockCache.weather = wkey;
    elWeatherIcon.className = `weather-icon w-${state.weather}${cls}`;
    elWeatherIcon.innerHTML = svgUse(icon);
    const nightLabel = cls === ' night' && state.weather === 'sunny' ? 'Clear Night' : wdef.label;
    if (elWeatherLabel) setText(elWeatherLabel, nightLabel);
    if (elDayChip) {
      elDayChip.classList.toggle('is-night', cls === ' night');
      elDayChip.classList.toggle('is-dusk', cls === ' dusk');
      elDayChip.dataset.weather = state.weather;
    }
  }
}

// Mirror the current weather schedule into the world and announce changes.
function syncWeather(instant = false, announce = false) {
  const id = weatherIdForTime(state.day, state.time);
  const changed = id !== state.weather;
  state.weather = id;
  world.setWeather(id, instant);
  if (changed || instant) {
    clockCache.weather = '';
    updateClockUI(true);
  }
  if (announce && changed) {
    const def = WEATHERS[id] || WEATHERS.sunny;
    toast(def.arrive, { sub: def.desc, icon: def.icon, tone: def.tone });
  }
  return changed;
}

function renderQuests() {
  let html = '';
  for (const q of state.quests) {
    const cur = Math.min(q.target, state.daily[q.type] || 0);
    const done = cur >= q.target;
    const pct = Math.round((cur / q.target) * 100);
    html += `<div class="quest-item${done ? ' done' : ''}"><span class="quest-check">${svgUse('check')}</span><div class="quest-info"><span class="quest-name">${esc(q.label)}</span><div class="quest-meta">${done ? 'Complete!' : `${cur} / ${q.target}`}</div><div class="quest-bar"><i style="width:${pct}%"></i></div></div><span class="quest-reward">${svgUse('coin')}${q.reward}</span></div>`;
  }
  if (questCache === html) return;
  questCache = html;
  elQuestList.innerHTML = html;
}

function isTouchUI() {
  return document.body.classList.contains('touch-ui');
}
function hintFor(desktop, touch) {
  return isTouchUI() ? touch : desktop;
}

function updateHint() {
  const plots = world.plots;
  let wild = 0, empty = 0, crops = 0, ready = 0, thirsty = 0;
  for (const p of plots) {
    if (p.state === 'wild') wild++;
    else if (!p.crop) empty++;
    else { crops++; if (p.progress >= 1) ready++; else if (p.moisture < 0.08) thirsty++; }
  }
  let text;
  if (world.inside) {
    text = hintFor('Rosewood Cottage — warm up by the hearth, tune the radio, or sleep in the bed to start a new morning.', 'Rosewood Cottage — walk to the hearth, radio, kettle or bed and tap the action button.');
  } else if (player.swimming) {
    if (player.submerged > 0.32) {
      text = hintFor('Underwater in Willow Pond — release Space to float back up and catch your breath.', 'Underwater in Willow Pond — let go of the action button to float back up and catch your breath.');
    } else if (state.tool === 'fishing') {
      text = hintFor('Paddling in Willow Pond — wade back to the bank to cast your line. Hold Space to dive.', 'Paddling in Willow Pond — swim back to the bank to fish. Hold the action button to dive.');
    } else {
      text = hintFor('Swimming in Willow Pond — paddle with WASD, hold Space to dive. Flick on the lantern (7) for an evening dip.', 'Swimming in Willow Pond — paddle with the joystick, hold the action button to dive.');
    }
  } else if (state.tool === 'fishing' && fishing.phase !== 'idle') {
    text = fishing.phase === 'bite'
      ? hintFor('A fish is biting! Press E to reel it in before it slips away.', 'A fish is biting! Tap the action button to reel it in!')
      : fishing.phase === 'waiting'
        ? hintFor('Watch the bobber… wait for a sharp dip, then press E to reel it in.', 'Watch the bobber… wait for a sharp dip, then tap the action button to reel it in.')
        : hintFor('Fishing line out — hold steady and watch the bobber.', 'Fishing line out — hold steady and watch the bobber.');
  } else if (state.tool === 'fishing') {
    const atPond = Math.hypot(player.x - LAYOUT.POND.x, player.z - LAYOUT.POND.z) <= LAYOUT.POND.r + 2.35;
    text = atPond
      ? hintFor('Bamboo rod ready — press E to cast your line into Willow Pond.', 'Bamboo rod ready — tap the action button to cast into Willow Pond.')
      : hintFor('Bamboo rod in hand — head to Willow Pond east of the farm stand and press E to fish.', 'Bamboo rod in hand — walk to Willow Pond and tap the action button to fish.');
  } else if (wild > 0 && state.stats.tilled === 0) {
    text = hintFor('Press 1 for the hoe, walk up to a wild bed and press E to till it.', 'Tap the hoe in the hotbar, walk up to a wild bed and tap the action button to till it.');
  } else if (empty > 0 && crops === 0 && state.stats.planted === 0) {
    text = hintFor('Lovely soil! Pick a seed (3–5) and press E on your tilled bed to sow it.', 'Lovely soil! Pick a seed in the hotbar and tap the action button on your tilled bed to sow it.');
  } else if (ready > 0) {
    text = hintFor('Something is ripe! Stand beside it and press E to harvest.', 'Something is ripe! Stand beside it and tap the action button to harvest.');
  } else if (crops > 0 && thirsty > 0 && state.water > 0) {
    text = hintFor('Select the watering can (2) and press E on your thirsty sprouts.', 'Pick the watering can in the hotbar and tap the action button on your thirsty sprouts.');
  } else if (crops > 0 && thirsty > 0 && state.water <= 0) {
    text = 'Your watering can is empty — refill it at the old well or the pond.';
  } else if (empty > 0 && crops === 0) {
    const have = (state.seeds.wheat || 0) + (state.seeds.carrot || 0) + (state.seeds.pumpkin || 0);
    text = have > 0 ? hintFor('Choose a seed (3–5) and press E on the soft tilled soil to sow it.', 'Choose a seed in the hotbar and tap the action button on the soft tilled soil to sow it.') : 'Out of seeds! Visit the farm stand to buy a few seed packs.';
  } else if (crateTotal() > 0 && wild === 0 && crops === 0) {
    text = 'Your crate is full of produce — sell it at the farm stand for coins and upgrades.';
  } else if (crops > 0) {
    text = 'Crops grow while their soil is damp. Come back when the sparkle appears.';
  } else if (wild > 0) {
    text = hintFor('There are still wild beds to till — grab the hoe (1) and get your hands in the soil.', 'There are still wild beds to till — grab the hoe and get your hands in the soil.');
  } else if (ANIMALS.some((a) => state.animals[a.id] && state.animals[a.id].ready)) {
    text = hintFor('A farm friend has a fresh goodie to share — walk over and press E to collect it.', 'A farm friend has a fresh goodie to share — walk over and tap the action button to collect it.');
  } else if (!hasEnteredCottage) {
    text = hintFor('The blue door of Rosewood Cottage is open — step inside to rest, make tea or sleep until morning.', 'Step inside Rosewood Cottage to rest by the fire or sleep until morning.');
  } else {
    text = 'Take a slow stroll, say hello to the porch cat, and enjoy the morning.';
  }
  if (hintCache === text) return;
  hintCache = text;
  setText(elHintText, text);
  renderInventory();
}

function renderShop() {
  const inv = state.inventory;
  let crateHtml = '';
  let total = 0;
  for (const k of CROP_KEYS) {
    const n = inv[k] || 0;
    if (!n) continue;
    const price = CROPS[k].sell;
    const value = n * price;
    total += value;
    crateHtml += `<div class="crate-row"><span class="crate-icon ${k}">${svgUse(k)}</span><div class="crate-info"><strong>${CROPS[k].name} × ${n}</strong><small>${price} coins each</small></div><span class="crate-value">${svgUse('coin', 'coin-icon')}${value}</span></div>`;
  }
  for (const k of GOODS_KEYS) {
    const n = inv[k] || 0;
    if (!n) continue;
    const g = GOODS[k];
    const price = goodSell(k);
    const value = n * price;
    total += value;
    crateHtml += `<div class="crate-row"><span class="crate-icon ${g.tone}">${svgUse(g.icon)}</span><div class="crate-info"><strong>${g.name} × ${n}</strong><small>${price} coins each${state.upgrades.satchel ? ' · satchel bonus' : ''}</small></div><span class="crate-value">${svgUse('coin', 'coin-icon')}${value}</span></div>`;
  }
  if (state.fish) {
    for (const f of FISH) {
      const n = state.fish[f.id] || 0;
      if (!n) continue;
      const value = n * f.sell;
      total += value;
      crateHtml += `<div class="crate-row"><span class="crate-icon fish">${svgUse('fish')}</span><div class="crate-info"><strong>${esc(f.name)} × ${n}</strong><small>${f.rarity} pond fish · ${f.sell} coins each</small></div><span class="crate-value">${svgUse('coin', 'coin-icon')}${value}</span></div>`;
    }
  }
  if (!crateHtml) crateHtml = `<div class="crate-empty">${svgUse('seed')}<strong>Your crate is empty</strong><span>Harvest ripe crops, collect goodies from farm friends or catch fish at Willow Pond — they'll appear here, ready for market.</span></div>`;
  let seedHtml = '';
  for (const k of CROP_KEYS) {
    const c = CROPS[k];
    const cant = state.coins < c.seedCost;
    seedHtml += `<div class="seed-row"><span class="seed-icon ${k}">${svgUse(k)}</span><div class="seed-info"><strong>${c.name} <span class="seed-tag">pack of ${c.seedPack}</span></strong><small>Sells for ${c.sell}c · ripens in ${c.growTime}s · you have ${state.seeds[k] || 0}</small></div><button class="buy-btn${cant ? ' cant' : ''}" data-buy-seed="${k}" type="button" aria-label="Buy ${c.name} seeds for ${c.seedCost} coins">${svgUse('coin', 'coin-icon')}${c.seedCost}</button></div>`;
  }
  let careHtml = '';
  for (const item of CARE) {
    if (item.upgrade) {
      const lvl = state.upgrades[item.id] || 0;
      const maxed = lvl >= item.maxLevel;
      const cant = state.coins < item.cost;
      careHtml += `<div class="care-row"><span class="care-icon ${item.tone}">${svgUse(item.icon)}</span><div class="crate-info"><strong>${item.name}</strong><small>${maxed ? 'All tucked in — friends share goodies sooner every day.' : item.desc}</small></div>${maxed ? '<button class="buy-btn owned" type="button" disabled>Owned</button>' : `<button class="buy-btn${cant ? ' cant' : ''}" data-buy-care="${item.id}" type="button" aria-label="Buy ${item.name} for ${item.cost} coins">${svgUse('coin', 'coin-icon')}${item.cost}</button>`}</div>`;
    } else {
      const restingCount = ANIMALS.filter((a) => !(state.animals[a.id] && state.animals[a.id].ready)).length;
      if (restingCount === 0) {
        careHtml += `<div class="care-row"><span class="care-icon ${item.tone}">${svgUse(item.icon)}</span><div class="crate-info"><strong>${item.name}</strong><small>${item.desc}</small></div><button class="buy-btn owned" type="button" disabled>All ready</button></div>`;
      } else {
        const cant = state.coins < item.cost;
        careHtml += `<div class="care-row"><span class="care-icon ${item.tone}">${svgUse(item.icon)}</span><div class="crate-info"><strong>${item.name} <span class="seed-tag">wakes ${restingCount}</span></strong><small>${item.desc}</small></div><button class="buy-btn${cant ? ' cant' : ''}" data-buy-care="${item.id}" type="button" aria-label="Buy ${item.name} for ${item.cost} coins">${svgUse('coin', 'coin-icon')}${item.cost}</button></div>`;
      }
    }
  }
  let upHtml = '';
  for (const u of UPGRADES) {
    const lvl = state.upgrades[u.id] || 0;
    const maxed = lvl >= u.maxLevel;
    const cost = u.cost(lvl);
    const cant = state.coins < cost;
    const lvlTag = u.maxLevel > 1 ? ` · Lv ${lvl}/${u.maxLevel}` : '';
    upHtml += `<div class="upgrade-row"><span class="upgrade-icon">${svgUse(u.icon)}</span><div class="crate-info"><strong>${u.name}${lvlTag}</strong><small>${maxed ? 'All upgraded — enjoy!' : u.desc}</small></div>${maxed ? `<button class="buy-btn owned" type="button" disabled>Owned</button>` : `<button class="buy-btn${cant ? ' cant' : ''}" data-buy-upgrade="${u.id}" type="button" aria-label="Buy ${u.name} for ${cost} coins">${svgUse('coin', 'coin-icon')}${cost}</button>`}</div>`;
  }
  const html = crateHtml + '||' + total + '||' + seedHtml + '||' + careHtml + '||' + upHtml + '||' + state.coins;
  if (shopCache === html) return;
  shopCache = html;
  elCrateList.innerHTML = crateHtml;
  setText(elCrateTotal, total);
  elBtnSell.disabled = total <= 0;
  elSeedList.innerHTML = seedHtml;
  if (elCareList) elCareList.innerHTML = careHtml;
  elUpgradeList.innerHTML = upHtml;
  setText(elShopCoins, state.coins);
}

function renderMenu() {
  syncSettingsUI();
  if (elMenuChips) {
    elMenuChips.innerHTML = `<span class="menu-chip">${svgUse('sun')} Day ${state.day} · ${seasonName()}</span><span class="menu-chip">${svgUse('coin')} ${state.coins}</span><span class="menu-chip">${svgUse('star')} Level ${state.level}</span>`;
  }
  const need = xpNeeded(state.level);
  setText(elMenuLevelBadge, state.level);
  setText(elMenuLevelTitle, levelTitle(state.level));
  setText(elMenuLevelSub, `${state.xp} / ${need} XP to next level`);
  if (elMenuXpFill) elMenuXpFill.style.width = `${clamp(state.xp / need, 0, 1) * 100}%`;
  const items = [
    ['Harvested', state.stats.harvested],
    ['Goodies gathered', state.stats.goodies || 0],
    ['Fish caught', state.stats.fishCaught || 0],
    ['Coins earned', state.stats.earned],
    ['Plots tilled', state.stats.tilled],
    ['Seeds sown', state.stats.planted],
    ['Crops watered', state.stats.watered],
    ['Items sold', state.stats.sold || 0],
  ];
  elMenuStats.innerHTML = items.map(([k, v]) => `<div class="menu-stat"><span>${k}</span><strong>${v}</strong></div>`).join('');
  let friendsHtml = '';
  let readyFriends = 0;
  for (const def of ANIMALS) {
    const g = GOODS[def.product];
    const st = animalState(def.id);
    if (st.ready) readyFriends++;
    const status = st.ready ? 'Goodie ready' : `${Math.max(1, Math.ceil(st.t))}s`;
    friendsHtml += `<div class="friend-row"><span class="friend-avatar ${g.tone}">${svgUse(g.icon)}</span><div class="friend-info"><strong>${esc(def.name)} <span class="friend-kind">the ${esc(def.kind)}</span></strong><small>${esc(g.name)} · ${goodSell(def.product)} coins${state.upgrades.satchel ? ' · satchel' : ''}</small></div><span class="friend-status${st.ready ? ' ready' : ''}">${status}</span></div>`;
  }
  if (elMenuFriends) elMenuFriends.innerHTML = friendsHtml;
  setText(elMenuFriendsNote, `${ANIMALS.length} companions · ${readyFriends} ready`);
  clearTimeout(resetArmedTimer);
  elBtnReset.classList.remove('armed');
  elBtnReset.innerHTML = `${svgUse('reset')} Reset farm`;
}

function renderInventory(force = false) {
  if (!elInvGrid) return;
  let items = 0;
  for (const k of CROP_KEYS) items += state.inventory[k] || 0;
  for (const k of GOODS_KEYS) items += state.inventory[k] || 0;
  items += fishTotal();
  const total = crateTotal();
  const seeds = (state.seeds.wheat || 0) + (state.seeds.carrot || 0) + (state.seeds.pumpkin || 0);
  let html = '';
  for (const slot of INV_SLOTS) {
    const n = slot.get() || 0;
    const shown = slot.display ? slot.display() : n;
    const cls = [
      'inv-slot',
      'kind-' + slot.kind,
      n > 0 ? 'has' : 'empty',
      slot.kind === 'fish' ? 'rarity-' + slot.rarity : '',
      slot.kind === 'seed' && state.tool === slot.tool ? 'active' : '',
      slot.kind === 'tool' && state.tool === slot.tool ? 'active' : '',
      slot.tone ? 'tone-' + slot.tone : '',
    ].filter(Boolean).join(' ');
    html += `<button class="${cls}" type="button" data-inv="${slot.key}" aria-label="${esc(slot.name)}: ${esc(String(shown))}" title="${esc(slot.tip())}"><span class="inv-slot-icon"><svg><use href="#i-${slot.icon}"/></svg></span><span class="inv-slot-name">${esc(slot.short || slot.name)}</span><span class="inv-slot-count">${esc(String(shown))}</span></button>`;
  }
  const key = `${html}|${items}|${total}|${seeds}|${state.water}|${maxWater()}`;
  if (!force && key === invCache) return;
  invCache = key;
  elInvGrid.innerHTML = html;
  setText(elInvSub, `16 slots · ${items} item${items === 1 ? '' : 's'}`);
  setText(elInvTotal, total);
  setText(elInvSeedNote, `Seeds: ${seeds} · Water: ${state.water}/${maxWater()}`);
}

function shouldDockPanels() {
  return window.innerWidth < 500 || (window.innerHeight <= 600 && window.innerWidth > window.innerHeight);
}

function setInventoryCollapsed(collapsed) {
  invCollapsed = !!collapsed;
  if (!elInventoryPanel) return;
  elInventoryPanel.classList.toggle('collapsed', invCollapsed);
  elInvToggle?.setAttribute('aria-expanded', String(!invCollapsed));
  document.body.classList.toggle('satchel-open', !invCollapsed);
}

function setQuestCollapsed(collapsed) {
  elQuestCard.classList.toggle('collapsed', collapsed);
  elQuestToggle?.setAttribute('aria-expanded', String(!collapsed));
  document.body.classList.toggle('quest-open', !collapsed);
  if (!elInventoryPanel) return;
  if (collapsed) {
    elInventoryPanel.classList.remove('panel-away');
  } else if (shouldDockPanels()) {
    if (!invCollapsed) setInventoryCollapsed(true);
    elInventoryPanel.classList.add('panel-away');
  }
}

function toggleInventoryPanel(force) {
  setInventoryCollapsed(typeof force === 'boolean' ? !force : !invCollapsed);
  audio.uiClick();
}

function updateAllHUD(animateCoins = false) {
  updateCoins(animateCoins);
  updateWaterUI();
  updateSeedsUI();
  renderInventory(true);
  updateToolUI();
  updateLevelUI();
  updateClockUI(true);
  renderQuests();
  updateHint();
  syncSettingsUI();
  updateTitleScreen();
}

// ------------------------------------------------------------
// World label & action button
// ------------------------------------------------------------
function updateActionUI(desc) {
  let icon, name, active = false;
  if (player.swimming && !world.inside) {
    // While swimming, the action button / Space doubles as the dive control.
    icon = 'water';
    name = player.diving ? 'Diving…' : (isTouchUI() ? 'Hold to dive' : 'Hold Space to dive');
    active = true;
  } else if (desc) {
    icon = desc.icon || TOOL_ICON[state.tool];
    if (desc.action) { name = desc.action; active = true; }
    else name = desc.status;
  } else {
    icon = TOOL_ICON[state.tool];
    name = 'Nothing nearby';
  }
  const key = `${icon}|${name}|${active}|${state.tool}`;
  if (key === actionCache) return;
  actionCache = key;
  if (actionIconCache !== icon) {
    actionIconCache = icon;
    elActionIcon.innerHTML = svgUse(icon);
  }
  setText(elActionName, name);
  elActionBtn.classList.toggle('inactive', !active);
  elActionBtn.classList.toggle('pulse', active);
  elActionBtn.setAttribute('aria-label', active ? name : 'Interact');
}

function setWorldLabel(desc) {
  if (!desc) {
    if (labelCache !== '') { labelCache = ''; elWorldLabel.classList.remove('visible'); }
    return;
  }
  const actionText = desc.action ? `<kbd>E</kbd> ${esc(desc.action)}` : '';
  const key = `${desc.name}|${desc.status}|${actionText}`;
  if (key !== labelCache) {
    labelCache = key;
    setText(elWlName, desc.name);
    setText(elWlStatus, desc.status);
    elWlAction.innerHTML = actionText;
    elWorldLabel.classList.toggle('no-action', !desc.action);
  }
  elWorldLabel.classList.add('visible');
}

const _proj = new THREE.Vector3();
function positionWorldLabel(desc) {
  if (!desc || !desc.pos) return;
  _proj.set(desc.pos[0], desc.pos[1], desc.pos[2]).project(camera);
  if (_proj.z > 1 || _proj.z < -1 || Math.abs(_proj.x) > 1.08 || Math.abs(_proj.y) > 1.12) {
    elWorldLabel.classList.remove('visible');
    return;
  }
  elWorldLabel.classList.add('visible');
  const w = window.innerWidth, h = window.innerHeight;
  const narrow = w <= 760;
  const rawX = (_proj.x * 0.5 + 0.5) * w;
  const rawY = (-_proj.y * 0.5 + 0.5) * h;
  // On phones keep the label near the middle so wide status text never
  // runs off-screen, and keep it above the touch controls.
  const px = narrow ? clamp(rawX, w * 0.48, w * 0.52) : clamp(rawX, 118, w - 118);
  const portrait = narrow && h > w;
  const topM = portrait ? 110 : 150;
  const bottomM = portrait ? 252 : 150;
  const py = clamp(rawY, Math.min(topM, h * 0.3), Math.max(topM, h - bottomM));
  elWorldLabel.style.left = `${Math.round(px)}px`;
  elWorldLabel.style.top = `${Math.round(py)}px`;
}

function findPlayerFocus() {
  const preferPond = !world.inside && state.tool === 'fishing' ? 'pond' : null;
  return world.findFocus(player, preferPond);
}

function updateFocusUI() {
  if (player.swimming && !world.inside) {
    // Keep the pond uncluttered while paddling — only the dive prompt shows.
    currentFocus = null;
    currentDesc = null;
    world.setHoveredPlot(-1);
    setWorldLabel(null);
    updateActionUI(null);
    return;
  }
  const focus = findPlayerFocus();
  currentFocus = focus;
  world.setHoveredPlot(focus && focus.type === 'plot' ? focus.plot.id : -1);
  const desc = describeFocus(focus);
  currentDesc = desc;
  setWorldLabel(desc);
  positionWorldLabel(desc);
  updateActionUI(desc);
}

function clearFocusUI() {
  currentFocus = null; currentDesc = null;
  world.setHoveredPlot(-1);
  setWorldLabel(null);
}

// ------------------------------------------------------------
// Save / serialize
// ------------------------------------------------------------
function serializeState() {
  return {
    v: 1,
    state: {
      day: state.day, time: state.time, weather: state.weather, coins: state.coins, xp: state.xp, level: state.level,
      seeds: { ...state.seeds },
      inventory: { ...state.inventory },
      fish: { ...state.fish },
      water: state.water,
      upgrades: { ...state.upgrades },
      animalCare: Object.fromEntries(ANIMALS.map((a) => {
        const st = animalState(a.id);
        return [a.id, { ready: !!st.ready, t: Math.round((st.t || 0) * 10) / 10 }];
      })),
      tool: state.tool,
      daily: { ...state.daily },
      quests: state.quests.map((q) => ({ ...q })),
      stats: { ...state.stats },
      settings: { ...state.settings },
      player: { x: player.x, z: player.z },
      inside: !!state.inside,
      radio: state.radio !== false,
      enteredCottage: !!state.enteredCottage,
      plots: world.plots.map((p) => ({ state: p.state, crop: p.crop, progress: p.progress, moisture: p.moisture })),
    },
  };
}

function saveNow() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(serializeState()));
    hasSave = true;
    saveDirty = false;
    saveAcc = 0;
  } catch (err) { /* storage unavailable — keep playing */ }
}

function queueSave() {
  saveDirty = true;
}

// ------------------------------------------------------------
// Gameplay: focus descriptions & actions
// ------------------------------------------------------------
const gamepad = { x: 0, y: 0, run: false, dive: false };
let stepDist = 0;

// ------------------------------------------------------------
// Willow Pond fishing state machine
// ------------------------------------------------------------
const fishing = {
  phase: 'idle', t: 0, dur: 0, biteDur: 2.2,
  target: new THREE.Vector3(), from: new THREE.Vector3(), reelFrom: new THREE.Vector3(),
  fish: null, rippleT: 0,
};
let fishingRodKick = 0;
const _fishV1 = new THREE.Vector3();
const _fishV2 = new THREE.Vector3();
const _fishV3 = new THREE.Vector3();

function rollFish() {
  const lure = state.upgrades.lure ? 2 : 1;
  const entries = FISH.map((f) => ({ f, w: f.weight * ((f.rarity === 'Rare' || f.rarity === 'Legendary') ? lure : 1) }));
  const total = entries.reduce((sum, e) => sum + e.w, 0);
  let r = Math.random() * total;
  for (const e of entries) {
    r -= e.w;
    if (r <= 0) return e.f;
  }
  return FISH[0];
}

function fishingCancel(missed = false, quiet = true) {
  if (fishing.phase === 'idle') return;
  fishing.phase = 'idle';
  fishing.t = 0;
  fishing.fish = null;
  fishingRig.setBobber(0, 0, 0, false);
  fishingRig.hideLine();
  if (missed) {
    audio.fishMiss();
    if (!quiet) toast('It got away…', { sub: 'Wait for the bobber to dip sharply, then reel in quickly.', icon: 'fish' });
  }
  if (!quiet) updateHint();
}

function startCast() {
  if (fishing.phase !== 'idle' || state.tool !== 'fishing' || world.inside) return;
  const P = LAYOUT.POND;
  const dx = P.x - player.x, dz = P.z - player.z;
  const d = Math.hypot(dx, dz) || 1;
  const ux = (player.x - P.x) / d, uz = (player.z - P.z) / d;
  const dropR = clamp(d - (2.15 + Math.random() * 1.25), 1.0, P.r * 0.72);
  const side = (Math.random() - 0.5) * 0.95;
  let tx = P.x + ux * dropR - uz * side;
  let tz = P.z + uz * dropR + ux * side;
  const rr = Math.hypot(tx - P.x, tz - P.z);
  if (rr > P.r * 0.8) { tx = P.x + ((tx - P.x) / rr) * P.r * 0.8; tz = P.z + ((tz - P.z) / rr) * P.r * 0.8; }
  fishing.target.set(tx, 0.105, tz);
  fishing.fish = null;
  fishing.phase = 'casting';
  fishing.t = 0;
  fishing.dur = 0.62;
  fishing.rippleT = 0;
  fishingRodKick = 1;
  player.faceYaw = Math.atan2(dx, dz);
  player.faceTimer = 0.9;
  const tip = fishingRig.getRodTip(viewMode === 'body', _fishV1);
  fishing.from.copy(tip);
  fishingRig.setBobber(fishing.from.x, fishing.from.y, fishing.from.z, true);
  audio.fishingCast();
  updateHint();
}

function startReel() {
  if (fishing.phase !== 'bite') return;
  fishing.fish = rollFish();
  fishing.phase = 'reeling';
  fishing.t = 0;
  fishing.dur = 0.82;
  fishing.reelFrom.copy(fishing.target);
  fishingRodKick = 1;
  audio.splash(0.75);
  updateHint();
}

function finishCatch() {
  const def = fishing.fish;
  fishingRig.setBobber(0, 0, 0, false);
  fishingRig.hideLine();
  if (def) {
    state.fish[def.id] = (state.fish[def.id] || 0) + 1;
    state.stats.fishCaught = (state.stats.fishCaught || 0) + 1;
    fishingRig.playCatch(def, _fishV1.copy(fishing.target).setY(0.28));
    audio.fishCatch(def.rarity);
    const rare = def.rarity === 'Rare' || def.rarity === 'Legendary';
    world.burst(rare ? 'magic' : 'water', fishing.target.x, 0.3, fishing.target.z, { n: rare ? 16 : 12, spread: 0.9 });
    addXp(def.xp);
    updateSeedsUI();
    renderInventory();
    if (!elModalShop.classList.contains('hidden')) { shopCache = ''; renderShop(); }
    toast(`${def.name} caught!`, {
      sub: `${def.rarity} · ${def.size} · +${def.xp} XP · sells for ${def.sell} coins`,
      icon: 'fish', tone: rare ? 'gold' : '',
    });
    queueSave();
  }
  fishing.phase = 'idle';
  fishing.t = 0;
  fishing.fish = null;
  fishingRodKick = 1;
  updateHint();
  updateFocusUI();
}

function updateFishing(dt, time) {
  fishingRodKick = damp(fishingRodKick, 0, 6, dt);
  if (fishing.phase === 'idle') {
    fishingRig.hideLine();
    if (fishingRig.bobber.visible) fishingRig.setBobber(0, 0, 0, false);
    return;
  }
  if (world.inside || player.swimming || state.tool !== 'fishing' || Math.hypot(player.x - LAYOUT.POND.x, player.z - LAYOUT.POND.z) > LAYOUT.POND.r + 2.35) {
    fishingCancel(false, true);
    return;
  }
  const ph = fishing.phase;
  fishing.t += dt;
  const tip = fishingRig.getRodTip(viewMode === 'body', _fishV1);
  const bob = _fishV2;

  if (ph === 'casting') {
    const k = clamp(fishing.t / fishing.dur, 0, 1);
    bob.lerpVectors(fishing.from, fishing.target, k);
    bob.y = lerp(fishing.from.y, 0.105, k) + Math.sin(k * Math.PI) * 1.05;
    fishingRig.setBobber(bob.x, bob.y, bob.z, true);
    fishingRig.updateLine(tip, bob, 0.02, time);
    if (k >= 1) {
      fishing.phase = 'waiting';
      fishing.t = 0;
      fishing.dur = 1.8 + Math.random() * 2.6;
      fishing.rippleT = 0;
      audio.splash(0.55);
      fishingRig.spawnRipple(fishing.target.x, fishing.target.z, 0.95, 1.45);
      fishingRig.setBobber(fishing.target.x, 0.105, fishing.target.z, true);
      updateHint();
    }
    return;
  }

  if (ph === 'waiting') {
    fishing.rippleT -= dt;
    const nib = Math.max(0, (fishing.t - (fishing.dur - 0.7)) / 0.7);
    const nibble = nib > 0 ? Math.sin(time * 22) * 0.014 * nib : 0;
    bob.set(
      fishing.target.x + Math.sin(time * 1.7) * 0.015,
      0.105 + Math.sin(time * 2.5) * 0.014 + nibble,
      fishing.target.z + Math.cos(time * 1.3) * 0.015
    );
    fishingRig.setBobber(bob.x, bob.y, bob.z, true);
    fishingRig.updateLine(tip, bob, 0.4, time);
    if (fishing.rippleT <= 0) {
      fishing.rippleT = 0.9 + Math.random() * 0.7;
      fishingRig.spawnRipple(fishing.target.x, fishing.target.z, 0.42, 1.0);
    }
    if (fishing.t >= fishing.dur) {
      fishing.phase = 'bite';
      fishing.t = 0;
      fishing.dur = fishing.biteDur;
      fishingRodKick = 1;
      audio.fishBite();
      fishingRig.spawnRipple(fishing.target.x, fishing.target.z, 1.25, 1.0);
      toast('A fish is biting!', { sub: hintFor('Press E now to reel it in!', 'Tap the action button to reel it in!'), icon: 'fish', tone: 'gold' });
      updateHint();
    }
    return;
  }

  if (ph === 'bite') {
    bob.set(
      fishing.target.x + Math.sin(time * 24) * 0.045,
      0.09 - Math.abs(Math.sin(time * 16)) * 0.075,
      fishing.target.z + Math.cos(time * 21) * 0.045
    );
    fishingRig.setBobber(bob.x, bob.y, bob.z, true);
    fishingRig.updateLine(tip, bob, 0.12, time);
    fishing.rippleT -= dt;
    if (fishing.rippleT <= 0) {
      fishing.rippleT = 0.22;
      fishingRig.spawnRipple(fishing.target.x, fishing.target.z, 0.9 + Math.random() * 0.35, 0.9);
    }
    if (fishing.t >= fishing.dur) {
      fishingCancel(true, false);
      updateFocusUI();
    }
    return;
  }

  if (ph === 'reeling') {
    const k = clamp(fishing.t / fishing.dur, 0, 1);
    const dx = fishing.target.x - player.x, dz = fishing.target.z - player.z;
    const dl = Math.hypot(dx, dz) || 1;
    const endX = player.x + (dx / dl) * 0.85;
    const endZ = player.z + (dz / dl) * 0.85;
    const endY = player.y + 0.75;
    bob.lerpVectors(fishing.reelFrom, _fishV3.set(endX, endY, endZ), k);
    bob.y += Math.sin(k * Math.PI) * 0.35;
    fishingRig.setBobber(bob.x, bob.y, bob.z, true);
    fishingRig.updateLine(tip, bob, 0.05 * (1 - k), time);
    if (k >= 1) finishCatch();
  }
}

function describeFocus(focus) {
  if (!focus) return null;
  const tool = state.tool;
  if (focus.type === 'interior') {
    const spot = focus.spot, pos = spot.pos || [spot.x, 1.3, spot.z];
    switch (spot.id) {
      case 'bed':
        return { name: spot.name, status: (state.time >= 20 || state.time < 5) ? 'Soft and warm · lamps glowing' : 'Fresh sheets & a patchwork quilt', action: 'Sleep until morning', icon: 'moon', pos, usable: true };
      case 'fire':
        return { name: spot.name, status: 'A cozy crackling fire', action: 'Warm up by the hearth', icon: 'flame', pos, usable: true };
      case 'radio':
        return { name: spot.name, status: state.radio ? 'Playing a gentle tune' : 'Switched off', action: state.radio ? 'Switch off the radio' : 'Switch on the radio', icon: 'radio', pos, usable: true };
      case 'door':
        return { name: spot.name, status: 'Back to the farmyard', action: 'Step outside', icon: 'home', pos, usable: true };
      case 'kettle':
        return { name: spot.name, status: 'Steaming gently on the stove', action: 'Pour a warm cup', icon: 'cup', pos, usable: true };
      case 'shelf':
        return { name: spot.name, status: 'Journals, almanacs & pond notes', action: 'Open farm journal', icon: 'book', pos, usable: true };
      default:
        return { name: spot.name, status: 'A cozy corner of home', action: 'Take a look', icon: 'home', pos, usable: true };
    }
  }
  if (focus.type === 'animal') {
    const a = focus.animal, def = a.def, g = GOODS[def.product];
    const st = animalState(def.id);
    const top = def.type === 'sheep' ? 1.52 : def.type === 'duck' ? 1.02 : 1.24;
    const pos = [a.x, a.y + top, a.z];
    const label = `${def.name} the ${def.kind}`;
    if (st.ready) {
      return { name: label, status: `Ready to share ${g.name.toLowerCase()}`, action: `Collect ${g.name.toLowerCase()}`, icon: g.icon, pos, usable: true };
    }
    return { name: label, status: `Resting · ${Math.max(1, Math.ceil(st.t))}s until ${g.name.toLowerCase()}`, action: 'Give a cuddle', icon: 'paw', pos, usable: true };
  }
  if (focus.type === 'plot') {
    const p = focus.plot;
    const pos = [p.x, 1.15, p.z];
    if (p.state === 'wild') {
      if (tool === 'hoe') return { name: 'Wild meadow bed', status: 'Overgrown', action: 'Till soil', icon: 'hoe', pos, usable: true };
      return { name: 'Wild meadow bed', status: 'Needs tilling', action: '', icon: 'hoe', pos, blocked: 'needHoe' };
    }
    if (!p.crop) {
      if (tool === 'hoe') return { name: 'Soft tilled soil', status: 'Ready to sow', action: '', icon: 'hoe', pos, blocked: 'readyToSow' };
      if (tool === 'water') return { name: 'Soft tilled soil', status: 'Nothing planted yet', action: '', icon: 'water', pos, blocked: 'nothingPlanted' };
      const cfg = CROPS[tool];
      const have = state.seeds[tool] || 0;
      if (have > 0) return { name: 'Soft tilled soil', status: `${cfg.name} · ${have} seeds left`, action: `Sow ${cfg.name}`, icon: tool, pos, usable: true };
      return { name: 'Soft tilled soil', status: `Out of ${cfg.name} seeds`, action: '', icon: tool, pos, blocked: 'noSeeds', seed: tool };
    }
    const cfg = CROPS[p.crop];
    if (p.progress >= 1) return { name: `${cfg.name} · ripe`, status: 'Ready to harvest', action: 'Harvest', icon: p.crop, pos: [p.x, 1.5, p.z], usable: true };
    const pct = Math.floor(p.progress * 100);
    const wet = p.moisture > 0.45 ? 'Watered' : p.moisture > 0.08 ? 'Damp' : 'Thirsty';
    const pos2 = [p.x, 1.25, p.z];
    if (tool === 'water') {
      if (state.water <= 0) return { name: cfg.name, status: `${wet} · can empty`, action: '', icon: 'water', pos: pos2, blocked: 'canEmpty' };
      if (p.moisture > 0.82) return { name: cfg.name, status: `${wet} · ${pct}% grown`, action: '', icon: 'water', pos: pos2, blocked: 'alreadyWet' };
      return { name: cfg.name, status: `${wet} · ${pct}% grown`, action: 'Water', icon: 'water', pos: pos2, usable: true };
    }
    return { name: cfg.name, status: `${wet} · ${pct}% grown`, action: '', icon: p.crop, pos: pos2, blocked: wet === 'Thirsty' ? 'thirsty' : 'growing', pct };
  }
  const s = focus.station;
  if (s.id === 'home') {
    return { name: s.name, status: (state.time >= 18.5 || state.time < 5) ? 'Lights are on · door is open' : 'Blue door · warm & cozy inside', action: 'Step inside', icon: 'home', pos: [s.x, 1.9, s.z], usable: true };
  }
  if (s.id === 'stand') {
    const total = crateTotal();
    const status = total > 0 ? `Your crate: ${total} coins` : 'Open for trade';
    return { name: s.name, status, action: 'Browse the farm stand', icon: 'bag', pos: [s.x, 2.1, s.z], usable: true };
  }
  if (s.id === 'pond' && tool === 'fishing') {
    const pos = [s.x, 1.15, s.z];
    if (fishing.phase === 'idle') {
      const n = fishTotal();
      return { name: 'Willow Pond', status: `Quiet water · five fish species${n ? ` · ${n} in crate` : ''}`, action: 'Cast fishing line', icon: 'rod', pos, usable: true };
    }
    if (fishing.phase === 'casting') return { name: 'Willow Pond', status: 'Casting the line…', action: '', icon: 'rod', pos };
    if (fishing.phase === 'waiting') return { name: 'Willow Pond', status: 'Watching the bobber…', action: 'Reel in line', icon: 'rod', pos, usable: true };
    if (fishing.phase === 'bite') return { name: 'Willow Pond', status: 'A fish is biting!', action: 'Reel it in!', icon: 'fish', pos, usable: true };
    if (fishing.phase === 'reeling') return { name: 'Willow Pond', status: 'Reeling it in…', action: '', icon: 'fish', pos };
  }
  if (s.id === 'well' || s.id === 'pond') {
    const full = state.water >= maxWater();
    const nm = s.id === 'well' ? 'Old Stone Well' : 'Willow Pond';
    const pos = [s.x, s.id === 'well' ? 1.95 : 1.1, s.z];
    const fishTip = s.id === 'pond' && tool !== 'fishing' ? ' · hold rod (6) to fish' : '';
    if (full) return { name: nm, status: `Can is full · ${state.water}/${maxWater()}${fishTip}`, action: '', icon: 'water', pos, blocked: 'canFull' };
    return { name: nm, status: `Refill can · ${state.water}/${maxWater()}${fishTip}`, action: s.id === 'well' ? 'Refill watering can' : 'Fill at the pond', icon: 'water', pos, usable: true };
  }
  return null;
}

function explainBlocked(desc) {
  if (!desc) return;
  audio.nope();
  switch (desc.blocked) {
    case 'needHoe':
      toast('Use the hoe to till', { sub: hintFor('Press 1 to hold the hoe, then press E on a wild bed.', 'Tap the hoe in the hotbar, then tap the action button on a wild bed.'), icon: 'hoe' });
      break;
    case 'readyToSow':
      toast('Pick a seed first', { sub: hintFor('Press 3, 4 or 5 to hold seeds, then press E on this bed.', 'Pick a seed in the hotbar, then tap the action button on this bed.'), icon: 'seed' });
      break;
    case 'nothingPlanted':
      toast('Nothing planted yet', { sub: hintFor('Pick a seed (3–5) and press E on this soft soil.', 'Pick a seed in the hotbar and tap the action button on this soft soil.'), icon: 'seed' });
      break;
    case 'noSeeds': {
      const c = CROPS[desc.seed];
      toast(`No ${c.name} seeds left`, { sub: 'Buy a seed pack at the farm stand.', icon: desc.seed });
      break;
    }
    case 'canEmpty':
      toast('Watering can is empty', { sub: 'Refill it at the old well or the pond.', icon: 'water' });
      break;
    case 'alreadyWet':
      toast('Already nicely watered', { sub: 'It will keep growing — come back when it is ripe.', icon: 'water' });
      break;
    case 'thirsty':
      toast('This crop is thirsty', { sub: hintFor('Press 2 for the watering can, then press E to water it.', 'Pick the watering can, then tap the action button to water it.'), icon: 'water' });
      break;
    case 'growing':
      toast('Still growing…', { sub: `It is ${desc.pct || 0}% grown. Keep it watered and be patient.`, icon: 'leaf' });
      break;
    case 'canFull':
      toast('Your watering can is full', { sub: 'Plenty of water for the garden.', icon: 'water' });
      break;
    default:
      break;
  }
}

function performAction(desc, focus) {
  if (!desc || !focus || !desc.usable) return;
  actionTimer = ACTION_TIME;
  const face = (tx, tz) => {
    player.faceYaw = Math.atan2(tx - player.x, tz - player.z);
    player.faceTimer = 0.6;
  };
  if (focus.type === 'interior') {
    const id = focus.spot.id;
    if (id === 'bed') { fishingCancel(false, true); restUntilMorning(); return; }
    if (id === 'fire') {
      audio.hearth();
      world.burst('magic', -3.4, 0.95, LAYOUT.INTERIOR.z + 0.4, { n: 6, spread: 0.5 });
      const lines = [
        'The hearth crackles and fills the room with golden warmth.',
        'A log shifts in the grate — the cottage feels like a hug.',
        'Toasty toes, warm hands, and nowhere else to be.',
      ];
      toast('Warmed by the hearth', { sub: lines[Math.floor(Math.random() * lines.length)], icon: 'flame', tone: 'gold' });
      return;
    }
    if (id === 'radio') {
      state.radio = !state.radio;
      world.setRadio(state.radio);
      audio.radio(state.radio);
      queueSave();
      toast(state.radio ? 'Radio switched on' : 'Radio switched off', {
        sub: state.radio ? 'A soft little tune floats around the cottage.' : 'Quiet again — just the fire and the kettle.',
        icon: 'radio',
      });
      updateFocusUI();
      return;
    }
    if (id === 'door') { exitCottage(); return; }
    if (id === 'kettle') {
      audio.tea();
      const lines = [
        'Chamomile and honey — the perfect cup for a farm morning.',
        'A warm cup curls steam into the air. Take a slow sip.',
        'Kettle tea tastes better when the fire is crackling.',
      ];
      toast('A warm cup of tea', { sub: lines[Math.floor(Math.random() * lines.length)], icon: 'cup' });
      return;
    }
    if (id === 'shelf') {
      openMenu();
      setMenuTab('journal');
      return;
    }
    return;
  }
  if (focus.type === 'animal') {
    const a = focus.animal, def = a.def, g = GOODS[def.product];
    const st = animalState(def.id);
    if (st.ready) {
      st.ready = false;
      st.t = animalCooldown(def.product);
      state.inventory[def.product] = (state.inventory[def.product] || 0) + 1;
      state.stats.goodies = (state.stats.goodies || 0) + 1;
      world.setAnimalReady(def.id, false);
      world.hopAnimal(def.id);
      world.burst('magic', a.x, a.y + 0.85, a.z, { n: 11, spread: 0.55 });
      audio.goodie(def.product);
      face(a.x, a.z);
      addXp(ANIMAL_XP[def.product] || 2);
      updateHint(); queueSave();
      if (!elModalShop.classList.contains('hidden')) { shopCache = ''; renderShop(); }
      toast(`+1 ${g.name}`, { sub: `From ${def.name} the ${def.kind.toLowerCase()} · tucked into your crate`, icon: g.icon, tone: 'gold' });
    } else {
      world.hopAnimal(def.id);
      world.burst('magic', a.x, a.y + 0.7, a.z, { n: 5, spread: 0.35 });
      audio.pet(def.type);
      face(a.x, a.z);
      const lines = {
        chicken: [`${def.name} fluffs up with a happy little cluck.`, 'A soft warm featherball.'],
        sheep: [`${def.name} leans right into the cuddle.`, 'Woolly, warm and content.'],
        duck: [`${def.name} gives a cheerful little quack.`, 'A splash of joy from the pond.'],
      }[def.type] || [`${def.name} enjoys the company.`, 'A gentle moment on the farm.'];
      toast(`${def.name} says hello`, { sub: lines[0], icon: 'paw' });
    }
    return;
  }
  if (focus.type === 'plot') {
    const p = focus.plot;
    // ---- Till wild bed ----
    if (p.state === 'wild' && state.tool === 'hoe') {
      p.state = 'tilled'; p.crop = null; p.progress = 0; p.moisture = 0; p.popT = 0;
      world.refreshPlot(p, true);
      audio.hoe();
      world.burst('soil', p.x, 0.22, p.z, { n: 13, spread: 1.5 });
      state.stats.tilled += 1;
      face(p.x, p.z);
      recordQuest('till', 1);
      addXp(2);
      updateHint(); queueSave();
      toast('Bed tilled', { sub: hintFor('Pick a seed (3–5) and press E to sow it.', 'Pick a seed in the hotbar, then tap the action button to sow it.'), icon: 'hoe' });
      return;
    }
    // ---- Sow seed ----
    if (p.state === 'tilled' && !p.crop && CROPS[state.tool] && (state.seeds[state.tool] || 0) > 0) {
      const k = state.tool, cfg = CROPS[k];
      state.seeds[k] -= 1;
      p.crop = k; p.progress = 0; p.moisture = 0.12;
      world.refreshPlot(p, true);
      audio.plant();
      world.burst('leaf', p.x, 0.32, p.z, { n: 8, spread: 1.1 });
      state.stats.planted += 1;
      face(p.x, p.z);
      updateSeedsUI();
      recordQuest('sow', 1);
      addXp(3);
      updateHint(); queueSave();
      toast(`${cfg.name} sown`, { sub: hintFor('Select the watering can (2) and press E to water it.', 'Pick the watering can and tap the action button to water it.'), icon: k });
      return;
    }
    // ---- Harvest ----
    if (p.crop && p.progress >= 1) {
      const k = p.crop, cfg = CROPS[k];
      const yieldN = 1 + (state.upgrades.basket ? 1 : 0);
      state.inventory[k] = (state.inventory[k] || 0) + yieldN;
      state.stats.harvested += yieldN;
      p.crop = null; p.progress = 0; p.moisture = 0; p.state = 'tilled';
      world.refreshPlot(p, true);
      audio.harvest(k);
      world.burst('harvest', p.x, 1.0, p.z, { n: 18, spread: 1.4 });
      face(p.x, p.z);
      recordQuest('harvest', yieldN);
      addXp(cfg.xp);
      updateHint(); queueSave();
      if (!elModalShop.classList.contains('hidden')) { shopCache = ''; renderShop(); }
      toast(`+${yieldN} ${cfg.name}`, { sub: `+${cfg.xp} XP · tucked into your crate`, icon: k, tone: 'gold' });
      return;
    }
    // ---- Water ----
    if (p.crop && p.progress < 1 && state.tool === 'water' && state.water > 0 && p.moisture <= 0.82) {
      state.water -= 1;
      p.moisture = 1;
      audio.water();
      world.burst('water', p.x, 0.9, p.z, { n: 16, spread: 1.3 });
      state.stats.watered += 1;
      face(p.x, p.z);
      recordQuest('water', 1);
      addXp(1);
      updateWaterUI(); updateHint(); queueSave();
      return;
    }
  } else if (focus.type === 'station') {
    const s = focus.station;
    if (s.id === 'home') { enterCottage(); return; }
    if (s.id === 'stand') { openShop(); return; }
    if (s.id === 'pond' && state.tool === 'fishing') {
      if (fishing.phase === 'idle') { startCast(); return; }
      if (fishing.phase === 'bite') { startReel(); return; }
      if (fishing.phase === 'waiting') {
        fishingCancel(false, true);
        audio.splash(0.32);
        toast('Line reeled in', { sub: 'Cast again whenever the water calls.', icon: 'rod' });
        updateHint();
        return;
      }
      return;
    }
    if (s.id === 'well' || s.id === 'pond') {
      state.water = maxWater();
      audio.refill();
      const fx = s.id === 'pond' ? player.x + Math.sin(player.heading) * 0.5 : s.x;
      const fz = s.id === 'pond' ? player.z + Math.cos(player.heading) * 0.5 : s.z;
      world.burst('water', fx, 1.0, fz, { n: 14, spread: 1.1 });
      updateWaterUI(); updateHint(); queueSave();
      toast('Watering can refilled', { sub: `${state.water}/${maxWater()} splashes ready${s.id === 'pond' ? ' from Willow Pond' : ''}`, icon: 'water' });
      return;
    }
  }
}

function doAction() {
  if (mode !== 'playing' || isPaused()) return;
  if (player.swimming && !world.inside) return;
  if (actionCooldown > 0.001) return;
  const focus = findPlayerFocus();
  const desc = describeFocus(focus);
  currentFocus = focus; currentDesc = desc;
  if (desc && desc.usable) {
    performAction(desc, focus);
  } else if (desc && desc.blocked) {
    actionCooldown = 0.55;
    explainBlocked(desc);
  }
  updateFocusUI();
}

function recordQuest(type, amount) {
  if (!amount) return;
  state.daily[type] = (state.daily[type] || 0) + amount;
  let changed = false;
  for (const q of state.quests) {
    if (q.claimed) continue;
    if ((state.daily[q.type] || 0) >= q.target) {
      q.claimed = true;
      changed = true;
      state.coins += q.reward;
      state.stats.earned += q.reward;
      audio.questDone();
      toast('Little list complete!', { sub: `${q.label} · +${q.reward} coins`, icon: 'check', tone: 'gold' });
      addXp(5);
    }
  }
  renderQuests();
  if (changed) {
    updateCoins(true);
    updateHint();
    queueSave();
  }
}

function addXp(amount) {
  state.xp += amount;
  let leveled = false;
  while (state.xp >= xpNeeded(state.level)) {
    state.xp -= xpNeeded(state.level);
    state.level += 1;
    leveled = true;
    if (state.level > 999) break;
  }
  if (leveled) {
    audio.levelUp();
    toast(`Farm level ${state.level}!`, { sub: 'Your little homestead is flourishing.', icon: 'sparkle', tone: 'gold' });
    world.burst('magic', player.x, 1.2, player.z, { n: 18, spread: 1.2 });
  }
  updateLevelUI();
  queueSave();
}

// ------------------------------------------------------------
// Tools
// ------------------------------------------------------------
function selectTool(key) {
  if (!TOOLS.includes(key) || state.tool === key) return;
  if (state.tool === 'fishing' && key !== 'fishing') fishingCancel(false, true);
  state.tool = key;
  updateToolUI();
  audio.uiClick();
  updateHint();
  actionCache = '';
  queueSave();
  if (mode === 'playing' && !isPaused()) updateFocusUI();
}
function cycleTool(dir) {
  const i = TOOLS.indexOf(state.tool);
  selectTool(TOOLS[(i + dir + TOOLS.length) % TOOLS.length]);
}

// ------------------------------------------------------------
// Shop economy
// ------------------------------------------------------------
function buySeed(key) {
  const cfg = CROPS[key];
  if (!cfg) return;
  if (state.coins < cfg.seedCost) {
    audio.nope();
    toast('Not enough coins yet', { sub: `${cfg.name} seeds cost ${cfg.seedCost} coins.`, icon: 'coin', tone: 'terracotta' });
    return;
  }
  state.coins -= cfg.seedCost;
  state.seeds[key] = (state.seeds[key] || 0) + cfg.seedPack;
  audio.purchase();
  shopCache = '';
  updateCoins(true); updateSeedsUI(); renderShop(); updateHint(); queueSave();
  toast(`+${cfg.seedPack} ${cfg.name} seeds`, { sub: `-${cfg.seedCost} coins · ready to sow`, icon: key });
}

function buyUpgrade(id) {
  const u = UPGRADES.find((x) => x.id === id);
  if (!u) return;
  const lvl = state.upgrades[id] || 0;
  if (lvl >= u.maxLevel) return;
  const cost = u.cost(lvl);
  if (state.coins < cost) {
    audio.nope();
    toast('Not enough coins yet', { sub: `${u.name} costs ${cost} coins.`, icon: 'coin', tone: 'terracotta' });
    return;
  }
  state.coins -= cost;
  state.upgrades[id] = lvl + 1;
  audio.purchase();
  if (id === 'can') state.water = maxWater();
  shopCache = '';
  updateCoins(true); updateWaterUI(); renderShop(); updateHint(); queueSave();
  toast(`${u.name} acquired`, { sub: u.desc, icon: u.icon, tone: 'gold' });
}

function buyCare(id) {
  const item = CARE.find((x) => x.id === id);
  if (!item) return;
  if (item.upgrade) {
    const lvl = state.upgrades[item.id] || 0;
    if (lvl >= item.maxLevel) return;
    if (state.coins < item.cost) {
      audio.nope();
      toast('Not enough coins yet', { sub: `${item.name} costs ${item.cost} coins.`, icon: 'coin', tone: 'terracotta' });
      return;
    }
    state.coins -= item.cost;
    state.upgrades[item.id] = lvl + 1;
    audio.purchase();
    shopCache = '';
    updateCoins(true); renderShop(); queueSave();
    toast(`${item.name} ready`, { sub: item.desc, icon: item.icon, tone: 'gold' });
    return;
  }
  const resting = ANIMALS.filter((a) => !(state.animals[a.id] && state.animals[a.id].ready));
  if (!resting.length) {
    audio.nope();
    toast('Everyone is already ready', { sub: 'Save your coins — your friends still have goodies to share.', icon: 'paw' });
    return;
  }
  if (state.coins < item.cost) {
    audio.nope();
    toast('Not enough coins yet', { sub: `${item.name} costs ${item.cost} coins.`, icon: 'coin', tone: 'terracotta' });
    return;
  }
  state.coins -= item.cost;
  audio.purchase();
  for (const def of ANIMALS) {
    const st = animalState(def.id);
    if (st.ready) continue;
    st.ready = true; st.t = 0;
    world.setAnimalReady(def.id, true);
    const wa = world.animals.find((x) => x.def.id === def.id);
    if (wa) {
      world.hopAnimal(def.id);
      world.burst('magic', wa.x, wa.y + 0.9, wa.z, { n: 8, spread: 0.5 });
    }
  }
  shopCache = '';
  updateCoins(true); renderShop(); updateHint(); queueSave();
  toast('Treats shared!', { sub: `${resting.length} friend${resting.length === 1 ? '' : 's'} now have goodies ready.`, icon: item.icon, tone: 'gold' });
}

function sellHarvest() {
  const total = crateTotal();
  if (total <= 0) { audio.nope(); return; }
  let count = 0;
  for (const k of CROP_KEYS) { count += state.inventory[k] || 0; state.inventory[k] = 0; }
  for (const k of GOODS_KEYS) { count += state.inventory[k] || 0; state.inventory[k] = 0; }
  for (const f of FISH) { count += (state.fish && state.fish[f.id]) || 0; if (state.fish) state.fish[f.id] = 0; }
  state.coins += total;
  state.stats.earned += total;
  state.stats.sold += count;
  audio.coins(Math.min(8, Math.max(2, Math.round(count / 2))));
  shopCache = '';
  updateCoins(true);
  updateSeedsUI();
  renderShop();
  addXp(4);
  updateHint();
  queueSave();
  toast('Market day!', { sub: `+${total} coins from ${count} item${count === 1 ? '' : 's'}`, icon: 'coin', tone: 'gold' });
}

// ------------------------------------------------------------
// Modals, title flow, reset, quality
// ------------------------------------------------------------
function closeModalEl(el, sound = false) {
  if (!el || el.classList.contains('hidden')) return;
  el.classList.add('hidden');
  if (el === elModalMenu) {
    clearTimeout(resetArmedTimer);
    elBtnReset.classList.remove('armed');
    elBtnReset.innerHTML = `${svgUse('reset')} Reset farm`;
  }
  if (sound) audio.uiClick();
  queueSave();
}
function closeTopModal() {
  if (!elModalShop.classList.contains('hidden')) closeModalEl(elModalShop, true);
  else if (!elModalMenu.classList.contains('hidden')) closeModalEl(elModalMenu, true);
}
function openMenu() {
  if (mode !== 'playing' || sleeping || transitioning) return;
  if (!elModalShop.classList.contains('hidden')) closeModalEl(elModalShop, false);
  renderMenu();
  setMenuTab('settings');
  elModalMenu.classList.remove('hidden');
  audio.uiOpen();
  clearFocusUI();
  setWorldLabel(null);
  keys.clear();
  resetJoy();
}
function openShop() {
  if (mode !== 'playing' || sleeping || transitioning) return;
  shopCache = '';
  renderShop();
  setShopTab(activeShopTab);
  elModalShop.classList.remove('hidden');
  audio.uiOpen();
  clearFocusUI();
  setWorldLabel(null);
  keys.clear();
  resetJoy();
}

function applyQuality(q) {
  activeQuality = qualityConfig(q);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, activeQuality.pixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  const sun = world.sun;
  sun.castShadow = !!activeQuality.shadows;
  const size = activeQuality.shadowSize || 2048;
  if (sun.shadow.mapSize.x !== size) {
    sun.shadow.mapSize.set(size, size);
    if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
  }
  renderer.shadowMap.needsUpdate = true;
}

function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, activeQuality.pixelRatio));
  renderer.setSize(w, h, false);
}

let lastAppliedHour = -999;
function applyTimeIfNeeded(force = false) {
  const h = mode === 'title' ? 8.2 : state.time;
  if (!force && Math.abs(h - lastAppliedHour) < 0.004) return;
  lastAppliedHour = h;
  world.applyTime(h);
}

function resetFarm() {
  clearTimeout(resetArmedTimer);
  cancelSceneTransition();
  for (const id of sleepTimers) clearTimeout(id);
  sleepTimers.length = 0;
  const keepSettings = { ...state.settings };
  try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
  state = freshState();
  state.settings = keepSettings;
  viewMode = state.settings.view === 'third' ? 'third' : 'body';
  hasEnteredCottage = false;
  resetPlotsWild();
  syncAnimalReady();
  world.setInterior(false);
  world.setRadio(true);
  state.weather = weatherIdForTime(state.day, state.time);
  world.setWeather(state.weather, true);
  fishingCancel(false, true);
  fishingRig.reset();
  player.x = LAYOUT.START.x; player.z = LAYOUT.START.z;
  player.vx = 0; player.vz = 0; player.speed = 0; player.faceTimer = 0;
  player.swimming = false; player.sink = 0; swimWasIn = false; swimStrokeT = 0; clearSwimState();
  pondToastShown = false;
  setInventoryCollapsed(coarsePointer || window.innerWidth <= 760 || window.innerHeight <= 560);
  player.heading = Math.PI;
  world.resolve(player, 0.42);
  player.y = world.heightAt(player.x, player.z);
  cam.yaw = 0; cam.pitch = viewMode === 'body' ? 0.06 : 0.32; cam.dist = 8.4;
  cam.tx = player.x; cam.tz = player.z; cam.ty = player.y + (viewMode === 'body' ? BODY_EYE : 1.35);
  playerModel.root.position.set(player.x, player.y, player.z);
  playerModel.root.rotation.y = player.heading;
  actionTimer = 0; actionCooldown = 0; stepDist = 0; animAmp = 0; movePhase = 0;
  sleeping = false;
  elSleepOverlay.classList.remove('show');
  elSleepOverlay.setAttribute('aria-hidden', 'true');
  clockCache = { key: '', pct: -1, weather: '' };
  questCache = ''; hintCache = ''; shopCache = ''; labelCache = ''; actionCache = '';
  updateHeldToolModel();
  updateAllHUD();
  if (mode === 'playing') { snapCamera(); updateFocusUI(); }
  lastAppliedHour = -999;
  applyTimeIfNeeded(true);
  saveNow();
  hasSave = true;
  updateTitleScreen();
  toast('A fresh farm awaits', { sub: 'Day 1 · clear skies and a pocketful of seeds.', icon: 'leaf', tone: 'gold' });
}

const sleepTimers = [];
function restUntilMorning() {
  if (sleeping || transitioning || mode !== 'playing') return;
  sleeping = true;
  fishingCancel(false, true);
  player.vx = 0; player.vz = 0; player.speed = 0;
  clearFocusUI();
  setWorldLabel(null);
  const h = state.time % 24;
  setText(elSleepText, (h >= 19 || h < 5) ? 'Sweet dreams…' : 'A cozy nap until morning…');
  elSleepOverlay.classList.add('show');
  elSleepOverlay.setAttribute('aria-hidden', 'false');
  audio.uiOpen();
  sleepTimers.push(setTimeout(() => {
    if (mode !== 'playing') {
      sleeping = false;
      elSleepOverlay.classList.remove('show');
      elSleepOverlay.setAttribute('aria-hidden', 'true');
      return;
    }
    advanceDay();
  }, 1150));
  sleepTimers.push(setTimeout(() => {
    elSleepOverlay.classList.remove('show');
    elSleepOverlay.setAttribute('aria-hidden', 'true');
    sleeping = false;
    if (mode === 'playing') {
      const wdef = WEATHERS[state.weather] || WEATHERS.sunny;
      toast(`Day ${state.day} · ${seasonName()}`, { sub: `A fresh morning · ${wdef.label}. ${wdef.desc}`, icon: wdef.icon, tone: wdef.tone });
      updateFocusUI();
    }
  }, 2350));
}

function advanceDay() {
  state.day += 1;
  state.time = 6.5;
  state.weather = weatherIdForTime(state.day, state.time);
  world.setWeather(state.weather, true);
  state.water = maxWater();
  for (const p of world.plots) {
    if (p.crop && p.progress < 1) {
      p.moisture = Math.min(1, Math.max(p.moisture, 0.35) + 0.45);
      const before = p.progress;
      p.progress = Math.min(1, p.progress + 0.12);
      if (before < 1 && p.progress >= 1) onCropReady(p, true);
    }
  }
  for (const def of ANIMALS) {
    const st = animalState(def.id);
    st.ready = true; st.t = 0;
    world.setAnimalReady(def.id, true);
  }
  state.daily = { till: 0, sow: 0, water: 0, harvest: 0 };
  state.quests = makeQuests(state.day);
  clockCache = { key: '', pct: -1, weather: '' };
  applyTimeIfNeeded(true);
  updateAllHUD();
  saveNow();
  audio.uiOpen();
}

// ------------------------------------------------------------
// Camera
// ------------------------------------------------------------
const cam = { yaw: 0, pitch: 0.3, dist: 8.4, tx: player.x, ty: 1.35, tz: player.z };
const titleCam = { t: 0 };
const BODY_EYE = 1.57;

function updateGameCamera(dt, snap = false) {
  const k = snap ? 1 : 1 - Math.exp(-14 * dt);
  cam.tx += (player.x - cam.tx) * k;
  cam.tz += (player.z - cam.tz) * k;

  if (viewMode === 'body') {
    // First-person body-cam: the camera sits at eye height and looks along
    // the same yaw the movement code uses. Positive cam.pitch looks down.
    const bob = Math.sin(movePhase * 2) * 0.018 * Math.min(1, animAmp);
    const eyeY = player.y + BODY_EYE + bob;
    cam.ty += (eyeY - cam.ty) * (snap ? 1 : 1 - Math.exp(-20 * dt));
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    camera.position.set(cam.tx, cam.ty, cam.tz);
    camera.lookAt(
      cam.tx - Math.sin(cam.yaw) * cp,
      cam.ty - sp,
      cam.tz - Math.cos(cam.yaw) * cp,
    );
    camera.updateMatrixWorld(true);
    return;
  }

  cam.ty += (player.y + 1.35 - cam.ty) * k;
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const dist = world.inside ? Math.min(cam.dist, 4.2) : cam.dist;
  let px = cam.tx + Math.sin(cam.yaw) * cp * dist;
  let pz = cam.tz + Math.cos(cam.yaw) * cp * dist;
  let py = cam.ty + sp * dist;
  if (world.inside) {
    // Keep the classic orbit camera inside the cottage walls so it never
    // peeks through the exterior of the room.
    const I = LAYOUT.INTERIOR;
    px = clamp(px, I.minX + 0.26, I.maxX - 0.26);
    pz = clamp(pz, I.minZ + 0.26, I.maxZ - 0.26);
    py = clamp(py, I.floorY + 0.42, I.floorY + 2.82);
  } else {
    const minY = world.heightAt(px, pz) + 0.5;
    if (py < minY) py = minY;
  }
  camera.position.set(px, py, pz);
  camera.lookAt(cam.tx, cam.ty, cam.tz);
  camera.updateMatrixWorld(true);
}

function snapCamera() {
  cam.tx = player.x; cam.tz = player.z;
  cam.ty = player.y + (viewMode === 'body' ? BODY_EYE : 1.35);
  updateGameCamera(0, true);
}

function updateTitleCamera(dt) {
  titleCam.t += dt;
  const t = titleCam.t;
  // Keep the camera over the clear lane south of the meadow so the farm
  // sits centre-right (the title copy lives on the left).
  const lookX = -3.1 + Math.sin(t * 0.07) * 0.45;
  const lookZ = -2.2 + Math.cos(t * 0.06) * 0.35;
  camera.position.set(1.7 + Math.sin(t * 0.11) * 0.9, 6.7 + Math.sin(t * 0.19) * 0.2, 21.6 + Math.cos(t * 0.09) * 0.7);
  camera.lookAt(lookX, 1.55, lookZ);
}

// ------------------------------------------------------------
// Simulation: day clock, crops, player
// ------------------------------------------------------------
function advanceTime(dt) {
  state.time += dt * TIME_SCALE;
  if (state.time >= 24) {
    state.time = 24;
    updateClockUI();
    restUntilMorning();
    return;
  }
  updateClockUI();
  syncWeather(false, true);
}

function onCropReady(p, silent = false) {
  if (silent) return;
  world.burst('magic', p.x, 1.25, p.z, { n: 10, spread: 1.0 });
  toast(`${CROPS[p.crop].name} is ready!`, { sub: hintFor('Head over and press E to harvest it.', 'Head over and tap the action button to harvest it.'), icon: p.crop, tone: 'gold' });
  updateHint();
}

function updateCrops(dt) {
  for (const p of world.plots) {
    if (p.moisture > 0) p.moisture = Math.max(0, p.moisture - dt / 78);
    if (p.crop && p.progress < 1 && p.moisture > 0.05) {
      const before = p.progress;
      p.progress = Math.min(1, p.progress + dt / CROPS[p.crop].growTime);
      if (before < 1 && p.progress >= 1) onCropReady(p);
    }
  }
}

function updateAnimals(dt) {
  const comfy = state.upgrades.cozy ? 1.3 : 1;
  for (const def of ANIMALS) {
    const st = animalState(def.id);
    if (st.ready) continue;
    st.t -= dt * comfy;
    if (st.t > 0) continue;
    st.t = 0;
    st.ready = true;
    world.setAnimalReady(def.id, true);
    const wa = world.animals.find((a) => a.def.id === def.id);
    if (wa) {
      world.hopAnimal(def.id);
      world.burst('magic', wa.x, wa.y + 0.9, wa.z, { n: 8, spread: 0.5 });
      if (Math.hypot(player.x - wa.x, player.z - wa.z) < 12) {
        toast(`${def.name} has something for you`, { sub: `Fresh ${GOODS[def.product].name.toLowerCase()} is ready to collect.`, icon: GOODS[def.product].icon, tone: 'gold' });
      }
    }
    updateHint();
  }
}

function readInput() {
  let ix = 0, iz = 0;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) iz += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) iz -= 1;
  if (joy.active) { ix += joy.x; iz -= joy.y; }
  ix += gamepad.x; iz -= gamepad.y;
  const mag = Math.hypot(ix, iz);
  if (mag > 1) { ix /= mag; iz /= mag; }
  return { ix, iz, mag: Math.min(1, mag) };
}

function animatePlayer(dt, time, runRatio) {
  const m = playerModel;
  const sp = player.speed || 0;
  const moving = sp > 0.25;
  const targetAmp = moving ? clamp(sp / 4.0, 0, 1.12) * (0.78 + runRatio * 0.32) : 0;
  animAmp = damp(animAmp, targetAmp, 11, dt);
  if (moving) movePhase += dt * (7.8 + runRatio * 3.3);
  const swing = Math.sin(movePhase) * animAmp;
  const idle = 1 - Math.min(1, animAmp * 2.2);
  if (player.swimming) {
    // Relaxed breaststroke: gentle flutter kick and alternating paddling arms.
    // Holding dive tips the body forward and sweeps the arms down.
    const diveK = clamp((player.dive || 0) / 1.15, 0, 1);
    const pad = 0.38 + Math.min(1, animAmp) * 0.42 * (1 - diveK * 0.55);
    const stroke = Math.sin(movePhase * 1.65);
    m.legs[0].rotation.x = stroke * 0.34 * (1 - diveK * 0.45);
    m.legs[1].rotation.x = -stroke * 0.34 * (1 - diveK * 0.45);
    m.armL.rotation.x = -0.92 - diveK * 0.85 + stroke * pad;
    m.armL.rotation.z = 0.3 - diveK * 0.08;
    m.armR.rotation.x = -0.92 - diveK * 0.85 - stroke * pad;
    m.armR.rotation.z = -0.3 + diveK * 0.08;
    m.visual.position.y = Math.sin(time * 2.2) * 0.022 * Math.min(1, animAmp + 0.4) * (1 - diveK * 0.5);
    m.visual.rotation.x = 0.14 + 0.2 * Math.min(1, animAmp) + diveK * 0.95;
    m.visual.rotation.z = Math.sin(movePhase * 0.85) * 0.045 * Math.min(1, animAmp) * (1 - diveK * 0.6);
    m.head.rotation.y = Math.sin(time * 0.55) * 0.12 * idle;
    m.head.rotation.x = -0.07 + diveK * 0.3;
    m.torso.rotation.y = 0;
    m.torso.rotation.z = 0;
    return;
  }
  m.legs[0].rotation.x = swing * 0.72;
  m.legs[1].rotation.x = -swing * 0.72;
  const act = actionTimer > 0 ? Math.sin((1 - actionTimer / ACTION_TIME) * Math.PI) : 0;
  m.armL.rotation.x = 0.05 - swing * 0.58 + act * 0.5;
  m.armL.rotation.z = 0.09;
  const toolAct = state.tool === 'water' ? 0.85 : 2.1;
  m.armR.rotation.x = -0.24 + swing * 0.5 - act * toolAct;
  m.armR.rotation.z = -0.07 - (state.tool === 'water' ? act * 0.22 : 0);
  m.visual.position.y = Math.abs(Math.sin(movePhase)) * 0.055 * animAmp + Math.sin(time * 1.5) * 0.008 * (1 - Math.min(1, animAmp * 2));
  m.visual.rotation.x = 0.085 * runRatio * Math.min(1, animAmp) + act * 0.07;
  m.visual.rotation.z = Math.sin(movePhase) * 0.028 * animAmp;
  m.head.rotation.y = Math.sin(time * 0.55) * 0.13 * idle + Math.sin(time * 0.27) * 0.05;
  m.head.rotation.x = act * 0.14 - 0.02;
  m.torso.rotation.y = swing * 0.1;
  m.torso.rotation.z = Math.sin(movePhase) * 0.02 * animAmp;
}

function updatePlayer(dt) {
  actionCooldown = Math.max(0, actionCooldown - dt);
  if (actionCooldown < 0.001) actionCooldown = 0;
  actionTimer = Math.max(0, actionTimer - dt);
  player.faceTimer = Math.max(0, player.faceTimer - dt);

  const { ix, iz, mag } = readInput();
  const inWaterNow = !world.inside && world.pondInfo(player.x, player.z).inWater;
  const running = !inWaterNow && mag > 0.55 && (keys.has('ShiftLeft') || keys.has('ShiftRight') || gamepad.run);
  // Swimming is calm and unhurried; on land you can still sprint with Shift.
  const maxSpeed = inWaterNow ? 2.65 : (running ? 6.5 : 4.0) * speedMul();
  const sy = Math.sin(cam.yaw), cy = Math.cos(cam.yaw);
  const dirX = -sy * iz + cy * ix;
  const dirZ = -cy * iz - sy * ix;
  const accel = inWaterNow ? (mag > 0.04 ? 6.2 : 4.2) : (mag > 0.04 ? 13 : 16);
  player.vx = damp(player.vx, dirX * maxSpeed, accel, dt);
  player.vz = damp(player.vz, dirZ * maxSpeed, accel, dt);
  if (Math.abs(player.vx) < 0.01 && Math.abs(player.vz) < 0.01) { player.vx = 0; player.vz = 0; }

  const ox = player.x, oz = player.z;
  player.x += player.vx * dt;
  player.z += player.vz * dt;
  world.resolve(player, 0.42);
  const dx = player.x - ox, dz = player.z - oz;
  const actualSpeed = dt > 0 ? Math.hypot(dx, dz) / dt : 0;
  const pi = world.inside ? null : world.pondInfo(player.x, player.z);
  const inWater = !!pi && pi.inWater;
  const groundY = world.heightAt(player.x, player.z);
  const waterY = world.waterY;
  const floatY = waterY - 0.93;
  let floatAllowed = false;
  if (world.inside) {
    player.y = groundY;
  } else if (inWater) {
    // The pond is wading-shallow at the bank and deep in the middle. Once the
    // water is chest-deep you float, and holding dive swims down to the basin.
    floatAllowed = pi.depth > 0.85;
    const diveHeld = keys.has('Space') || keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyC') || diveTouch || gamepad.dive;
    if (floatAllowed) {
      const maxDive = Math.min(1.9, Math.max(0, floatY - groundY - 0.16));
      if (diveHeld && !diveWasHeld && player.dive < 0.05) {
        audio.dive(1);
        world.burst('water', player.x, waterY + 0.02, player.z, { n: 12, spread: 0.8 });
      }
      bubbleT -= dt;
      if (diveHeld && bubbleT <= 0) {
        bubbleT = 0.55 + Math.random() * 0.6;
        audio.bubbles(0.55 + Math.random() * 0.35);
        world.burst('water', player.x, waterY - 0.25, player.z, { n: 3, spread: 0.35 });
      }
      if (!diveHeld) bubbleT = Math.max(bubbleT, 0.25);
      diveWasHeld = diveHeld;
    } else {
      diveWasHeld = false;
      bubbleT = 0.3;
    }
    const diving = diveHeld && floatAllowed;
    const diveTarget = diving ? Math.min(1.9, Math.max(0, floatY - groundY - 0.16)) : 0;
    player.dive = damp(player.dive, diveTarget, diving ? 2.7 : 3.6, dt);
    if (player.dive < 0.004) player.dive = 0;
    player.diving = diving || player.dive > 0.08;
    const bob = Math.sin(movePhase * 1.4) * 0.032 * (0.35 + Math.min(1, actualSpeed / 2)) * (1 - Math.min(1, player.dive / 1.1));
    let targetY = floatAllowed ? floatY - player.dive + bob : groundY + bob * 0.25;
    targetY = Math.max(targetY, groundY + 0.1);
    player.y = Math.abs(targetY - player.y) < 0.001 ? targetY : damp(player.y, targetY, floatAllowed ? 12 : 14, dt);
  } else {
    // Step straight back onto dry ground so no dive offset lingers on land.
    clearSwimState();
    player.y = groundY;
  }
  player.sink = 0;
  player.floatY = floatY;
  player.speed = actualSpeed;
  player.swimming = inWater;
  const eyeY = player.y + (viewMode === 'body' ? BODY_EYE : 1.35);
  player.submerged = inWater ? clamp((waterY + 0.045 - eyeY) / 0.62, 0, 1) : 0;

  // Splash on entering or leaving the pond, and a one-time friendly nudge.
  if (inWater !== swimWasIn) {
    const entering = inWater;
    swimWasIn = inWater;
    if (entering) {
      audio.splash(0.95);
      world.burst('water', player.x, waterY + 0.05, player.z, { n: 18, spread: 1.0 });
      swimStrokeT = 0;
      diveWasHeld = false;
      bubbleT = 0.3;
      if (!pondToastShown) {
        pondToastShown = true;
        toast('A dip in Willow Pond', { sub: hintFor('Paddle with WASD and hold Space to dive. Wade back to the bank to fish.', 'Paddle with the joystick and hold the gold button to dive. Wade back to the bank to fish.'), icon: 'water' });
      }
      updateHint();
    } else {
      audio.splash(0.55);
      world.burst('water', player.x, waterY + 0.05, player.z, { n: 10, spread: 0.75 });
      clearSwimState();
      updateHint();
    }
  }

  // A little splash when you break back through the surface.
  if (inWater) {
    const isUnder = player.submerged > 0.35;
    if (isUnder !== swimUnderWas) {
      if (!isUnder) {
        audio.splash(0.5);
        world.burst('water', player.x, waterY + 0.04, player.z, { n: 8, spread: 0.6 });
      }
      swimUnderWas = isUnder;
    }
  }

  if (mag > 0.08 && actualSpeed > 0.25) {
    player.faceTimer = 0;
    const turnRate = inWater ? 9 : 13;
    player.heading += angleDiff(player.heading, Math.atan2(dirX, dirZ)) * (1 - Math.exp(-turnRate * dt));
  } else if (player.faceTimer > 0) {
    player.heading += angleDiff(player.heading, player.faceYaw) * (1 - Math.exp(-11 * dt));
  }

  if (inWater) {
    // Wet paddling strokes replace footsteps in the pond.
    if (actualSpeed > 0.45) {
      swimIdleT = 0;
      swimStrokeT += actualSpeed * dt;
      if (swimStrokeT >= 0.86) {
        swimStrokeT = 0;
        const muffle = 1 - player.submerged * 0.35;
        audio.swim((0.86 + Math.min(0.55, actualSpeed / 5)) * muffle);
        world.burst('water', player.x, waterY + 0.08, player.z, { n: 5, spread: 0.55 });
      }
    } else {
      swimStrokeT = Math.min(swimStrokeT, 0.55);
      // Gentle treading-water slosh while floating still.
      swimIdleT += dt;
      if (swimIdleT > 2.4) {
        swimIdleT = 0;
        audio.swim(0.55, true);
      }
    }
    stepDist = 0;
  } else {
    const stride = running ? 1.8 : 1.32;
    if (actualSpeed > 0.6) {
      stepDist += actualSpeed * dt;
      if (stepDist >= stride) {
        stepDist -= stride;
        const surf = world.surfaceAt(player.x, player.z);
        lastSurface = surf;
        audio.footstep(surf, running);
        if (running && surf !== 'wood' && surf !== 'sand') {
          world.burst('dust', player.x, 0.08, player.z, { n: 1, spread: 0.28 });
        }
      }
    } else {
      stepDist = Math.min(stepDist, stride * 0.45);
    }
  }

  playerModel.root.position.set(player.x, player.y, player.z);
  playerModel.root.rotation.y = player.heading;
  const runRatio = inWater ? 0 : clamp((actualSpeed - 4.0) / 2.5, 0, 1);
  animatePlayer(dt, performance.now() / 1000, runRatio);
}

// Green pond-water tint that rises while paddling and deepens underwater.
function updateWaterOverlay(dt) {
  if (!elPondTint) return;
  const swimming = mode === 'playing' && player.swimming && !world.inside;
  const sub = swimming ? player.submerged : 0;
  const target = swimming ? 0.34 + sub * 0.66 : 0;
  underwaterAlpha = dt > 0 ? damp(underwaterAlpha, target, 6, dt) : target;
  if (underwaterAlpha < 0.004) underwaterAlpha = 0;
  elPondTint.style.opacity = underwaterAlpha.toFixed(3);
  elPondTint.style.setProperty('--submerge', sub.toFixed(3));
  elPondTint.classList.toggle('under', swimming && sub > 0.2);
}

function updateLantern(dt, time) {
  const on = mode === 'playing' && state.tool === 'lantern' && !world.inside && !sleeping;
  const night = world.nightFactor || 0;
  const flicker = 0.94 + Math.sin(time * 8.3) * 0.045 + Math.sin(time * 13.7) * 0.02;
  const target = on ? 0.65 + night * 4.1 : 0;
  lanternLight.intensity = damp(lanternLight.intensity, target, 9, dt) * flicker;
  // Keep the glow a little ahead of the camera so it warms the path and pond
  // without blowing out the first-person hands.
  const fwdX = -Math.sin(cam.yaw), fwdZ = -Math.cos(cam.yaw);
  lanternLight.position.set(
    player.x + fwdX * 0.95 + Math.cos(cam.yaw) * 0.22,
    player.y + 0.96,
    player.z + fwdZ * 0.95 - Math.sin(cam.yaw) * 0.22,
  );
  if (bodyRig && state.tool === 'lantern') bodyRig.lanternGlassMat.emissiveIntensity = 0.55 + night * 1.15;
  if (playerModel.lanternGlassMat) playerModel.lanternGlassMat.emissiveIntensity = 0.65 + night * 1.2;
}

function startGame() {
  if (mode !== 'title') return;
  cancelSceneTransition();
  mode = 'playing';
  try {
    audio.setEnabled(!!state.settings.sound);
    audio.setMusicEnabled(!!state.settings.music);
    audio.start().catch(() => {});
  } catch (err) { /* audio optional */ }
  audio.resume();
  audio.uiOpen();
  elTitle.classList.add('hidden');
  elHud.classList.remove('hidden');
  elModalMenu.classList.add('hidden');
  elModalShop.classList.add('hidden');
  // On phones/tablets and short windows the list starts tucked into its
  // header so the world stays visible; tapping the header expands it.
  const compactLayout = coarsePointer || window.innerWidth <= 760 || window.innerHeight <= 560;
  setQuestCollapsed(compactLayout);
  // Start the satchel tucked into its header on phones so the world stays clear.
  setInventoryCollapsed(compactLayout);
  elSleepOverlay.classList.remove('show');
  elSleepOverlay.setAttribute('aria-hidden', 'true');
  if (elSceneFade) elSceneFade.classList.remove('show');
  sleeping = false;
  viewMode = state.settings.view === 'third' ? 'third' : 'body';
  hasEnteredCottage = !!state.enteredCottage;
  world.setInterior(!!state.inside);
  world.setRadio(state.radio !== false);
  state.weather = weatherIdForTime(state.day, state.time);
  world.setWeather(state.weather, true);
  fishing.phase = 'idle'; fishing.t = 0; fishing.fish = null;
  fishingRig.reset();
  const I = LAYOUT.INTERIOR;
  if (state.inside) {
    player.x = clamp(state.player.x, I.minX + 0.45, I.maxX - 0.45);
    player.z = clamp(state.player.z, I.minZ + 0.45, I.maxZ - 0.45);
  } else {
    player.x = state.player.x; player.z = state.player.z;
  }
  world.resolve(player, 0.42);
  player.vx = 0; player.vz = 0; player.speed = 0; player.faceTimer = 0;
  clearSwimState();
  const startPond = state.inside ? null : world.pondInfo(player.x, player.z);
  player.swimming = !!startPond && startPond.inWater;
  player.floatY = world.waterY - 0.93;
  player.y = player.swimming && startPond.depth > 0.85 ? player.floatY : world.heightAt(player.x, player.z);
  player.sink = 0; swimWasIn = player.swimming; swimStrokeT = 0;
  underwaterAlpha = 0;
  if (elPondTint) elPondTint.style.opacity = '0';
  cam.yaw = state.inside ? I.entry.yaw : 0;
  player.heading = cam.yaw + Math.PI;
  cam.pitch = viewMode === 'body' ? 0.06 : 0.32;
  cam.dist = state.inside ? Math.min(8.4, 4.2) : 8.4;
  cam.tx = player.x; cam.tz = player.z;
  cam.ty = player.y + (viewMode === 'body' ? BODY_EYE : 1.35);
  playerModel.root.position.set(player.x, player.y, player.z);
  playerModel.root.rotation.y = player.heading;
  actionTimer = 0; actionCooldown = 0; stepDist = 0; animAmp = 0; movePhase = 0;
  clockCache = { key: '', pct: -1, weather: '' };
  shopCache = ''; questCache = ''; hintCache = ''; labelCache = ''; actionCache = '';
  updateHeldToolModel();
  refreshViewVisibility();
  snapCamera();
  lastAppliedHour = -999;
  applyTimeIfNeeded(true);
  updateAllHUD();
  updateFocusUI();
  const welcomeBack = hasSave;
  saveNow();
  const wdef = WEATHERS[state.weather] || WEATHERS.sunny;
  toast(welcomeBack ? 'Welcome back to ReFarm' : 'Welcome to ReFarm', {
    sub: welcomeBack
      ? (state.inside ? `Day ${state.day} · home at Rosewood Cottage` : `Day ${state.day} · ${state.coins} coins in your pocket`)
      : `Start by tilling a wild bed with your hoe. Today looks ${wdef.label.toLowerCase()}.`,
    icon: 'leaf', tone: 'gold',
  });
}

function goTitle() {
  if (mode !== 'playing' || transitioning) return;
  fishingCancel(false, true);
  fishingRig.hideCatch();
  state.player.x = player.x;
  state.player.z = player.z;
  closeModalEl(elModalShop, false);
  closeModalEl(elModalMenu, false);
  saveNow();
  cancelSceneTransition();
  mode = 'title';
  player.swimming = false; player.sink = 0; swimWasIn = false; swimStrokeT = 0; clearSwimState();
  // The title backdrop always shows the farm meadow, even when the save
  // resumes inside Rosewood Cottage.
  world.setInterior(false);
  world.setRadio(state.radio !== false);
  elHud.classList.add('hidden');
  elTitle.classList.remove('hidden');
  underwaterAlpha = 0;
  if (elPondTint) { elPondTint.style.opacity = '0'; elPondTint.classList.remove('under'); }
  clearFocusUI();
  setWorldLabel(null);
  refreshViewVisibility();
  keys.clear();
  resetJoy();
  audio.uiClick();
  updateTitleScreen();
  clockCache = { key: '', pct: -1, weather: '' };
  lastAppliedHour = -999;
  applyTimeIfNeeded(true);
  updateTitleCamera(0);
}

// ------------------------------------------------------------
// Input: keyboard
// ------------------------------------------------------------
const keys = new Set();

window.addEventListener('keydown', (e) => {
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (e.code === 'Escape') {
    if (mode === 'playing' && !sleeping && !transitioning) {
      if (!elModalShop.classList.contains('hidden') || !elModalMenu.classList.contains('hidden')) closeTopModal();
      else openMenu();
      e.preventDefault();
    }
    return;
  }
  if (mode === 'title') {
    if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); startGame(); }
    return;
  }
  if (mode !== 'playing' || sleeping || transitioning) return;
  if (!elModalShop.classList.contains('hidden') || !elModalMenu.classList.contains('hidden')) return;
  if (e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'Tab') e.preventDefault();
  const digit = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
  if (digit) {
    const idx = Number(digit[1]) - 1;
    if (idx < TOOLS.length) { selectTool(TOOLS[idx]); e.preventDefault(); return; }
  }
  if (e.code === 'KeyE' || e.code === 'Enter') { if (!e.repeat) doAction(); e.preventDefault(); return; }
  if (e.code === 'KeyI') { if (!e.repeat) toggleInventoryPanel(); e.preventDefault(); return; }
  if (e.code === 'KeyQ' || e.code === 'Tab') { if (!e.repeat) cycleTool(e.shiftKey ? -1 : 1); e.preventDefault(); return; }
  if (e.code === 'KeyV') { if (!e.repeat) toggleView(); e.preventDefault(); return; }
  if (e.code === 'KeyP' || e.code === 'KeyM') { if (!e.repeat) openMenu(); e.preventDefault(); return; }
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => { keys.delete(e.code); });

// ------------------------------------------------------------
// Input: touch joystick
// ------------------------------------------------------------
const joy = { active: false, id: null, x: 0, y: 0, cx: 0, cy: 0, max: 32 };

function updateJoyFromEvent(e) {
  let dx = e.clientX - joy.cx;
  let dy = e.clientY - joy.cy;
  const len = Math.hypot(dx, dy);
  if (len > joy.max) { dx *= joy.max / len; dy *= joy.max / len; }
  joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  joy.x = dx / joy.max;
  joy.y = dy / joy.max;
}

function resetJoy() {
  joy.active = false; joy.id = null; joy.x = 0; joy.y = 0;
  if (joyKnob) joyKnob.style.transform = 'translate(0px, 0px)';
  if (elJoystick) elJoystick.classList.remove('active');
}

joyRing.addEventListener('pointerdown', (e) => {
  if (mode !== 'playing' || isPaused()) return;
  e.preventDefault();
  e.stopPropagation();
  try { joyRing.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  const r = joyRing.getBoundingClientRect();
  joy.active = true;
  joy.id = e.pointerId;
  joy.cx = r.left + r.width / 2;
  joy.cy = r.top + r.height / 2;
  joy.max = Math.max(20, r.width * 0.31);
  elJoystick.classList.add('active');
  updateJoyFromEvent(e);
});
joyRing.addEventListener('pointermove', (e) => {
  if (!joy.active || e.pointerId !== joy.id) return;
  e.preventDefault();
  updateJoyFromEvent(e);
});
function endJoy(e) {
  if (joy.active && e.pointerId === joy.id) resetJoy();
}
joyRing.addEventListener('pointerup', endJoy);
joyRing.addEventListener('pointercancel', endJoy);
joyRing.addEventListener('lostpointercapture', endJoy);

// ------------------------------------------------------------
// Input: pointer look, pinch zoom, scroll zoom
// ------------------------------------------------------------
const activePointers = new Map();
let camDrag = null;
let pinchStart = null;

function pointerDistance() {
  const pts = Array.from(activePointers.values());
  if (pts.length < 2) return 1;
  return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
}

function endPointer(e) {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.delete(e.pointerId);
  if (activePointers.size === 1) {
    const first = activePointers.entries().next().value;
    camDrag = { id: first[0], x: first[1].x, y: first[1].y };
    pinchStart = null;
  } else if (activePointers.size === 0) {
    camDrag = null;
    pinchStart = null;
    canvas.classList.remove('dragging');
  } else {
    pinchStart = pointerDistance();
  }
}

canvas.addEventListener('pointerdown', (e) => {
  if (mode !== 'playing' || isPaused()) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (activePointers.size === 1) {
    camDrag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    canvas.classList.add('dragging');
  } else if (activePointers.size === 2) {
    camDrag = null;
    pinchStart = pointerDistance();
  }
});
canvas.addEventListener('pointermove', (e) => {
  const p = activePointers.get(e.pointerId);
  if (!p) return;
  p.x = e.clientX;
  p.y = e.clientY;
  if (activePointers.size === 1 && camDrag && camDrag.id === e.pointerId) {
    const dx = e.clientX - camDrag.x;
    const dy = e.clientY - camDrag.y;
    camDrag.x = e.clientX;
    camDrag.y = e.clientY;
    cam.yaw -= dx * 0.0048;
    if (viewMode === 'body') cam.pitch = clamp(cam.pitch + dy * 0.0038, -1.0, 1.12);
    else cam.pitch = clamp(cam.pitch + dy * 0.0036, 0.06, 0.92);
  } else if (activePointers.size === 2 && pinchStart) {
    const d = pointerDistance();
    if (viewMode !== 'body') cam.dist = clamp(cam.dist * (pinchStart / d), 4.6, 13);
    pinchStart = d;
  }
});
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('lostpointercapture', (e) => { if (activePointers.has(e.pointerId)) endPointer(e); });
canvas.addEventListener('wheel', (e) => {
  if (mode !== 'playing' || isPaused()) return;
  e.preventDefault();
  if (viewMode !== 'body') cam.dist = clamp(cam.dist + e.deltaY * 0.0045, 4.6, 13);
}, { passive: false });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('blur', () => {
  keys.clear();
  resetJoy();
  activePointers.clear();
  camDrag = null;
  pinchStart = null;
  canvas.classList.remove('dragging');
});

// ------------------------------------------------------------
// Input: gamepad
// ------------------------------------------------------------
const gpPrev = {};
function pollGamepad() {
  gamepad.x = 0; gamepad.y = 0; gamepad.run = false; gamepad.dive = false;
  const pads = navigator.getGamepads ? navigator.getGamepads() : null;
  let gp = null;
  if (pads) for (let i = 0; i < pads.length; i++) { if (pads[i] && pads[i].connected) { gp = pads[i]; break; } }
  if (!gp) { for (const k in gpPrev) gpPrev[k] = false; return; }
  const down = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
  const edge = (i) => { const now = down(i); const was = !!gpPrev[i]; gpPrev[i] = now; return now && !was; };
  const dz = (v) => {
    const a = Math.abs(v || 0);
    if (a < 0.2) return 0;
    return Math.sign(v) * ((a - 0.2) / 0.8);
  };
  const aEdge = edge(0), bEdge = edge(1), yEdge = edge(3), lbEdge = edge(4), rbEdge = edge(5), startEdge = edge(9);
  const upEdge = edge(12), downEdge = edge(13), leftEdge = edge(14), rightEdge = edge(15);
  if (mode === 'title') { if (aEdge || startEdge) startGame(); return; }
  if (mode !== 'playing' || sleeping) return;
  const openModal = !elModalMenu.classList.contains('hidden') ? elModalMenu : (!elModalShop.classList.contains('hidden') ? elModalShop : null);
  if (openModal) {
    if (bEdge || startEdge) { closeTopModal(); return; }
    // D-pad moves the focus ring through the open panel, A activates.
    const all = $$('button:not([disabled])', openModal).filter((el) => el.getClientRects().length > 0);
    const actions = all.filter((el) => !el.classList.contains('modal-close'));
    const list = actions.length ? actions : all;
    if (!list.length) return;
    let idx = list.indexOf(document.activeElement);
    const step = (downEdge || rightEdge ? 1 : 0) - (upEdge || leftEdge ? 1 : 0);
    if (step) {
      const next = idx < 0 ? (step > 0 ? 0 : list.length - 1) : (idx + step + list.length) % list.length;
      list[next].focus();
      audio.uiClick();
      return;
    }
    if (aEdge) {
      const target = list[idx >= 0 ? idx : 0];
      if (target) {
        target.click();
        requestAnimationFrame(() => {
          if (openModal.classList.contains('hidden')) return;
          if (!openModal.contains(document.activeElement)) {
            const again = $$('button:not([disabled])', openModal).filter((el) => el.getClientRects().length > 0 && !el.classList.contains('modal-close'));
            if (again[0]) again[0].focus();
          }
        });
      }
    }
    return;
  }
  if (transitioning) return;
  if (aEdge) doAction();
  if (yEdge) toggleView();
  if (bEdge || startEdge) openMenu();
  if (lbEdge) cycleTool(-1);
  if (rbEdge) cycleTool(1);
  let x = gp.axes[0] || 0;
  let y = gp.axes[1] || 0;
  if (down(14)) x = -1; else if (down(15)) x = 1;
  if (down(12)) y = -1; else if (down(13)) y = 1;
  gamepad.x = dz(x);
  gamepad.y = dz(y);
  gamepad.run = down(7) || down(6) || down(10) || down(11);
  gamepad.dive = down(1) || down(2) || down(5);
}

// ------------------------------------------------------------
// Touch UI detection
// ------------------------------------------------------------
const coarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
const finePointer = !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches);
if (coarsePointer || (navigator.maxTouchPoints > 0 && !finePointer)) document.body.classList.add('touch-ui');
window.addEventListener('touchstart', () => {
  if (!document.body.classList.contains('touch-ui')) document.body.classList.add('touch-ui');
}, { passive: true, once: true });

// ------------------------------------------------------------
// UI event wiring
// ------------------------------------------------------------
function handleResetClick() {
  if (mode !== 'playing' || sleeping) return;
  if (!elBtnReset.classList.contains('armed')) {
    elBtnReset.classList.add('armed');
    elBtnReset.innerHTML = `${svgUse('reset')} ${hintFor('Click again to reset', 'Tap again to reset')}`;
    clearTimeout(resetArmedTimer);
    resetArmedTimer = setTimeout(() => {
      elBtnReset.classList.remove('armed');
      elBtnReset.innerHTML = `${svgUse('reset')} Reset farm`;
    }, 3000);
    audio.uiClick();
  } else {
    clearTimeout(resetArmedTimer);
    closeModalEl(elModalMenu, false);
    resetFarm();
  }
}

function setQuality(q) {
  if (!['auto', 'high', 'low'].includes(q)) return;
  state.settings.quality = q;
  applyQuality(q);
  renderMenu();
  audio.uiClick();
  queueSave();
  const titles = { auto: `Graphics: ${activeQuality.label}`, high: 'Graphics: High', low: 'Graphics: Lite' };
  const subs = {
    auto: 'Balanced automatically for this device.',
    high: 'Shadows and crisp pixels enabled.',
    low: 'Lighter effects for smoother play.',
  };
  toast(titles[q], { sub: subs[q], icon: 'sparkle' });
}

$('#btn-start').addEventListener('click', () => startGame());
$$('#hotbar .slot').forEach((btn) => btn.addEventListener('click', () => {
  if (mode === 'playing' && !isPaused()) selectTool(btn.dataset.slot);
}));
if (elInvToggle) elInvToggle.addEventListener('click', () => {
  if (mode !== 'playing') return;
  toggleInventoryPanel();
  if (!invCollapsed && shouldDockPanels()) setQuestCollapsed(true);
});
if (elInvGrid) elInvGrid.addEventListener('click', (e) => {
  const btn = e.target && e.target.closest ? e.target.closest('[data-inv]') : null;
  if (!btn || mode !== 'playing' || isPaused() || sleeping) return;
  const slot = INV_SLOTS.find((s) => s.key === btn.dataset.inv);
  if (!slot) return;
  if (slot.kind === 'seed') {
    selectTool(slot.tool);
    toast(`${slot.name} in hand`, { sub: hintFor('Press 3–5 on a tilled bed and press E to sow.', 'Tap the action button on a tilled bed to sow.'), icon: slot.icon });
    return;
  }
  if (slot.kind === 'tool' && slot.tool) {
    selectTool(slot.tool);
    return;
  }
  const n = slot.get() || 0;
  audio.uiClick();
  if (slot.kind === 'charm') {
    toast(n > 0 ? 'Carved Lucky Lure tucked in your satchel' : 'Lucky Lure not owned yet', { sub: slot.tip() + (n > 0 ? '' : ' · find it on the farm stand upgrades shelf.'), icon: 'fish', tone: n > 0 ? 'gold' : '' });
    return;
  }
  const label = slot.kind === 'fish' ? slot.name : slot.name;
  toast(`${label} × ${n}`, { sub: slot.tip() + (n > 0 ? '' : ' · nothing in your satchel yet.'), icon: slot.icon, tone: n > 0 ? 'gold' : '' });
});
elActionBtn.addEventListener('pointerdown', (e) => {
  if (mode === 'playing' && player.swimming && !world.inside) {
    diveTouch = true;
    try { elActionBtn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    e.preventDefault();
  }
});
['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture'].forEach((ev) => {
  elActionBtn.addEventListener(ev, () => { diveTouch = false; });
});
elActionBtn.addEventListener('click', () => doAction());
elBtnSound.addEventListener('click', () => {
  state.settings.sound = !state.settings.sound;
  syncSettingsUI();
  if (state.settings.sound) audio.uiClick();
  queueSave();
});
elBtnMenu.addEventListener('click', () => { if (mode === 'playing' && !sleeping && !transitioning) openMenu(); });
if (elBtnView) elBtnView.addEventListener('click', () => toggleView());
elQuestToggle.addEventListener('click', () => {
  setQuestCollapsed(!elQuestCard.classList.contains('collapsed'));
  audio.uiClick();
});
$$('[data-close]').forEach((btn) => btn.addEventListener('click', () => closeModalEl(document.getElementById(btn.dataset.close), true)));
[elModalShop, elModalMenu].forEach((modal) => modal.addEventListener('pointerdown', (e) => { if (e.target === modal) closeModalEl(modal, true); }));
elBtnResume.addEventListener('click', () => closeModalEl(elModalMenu, true));
elBtnToTitle.addEventListener('click', () => goTitle());
elBtnReset.addEventListener('click', handleResetClick);
elToggleSound.addEventListener('click', () => {
  state.settings.sound = !state.settings.sound;
  syncSettingsUI();
  if (state.settings.sound) audio.uiClick();
  queueSave();
});
elToggleMusic.addEventListener('click', () => {
  state.settings.music = !state.settings.music;
  syncSettingsUI();
  audio.uiClick();
  queueSave();
});
elQualitySeg.addEventListener('click', (e) => {
  const btn = e.target && e.target.closest ? e.target.closest('button[data-quality]') : null;
  if (btn) setQuality(btn.dataset.quality);
});
elBtnSell.addEventListener('click', () => { if (mode === 'playing' && !sleeping) sellHarvest(); });
elModalShop.addEventListener('click', (e) => {
  const target = e.target && e.target.closest ? e.target : null;
  if (!target) return;
  const tab = target.closest('[data-shop-tab]');
  if (tab) { setShopTab(tab.dataset.shopTab); audio.uiClick(); return; }
  const seedBtn = target.closest('[data-buy-seed]');
  if (seedBtn) { buySeed(seedBtn.dataset.buySeed); return; }
  const careBtn = target.closest('[data-buy-care]');
  if (careBtn) { buyCare(careBtn.dataset.buyCare); return; }
  const upBtn = target.closest('[data-buy-upgrade]');
  if (upBtn) buyUpgrade(upBtn.dataset.buyUpgrade);
});
elModalMenu.addEventListener('click', (e) => {
  const target = e.target && e.target.closest ? e.target : null;
  if (!target) return;
  const tab = target.closest('[data-menu-tab]');
  if (tab) { setMenuTab(tab.dataset.menuTab); audio.uiClick(); }
});

window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
window.addEventListener('pagehide', () => { if (mode === 'playing') saveNow(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    keys.clear();
    resetJoy();
    if (mode === 'playing') saveNow();
  }
});
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  console.warn('ReFarm: WebGL context lost');
}, false);

// ------------------------------------------------------------
// Main loop
// ------------------------------------------------------------
let lastFrame = 0;
let visualTime = 0;

function frame(now) {
  requestAnimationFrame(frame);
  if (!lastFrame) lastFrame = now;
  const rawDt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (document.hidden) return;
  const dt = Math.min(0.05, Math.max(0.0001, rawDt));

  pollGamepad();
  if (mode === 'title' || mode === 'loading') {
    visualTime += dt;
    updateTitleCamera(dt);
    applyTimeIfNeeded();
    world.update(dt, visualTime, { x: 0, z: 0 });
    renderer.render(scene, camera);
    return;
  }

  // ---- Playing ----
  const paused = isPaused();
  const simDt = paused ? 0 : dt;

  if (!paused) {
    visualTime += dt;
    advanceTime(dt);
    if (!sleeping) {
      updateCrops(dt);
      updateAnimals(dt);
      updatePlayer(dt);
    }
  } else {
    player.vx = 0; player.vz = 0; player.speed = 0;
    if (actionTimer > 0) actionTimer = Math.max(0, actionTimer - dt);
  }

  updateGameCamera(dt);
  updateWaterOverlay(paused || sleeping ? 0 : dt);
  world.updateDoor(dt);
  if (!paused && !sleeping) updateFishing(dt, visualTime);
  fishingRig.update(simDt, visualTime, camera, fishingRodKick);

  if (!paused && !sleeping) {
    updateFocusUI();
    hintAcc += dt;
    if (hintAcc > 0.8) { hintAcc = 0; updateHint(); }
    saveAcc += dt;
    if (saveDirty && saveAcc > 0.8) { saveAcc = 0; saveNow(); }
  } else {
    clearFocusUI();
    setWorldLabel(null);
  }

  applyTimeIfNeeded();
  updateLantern(paused ? 0 : dt, visualTime);
  world.update(simDt, visualTime, { x: player.x, z: player.z, swimming: !!player.swimming, speed: player.speed });
  audio.update(paused ? 0 : dt, {
    hour: ((state.time % 24) + 24) % 24,
    pondDist: Math.hypot(player.x - LAYOUT.POND.x, player.z - LAYOUT.POND.z),
    weather: world.weather,
  });
  renderer.render(scene, camera);
}

// ------------------------------------------------------------
// Boot
// ------------------------------------------------------------
hydrateState(savedRaw ? savedRaw.state : null);
syncAnimalReady();
applyQuality(state.settings.quality);
viewMode = state.settings.view === 'third' ? 'third' : 'body';
hasEnteredCottage = !!state.enteredCottage;
world.setInterior(false);
world.setRadio(state.radio !== false);
world.setWeather(state.weather, true);
world.setThunderHandler((power, delay) => audio.thunder(delay, power));

player.x = state.player.x;
player.z = state.player.z;
if (state.inside) {
  // The title backdrop stays outside, so keep the saved interior position
  // untouched until startGame() switches the world inside.
  const I = LAYOUT.INTERIOR;
  player.x = clamp(player.x, I.minX + 0.45, I.maxX - 0.45);
  player.z = clamp(player.z, I.minZ + 0.45, I.maxZ - 0.45);
  player.y = I.floorY;
} else {
  world.resolve(player, 0.42);
  player.y = world.heightAt(player.x, player.z);
}
player.heading = Math.PI;
playerModel.root.position.set(player.x, player.y, player.z);
playerModel.root.rotation.y = player.heading;
updateHeldToolModel();
updateAllHUD();
updateTitleScreen();
lastAppliedHour = -999;
applyTimeIfNeeded(true);
updateTitleCamera(0);
renderer.render(scene, camera);
mode = 'title';
lastFrame = 0;
requestAnimationFrame(frame);

if (import.meta.env.DEV) {
  window.__refarm = {
    get state() { return state; },
    player, world, cam, audio,
    get mode() { return mode; },
    get sleeping() { return sleeping; },
    get transitioning() { return transitioning; },
    get viewMode() { return viewMode; },
    get cooldown() { return actionCooldown; },
    get swimming() { return !!player.swimming; },
    get renderInfo() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles }; },
    act: doAction, start: startGame, openShop, openMenu, restUntilMorning,
    enterCottage, exitCottage, toggleView, fishing, fishingRig, camera,
    toggleInventory: toggleInventoryPanel,
    findFocus: () => findPlayerFocus(),
  };
}

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    if (elLoader) elLoader.classList.add('done');
    elTitle.classList.remove('hidden');
    setTimeout(() => {
      if (elLoader && elLoader.parentNode) elLoader.parentNode.removeChild(elLoader);
    }, 900);
  });
});



