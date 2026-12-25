// ============================================================
// ReFarm — World builder & living environment
// ============================================================
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildTextures, makeRipeTexture } from './textures.js';
import {
  StaticBatch, addGeo, addBox, addCyl, addSphere, addIco, addCone,
  buildCottage, buildBarn, buildWindmillTower, buildFarmStand, buildWell,
  buildGarden, buildFieldBorder, buildTrees, buildBushesAndRocks, buildMountains, buildYardExtras,
} from './structures.js';
import { LAYOUT, ANIMALS, WEATHERS } from './layout.js';
import { buildCropGeometries, buildWildGeometry, RIPE_HEIGHT } from './crops.js';
import { buildCottageInterior } from './interior.js';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const angleDiff = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------
// Terrain
// ------------------------------------------------------------
const POND_WATER_Y = 0.075;

function pondRadiusAt(theta) {
  return LAYOUT.POND.r * blobR(theta);
}

// Depth of the pond floor below the surrounding meadow (positive = down).
function pondBasinDepth(x, z) {
  const P = LAYOUT.POND;
  const dx = x - P.x, dz = z - P.z;
  const limit = P.r * 1.35;
  if (Math.abs(dx) > limit || Math.abs(dz) > limit) return 0;
  const dist = Math.hypot(dx, dz);
  const radius = pondRadiusAt(Math.atan2(dz, dx));
  const ratio = radius > 0 ? dist / radius : 99;
  if (ratio >= 1) return 0;
  const t = 1 - ratio;
  const bowl = t * t * (3 - 2 * t);
  return (P.depth || 2.65) * bowl;
}

export function heightAt(x, z) {
  const basin = pondBasinDepth(x, z);
  if (basin > 0) return -basin;
  const r = Math.hypot(x, z);
  if (r <= 25) return 0;
  const t = r - 25;
  const ang = Math.atan2(z, x);
  const roll = 1 + 0.2 * Math.sin(ang * 3 + 0.8 + t * 0.11) + 0.11 * Math.sin(ang * 5 - 1.7 + t * 0.07);
  const base = (t * t * 0.0185) / (1 + t * 0.056);
  const bumps = Math.sin(x * 0.27 + 0.3) * Math.cos(z * 0.23 - 0.5) * 0.3 * smoothstep(0, 9, t);
  return base * roll + bumps;
}

function blobR(theta) {
  return 1 + 0.075 * Math.sin(3 * theta + 0.8) + 0.045 * Math.cos(5 * theta - 1.2) + 0.028 * Math.sin(7 * theta + 0.3);
}

function distToSegSq(px, pz, ax, az, bx, bz) {
  const vx = bx - ax, vz = bz - az;
  const wx = px - ax, wz = pz - az;
  const len = vx * vx + vz * vz;
  let t = len > 1e-9 ? (wx * vx + wz * vz) / len : 0;
  t = clamp(t, 0, 1);
  const dx = wx - vx * t, dz = wz - vz * t;
  return { d2: dx * dx + dz * dz, t };
}

// ------------------------------------------------------------
// Materials
// ------------------------------------------------------------
function makeMaterials(tex) {
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.86, metalness: 0, ...o });
  const flat = (o) => std({ flatShading: true, ...o });
  const m = {
    // ground & foliage instancing
    grassGround: std({ map: tex.grass, vertexColors: true, roughness: 1, envMapIntensity: 0.1 }),
    path: std({ map: tex.path, transparent: true, depthWrite: false, roughness: 1, alphaTest: 0.01, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide, envMapIntensity: 0.1 }),
    soilBase: std({ map: tex.soil, roughness: 0.95, envMapIntensity: 0.08 }),
    wildGround: std({ map: tex.grass, color: 0xc4d6a2, roughness: 1, envMapIntensity: 0.08 }),
    wildPlant: flat({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide, envMapIntensity: 0.08 }),
    crop: flat({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide, envMapIntensity: 0.1 }),
    tuft: new THREE.MeshLambertMaterial({ map: tex.tuft, alphaTest: 0.42, side: THREE.DoubleSide, transparent: false }),
    flower: new THREE.MeshLambertMaterial({ alphaTest: 0.4, side: THREE.DoubleSide, transparent: false }),

    // wood family
    wood: std({ map: tex.wood, color: 0xd8b082 }),
    woodDark: std({ map: tex.wood, color: 0x8f6748 }),
    woodCream: std({ map: tex.wood, color: 0xf6ead3 }),
    fence: std({ map: tex.wood, color: 0xfbf1df, roughness: 0.8 }),
    fenceRustic: std({ map: tex.wood, color: 0xa47a55, roughness: 0.92 }),
    barnRed: std({ map: tex.wood, color: 0xb54c3a, roughness: 0.9 }),
    barnDoor: std({ map: tex.wood, color: 0x99412f, roughness: 0.9 }),
    matDoor: std({ map: tex.wood, color: 0x4f8085, roughness: 0.7 }),
    matDoorDark: std({ map: tex.wood, color: 0x3b6368, roughness: 0.75 }),
    matShutter: std({ map: tex.wood, color: 0x5d8865, roughness: 0.8 }),
    matShutterDark: std({ map: tex.wood, color: 0x426c4c, roughness: 0.85 }),
    awningValanceCream: std({ color: 0xf6ecd7, roughness: 0.9 }),
    awningValanceGreen: std({ color: 0x5d8a64, roughness: 0.9 }),
    awning: std({ map: tex.awning, roughness: 0.92, side: THREE.DoubleSide }),

    // masonry
    plaster: std({ map: tex.plaster, roughness: 0.95 }),
    stone: std({ map: tex.stone, roughness: 0.96 }),
    brick: std({ map: tex.brick, roughness: 0.95 }),
    roof: std({ map: tex.roof, roughness: 0.86 }),
    roofRidge: std({ color: 0x9c5c43, roughness: 0.88 }),
    roofRidgeBarn: std({ color: 0x766b66, roughness: 0.9 }),
    barnRoof: std({ map: tex.roof, color: 0x9c908a, roughness: 0.9 }),
    silo: std({ map: tex.plaster, color: 0xe2d2b8, roughness: 0.88 }),
    terracotta: std({ color: 0xc66f47, roughness: 0.85 }),
    wellWater: std({ color: 0x2e586b, roughness: 0.18, metalness: 0.25 }),
    gardenSoil: std({ map: tex.soil, color: 0xa8927f, roughness: 1 }),

    // trees & plants
    bark: std({ map: tex.bark, color: 0xcdb297, roughness: 1 }),
    barkBirch: std({ map: tex.barkWhite, roughness: 0.95 }),
    foliageA: flat({ color: 0x4c7d3a }),
    foliageB: flat({ color: 0x5f9245 }),
    foliageC: flat({ color: 0x79a655 }),
    foliageDark: flat({ color: 0x3b683c }),
    foliageLight: flat({ color: 0x96ba64 }),
    foliageWarm: flat({ color: 0xaec069 }),
    foliagePine: flat({ color: 0x356446 }),
    foliagePine2: flat({ color: 0x447755 }),
    rock: flat({ color: 0x938f85, roughness: 0.96 }),
    rockLight: flat({ color: 0xb4aea0, roughness: 0.96 }),
    rockDark: flat({ color: 0x78756e, roughness: 0.96 }),
    mountain: flat({ color: 0x6f8f7e, roughness: 1 }),
    mountainFar: flat({ color: 0x819e97, roughness: 1 }),
    snow: flat({ color: 0xeaf0ea, roughness: 1 }),

    // flowers
    blossomPink: flat({ color: 0xf1a6b8, roughness: 0.8 }),
    blossomYellow: flat({ color: 0xf2cb58, roughness: 0.8 }),
    blossomWhite: flat({ color: 0xfbf5e7, roughness: 0.8 }),
    blossomLilac: flat({ color: 0xb6a3df, roughness: 0.8 }),
    blossomRed: flat({ color: 0xdc6e5a, roughness: 0.8 }),
    sunflowerPetal: flat({ color: 0xf3c94c, roughness: 0.8 }),
    sunflowerPetalDark: flat({ color: 0xe5a93c, roughness: 0.8 }),
    sunflowerCenter: flat({ color: 0x5e4027, roughness: 0.95 }),
    stemGreen: std({ color: 0x5f8f46, roughness: 0.9 }),
    reed: flat({ color: 0x789b4c, roughness: 0.9 }),
    cattail: std({ color: 0x6b472e, roughness: 0.95 }),
    lilyPad: std({ color: 0x5c9152, roughness: 0.7 }),
    lotusPink: flat({ color: 0xf3a9bd, roughness: 0.75 }),
    lotusWhite: flat({ color: 0xfbf3e2, roughness: 0.75 }),

    // cloth, straw & props
    straw: std({ map: tex.wood, color: 0xe1bb63, roughness: 1 }),
    strawDark: std({ color: 0xb69148, roughness: 1 }),
    burlap: std({ map: tex.wood, color: 0xd8bc8c, roughness: 1 }),
    scarecrowShirt: std({ map: tex.wood, color: 0xba513d, roughness: 0.95 }),
    scarecrowDenim: std({ map: tex.wood, color: 0x53778d, roughness: 0.95 }),
    rope: std({ color: 0xc0a171, roughness: 1 }),
    burlapSack: std({ color: 0xc3a06e, roughness: 1 }),
    whiteCloth: std({ color: 0xf6efdd, roughness: 0.96, side: THREE.DoubleSide }),
    ink: std({ color: 0x2a2b28, roughness: 0.9 }),
    producePumpkin: std({ color: 0xea8b3b, roughness: 0.72 }),
    produceCarrot: std({ color: 0xef8c3a, roughness: 0.75 }),
    produceApple: std({ color: 0xcf5540, roughness: 0.6 }),
    produceGreen: std({ color: 0x7ca653, roughness: 0.72 }),
    jarGlass: std({ color: 0xc7dbd2, roughness: 0.2, metalness: 0.05 }),
    beehiveRoof: std({ color: 0x8a5a3f, roughness: 0.9 }),
    mailbox: std({ color: 0x6e9290, roughness: 0.55, metalness: 0.25 }),
    boat: std({ map: tex.wood, color: 0x6d9a9b, roughness: 0.75 }),
    boatTrim: std({ map: tex.wood, color: 0xf3e6cd, roughness: 0.8 }),
    pondShore: std({ color: 0xc9b182, roughness: 1 }),
    metalDark: std({ color: 0x4c5654, roughness: 0.5, metalness: 0.55 }),
    brass: std({ color: 0xd2a14c, roughness: 0.32, metalness: 0.7 }),
    glass: std({ color: 0x9ebfc4, roughness: 0.12, metalness: 0.25, emissive: 0xffbf66, emissiveIntensity: 0 }),
    lantern: std({ color: 0xffe9b0, emissive: 0xffb24f, emissiveIntensity: 0.2, roughness: 0.4 }),
  };
  for (const key of ['glass', 'lantern', 'path', 'grassGround', 'soilBase', 'wildGround', 'wildPlant', 'crop', 'tuft', 'flower', 'mountain', 'mountainFar', 'snow', 'sunflowerPetal', 'blossomPink']) {
    if (m[key]) m[key].userData.noCast = true;
  }
  m.path.userData.noReceive = false;
  m.grassGround.userData.noCast = true;
  m.tuft.userData.noCast = true;
  m.flower.userData.noCast = true;
  m.glass.name = 'glass';
  m.lantern.name = 'lantern';
  m.wood.name = 'wood';
  return m;
}

// ------------------------------------------------------------
// Time-of-day keyframes
// ------------------------------------------------------------
function buildTimeKeys() {
  const base = {
    top: '#0b1a33', horizon: '#233653', bottom: '#08111c', sun: '#a9bce4', sunI: 0.4,
    hemiSky: '#3b5077', hemiGround: '#1b2820', hemiI: 0.62, amb: '#1b2a40', ambI: 0.25,
    exposure: 0.96, night: 1, glow: 0.15, fog: '#1d2c41',
  };
  const raw = [
    { hour: 0, ...base },
    { hour: 5.0, ...base },
    { hour: 6.0, top: '#456a9f', horizon: '#f6b27e', bottom: '#827771', sun: '#ffb277', sunI: 1.5, hemiSky: '#9ba5c5', hemiGround: '#5a4d3f', hemiI: 0.85, amb: '#b58c76', ambI: 0.2, exposure: 1.0, night: 0.42, glow: 1.15, fog: '#e4b391' },
    { hour: 7.6, top: '#5d9ade', horizon: '#fbe2ba', bottom: '#ccd4b7', sun: '#ffdfae', sunI: 2.5, hemiSky: '#c5e2ff', hemiGround: '#7d8d61', hemiI: 1.05, amb: '#ffe4c2', ambI: 0.18, exposure: 1.02, night: 0.0, glow: 0.95, fog: '#eadfc8' },
    { hour: 12.5, top: '#4a8fdf', horizon: '#c8e4fa', bottom: '#c6d5bf', sun: '#fff6e4', sunI: 3.05, hemiSky: '#d3ebff', hemiGround: '#85936b', hemiI: 1.12, amb: '#fff0dc', ambI: 0.16, exposure: 1.0, night: 0, glow: 0.85, fog: '#d6e6ed' },
    { hour: 16.5, top: '#5b97d6', horizon: '#f7dfb6', bottom: '#cfd3b3', sun: '#ffe2b2', sunI: 2.75, hemiSky: '#c9e0f8', hemiGround: '#8b8c66', hemiI: 1.02, amb: '#ffe2c0', ambI: 0.16, exposure: 1.0, night: 0, glow: 0.95, fog: '#eee1c7' },
    { hour: 18.2, top: '#587fbd', horizon: '#ffc27f', bottom: '#b7a68c', sun: '#ffb568', sunI: 2.35, hemiSky: '#c9cada', hemiGround: '#8a7658', hemiI: 0.9, amb: '#ffc99c', ambI: 0.15, exposure: 1.02, night: 0.06, glow: 1.25, fog: '#f5c596' },
    { hour: 19.3, top: '#3d5489', horizon: '#f58a5e', bottom: '#6e5c63', sun: '#ff9058', sunI: 1.35, hemiSky: '#9d99b8', hemiGround: '#5f4b45', hemiI: 0.76, amb: '#e29a80', ambI: 0.14, exposure: 1.0, night: 0.36, glow: 1.38, fog: '#e99b7a' },
    { hour: 20.4, top: '#1f3159', horizon: '#6e5274', bottom: '#272e42', sun: '#d18b79', sunI: 0.5, hemiSky: '#5c6892', hemiGround: '#33322f', hemiI: 0.66, amb: '#6c6488', ambI: 0.15, exposure: 0.96, night: 0.82, glow: 0.7, fog: '#584f6c' },
    { hour: 21.4, ...base },
    { hour: 24, ...base },
  ];
  const colorKeys = ['top', 'horizon', 'bottom', 'sun', 'hemiSky', 'hemiGround', 'amb', 'fog'];
  return raw.map((k) => {
    const out = { ...k };
    for (const key of colorKeys) out[key] = new THREE.Color(k[key]);
    return out;
  });
}

const MOON_DIR = new THREE.Vector3(-0.42, 0.58, -0.72).normalize();

function sunDirectionFor(hour) {
  const t = clamp((hour - 5.6) / (20.0 - 5.6), 0, 1);
  const a = t * Math.PI;
  const elev = Math.sin(a);
  if (elev <= 0.035) return MOON_DIR.clone();
  return new THREE.Vector3(Math.cos(a) * 0.82, Math.max(elev, 0.07), 0.34 + 0.22 * elev).normalize();
}

// ------------------------------------------------------------
// Environment map (tiny procedural equirect → PMREM)
// ------------------------------------------------------------
function makeEnvironment(renderer) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#5d9de4');
  g.addColorStop(0.46, '#d4e8f7');
  g.addColorStop(0.54, '#f3e4c8');
  g.addColorStop(0.58, '#8ea26e');
  g.addColorStop(1, '#5e6f49');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 128);
  const sun = ctx.createRadialGradient(74, 34, 0, 74, 34, 30);
  sun.addColorStop(0, 'rgba(255,250,230,1)');
  sun.addColorStop(0.25, 'rgba(255,235,190,0.8)');
  sun.addColorStop(1, 'rgba(255,235,190,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(30, 0, 90, 80);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return rt.texture;
}

// ------------------------------------------------------------
// Sky, clouds, stars, moon
// ------------------------------------------------------------
function createSky(scene) {
  const uniforms = {
    topColor: { value: new THREE.Color('#4a8fdf') },
    horizonColor: { value: new THREE.Color('#c8e4fa') },
    bottomColor: { value: new THREE.Color('#c6d5bf') },
    sunColor: { value: new THREE.Color('#fff6e4') },
    sunDir: { value: new THREE.Vector3(0.5, 0.6, 0.5) },
    glow: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      uniform float glow;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.5));
        col = mix(col, bottomColor, smoothstep(0.02, -0.22, h));
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * (pow(sd, 720.0) * 3.2 + pow(sd, 42.0) * 0.42 + pow(sd, 6.0) * 0.13) * glow;
        col += horizonColor * 0.07 * exp(-abs(h) * 9.0);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(320, 32, 20), mat);
  sky.renderOrder = -100;
  sky.frustumCulled = false;
  scene.add(sky);
  return { uniforms, mesh: sky };
}

function createStars(scene) {
  const r = rng(8181);
  const N = 420;
  const positions = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = r() * TAU;
    const y = 0.08 + r() * 0.92;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const R = 300;
    positions[i * 3] = Math.cos(a) * rad * R;
    positions[i * 3 + 1] = y * R;
    positions[i * 3 + 2] = Math.sin(a) * rad * R;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ color: 0xfff4df, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
  const stars = new THREE.Points(geo, mat);
  stars.renderOrder = -95;
  stars.frustumCulled = false;
  scene.add(stars);

  const moonMat = new THREE.MeshBasicMaterial({ color: 0xf8eac8, transparent: true, opacity: 0, fog: false, toneMapped: false, depthWrite: false });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(8.5, 20, 14), moonMat);
  moon.position.copy(MOON_DIR).multiplyScalar(280);
  moon.renderOrder = -94;
  scene.add(moon);
  return { stars, starMat: mat, moon, moonMat };
}

function createClouds(scene) {
  const parts = [
    [0, 0, 0, 2.3, 1.35, 1.3], [-2.3, -0.28, 0.1, 1.55, 1.05, 1.2], [2.4, -0.35, 0.15, 1.75, 1.15, 1.3],
    [0.9, 0.7, -0.35, 1.45, 1.0, 1.05], [-1.15, 0.8, 0.3, 1.25, 0.95, 1.05], [3.7, -0.5, 0, 1.05, 0.7, 0.95],
  ];
  const geos = parts.map(([x, y, z, sx, sy, sz]) => {
    const g = new THREE.IcosahedronGeometry(1, 1);
    if (g.index) g.toNonIndexed();
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz)));
    return g;
  });
  const geo = mergeGeometries(geos, false);
  const pos = geo.attributes.position;
  let minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < pos.count; i++) { minY = Math.min(minY, pos.getY(i)); maxY = Math.max(maxY, pos.getY(i)); }
  const bottom = new THREE.Color('#c6d3e2');
  const top = new THREE.Color('#fffbf2');
  const colors = new Float32Array(pos.count * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = smoothstep(-0.35, 0.7, (pos.getY(i) - minY) / (maxY - minY) * 2.2 - 0.6);
    tmp.copy(bottom).lerp(top, t);
    colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.96, depthWrite: false, fog: false, toneMapped: false });
  const configs = [
    [-52, 37, -98, 6.4, 0.9], [22, 45, -126, 8.2, 0.65], [78, 35, -86, 5.4, 0.8], [-10, 51, -148, 7.2, 0.55],
    [-96, 39, -58, 6.2, 0.75], [104, 43, -132, 7.0, 0.6], [6, 32, -68, 4.2, 1.0], [146, 38, -40, 5.2, 0.7],
  ];
  const clouds = configs.map(([x, y, z, s, speed], i) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.set(s, s * 0.8, s);
    mesh.rotation.y = i * 0.7;
    mesh.renderOrder = -50;
    scene.add(mesh);
    return { mesh, speed, base: s };
  });
  return { clouds, mat };
}

// ------------------------------------------------------------
// Weather effects: rain streaks, ground splashes, lightning bolt
// ------------------------------------------------------------
function createWeatherFx(scene, quality, surfaceY) {
  const lite = quality && /lite/i.test(quality.label || '');
  const rnd = rng(5151);

  // Rain streaks — one dynamic line strip around the player.
  const MAX_DROPS = lite ? 520 : 900;
  // Two slightly offset strokes per drop give the rain a readable weight on
  // high-DPI screens where WebGL lines stay one pixel wide.
  const dropPos = new Float32Array(MAX_DROPS * 12);
  const dropGeo = new THREE.BufferGeometry();
  dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
  const dropMat = new THREE.LineBasicMaterial({ color: 0xeaf4ff, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
  const streaks = new THREE.LineSegments(dropGeo, dropMat);
  streaks.frustumCulled = false;
  streaks.visible = false;
  streaks.renderOrder = 14;
  scene.add(streaks);
  const drops = [];
  for (let i = 0; i < MAX_DROPS; i++) {
    drops.push({
      x: (rnd() * 2 - 1) * 15, y: rnd() * 15, z: (rnd() * 2 - 1) * 15,
      speed: 15 + rnd() * 9, len: 0.45 + rnd() * 0.55, drift: rnd() - 0.5,
    });
  }

  // Little expanding splash rings on the ground and pond surface.
  const SPLASH_MAX = lite ? 26 : 44;
  const splashGeo = new THREE.RingGeometry(0.62, 0.86, 12);
  splashGeo.rotateX(-Math.PI / 2);
  const splashMat = new THREE.MeshBasicMaterial({ color: 0xdcf0f6, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
  const splashes = new THREE.InstancedMesh(splashGeo, splashMat, SPLASH_MAX);
  splashes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  splashes.frustumCulled = false;
  splashes.visible = false;
  splashes.renderOrder = 4;
  scene.add(splashes);
  const splashPool = Array.from({ length: SPLASH_MAX }, () => ({ active: false, x: 0, y: 0, z: 0, age: 0, life: 0.34, size: 1 }));
  let splashCursor = 0;
  let splashAcc = 0;
  const zeroM = new THREE.Matrix4().makeScale(0, 0, 0);
  const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), vv = new THREE.Vector3(), ss = new THREE.Vector3();
  for (let i = 0; i < SPLASH_MAX; i++) splashes.setMatrixAt(i, zeroM);
  splashes.instanceMatrix.needsUpdate = true;

  // Jagged lightning bolt, placed ahead of the viewer when a strike fires.
  const boltCount = 10;
  const boltPts = new Float32Array(boltCount * 3);
  const boltGeo = new THREE.BufferGeometry();
  boltGeo.setAttribute('position', new THREE.BufferAttribute(boltPts, 3));
  const boltMat = new THREE.LineBasicMaterial({ color: 0xf4f8ff, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
  const bolt = new THREE.Line(boltGeo, boltMat);
  bolt.frustumCulled = false;
  bolt.visible = false;
  bolt.renderOrder = -40;
  scene.add(bolt);
  bolt.userData = { life: 0 };

  function update(dt, time, cur, playerPos, inside, flash) {
    const rain = clamp(cur.rain, 0, 1);
    const active = rain > 0.015 && !inside;
    streaks.visible = active;
    splashes.visible = active;
    if (!active) {
      dropMat.opacity = 0;
      splashMat.opacity = 0;
      boltMat.opacity = clamp(flash * 1.15, 0, 1);
      bolt.visible = false;
      return;
    }

    const wind = 0.55 + cur.wind;
    const windX = (1.1 + Math.sin(time * 0.23) * 0.55) * wind;
    const windZ = (-0.35 + Math.cos(time * 0.19) * 0.3) * wind;
    const slantX = windX * 0.052;
    const slantZ = windZ * 0.052;
    dropMat.opacity = clamp(0.16 + rain * 0.62, 0, 0.78);
    const activeCount = Math.ceil(MAX_DROPS * clamp(0.18 + rain * 0.92, 0, 1));
    const cx = playerPos ? playerPos.x : 0;
    const cz = playerPos ? playerPos.z : 0;
    for (let i = 0; i < MAX_DROPS; i++) {
      const d = drops[i];
      const o = i * 12;
      if (i >= activeCount) {
        for (let k = 0; k < 12; k += 3) { dropPos[o + k] = 0; dropPos[o + k + 1] = -60; dropPos[o + k + 2] = 0; }
        continue;
      }
      d.y -= d.speed * dt;
      d.x += windX * dt * 1.4 + d.drift * dt * 0.55;
      d.z += windZ * dt * 1.05;
      if (d.y < -0.6) {
        d.y = 12 + rnd() * 4;
        d.x = (rnd() * 2 - 1) * 15;
        d.z = (rnd() * 2 - 1) * 15;
        d.speed = 15 + rnd() * 9;
        d.len = 0.45 + rnd() * 0.55;
        d.drift = rnd() - 0.5;
      }
      if (d.x > 15) d.x -= 30; else if (d.x < -15) d.x += 30;
      if (d.z > 15) d.z -= 30; else if (d.z < -15) d.z += 30;
      const wx = cx + d.x, wz = cz + d.z;
      const len = d.len * (0.9 + rain * 0.85);
      dropPos[o] = wx; dropPos[o + 1] = d.y; dropPos[o + 2] = wz;
      dropPos[o + 3] = wx + slantX * len; dropPos[o + 4] = d.y + len; dropPos[o + 5] = wz + slantZ * len;
      dropPos[o + 6] = wx + 0.045; dropPos[o + 7] = d.y - 0.08; dropPos[o + 8] = wz + 0.02;
      dropPos[o + 9] = wx + slantX * len + 0.045; dropPos[o + 10] = d.y + len * 0.94; dropPos[o + 11] = wz + slantZ * len + 0.02;
    }
    dropGeo.attributes.position.needsUpdate = true;

    splashMat.opacity = clamp(0.16 + rain * 0.26, 0, 0.42);
    splashAcc += dt * rain * (lite ? 26 : 40);
    let spawn = Math.floor(splashAcc);
    splashAcc -= spawn;
    spawn = Math.min(spawn, 5);
    for (let k = 0; k < spawn; k++) {
      const s = splashPool[splashCursor];
      splashCursor = (splashCursor + 1) % SPLASH_MAX;
      const a = rnd() * TAU, rad = Math.sqrt(rnd()) * 12.5;
      s.x = cx + Math.cos(a) * rad;
      s.z = cz + Math.sin(a) * rad;
      s.y = surfaceY(s.x, s.z) + 0.035;
      s.age = 0; s.life = 0.28 + rnd() * 0.2; s.size = 0.26 + rnd() * 0.22; s.active = true;
    }
    for (let i = 0; i < SPLASH_MAX; i++) {
      const s = splashPool[i];
      if (s.active) {
        s.age += dt;
        if (s.age >= s.life) s.active = false;
      }
      if (!s.active) { splashes.setMatrixAt(i, zeroM); continue; }
      const k = s.age / s.life;
      const grow = (0.18 + k * 0.95) * s.size;
      const fade = (1 - k) * (1 - k);
      vv.set(s.x, s.y, s.z);
      ss.set(grow * (0.55 + fade * 0.45), 1, grow * (0.55 + fade * 0.45));
      mm.compose(vv, qq, ss);
      splashes.setMatrixAt(i, mm);
    }
    splashes.instanceMatrix.needsUpdate = true;

    boltMat.opacity = clamp(flash * 1.15, 0, 1);
    if (bolt.userData.life > 0) bolt.userData.life = Math.max(0, bolt.userData.life - dt);
    bolt.visible = bolt.userData.life > 0 && flash > 0.01;
  }

  function strike(playerPos, heading) {
    const fx = -Math.sin(heading || 0), fz = -Math.cos(heading || 0);
    const px = playerPos ? playerPos.x : 0, pz = playerPos ? playerPos.z : 0;
    const dist = 48 + Math.random() * 20;
    const side = (Math.random() * 2 - 1) * 17;
    const bx = px + fx * dist + (-fz) * side;
    const bz = pz + fz * dist + fx * side;
    const topY = 46 + Math.random() * 7;
    for (let i = 0; i < boltCount; i++) {
      const k = i / (boltCount - 1);
      const end = i === 0 || i === boltCount - 1;
      boltPts[i * 3] = bx + (end ? 0 : (Math.random() * 2 - 1) * 3.8);
      boltPts[i * 3 + 1] = topY - k * (topY - 15);
      boltPts[i * 3 + 2] = bz + (end ? 0 : (Math.random() * 2 - 1) * 2.6);
    }
    boltGeo.attributes.position.needsUpdate = true;
    bolt.userData.life = 0.24;
  }

  return { update, strike };
}

// ------------------------------------------------------------
// Paths
// ------------------------------------------------------------
function buildPaths(scene, mats, tex) {
  const paths = LAYOUT.PATHS.map((def, idx) => {
    const curve = new THREE.CatmullRomCurve3(def.pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal', 0.5);
    const len = curve.getLength();
    const N = Math.max(18, Math.round(len * 2.4));
    const pts = curve.getSpacedPoints(N);
    const samples = pts.map((p) => [p.x, p.z]);
    const positions = new Float32Array((N + 1) * 2 * 3);
    const uvs = new Float32Array((N + 1) * 2 * 2);
    const indices = [];
    let dist = 0;
    for (let i = 0; i <= N; i++) {
      const p = pts[i];
      const pn = pts[Math.min(i + 1, N)];
      const pp = pts[Math.max(i - 1, 0)];
      let tx = pn.x - pp.x, tz = pn.z - pp.z;
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl; tz /= tl;
      const nx = -tz, nz = tx;
      if (i > 0) dist += Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z);
      const wobble = 1 + 0.07 * Math.sin(i * 1.3 + idx * 2.1) + 0.04 * Math.sin(i * 0.57 + idx);
      const hw = def.width * 0.5 * wobble;
      const y = 0.032 + 0.006 * Math.sin(i * 0.8 + idx);
      const lx = p.x + nx * hw, lz = p.z + nz * hw;
      const rx = p.x - nx * hw, rz = p.z - nz * hw;
      positions.set([lx, y, lz, rx, y, rz], i * 6);
      uvs.set([0, dist / 2.6, 1, dist / 2.6], i * 4);
      if (i < N) {
        const a = i * 2;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mats.path);
    mesh.receiveShadow = true;
    mesh.renderOrder = 1;
    scene.add(mesh);
    return { ...def, curve, samples, len, mesh };
  });
  return paths;
}

// ------------------------------------------------------------
// Procedural farm friends — a single vertex-coloured mesh per animal
// keeps the meadow lively for only one draw call each.
// ------------------------------------------------------------
function buildAnimalGeometry(def) {
  const parts = [];
  const add = (geo, color, x, y, z, opts = {}) => {
    const { rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = opts;
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    const c = color && color.isColor ? color : new THREE.Color(color);
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
      new THREE.Vector3(sx, sy, sz),
    ));
    parts.push(g);
  };

  const body = new THREE.Color(def.color || 0xf4e7cf);
  const accent = new THREE.Color(def.accent || 0xd9834a);
  const dark = new THREE.Color(0x30251e);

  if (def.type === 'chicken') {
    const wing = body.clone().multiplyScalar(0.82);
    const cream = new THREE.Color(0xfff4e1);
    const comb = new THREE.Color(0xd45a3e);
    const beak = new THREE.Color(0xe8a13b);
    for (const s of [-1, 1]) {
      add(new THREE.CylinderGeometry(0.018, 0.023, 0.17, 6), accent, s * 0.085, 0.085, 0.01);
      add(new THREE.BoxGeometry(0.075, 0.022, 0.125), accent, s * 0.085, 0.018, 0.055);
      add(new THREE.SphereGeometry(0.026, 6, 5), dark, s * 0.083, 0.65, 0.285);
      add(new THREE.SphereGeometry(0.055, 6, 5), comb, s * 0.05, 0.555, 0.33, { sy: 1.15 });
    }
    add(new THREE.SphereGeometry(0.26, 10, 8), body, 0, 0.35, -0.03, { sx: 0.92, sy: 0.88, sz: 1.16 });
    add(new THREE.SphereGeometry(0.155, 8, 6), cream, 0, 0.35, 0.15, { sy: 0.95, sz: 0.72 });
    for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.13, 8, 6), wing, s * 0.225, 0.35, -0.03, { sx: 0.34, sy: 0.75, sz: 1.05 });
    add(new THREE.ConeGeometry(0.115, 0.34, 7), accent, 0, 0.48, -0.34, { rx: -1.05, sx: 0.9, sz: 0.6 });
    for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.075, 0.25, 6), accent, s * 0.085, 0.49, -0.32, { rx: -1.0, rz: -s * 0.28, sz: 0.6 });
    add(new THREE.SphereGeometry(0.145, 10, 8), body, 0, 0.62, 0.18, { sx: 0.92, sy: 0.95 });
    add(new THREE.ConeGeometry(0.048, 0.13, 6), beak, 0, 0.62, 0.365, { rx: Math.PI / 2, sx: 0.82 });
    add(new THREE.SphereGeometry(0.04, 6, 5), comb, 0, 0.555, 0.315, { sx: 0.85, sy: 1.1 });
    for (const z of [0.13, 0.2, 0.27]) add(new THREE.SphereGeometry(0.045, 6, 5), comb, 0, 0.75 + (z === 0.2 ? 0.025 : 0), z, { sy: 1.35, sz: 0.9 });
  } else if (def.type === 'sheep') {
    const wool = body;
    const woolSoft = body.clone().multiplyScalar(0.94);
    const woolLight = body.clone().lerp(new THREE.Color(0xffffff), 0.16);
    const hoof = accent.clone().multiplyScalar(0.72);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      add(new THREE.CylinderGeometry(0.05, 0.056, 0.34, 7), accent, sx * 0.22, 0.17, sz * 0.25);
      add(new THREE.CylinderGeometry(0.06, 0.062, 0.07, 7), hoof, sx * 0.22, 0.035, sz * 0.25 + 0.008);
    }
    add(new THREE.IcosahedronGeometry(0.41, 1), wool, 0, 0.64, 0, { sx: 0.95, sy: 0.86, sz: 1.2 });
    const blobs = [
      [0, 0.83, -0.06, 0.25, woolLight], [0.24, 0.72, 0.17, 0.23, woolSoft], [-0.24, 0.72, 0.17, 0.23, woolLight],
      [0.22, 0.7, -0.28, 0.23, woolSoft], [-0.22, 0.7, -0.28, 0.23, wool], [0, 0.67, 0.38, 0.22, woolLight],
      [0, 0.7, -0.44, 0.22, woolSoft],
    ];
    for (const [x, y, z, r, col] of blobs) add(new THREE.IcosahedronGeometry(r, 1), col, x, y, z, { sy: 0.9 });
    add(new THREE.SphereGeometry(0.19, 10, 8), accent, 0, 0.73, 0.5, { sx: 0.88, sy: 0.92, sz: 1.08 });
    add(new THREE.IcosahedronGeometry(0.17, 1), woolLight, 0, 0.87, 0.42, { sx: 1.15, sy: 0.72, sz: 1.0 });
    for (const s of [-1, 1]) {
      add(new THREE.SphereGeometry(0.09, 7, 5), accent, s * 0.205, 0.77, 0.46, { rx: 0.1, ry: s * 0.3, rz: -s * 0.55, sx: 0.52, sy: 1.0, sz: 0.8 });
      add(new THREE.SphereGeometry(0.026, 6, 5), dark, s * 0.09, 0.765, 0.66);
    }
    add(new THREE.SphereGeometry(0.045, 6, 5), dark, 0, 0.675, 0.675, { sx: 1.15, sy: 0.72, sz: 0.7 });
    add(new THREE.IcosahedronGeometry(0.1, 1), woolLight, 0, 0.66, -0.5);
    if (def.kind === 'Ram') {
      const horn = new THREE.Color(0xc8ad82);
      for (const s of [-1, 1]) add(new THREE.TorusGeometry(0.085, 0.028, 5, 9), horn, s * 0.19, 0.85, 0.48, { rx: 0.3, ry: s * 0.35, rz: s * 0.25 });
    }
  } else {
    // duck
    const wing = body.clone().multiplyScalar(0.84);
    const cream = new THREE.Color(0xfff3dc);
    add(new THREE.SphereGeometry(0.2, 12, 9), body, 0, 0.15, -0.03, { sx: 0.95, sy: 0.76, sz: 1.28 });
    add(new THREE.SphereGeometry(0.13, 8, 6), cream, 0, 0.16, 0.13, { sy: 0.9, sz: 0.76 });
    for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.13, 8, 6), wing, s * 0.185, 0.17, -0.04, { sx: 0.32, sy: 0.65, sz: 0.95 });
    add(new THREE.ConeGeometry(0.09, 0.22, 7), wing, 0, 0.24, -0.31, { rx: -1.15, sx: 0.9, sz: 0.55 });
    add(new THREE.SphereGeometry(0.095, 8, 6), body, 0, 0.32, 0.17, { sy: 1.1 });
    add(new THREE.SphereGeometry(0.12, 10, 8), body, 0, 0.44, 0.23, { sy: 0.95, sz: 1.05 });
    add(new THREE.SphereGeometry(0.04, 6, 5), cream, 0, 0.47, 0.215, { sx: 0.9, sy: 0.8, sz: 1.15 });
    add(new THREE.ConeGeometry(0.07, 0.17, 7), accent, 0, 0.41, 0.385, { rx: Math.PI / 2, sz: 0.5 });
    for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.021, 6, 5), dark, s * 0.08, 0.475, 0.315);
  }

  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  merged.computeBoundingSphere();
  return merged;
}

// ------------------------------------------------------------
// World
// ------------------------------------------------------------
export function createWorld(scene, renderer, quality) {
  const tex = buildTextures(renderer);
  const mats = makeMaterials(tex);
  const batch = new StaticBatch();
  const colliders = { boxes: [], circles: [] };

  // --- Lights ---
  const hemi = new THREE.HemisphereLight(0xd6ecff, 0x86936c, 1.05);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xfff0dc, 0.16);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff2da, 2.9);
  sun.castShadow = !!quality.shadows;
  const shadowSize = quality.shadowSize || 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -25; sun.shadow.camera.right = 25;
  sun.shadow.camera.top = 25; sun.shadow.camera.bottom = -25;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 120;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  sun.target.position.set(0, 0, 0);
  scene.add(sun);
  scene.add(sun.target);
  const porchLight = new THREE.PointLight(0xffb765, 0, 10, 2);
  porchLight.position.set(3.86, 2.36, -5.42);
  scene.add(porchLight);
  const standLight = new THREE.PointLight(0xffbe74, 0, 9, 2);
  standLight.position.set(5.4, 2.25, 2.85);
  scene.add(standLight);

  scene.fog = new THREE.FogExp2(0xd6e6ed, 0.0052);
  scene.environment = makeEnvironment(renderer);
  scene.environmentIntensity = 0.55;

  // --- Sky, clouds, stars ---
  const sky = createSky(scene);
  const stars = createStars(scene);
  const cloudSystem = createClouds(scene);
  const timeKeys = buildTimeKeys();
  const cur = {};
  for (const k of ['top', 'horizon', 'bottom', 'sun', 'hemiSky', 'hemiGround', 'amb', 'fog']) cur[k] = new THREE.Color();
  const waterSky = new THREE.Color();

  // --- Weather state (smoothly blended between presets) ---
  const weatherState = {
    id: 'sunny',
    cur: { rain: 0, wind: 0.8, cloud: 0.34, cover: 0, mist: 0, storm: 0 },
    target: { rain: 0, wind: 0.8, cloud: 0.34, cover: 0, mist: 0, storm: 0 },
    wet: 0, flash: 0, flashTimer: 3.2, dirty: true, onThunder: null,
  };
  for (const k of ['rain', 'wind', 'cloud', 'cover', 'mist', 'storm']) {
    weatherState.cur[k] = WEATHERS.sunny[k];
    weatherState.target[k] = WEATHERS.sunny[k];
  }
  const weatherFx = createWeatherFx(scene, quality, (x, z) => {
    const info = pondInfo(x, z);
    return info.inWater ? POND_WATER_Y : heightAt(x, z);
  });
  const _wc1 = new THREE.Color(), _wc2 = new THREE.Color();
  const WATER_DEEP_DAY = new THREE.Color('#2c5f4e');
  const WATER_DEEP_NIGHT = new THREE.Color('#0f2427');
  const WATER_SHALLOW_DAY = new THREE.Color('#79a985');
  const WATER_SHALLOW_NIGHT = new THREE.Color('#294848');

  // --- Ground ---
  // Denser mesh than the distant fields so the pond basin reads as a smooth
  // bowl when you dive beneath the surface.
  {
    const size = 240, seg = 208;
    const g = new THREE.PlaneGeometry(size, size, seg, seg);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cA = new THREE.Color('#ffffff'), cB = new THREE.Color('#e3edcc'), cC = new THREE.Color('#f1e7c9'), cD = new THREE.Color('#d6e3b8');
    const cSand = new THREE.Color('#c9ad74'), cMud = new THREE.Color('#63705a');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, heightAt(x, z));
      const n1 = 0.5 + 0.5 * Math.sin(x * 0.085 + 1.3) * Math.cos(z * 0.072 - 0.6);
      const n2 = 0.5 + 0.5 * Math.sin(x * 0.17 - z * 0.13 + 0.9);
      const n3 = 0.5 + 0.5 * Math.cos(x * 0.055 + z * 0.09 + 2.2);
      tmp.copy(cA).lerp(cB, clamp(n1 * 0.7, 0, 1));
      tmp.lerp(cC, clamp(n3 * 0.3, 0, 0.35));
      tmp.lerp(cD, clamp((n2 - 0.45) * 0.6, 0, 0.35));
      const basin = pondBasinDepth(x, z);
      if (basin > 0.01) {
        tmp.lerp(cSand, clamp(basin / 0.85, 0, 1) * 0.82);
        tmp.lerp(cMud, clamp((basin - 1.25) / 1.25, 0, 1) * 0.5);
      }
      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    tex.grass.repeat.set(44, 44);
    mats.grassGround.map = tex.grass;
    const ground = new THREE.Mesh(g, mats.grassGround);
    ground.receiveShadow = true;
    ground.matrixAutoUpdate = false;
    scene.add(ground);
  }

  // --- Paths ---
  const paths = buildPaths(scene, mats, tex);
  function nearestPath(x, z) {
    let best = { dist: Infinity, halfWidth: 1, surface: 'grass', name: '' };
    for (const p of paths) {
      const hw = p.width * 0.5;
      const s = p.samples;
      for (let i = 0; i < s.length - 1; i++) {
        const { d2, t } = distToSegSq(x, z, s[i][0], s[i][1], s[i + 1][0], s[i + 1][1]);
        const d = Math.sqrt(d2) - hw * (1 - 0.06 * t);
        if (d < best.dist) best = { dist: d, halfWidth: hw, surface: p.surface, name: p.name };
      }
    }
    return best;
  }

  // --- Static structures ---
  const ctx = {
    scene, batch, mats, tex, heightAt,
    isFreeGround: (x, z, pad = 0.6) => {
      if (Math.hypot(x, z) > 33.5) return false;
      if (x > -11.2 - pad && x < -1.3 + pad && z > -0.5 - pad && z < 8.9 + pad) return false;
      if (Math.hypot(x - LAYOUT.POND.x, z - LAYOUT.POND.z) < 5.5 + pad) return false;
      if (nearestPath(x, z).dist < 0.1 + pad) return false;
      if (x > 1.9 - pad && x < 9.1 + pad && z > -11.8 - pad && z < -5.2 + pad) return false;
      if (x > 3.4 - pad && x < 7.4 + pad && z > 0.5 - pad && z < 3.2 + pad) return false;
      if (x > -14.2 - pad && x < -7.1 + pad && z > -14.2 - pad && z < -8.2 + pad) return false;
      return true;
    },
  };
  const cottage = buildCottage(ctx);
  buildBarn(ctx);
  buildWindmillTower(ctx);
  const standInfo = buildFarmStand(ctx);
  buildWell(ctx);
  buildGarden(ctx);
  buildFieldBorder(ctx);
  buildTrees(ctx);
  buildBushesAndRocks(ctx);
  buildMountains(ctx);
  buildYardExtras(ctx);

  // --- Field frames (static part of the plots) ---
  const FIELD = LAYOUT.FIELD;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const x = FIELD.xs[col], z = FIELD.zs[row];
      const half = FIELD.frameSize / 2;
      for (const [w, d, ox, oz] of [[FIELD.frameSize + 0.16, 0.2, 0, half], [FIELD.frameSize + 0.16, 0.2, 0, -half], [0.2, FIELD.frameSize + 0.16, half, 0], [0.2, FIELD.frameSize + 0.16, -half, 0]]) {
        addBox(batch, mats.wood, w, 0.28, d, x + ox, 0.14, z + oz, { uv: [2.4, 0.3] });
      }
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        addBox(batch, mats.woodDark, 0.22, 0.42, 0.22, x + sx * half, 0.21, z + sz * half, { uv: [0.25, 0.45] });
      }
    }
  }
  batch.build(scene);

  // --- Enterable Rosewood Cottage interior (toggled when stepping inside) ---
  const interior = buildCottageInterior(mats, tex, LAYOUT.INTERIOR);
  scene.add(interior.group);
  let insideInterior = false;
  let interiorRadio = true;
  let doorTarget = 0;
  let doorAngle = 0;
  const DOOR_SWING = 1.95;

  function setDoorOpen(open, instant = false) {
    doorTarget = open ? 1 : 0;
    if (instant) {
      doorAngle = doorTarget;
      if (cottage.door) cottage.door.rotation.y = doorAngle * DOOR_SWING;
    }
  }
  function updateDoor(dt) {
    if (!cottage.door) return;
    doorAngle = damp(doorAngle, doorTarget, 10, dt);
    cottage.door.rotation.y = doorAngle * DOOR_SWING;
  }

  // --- Pond ---
  const pond = { x: LAYOUT.POND.x, z: LAYOUT.POND.z, r: LAYOUT.POND.r };
  const pondDecorGroup = new StaticBatch();
  let water;
  let waterUniforms;
  {
    const P = pond;
    // shoreline
    const segs = 56;
    const shorePos = [];
    const shoreIdx = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * TAU;
      const br = P.r * blobR(a);
      const inner = br + 0.03;
      const outer = br + 1.05 + 0.22 * Math.sin(a * 9 + 0.6) + 0.12 * Math.sin(a * 4);
      shorePos.push(Math.cos(a) * inner, 0.028, Math.sin(a) * inner, Math.cos(a) * outer, 0.036, Math.sin(a) * outer);
      if (i < segs) {
        const k = i * 2;
        shoreIdx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const shoreGeo = new THREE.BufferGeometry();
    shoreGeo.setAttribute('position', new THREE.Float32BufferAttribute(shorePos, 3));
    shoreGeo.setIndex(shoreIdx);
    shoreGeo.computeVertexNormals();
    const shore = new THREE.Mesh(shoreGeo, mats.pondShore);
    shore.receiveShadow = true;
    shore.renderOrder = 0;
    scene.add(shore);

    // water blob
    const wGeo = new THREE.CircleGeometry(P.r, 64).toNonIndexed();
    const wp = wGeo.attributes.position;
    for (let i = 0; i < wp.count; i++) {
      const x = wp.getX(i), y = wp.getY(i);
      const a = Math.atan2(y, x);
      const f = blobR(a);
      wp.setXY(i, x * f, y * f);
    }
    wGeo.computeVertexNormals();
    waterUniforms = {
      uTime: { value: 0 },
      uRain: { value: 0 },
      uDeep: { value: new THREE.Color('#2c5f4e') },
      uShallow: { value: new THREE.Color('#79a985') },
      uSkyColor: { value: new THREE.Color('#4a8fdf').lerp(new THREE.Color('#c8e4fa'), 0.55) },
      uHorizon: { value: new THREE.Color('#c8e4fa') },
      uSunColor: { value: new THREE.Color('#fff6e4') },
      uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() },
      uNight: { value: 0 },
    };
    const waterMat = new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */`
        uniform float uTime;
        uniform float uRain;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vec3 p = position;
          float w = sin(p.x * 1.7 + uTime * 1.15) * 0.032 + sin(p.y * 2.3 - uTime * 0.85) * 0.026 + sin((p.x + p.y) * 3.4 + uTime * 1.8) * 0.011;
          w += (sin(p.x * 4.2 + uTime * 3.1) * 0.013 + sin(p.y * 5.1 - uTime * 2.7) * 0.011) * uRain;
          p.z += w;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorld = wp.xyz;
          vUv = uv;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */`
        uniform float uTime;
        uniform float uRain;
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        uniform vec3 uSkyColor;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uNight;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vec2 p = vWorld.xz;
          float c1 = cos(p.x * 2.3 + uTime * 1.25) * cos(p.y * 2.7 - uTime * 0.95);
          float r1 = sin(p.x * 2.3 + uTime * 1.25) * cos(p.y * 2.7 - uTime * 0.95);
          vec3 n = normalize(vec3(-0.12 * c1 + 0.045 * sin(p.y * 4.4 + uTime * 1.7), 1.0, 0.11 * sin(p.y * 2.7 - uTime * 0.95) * sin(p.x * 2.3 + uTime * 1.25) + 0.05 * sin(p.x * 3.9 - uTime * 1.3)));
          vec3 V = normalize(cameraPosition - vWorld);
          float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.6);
          vec3 col = mix(uDeep, uShallow, 0.42 + 0.22 * r1);
          col = mix(col, uSkyColor, clamp(fres * 0.85 + 0.1, 0.0, 0.9));
          col = mix(col, uHorizon, fres * 0.3);
          vec3 H = normalize(normalize(uSunDir) + V);
          float spec = pow(max(dot(n, H), 0.0), 150.0) * 1.9 + pow(max(dot(n, H), 0.0), 20.0) * 0.15;
          col += uSunColor * spec * (1.0 - uNight * 0.65);
          float edge = smoothstep(0.36, 0.51, length(vUv - 0.5));
          col = mix(col, uShallow + vec3(0.06), edge * 0.28 + 0.04 * sin(p.x * 5.0 + p.y * 4.0 + uTime * 2.2));
          // Rain dimples: two overlapping layers of expanding rings on the surface.
          if (uRain > 0.01) {
            vec2 gp = p * 0.92;
            vec2 id = floor(gp);
            vec2 f = fract(gp) - 0.5;
            float h = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
            float ph = fract(uTime * (0.85 + h * 0.7) + h * 9.0);
            vec2 off = (vec2(fract(h * 13.7), fract(h * 7.9)) - 0.5) * 0.55;
            float ring = smoothstep(0.045, 0.0, abs(length(f - off) - ph * 0.34)) * smoothstep(0.0, 0.12, ph) * (1.0 - ph);
            vec2 gp2 = p * 1.73 + 2.4;
            vec2 id2 = floor(gp2);
            float h2 = fract(sin(dot(id2, vec2(269.5, 183.3))) * 43758.5453);
            float ph2 = fract(uTime * (1.05 + h2 * 0.6) + h2 * 6.0);
            ring += smoothstep(0.035, 0.0, abs(length(fract(gp2) - 0.5) - ph2 * 0.3)) * (1.0 - ph2) * 0.7;
            col = mix(col, col * vec3(0.84, 0.9, 0.88), uRain * 0.35);
            col += vec3(0.62, 0.78, 0.72) * ring * uRain * 0.42;
          }
          float alpha = mix(0.9, 0.96, edge);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    water = new THREE.Mesh(wGeo, waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(P.x, POND_WATER_Y, P.z);
    water.renderOrder = 2;
    scene.add(water);

    // Smooth stones scattered over the deeper part of the pond floor.
    const floorRng = rng(7373);
    for (let i = 0; i < 16; i++) {
      const a = floorRng() * TAU;
      const rr = P.r * (0.1 + floorRng() * 0.46);
      const sx = P.x + Math.cos(a) * rr, sz = P.z + Math.sin(a) * rr;
      const floor = heightAt(sx, sz);
      const rad = 0.15 + floorRng() * 0.27;
      addIco(pondDecorGroup, [mats.rockDark, mats.rock, mats.rockLight][Math.floor(floorRng() * 3)], rad, sx, floor + rad * 0.32, sz, { detail: 0, sy: 0.5, sx: 1.1 + floorRng() * 0.3, sz: 0.95, ry: floorRng() * 6 });
    }

    // rocks around shore
    const r = rng(60606);
    for (let i = 0; i < 22; i++) {
      const a = r() * TAU;
      if (Math.abs(Math.atan2(Math.sin(a - 2.98), Math.cos(a - 2.98))) < 0.4) continue;
      const baseR = P.r * blobR(a);
      const rr = baseR + (r() * 1.1 - 0.1);
      const rad = 0.2 + r() * 0.42;
      addIco(pondDecorGroup, [mats.rock, mats.rockLight, mats.rockDark][Math.floor(r() * 3)], rad, P.x + Math.cos(a) * rr, 0.08 + rad * 0.25, P.z + Math.sin(a) * rr, { detail: 0, sy: 0.55 + r() * 0.25, sx: 0.9 + r() * 0.4, ry: r() * 6, sz: 0.9 });
    }
    // reeds & cattails
    for (const ang of [0.35, 1.55, 2.45, -2.55, -1.9, -0.75]) {
      const baseR = P.r * blobR(ang) - 0.25;
      const cx = P.x + Math.cos(ang) * baseR, cz = P.z + Math.sin(ang) * baseR;
      for (let k = 0; k < 8; k++) {
        const a2 = r() * TAU, rr = r() * 0.42;
        const h = 0.9 + r() * 0.75;
        const bx = cx + Math.cos(a2) * rr, bz = cz + Math.sin(a2) * rr;
        addCyl(pondDecorGroup, mats.reed, 0.022, 0.038, h, bx, 0.05 + h / 2, bz, { rz: (r() - 0.5) * 0.2, rx: (r() - 0.5) * 0.16, seg: 5 });
        // little blade leaves
        addCone(pondDecorGroup, mats.reed, 0.075, 0.6, bx + (r() - 0.5) * 0.15, 0.38, bz + (r() - 0.5) * 0.15, { rz: (r() - 0.5) * 0.75, rx: (r() - 0.5) * 0.5, seg: 4 });
        if (k < 3) {
          addCyl(pondDecorGroup, mats.cattail, 0.065, 0.065, 0.3, bx, 0.08 + h + 0.02, bz, { rz: (r() - 0.5) * 0.1, seg: 6 });
          addCyl(pondDecorGroup, mats.cattail, 0.012, 0.012, 0.18, bx, 0.08 + h + 0.26, bz, { seg: 4 });
        }
      }
    }
    // lily pads & lotus
    const pads = [[-1.1, 0.9, 0.36], [0.5, 1.6, 0.3], [-1.9, -0.3, 0.32], [1.2, 0.2, 0.27], [0.2, -1.7, 0.34], [-0.2, 2.2, 0.25], [2.35, -0.65, 0.28], [-2.1, 1.3, 0.24]];
    for (const [dx, dz, rad] of pads) {
      addCyl(pondDecorGroup, mats.lilyPad, rad, rad, 0.028, P.x + dx, 0.105, P.z + dz, { seg: 12 });
      if (rad > 0.27) {
        addIco(pondDecorGroup, r() < 0.5 ? mats.lotusPink : mats.lotusWhite, 0.1, P.x + dx + 0.06, 0.15, P.z + dz - 0.04, { detail: 1, sy: 0.75 });
        addSphere(pondDecorGroup, mats.blossomYellow, 0.045, P.x + dx + 0.06, 0.21, P.z + dz - 0.04, { ws: 6, hs: 4 });
      }
    }
    // rowboat moored near the south-east bank
    const bx = 15.45, bz = 1.65, bry = -0.62;
    const cs = Math.cos(bry), sn = Math.sin(bry);
    const loc = (lx, lz) => [bx + lx * cs + lz * sn, bz - lx * sn + lz * cs];
    const addLocal = (mat, w, h, d, lx, ly, lz, extra = {}) => {
      const [wx, wz] = loc(lx, lz);
      addBox(pondDecorGroup, mat, w, h, d, wx, ly, wz, { ry: bry, ...extra });
    };
    addLocal(mats.boat, 2.7, 0.13, 0.72, 0, 0.11, 0, { uv: [2.4, 0.7] });
    for (const s of [-1, 1]) {
      addLocal(mats.boat, 2.85, 0.42, 0.09, 0, 0.29, s * 0.47, { rx: -s * 0.28, uv: [2.5, 0.4] });
      addLocal(mats.boatTrim, 2.88, 0.075, 0.1, 0, 0.49, s * 0.55, { rx: -s * 0.28 });
    }
    addLocal(mats.boat, 0.12, 0.42, 1.02, -1.38, 0.29, 0);
    // pointed bow
    {
      const [wx, wz] = loc(1.48, 0);
      addCone(pondDecorGroup, mats.boat, 0.5, 0.72, wx, 0.3, wz, { rz: -Math.PI / 2, ry: bry, sx: 0.5, sy: 1, sz: 1.08, uv: [1, 1] });
      const [tx, tz] = loc(1.48, 0);
      addBox(pondDecorGroup, mats.boatTrim, 0.07, 0.07, 0.9, tx, 0.48, tz, { ry: bry });
    }
    for (const sx of [-0.55, 0.35]) addLocal(mats.boatTrim, 0.26, 0.06, 0.92, sx, 0.39, 0, { uv: [0.3, 0.9] });
    // oar resting across the boat
    addLocal(mats.wood, 2.15, 0.055, 0.055, 0.05, 0.51, 0.22, { ry: 0, rz: 0.02 });
    {
      const [gx, gz] = loc(1.02, 0.34);
      addBox(pondDecorGroup, mats.wood, 0.58, 0.035, 0.2, gx, 0.5, gz, { ry: bry + 0.18, uv: [0.5, 0.2] });
    }
    // a striped cushion in the boat
    addLocal(mats.blossomWhite, 0.42, 0.08, 0.48, -0.3, 0.37, 0, { ry: 0, uv: [0.4, 0.4] });
  }
  pondDecorGroup.build(scene);

  // Soft expanding ripples that follow the swimmer across the pond surface.
  const swimRipples = [];
  {
    const ringGeo = new THREE.RingGeometry(0.84, 1.0, 44);
    ringGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xe7f7f8, transparent: true, opacity: 0, depthWrite: false,
        side: THREE.DoubleSide, fog: false,
      });
      const ring = new THREE.Mesh(ringGeo, mat);
      ring.position.set(pond.x, POND_WATER_Y + 0.02, pond.z);
      ring.renderOrder = 3;
      ring.visible = false;
      scene.add(ring);
      swimRipples.push(ring);
    }
  }

  function pondInfo(x, z) {
    const dx = x - pond.x, dz = z - pond.z;
    const dist = Math.hypot(dx, dz);
    const ang = Math.atan2(dz, dx);
    const radius = pondRadiusAt(ang);
    const ratio = radius > 0 ? dist / radius : 99;
    const inWater = ratio < 0.985;
    const floorY = inWater ? heightAt(x, z) : 0;
    const depth = inWater ? Math.max(0, POND_WATER_Y - floorY) : 0;
    return { dist, radius, ratio, depth, floorY, waterY: POND_WATER_Y, inWater };
  }

  // --- Windmill rotor (dynamic) ---
  const windmill = { x: LAYOUT.WINDMILL.x, z: LAYOUT.WINDMILL.z, rotor: null, speed: 0.42 };
  {
    const rotor = new THREE.Group();
    rotor.position.set(windmill.x, 6.32, windmill.z + 1.02);
    const hubMat = mats.woodDark, sparMat = mats.woodCream, clothMat = mats.whiteCloth || mats.woodCream;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.42, 12), hubMat);
    hub.rotation.x = Math.PI / 2;
    hub.castShadow = true;
    rotor.add(hub);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 7), mats.brass);
    cap.position.z = 0.24;
    rotor.add(cap);
    const cloth = new THREE.MeshStandardMaterial({ color: 0xf3e7d0, roughness: 0.95, side: THREE.DoubleSide });
    for (let k = 0; k < 4; k++) {
      const arm = new THREE.Group();
      arm.rotation.z = k * Math.PI / 2;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.13, 4.5, 0.11), sparMat);
      spar.position.y = 2.2;
      spar.castShadow = true;
      arm.add(spar);
      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.95, 0.045), cloth);
      sail.position.set(0.56, 2.88, 0.02);
      sail.castShadow = true;
      arm.add(sail);
      for (const y of [1.45, 2.45, 3.45, 4.3]) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.07, 0.07), mats.wood);
        bar.position.set(0.52, y, 0.05);
        arm.add(bar);
      }
      rotor.add(arm);
    }
    scene.add(rotor);
    windmill.rotor = rotor;
  }

  // --- Chimney smoke ---
  const smoke = [];
  {
    const r = rng(4747);
    for (let i = 0; i < 7; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: true });
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 1), mat);
      puff.userData = { age: (i / 7) * 6.2, life: 6.2, phase: r() * 6.28, drift: 0.22 + r() * 0.2, baseScale: 0.7 + r() * 0.5 };
      puff.frustumCulled = false;
      scene.add(puff);
      smoke.push(puff);
    }
  }

  // --- Porch cat ---
  const cat = new THREE.Group();
  let catTail = null;
  {
    cat.position.copy(cottage.catSpot);
    const orange = new THREE.MeshStandardMaterial({ color: 0xd98f4a, roughness: 0.85 });
    const cream = new THREE.MeshStandardMaterial({ color: 0xf5e6cd, roughness: 0.9 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x3c2e25, roughness: 0.8 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 9), orange);
    body.scale.set(0.25, 0.23, 0.38);
    body.position.set(0, 0.22, 0);
    cat.add(body);
    const chest = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 7), cream);
    chest.scale.set(0.17, 0.19, 0.2);
    chest.position.set(0, 0.25, 0.22);
    cat.add(chest);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 9), orange);
    head.position.set(0, 0.47, 0.27);
    cat.add(head);
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(1, 9, 7), cream);
    muzzle.scale.set(0.1, 0.075, 0.085);
    muzzle.position.set(0, 0.42, 0.42);
    cat.add(muzzle);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 5), dark);
    nose.position.set(0, 0.44, 0.495);
    cat.add(nose);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.13, 5), orange);
      ear.position.set(s * 0.105, 0.64, 0.25);
      ear.rotation.z = -s * 0.18;
      cat.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.027, 6, 5), dark);
      eye.position.set(s * 0.075, 0.5, 0.43);
      cat.add(eye);
      const paw = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), cream);
      paw.scale.set(0.07, 0.055, 0.1);
      paw.position.set(s * 0.12, 0.06, 0.3);
      cat.add(paw);
    }
    catTail = new THREE.Group();
    catTail.position.set(0.08, 0.13, -0.32);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.62, 7), orange);
    tail.position.set(0.2, 0.17, -0.14);
    tail.rotation.set(0.9, 0, -0.85);
    catTail.add(tail);
    const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 7, 6), cream);
    tailTip.position.set(0.43, 0.34, -0.38);
    catTail.add(tailTip);
    cat.add(catTail);
    cat.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    cat.rotation.y = 0.45;
    scene.add(cat);
  }

  // --- Butterflies ---
  const butterflies = [];
  {
    const anchors = [[2.6, -5.2], [-1.4, 9.6], [8.4, -3.6], [-12.8, 5.4], [10.7, 0.1], [4.0, 10.2]];
    const cols = [0xf3b34d, 0xf6f0df, 0xe07a55, 0xf1cc55, 0x9ec7e8, 0xf3b34d];
    for (let i = 0; i < anchors.length; i++) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: cols[i], side: THREE.DoubleSide, toneMapped: false });
      const wingGeo = new THREE.CircleGeometry(0.12, 5);
      const wl = new THREE.Group(), wr = new THREE.Group();
      const l = new THREE.Mesh(wingGeo, mat); l.rotation.x = -Math.PI / 2; l.position.z = 0; l.scale.set(1, 1.45, 1);
      const rr = new THREE.Mesh(wingGeo, mat); rr.rotation.x = -Math.PI / 2; rr.scale.set(1, 1.45, 1);
      wl.add(l); wr.add(rr);
      g.add(wl, wr);
      g.userData = { wl, wr, ax: anchors[i][0], az: anchors[i][1], phase: i * 1.71, i };
      g.visible = false;
      scene.add(g);
      butterflies.push(g);
    }
  }

  // --- Birds ---
  const birds = [];
  {
    const mat = new THREE.MeshBasicMaterial({ color: 0x394743, side: THREE.DoubleSide, toneMapped: true });
    const wingGeo = new THREE.PlaneGeometry(0.42, 0.14);
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const wl = new THREE.Mesh(wingGeo, mat); wl.position.x = -0.2;
      const wr = new THREE.Mesh(wingGeo, mat); wr.position.x = 0.2;
      wl.rotation.x = -Math.PI / 2; wr.rotation.x = -Math.PI / 2;
      g.add(wl, wr);
      g.userData = { wl, wr, radius: 20 + i * 4.5, height: 17 + (i % 3) * 3.2, speed: 0.1 + (i % 4) * 0.025, phase: i * 1.3, cx: -4 + (i % 3) * 8, cz: -8 - (i % 2) * 10 };
      scene.add(g);
      birds.push(g);
    }
  }

  // --- Pollen & fireflies ---
  const pollen = { points: null, bases: [], mat: null };
  {
    const N = 110;
    const r = rng(1212);
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = r() * TAU, rad = 2 + Math.sqrt(r()) * 20;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad, y = 0.5 + r() * 3.4;
      pollen.bases.push([x, y, z, r() * TAU, 0.5 + r() * 0.8]);
      pos.set([x, y, z], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pollen.mat = new THREE.PointsMaterial({ map: tex.glow, size: 0.11, sizeAttenuation: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xfff0c4, fog: false, toneMapped: false });
    pollen.points = new THREE.Points(geo, pollen.mat);
    pollen.points.frustumCulled = false;
    scene.add(pollen.points);
  }
  const fireflies = { points: null, bases: [], mat: null };
  {
    const N = 42;
    const r = rng(3434);
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = r() * TAU, rad = 4 + Math.sqrt(r()) * 24;
      let x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (r() < 0.35) { const pa = r() * TAU, pr = 4.6 + r() * 4.5; x = LAYOUT.POND.x + Math.cos(pa) * pr; z = LAYOUT.POND.z + Math.sin(pa) * pr; }
      const y = 0.5 + r() * 2.6;
      fireflies.bases.push([x, y, z, r() * TAU, 0.7 + r() * 1.1, 0.2 + r() * 0.35]);
      pos.set([x, y, z], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    fireflies.mat = new THREE.PointsMaterial({ map: tex.glow, size: 0.5, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe08a, fog: false, toneMapped: false });
    fireflies.points = new THREE.Points(geo, fireflies.mat);
    fireflies.points.frustumCulled = false;
    scene.add(fireflies.points);
  }

  // --- 3D particle pool (soil, water, sparkles) ---
  const particles = [];
  const pMesh = (() => {
    const geo = new THREE.IcosahedronGeometry(0.09, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const mesh = new THREE.InstancedMesh(geo, mat, 72);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    const col = new THREE.Color(1, 1, 1);
    for (let i = 0; i < 72; i++) {
      mesh.setMatrixAt(i, zero);
      mesh.setColorAt(i, col);
      particles.push({ active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1, size: 0.1, gravity: 9 });
    }
    mesh.instanceColor.needsUpdate = true;
    scene.add(mesh);
    return mesh;
  })();
  const _m4 = new THREE.Matrix4();
  const _q0 = new THREE.Quaternion();
  const _v3 = new THREE.Vector3();
  const _s3 = new THREE.Vector3();
  const _c = new THREE.Color();
  let pCursor = 0;
  function spawnParticle(x, y, z, vx, vy, vz, color, size, life, gravity) {
    let tries = 0;
    while (particles[pCursor].active && tries++ < 72) pCursor = (pCursor + 1) % 72;
    const p = particles[pCursor];
    p.active = true; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.life = life; p.maxLife = life; p.size = size; p.gravity = gravity;
    pMesh.setColorAt(pCursor, _c.set(color));
    pMesh.instanceColor.needsUpdate = true;
    pCursor = (pCursor + 1) % 72;
  }
  const PALETTES = {
    soil: ['#6e4d35', '#87613f', '#553a27', '#9a7450'],
    water: ['#8fc6d8', '#6db0cb', '#c3e6ef', '#5a9fbe'],
    harvest: ['#f5cf72', '#f7e2a1', '#eab458', '#fff2c9'],
    leaf: ['#7ca653', '#98bd68', '#5f9147'],
    dust: ['#d9c9ab', '#c5b696', '#e8dcc4'],
    magic: ['#f3cf76', '#fff2c0', '#efb35a'],
  };
  function burst(type, x, y, z, opts = {}) {
    const pal = PALETTES[type] || PALETTES.soil;
    const cfg = {
      soil: { n: 10, speed: 1.5, up: 2.1, size: 0.095, life: 0.55, gravity: 10 },
      water: { n: 14, speed: 1.15, up: 2.3, size: 0.075, life: 0.68, gravity: 8 },
      harvest: { n: 16, speed: 1.9, up: 2.9, size: 0.085, life: 0.9, gravity: 4.2 },
      leaf: { n: 9, speed: 1.2, up: 1.7, size: 0.1, life: 1.0, gravity: 2.4 },
      dust: { n: 3, speed: 0.5, up: 0.5, size: 0.085, life: 0.55, gravity: 0.6 },
      magic: { n: 12, speed: 1.3, up: 2.2, size: 0.07, life: 1.1, gravity: 1.2 },
    }[type] || {};
    const n = opts.n ?? cfg.n ?? 8;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU;
      const sp = (cfg.speed || 1) * (0.35 + Math.random() * 0.8);
      spawnParticle(
        x + (Math.random() - 0.5) * (opts.spread ?? 0.5), y + Math.random() * 0.1, z + (Math.random() - 0.5) * (opts.spread ?? 0.5),
        Math.cos(a) * sp, (cfg.up || 2) * (0.5 + Math.random() * 0.75), Math.sin(a) * sp,
        pal[Math.floor(Math.random() * pal.length)], (cfg.size || 0.08) * (0.65 + Math.random() * 0.8), (cfg.life || 0.6) * (0.7 + Math.random() * 0.55), cfg.gravity ?? 8,
      );
    }
  }

  // --- Instanced meadow grass & wildflowers ---
  const windUniform = { value: 0 };
  const scatter = { tufts: null, flowers: [] };
  const scatterBlockers = {
    boxes: [
      { minX: -11.0, maxX: -1.4, minZ: -0.35, maxZ: 8.95, pad: 0.12 },
      { minX: 1.9, maxX: 9.2, minZ: -11.9, maxZ: -4.9, pad: 0.25 },
      { minX: 3.3, maxX: 7.4, minZ: 0.5, maxZ: 3.1, pad: 0.3 },
      { minX: -14.3, maxX: -6.9, minZ: -14.3, maxZ: -8.0, pad: 0.3 },
      { minX: 0.35, maxX: 1.15, minZ: -5.95, maxZ: -5.15, pad: 0.2 },
    ],
    circles: [
      [LAYOUT.WELL.x, LAYOUT.WELL.z, 1.45], [LAYOUT.WINDMILL.x, LAYOUT.WINDMILL.z, 2.1], [2.08, 5.62, 0.35], [2.82, 4.15, 0.3],
      [7.5, 1.85, 0.8], [9.8, -1.35, 1.0], [-1.25, 9.15, 0.85], [-5.8, -8.15, 1.5], [4.18, -5.15, 0.4], [6.95, -5.2, 0.4], [-11.65, 0.35, 0.45],
    ],
  };
  for (const [hx, hz, hs] of ctx.heroTrees) scatterBlockers.circles.push([hx, hz, 0.7 + hs * 0.45]);
  function isFreeScatter(x, z, extra = 0) {
    if (Math.hypot(x, z) > 33.2) return false;
    if (Math.hypot(x - pond.x, z - pond.z) < 5.6 + extra) return false;
    for (const b of scatterBlockers.boxes) {
      if (x > b.minX - extra && x < b.maxX + extra && z > b.minZ - extra && z < b.maxZ + extra) return false;
    }
    for (const [cx, cz, cr] of scatterBlockers.circles) {
      if ((x - cx) ** 2 + (z - cz) ** 2 < (cr + 0.15 + extra) ** 2) return false;
    }
    const np = nearestPath(x, z);
    if (np.dist < 0.12 + extra) return false;
    return true;
  }

  function applyWind(mat) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = windUniform;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uWindTime;')
        .replace('#include <begin_vertex>', /* glsl */`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float windPhase = instanceMatrix[3].x * 0.55 + instanceMatrix[3].z * 0.8;
            float windAmt = sin(uWindTime * 1.55 + windPhase) + 0.45 * sin(uWindTime * 3.25 + windPhase * 1.6);
            float windBend = uv.y * uv.y;
            transformed.x += windAmt * 0.07 * windBend;
            transformed.z += windAmt * 0.035 * windBend;
          #endif
        `);
    };
    mat.customProgramCacheKey = () => 'refarm-wind';
    return mat;
  }

  {
    const r = rng(5150);
    // Grass tufts
    {
      const p1 = new THREE.PlaneGeometry(0.68, 0.56); p1.translate(0, 0.28, 0);
      const p2 = p1.clone(); p2.rotateY(Math.PI / 2);
      const tuftGeo = mergeGeometries([p1, p2], false);
      const tuftMat = applyWind(new THREE.MeshLambertMaterial({ map: tex.tuft, alphaTest: 0.42, side: THREE.DoubleSide }));
      const count = quality.tufts ?? 820;
      const mesh = new THREE.InstancedMesh(tuftGeo, tuftMat, count);
      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      let placed = 0, guard = 0;
      while (placed < count && guard++ < count * 14) {
        const a = r() * TAU, rad = Math.sqrt(r()) * 33;
        const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
        if (!isFreeScatter(x, z, 0.02)) continue;
        // fewer tufts on frequently walked areas, more near pond and fences
        const y = heightAt(x, z);
        dummy.position.set(x, y + 0.01, z);
        dummy.rotation.set(0, r() * TAU, 0);
        const s = 0.62 + r() * 0.72;
        dummy.scale.set(s, s * (0.8 + r() * 0.35), s);
        dummy.updateMatrix();
        mesh.setMatrixAt(placed, dummy.matrix);
        const bright = 0.78 + r() * 0.28;
        col.setRGB(bright * (0.94 + r() * 0.08), bright, bright * (0.86 + r() * 0.1));
        mesh.setColorAt(placed, col);
        placed++;
      }
      mesh.count = placed;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.frustumCulled = false;
      mesh.receiveShadow = false;
      mesh.castShadow = false;
      scene.add(mesh);
      scatter.tufts = mesh;
    }
    // Wildflowers (4 colours)
    const flowerSets = [
      ['flowerWhite', tex.flowerWhite, quality.flowers ?? 64],
      ['flowerYellow', tex.flowerYellow, quality.flowers ?? 64],
      ['flowerPink', tex.flowerPink, quality.flowers ?? 52],
      ['flowerLilac', tex.flowerLilac, quality.flowers ?? 44],
    ];
    for (const [key, ftex, count] of flowerSets) {
      const p1 = new THREE.PlaneGeometry(0.5, 0.64); p1.translate(0, 0.32, 0);
      const p2 = p1.clone(); p2.rotateY(Math.PI / 2);
      const geo = mergeGeometries([p1, p2], false);
      const mat = applyWind(new THREE.MeshLambertMaterial({ map: ftex, alphaTest: 0.4, side: THREE.DoubleSide }));
      const mesh = new THREE.InstancedMesh(geo, mat, count);
      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      let placed = 0, guard = 0;
      while (placed < count && guard++ < count * 24) {
        const a = r() * TAU, rad = Math.sqrt(r()) * 32;
        const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
        if (!isFreeScatter(x, z, 0.15)) continue;
        dummy.position.set(x, heightAt(x, z) + 0.015, z);
        dummy.rotation.set(0, r() * TAU, 0);
        const s = 0.7 + r() * 0.5;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        mesh.setMatrixAt(placed, dummy.matrix);
        const br = 0.9 + r() * 0.15;
        col.setRGB(br, br, br);
        mesh.setColorAt(placed, col);
        placed++;
      }
      mesh.count = placed;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.frustumCulled = false;
      scene.add(mesh);
      scatter.flowers.push(mesh);
    }
  }

  // --- Plots & crops ---
  const cropGeos = buildCropGeometries();
  const ripeTextures = { wheat: makeRipeTexture('wheat'), carrot: makeRipeTexture('carrot'), pumpkin: makeRipeTexture('pumpkin') };
  const ripeMats = {};
  for (const k of Object.keys(ripeTextures)) ripeMats[k] = new THREE.SpriteMaterial({ map: ripeTextures[k], transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  const wildGeos = [buildWildGeometry(1), buildWildGeometry(2), buildWildGeometry(3)];
  const wildPlaneGeo = new THREE.PlaneGeometry(2.14, 2.14).rotateX(-Math.PI / 2);
  const soilGeoBase = (() => {
    const g = new THREE.PlaneGeometry(2.16, 2.16, 10, 10);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const ridge = Math.abs(Math.sin(((z + 1.08) / 2.16) * Math.PI * 4));
      const bump = 0.028 * ridge + 0.012 * Math.sin(x * 3.1 + z * 2.3) * Math.cos(z * 2.7);
      p.setY(i, bump - 0.02);
    }
    g.computeVertexNormals();
    return g;
  })();

  const SOIL_DRY = new THREE.Color('#ffffff');
  const SOIL_WET = new THREE.Color('#82766c');
  const plots = [];
  const rPlot = rng(8080);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const id = row * 3 + col;
      const x = FIELD.xs[col], z = FIELD.zs[row];
      const group = new THREE.Group();
      group.position.set(x, 0, z);
      const wildGroup = new THREE.Group();
      const base = new THREE.Mesh(wildPlaneGeo, mats.wildGround);
      base.position.y = 0.105;
      base.receiveShadow = true;
      wildGroup.add(base);
      const wildMesh = new THREE.Mesh(wildGeos[id % 3], mats.wildPlant);
      wildMesh.position.y = 0.1;
      wildMesh.rotation.y = rPlot() * TAU;
      wildMesh.castShadow = false;
      wildMesh.receiveShadow = true;
      wildGroup.add(wildMesh);
      group.add(wildGroup);

      const soilMat = mats.soilBase.clone();
      const soilMesh = new THREE.Mesh(soilGeoBase, soilMat);
      soilMesh.position.y = 0.105;
      soilMesh.receiveShadow = true;
      soilMesh.castShadow = false;
      soilMesh.visible = false;
      group.add(soilMesh);

      const cropGroup = new THREE.Group();
      cropGroup.position.y = 0.1;
      const cropMeshes = {};
      for (const cropKey of ['wheat', 'carrot', 'pumpkin']) {
        cropMeshes[cropKey] = cropGeos[cropKey].map((geo, stage) => {
          const m = new THREE.Mesh(geo, mats.crop);
          m.position.y = 0.04;
          m.visible = false;
          m.castShadow = true;
          m.receiveShadow = false;
          m.frustumCulled = true;
          cropGroup.add(m);
          return m;
        });
      }
      cropGroup.visible = false;
      group.add(cropGroup);
      scene.add(group);

      const sprite = new THREE.Sprite(ripeMats.wheat);
      sprite.position.set(x, RIPE_HEIGHT.wheat + 0.5, z);
      sprite.scale.set(0.62, 0.62, 1);
      sprite.visible = false;
      sprite.renderOrder = 8;
      scene.add(sprite);

      plots.push({
        id, col, row, x, z, group, wildGroup, soilMesh, soilMat, cropGroup, cropMeshes, sprite,
        state: 'wild', crop: null, progress: 0, moisture: 0, popT: 0, wet: 0, visibleStage: -1, visibleCrop: null, readyPulse: 0,
      });
    }
  }

  // highlight / selection marker
  const selectorTex = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(255,244,214,0.98)';
    g.lineWidth = 10;
    g.shadowColor = 'rgba(255,206,110,0.95)';
    g.shadowBlur = 20;
    g.beginPath();
    g.roundRect(16, 16, 224, 224, 42);
    g.stroke();
    g.strokeStyle = '#f3c766';
    g.lineWidth = 4;
    g.beginPath();
    g.roundRect(28, 28, 200, 200, 32);
    g.stroke();
    // corner sparkles
    g.fillStyle = '#fff6dc';
    for (const [x, y] of [[28, 28], [228, 28], [28, 228], [228, 228]]) {
      g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const selectorMat = new THREE.MeshBasicMaterial({ map: selectorTex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.9 });
  const selector = new THREE.Mesh(new THREE.PlaneGeometry(3.12, 3.12), selectorMat);
  selector.rotation.x = -Math.PI / 2;
  selector.position.y = 0.06;
  selector.visible = false;
  selector.renderOrder = 4;
  scene.add(selector);

  // ------------------------------------------------------------
  // Plot visuals
  // ------------------------------------------------------------
  function refreshPlot(plot, pop = false) {
    const isWild = plot.state === 'wild';
    plot.wildGroup.visible = isWild;
    plot.soilMesh.visible = !isWild;
    const hasCrop = !isWild && !!plot.crop;
    plot.cropGroup.visible = hasCrop;
    let stage = 0;
    if (hasCrop) stage = plot.progress >= 1 ? 2 : plot.progress >= 0.34 ? 1 : 0;
    for (const key of ['wheat', 'carrot', 'pumpkin']) {
      plot.cropMeshes[key].forEach((m, s) => { m.visible = hasCrop && plot.crop === key && s === stage; });
    }
    if (hasCrop) {
      plot.sprite.material = ripeMats[plot.crop];
      plot.sprite.visible = plot.progress >= 1;
      plot.sprite.position.set(plot.x, RIPE_HEIGHT[plot.crop] + 0.48, plot.z);
    } else {
      plot.sprite.visible = false;
    }
    plot.visibleStage = stage;
    plot.visibleCrop = plot.crop;
    if (pop) plot.popT = 1;
  }

  // ------------------------------------------------------------
  // Colliders
  // ------------------------------------------------------------
  colliders.boxes.push(
    { minX: 2.0, maxX: 9.0, minZ: -11.85, maxZ: -5.58 },           // cottage + porch
    { minX: 1.12, maxX: 4.08, minZ: -6.75, maxZ: -4.15 },          // fenced garden
    { minX: -14.05, maxX: -7.22, minZ: -14.05, maxZ: -8.42 },      // barn
    { minX: -16.35, maxX: -13.15, minZ: -13.8, maxZ: -10.8 },      // silo
    { minX: 3.62, maxX: 7.22, minZ: 0.82, maxZ: 2.62 },            // stand
    { minX: -12.08, maxX: -11.68, minZ: -0.82, maxZ: 9.45 },       // field fence left
    { minX: -12.08, maxX: -1.6, minZ: -0.82, maxZ: -0.46 },        // field fence back
  );
  colliders.circles.push(
    { x: LAYOUT.WELL.x, z: LAYOUT.WELL.z, r: 1.22 },
    { x: LAYOUT.WINDMILL.x, z: LAYOUT.WINDMILL.z, r: 1.95 },
    // Willow Pond is intentionally open: the player can wade and swim in it.
    { x: 2.08, z: 5.62, r: 0.28 }, { x: 2.82, z: 4.15, r: 0.22 }, { x: 7.5, z: 1.85, r: 0.72 },
    { x: 9.8, z: -1.35, r: 0.85 }, { x: -1.25, z: 9.15, r: 0.65 }, { x: 0.75, z: -5.55, r: 0.58 },
    { x: -5.8, z: -8.15, r: 1.3 }, { x: 4.18, z: -5.15, r: 0.32 }, { x: 6.95, z: -5.2, r: 0.3 },
    { x: -11.65, z: 0.35, r: 0.36 },
  );
  for (const [hx, hz, hs] of ctx.heroTrees) colliders.circles.push({ x: hx, z: hz, r: 0.5 + hs * 0.3 });

  // ------------------------------------------------------------
  // Farm friends — wandering chickens, sheep and pond ducks
  // ------------------------------------------------------------
  const animalMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, metalness: 0 });
  const rAnimal = rng(77221);
  const animals = [];
  {
    for (let i = 0; i < ANIMALS.length; i++) {
      const def = ANIMALS[i];
      const mesh = new THREE.Mesh(buildAnimalGeometry(def), animalMat);
      mesh.castShadow = true;
      mesh.receiveShadow = false;
      const group = new THREE.Group();
      group.add(mesh);
      const startAngle = (i / ANIMALS.length) * TAU + 0.6;
      const startR = Math.min(def.zone.r * 0.5, 0.85) * (0.4 + rAnimal() * 0.5);
      const duck = def.type === 'duck';
      const a = {
        def, group, mesh,
        x: def.zone.x + Math.cos(startAngle) * startR,
        z: def.zone.z + Math.sin(startAngle) * startR,
        y: 0, yaw: startAngle + 1.2, targetYaw: 0,
        tx: 0, tz: 0,
        wait: 0.3 + rAnimal() * 2.2,
        moving: false, walkT: rAnimal() * 6,
        speed: def.type === 'chicken' ? 0.58 : def.type === 'sheep' ? 0.4 : 0.3,
        phase: rAnimal() * TAU, peck: 0, hop: 0, ready: false,
        markerH: def.type === 'sheep' ? 1.45 : duck ? 0.98 : 1.16,
      };
      if (duck) {
        a.x = def.zone.x + Math.cos(startAngle) * startR * 0.6;
        a.z = def.zone.z + Math.sin(startAngle) * startR * 0.6;
        a.y = 0.075;
      } else {
        const pos = { x: a.x, z: a.z };
        resolveCircle(pos, 0.32);
        a.x = pos.x; a.z = pos.z;
        a.y = heightAt(a.x, a.z);
      }
      a.tx = a.x; a.tz = a.z;
      group.position.set(a.x, a.y, a.z);
      group.rotation.y = a.yaw;
      scene.add(group);
      animals.push(a);
    }
  }
  function chooseAnimalTarget(a) {
    const z = a.def.zone;
    const duck = a.def.type === 'duck';
    for (let tries = 0; tries < 10; tries++) {
      const ang = rAnimal() * TAU;
      const rad = Math.sqrt(rAnimal()) * z.r;
      const tx = z.x + Math.cos(ang) * rad;
      const tz = z.z + Math.sin(ang) * rad;
      if (duck) {
        // Paddle around the calm western bank so every friend stays within easy reach from shore.
        const bankAngle = Math.atan2(z.z - pond.z, z.x - pond.x);
        const ang = bankAngle + (rAnimal() - 0.5) * 1.15;
        const rad = pond.r * (0.59 + rAnimal() * 0.18);
        a.tx = pond.x + Math.cos(ang) * rad;
        a.tz = pond.z + Math.sin(ang) * rad;
        return;
      } else {
        if (Math.hypot(tx - pond.x, tz - pond.z) < pond.r + 0.5) continue;
        const test = { x: tx, z: tz };
        resolveCircle(test, 0.34);
        if (Math.hypot(test.x - tx, test.z - tz) < 0.22) { a.tx = test.x; a.tz = test.z; return; }
      }
    }
    a.tx = a.def.zone.x;
    a.tz = a.def.zone.z;
  }
  for (const a of animals) { a.tx = a.x; a.tz = a.z; chooseAnimalTarget(a); }

  // One instanced sparkle marks friends who have a goodie ready.
  const readyMarkers = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(0.095, 0),
    new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, opacity: 0.95 }),
    animals.length,
  );
  readyMarkers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  readyMarkers.frustumCulled = false;
  const markerTints = { egg: 0xffe6a3, wool: 0xdcefff, feather: 0xd9ffe0 };
  for (let i = 0; i < animals.length; i++) {
    readyMarkers.setColorAt(i, _c.set(markerTints[animals[i].def.product] || 0xffffff));
  }
  if (readyMarkers.instanceColor) readyMarkers.instanceColor.needsUpdate = true;
  scene.add(readyMarkers);
  const _am4 = new THREE.Matrix4();
  const _aq = new THREE.Quaternion();
  const _ae = new THREE.Euler();
  const _av = new THREE.Vector3();
  const _as = new THREE.Vector3();

  function setAnimalReady(id, ready) {
    for (const a of animals) if (a.def.id === id) { a.ready = !!ready; return; }
  }
  function hopAnimal(id) {
    for (const a of animals) if (a.def.id === id) { a.hop = 0.52; a.wait = Math.min(a.wait, 0.45); a.moving = false; return; }
  }
  function updateAnimals(dt, time) {
    for (let i = 0; i < animals.length; i++) {
      const a = animals[i];
      const duck = a.def.type === 'duck';
      if (dt > 0) {
        if (a.hop > 0) a.hop = Math.max(0, a.hop - dt);
        if (a.peck > 0) a.peck = Math.max(0, a.peck - dt);
        if (a.wait > 0) {
          a.wait = Math.max(0, a.wait - dt);
          a.moving = false;
        } else {
          const dx = a.tx - a.x, dz = a.tz - a.z;
          const d = Math.hypot(dx, dz);
          if (d < 0.1) {
            a.moving = false;
            a.wait = 1.2 + rAnimal() * 3.2;
            if (rAnimal() < 0.64) a.peck = 0.65 + rAnimal() * 0.55;
            chooseAnimalTarget(a);
          } else {
            const sp = a.speed * (duck ? 0.86 + 0.18 * Math.sin(time * 0.7 + a.phase) : 1);
            const step = Math.min(d, sp * dt);
            a.x += (dx / d) * step;
            a.z += (dz / d) * step;
            a.targetYaw = Math.atan2(dx, dz);
            a.moving = true;
            a.walkT += dt * (duck ? 3.2 : 6.2 + sp * 3);
          }
        }
        // gentle personal space between friends
        for (let j = 0; j < animals.length; j++) {
          if (i === j) continue;
          const b = animals[j];
          const dx = a.x - b.x, dz = a.z - b.z;
          const dd = Math.hypot(dx, dz);
          if (dd > 0.0001 && dd < 0.58) {
            const push = (0.58 - dd) * (duck ? 0.25 : 0.55) * Math.min(1, dt * 9);
            a.x += (dx / dd) * push;
            a.z += (dz / dd) * push;
          }
        }
        if (duck) {
          const dx = a.x - pond.x, dz = a.z - pond.z;
          const dd = Math.hypot(dx, dz) || 0.0001;
          const minR = pond.r * 0.56, maxR = pond.r * 0.82;
          // Keep ducks in a near-shore ring, easy to reach from the bank.
          const r = clamp(dd, minR, maxR);
          if (r !== dd) { a.x = pond.x + (dx / dd) * r; a.z = pond.z + (dz / dd) * r; }
          a.y = 0.075;
        } else {
          const pos = { x: a.x, z: a.z };
          resolveCircle(pos, 0.3);
          a.x = pos.x; a.z = pos.z;
          a.y = heightAt(a.x, a.z);
        }
        if (a.moving) a.yaw += angleDiff(a.yaw, a.targetYaw) * (1 - Math.exp(-6 * dt));
      }
      const hopK = a.hop > 0 ? 1 - a.hop / 0.52 : 1;
      const hopY = a.hop > 0 ? Math.sin(hopK * Math.PI) * 0.24 : 0;
      const hopTilt = a.hop > 0 ? Math.sin(hopK * Math.PI * 2) * 0.055 : 0;
      let meshY = 0, rx = 0, rz = 0;
      if (duck) {
        meshY = Math.sin(time * 1.9 + a.phase) * 0.014;
        rx = Math.sin(time * 1.25 + a.phase) * 0.035;
        rz = Math.sin(time * 1.55 + a.phase * 1.3) * 0.05;
        if (a.moving) {
          rz += Math.sin(a.walkT) * 0.035;
          meshY += Math.abs(Math.sin(a.walkT * 1.2)) * 0.012;
        }
      } else {
        meshY = Math.abs(Math.sin(time * 1.8 + a.phase)) * 0.006;
        if (a.moving) {
          meshY += Math.abs(Math.sin(a.walkT)) * 0.035;
          rz += Math.sin(a.walkT) * (a.def.type === 'sheep' ? 0.035 : 0.075);
          rx += Math.sin(a.walkT) * 0.02;
        } else if (a.peck > 0) {
          const peckAmt = Math.abs(Math.sin(a.peck * 12)) * 0.36;
          rx += peckAmt;
          meshY -= peckAmt * 0.05;
        }
      }
      a.group.position.set(a.x, a.y + hopY, a.z);
      a.group.rotation.y = a.yaw;
      a.mesh.position.y = meshY;
      a.mesh.rotation.x = rx + hopTilt;
      a.mesh.rotation.z = rz;
      if (a.ready) {
        const s = 1 + Math.sin(time * 3.1 + a.phase) * 0.13;
        _av.set(a.x, a.y + a.markerH + Math.sin(time * 2.2 + a.phase) * 0.055 + hopY * 0.35, a.z);
        _as.setScalar(s);
        _aq.setFromEuler(_ae.set(0, time * 1.2 + a.phase, 0));
        _am4.compose(_av, _aq, _as);
        readyMarkers.setMatrixAt(i, _am4);
      } else {
        _am4.makeScale(0, 0, 0);
        readyMarkers.setMatrixAt(i, _am4);
      }
    }
    readyMarkers.instanceMatrix.needsUpdate = true;
  }

  function pushOutBox(pos, radius, b) {
    const cx = clamp(pos.x, b.minX, b.maxX), cz = clamp(pos.z, b.minZ, b.maxZ);
    const dx = pos.x - cx, dz = pos.z - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= radius * radius) return false;
    if (d2 > 1e-8) {
      const d = Math.sqrt(d2);
      const push = radius - d;
      pos.x += (dx / d) * push;
      pos.z += (dz / d) * push;
    } else {
      const dl = pos.x - b.minX, dr = b.maxX - pos.x, dn = pos.z - b.minZ, df = b.maxZ - pos.z;
      const m = Math.min(dl, dr, dn, df);
      if (m === dl) pos.x = b.minX - radius;
      else if (m === dr) pos.x = b.maxX + radius;
      else if (m === dn) pos.z = b.minZ - radius;
      else pos.z = b.maxZ + radius;
    }
    return true;
  }

  function resolveCircle(pos, radius) {
    if (insideInterior) {
      const I = LAYOUT.INTERIOR;
      let hit = false;
      if (pos.x < I.minX + radius) { pos.x = I.minX + radius; hit = true; }
      if (pos.x > I.maxX - radius) { pos.x = I.maxX - radius; hit = true; }
      if (pos.z < I.minZ + radius) { pos.z = I.minZ + radius; hit = true; }
      if (pos.z > I.maxZ - radius) { pos.z = I.maxZ - radius; hit = true; }
      for (const b of I.colliders) if (pushOutBox(pos, radius, b)) hit = true;
      return hit;
    }
    // boundary
    const br = LAYOUT.BOUNDARY_RADIUS;
    const distO = Math.hypot(pos.x, pos.z);
    if (distO > br) {
      const s = br / distO;
      pos.x *= s; pos.z *= s;
      return true;
    }
    let hit = false;
    for (const b of colliders.boxes) {
      const cx = clamp(pos.x, b.minX, b.maxX), cz = clamp(pos.z, b.minZ, b.maxZ);
      let dx = pos.x - cx, dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        hit = true;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          const push = radius - d;
          pos.x += (dx / d) * push;
          pos.z += (dz / d) * push;
        } else {
          const dl = pos.x - b.minX, dr = b.maxX - pos.x, dn = pos.z - b.minZ, df = b.maxZ - pos.z;
          const m = Math.min(dl, dr, dn, df);
          if (m === dl) pos.x = b.minX - radius;
          else if (m === dr) pos.x = b.maxX + radius;
          else if (m === dn) pos.z = b.minZ - radius;
          else pos.z = b.maxZ + radius;
        }
      }
    }
    for (const c of colliders.circles) {
      const dx = pos.x - c.x, dz = pos.z - c.z;
      const minD = c.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD) {
        hit = true;
        const d = Math.sqrt(d2) || 0.0001;
        const push = minD - d;
        pos.x += (dx / d) * push;
        pos.z += (dz / d) * push;
      }
    }
    return hit;
  }

  function surfaceAt(x, z) {
    if (insideInterior) return 'wood';
    // wooden porch / steps
    if (x > 3.6 && x < 7.4 && z > -6.5 && z < -4.75) return 'wood';
    if (pondInfo(x, z).inWater) return 'water';
    // tilled soil of field beds
    for (const p of plots) {
      if (Math.abs(x - p.x) < FIELD.frameSize / 2 + 0.05 && Math.abs(z - p.z) < FIELD.frameSize / 2 + 0.05) return 'soil';
    }
    const np = nearestPath(x, z);
    if (np.dist < 0.08) return np.surface;
    if (Math.hypot(x - pond.x, z - pond.z) < pond.r + 1.15) return 'sand';
    return 'grass';
  }

  function applyTime(hour) {
    const h = ((hour % 24) + 24) % 24;
    let i = 0;
    while (i < timeKeys.length - 2 && h >= timeKeys[i + 1].hour) i++;
    const a = timeKeys[i], b = timeKeys[i + 1];
    const t = clamp((h - a.hour) / (b.hour - a.hour), 0, 1);
    for (const key of ['top', 'horizon', 'bottom', 'sun', 'hemiSky', 'hemiGround', 'amb', 'fog']) cur[key].copy(a[key]).lerp(b[key], t);
    const nums = {};
    for (const key of ['sunI', 'hemiI', 'ambI', 'exposure', 'night', 'glow']) nums[key] = lerp(a[key], b[key], t);
    const sunDir = sunDirectionFor(h);
    const night = nums.night;

    // --- Weather overlay: greys the sky, dims the sun and thickens the air ---
    const wc = weatherState.cur;
    const cover = clamp(wc.cover, 0, 1);
    const mist = clamp(wc.mist, 0, 1);
    const rain = clamp(wc.rain, 0, 1);
    const flash = clamp(weatherState.flash, 0, 1);
    if (cover > 0.001) {
      cur.top.lerp(_wc1.set('#6c7f93').lerp(_wc2.set('#141b27'), night * 0.92), cover * 0.92);
      cur.horizon.lerp(_wc1.set('#b4bfc9').lerp(_wc2.set('#29323f'), night * 0.9), cover * 0.9);
      cur.bottom.lerp(_wc1.set('#a3aaa6').lerp(_wc2.set('#141a20'), night * 0.9), cover * 0.8);
      cur.sun.lerp(_wc1.set('#eef2f5').lerp(_wc2.set('#b8c2d2'), night * 0.7), cover * 0.9);
      cur.hemiSky.lerp(_wc1.set('#c6d2dc').lerp(_wc2.set('#2b3749'), night * 0.9), cover * 0.78);
      cur.hemiGround.lerp(_wc1.set('#7d857d').lerp(_wc2.set('#1c2420'), night * 0.9), cover * 0.62);
      cur.amb.lerp(_wc1.set('#d9e1e8').lerp(_wc2.set('#2a3547'), night * 0.9), cover * 0.5);
      cur.fog.lerp(_wc1.set('#bcc7cf').lerp(_wc2.set('#1f2935'), night * 0.92), cover * 0.86);
      nums.sunI *= 1 - cover * 0.84;
      nums.hemiI *= 1 - cover * 0.24;
      nums.ambI += cover * 0.11;
      nums.glow *= 1 - cover * 0.9;
      nums.exposure += cover * 0.035;
    }
    if (mist > 0.001) {
      _wc1.set('#dfe6e6').lerp(_wc2.set('#5c6c7e'), night * 0.9);
      cur.fog.lerp(_wc1, mist * 0.65);
      cur.top.lerp(_wc1, mist * 0.18);
      cur.horizon.lerp(_wc1, mist * 0.44);
      nums.sunI *= 1 - mist * 0.38;
      nums.glow *= 1 - mist * 0.55;
      nums.exposure += mist * 0.025;
    }
    if (rain > 0.001) {
      cur.top.lerp(_wc1.set('#5d6d7d').lerp(_wc2.set('#101823'), night * 0.9), rain * 0.32);
      cur.horizon.lerp(_wc1.set('#95a4b1').lerp(_wc2.set('#1d2834'), night * 0.9), rain * 0.32);
      cur.hemiSky.lerp(_wc1.set('#aebbc7').lerp(_wc2.set('#263243'), night * 0.9), rain * 0.28);
      nums.sunI *= 1 - rain * 0.24;
      nums.exposure -= rain * 0.055;
      nums.glow *= 1 - rain * 0.45;
    }
    if (flash > 0.001) {
      const f = flash * flash;
      cur.top.lerp(_wc1.set('#cfdcee'), f * 0.72);
      cur.horizon.lerp(_wc1.set('#e9eff8'), f * 0.62);
      cur.bottom.lerp(_wc1.set('#c1ccd6'), f * 0.45);
      cur.hemiSky.lerp(_wc1.set('#eef3ff'), f * 0.7);
      cur.fog.lerp(_wc1.set('#dbe5f2'), f * 0.35);
      nums.sunI += f * 1.4;
      nums.hemiI += f * 2.2;
      nums.ambI += f * 1.0;
      nums.exposure += f * 0.25;
      nums.glow += f * 0.6;
    }

    sky.uniforms.topColor.value.copy(cur.top);
    sky.uniforms.horizonColor.value.copy(cur.horizon);
    sky.uniforms.bottomColor.value.copy(cur.bottom);
    sky.uniforms.sunColor.value.copy(cur.sun);
    sky.uniforms.sunDir.value.copy(sunDir);
    sky.uniforms.glow.value = nums.glow;
    sun.position.copy(sunDir).multiplyScalar(56);
    sun.color.copy(cur.sun);
    const inShade = insideInterior ? 0.12 : 1;
    sun.intensity = nums.sunI * inShade;
    hemi.color.copy(cur.hemiSky);
    hemi.groundColor.copy(cur.hemiGround);
    hemi.intensity = nums.hemiI * (insideInterior ? 0.42 : 1);
    ambient.color.copy(cur.amb);
    ambient.intensity = nums.ambI * (insideInterior ? 0.35 : 1);
    scene.fog.color.copy(cur.fog);
    scene.fog.density = insideInterior ? 0.001 : 0.0052 + night * 0.0013 + mist * 0.0135 + rain * 0.0036 + cover * 0.0014;
    renderer.toneMappingExposure = nums.exposure + (insideInterior ? 0.08 : 0);
    // Lamps wake up at dusk or when a heavy storm darkens the afternoon.
    const lampGlow = Math.max(night, cover * 0.34 + flash * 0.18);
    mats.glass.emissiveIntensity = lampGlow * 1.9;
    mats.lantern.emissiveIntensity = 0.2 + lampGlow * 2.6;
    porchLight.intensity = lampGlow * 24;
    standLight.intensity = lampGlow * 16;
    scene.environmentIntensity = 0.55 * (1 - night * 0.62) * (1 - cover * 0.28) * (insideInterior ? 0.3 : 1);

    // Ground darkens and softens as rain and mist dampen it.
    const wet = clamp(weatherState.wet, 0, 1);
    mats.grassGround.color.setRGB(1 - wet * 0.13, 1 - wet * 0.11, 1 - wet * 0.1);
    mats.grassGround.roughness = 1 - wet * 0.2;
    mats.path.color.setRGB(1 - wet * 0.2, 1 - wet * 0.18, 1 - wet * 0.16);

    // Clouds pick up the hour's light and huddle together under grey skies.
    cloudSystem.mat.color.setRGB(1, 1, 1).lerp(_wc1.set('#5f7097'), night * 0.9);
    if (cover > 0.001) {
      _wc1.set('#6d7a88').lerp(_wc2.set('#252e3d'), night * 0.92);
      cloudSystem.mat.color.lerp(_wc1, cover * 0.72);
    }
    if (flash > 0.001) cloudSystem.mat.color.lerp(_wc1.set('#eaf2ff'), flash * 0.7);
    cloudSystem.mat.opacity = clamp(0.3 + wc.cloud * 0.66, 0, 0.96);
    for (const c of cloudSystem.clouds) {
      const s = 0.72 + cover * 0.4;
      c.mesh.scale.set(c.base * s, c.base * 0.8 * (0.74 + wc.cloud * 0.36), c.base * s);
    }

    // Stars and moon only peep through when the cloud cover allows.
    const clearSky = 1 - clamp(cover * 0.95 + rain * 0.35, 0, 0.97);
    stars.starMat.opacity = smoothstep(0.45, 0.95, night) * 0.95 * clearSky;
    stars.moonMat.opacity = smoothstep(0.35, 0.85, night) * (1 - cover * 0.88);

    // Water: pond greens deepen at night, cool under clouds and ripple with rain.
    const waterUniforms = water.material.uniforms;
    waterUniforms.uTime.value = clockTime;
    waterUniforms.uRain.value = rain;
    waterUniforms.uDeep.value.copy(WATER_DEEP_DAY).lerp(WATER_DEEP_NIGHT, night * 0.85);
    waterUniforms.uShallow.value.copy(WATER_SHALLOW_DAY).lerp(WATER_SHALLOW_NIGHT, night * 0.85);
    if (cover > 0.001) {
      waterUniforms.uDeep.value.lerp(_wc1.set('#31473f'), cover * 0.34);
      waterUniforms.uShallow.value.lerp(_wc1.set('#617d72'), cover * 0.3);
    }
    if (flash > 0.001) {
      waterUniforms.uDeep.value.lerp(_wc1.set('#8ea6ad'), flash * 0.35);
      waterUniforms.uShallow.value.lerp(_wc1.set('#c4d6d8'), flash * 0.35);
    }
    waterSky.copy(cur.top).lerp(cur.horizon, 0.55);
    waterUniforms.uSkyColor.value.copy(waterSky);
    waterUniforms.uHorizon.value.copy(cur.horizon);
    waterUniforms.uSunColor.value.copy(cur.sun);
    waterUniforms.uSunDir.value.copy(sunDir);
    waterUniforms.uNight.value = night;
    water.material.needsUpdate = false;

    const weatherDim = clamp(cover * 0.45 + rain * 0.55 + mist * 0.2, 0, 0.95);
    const fireflyOp = smoothstep(0.35, 0.95, night);
    fireflies.mat.opacity = fireflyOp * 0.95 * (1 - weatherDim);
    pollen.mat.opacity = 0.55 * (1 - night * 0.75) * (1 - clamp(rain + cover * 0.35 + mist * 0.25, 0, 0.85));
    interior.setAmbient(night);
    interior.setRadio(interiorRadio);
    smokeNight = night;
    nightFactor = night;
    hourState = h;
    return { night, hour: h, sunDir };
  }

  // ------------------------------------------------------------
  // Runtime update
  // ------------------------------------------------------------
  let clockTime = 0;
  let nightFactor = 0;
  let hourState = 9;
  let smokeNight = 0;
  let hoveredPlot = -1;
  let windAngle = 0;
  const _cloudTmp = new THREE.Color();

  function setWeather(id, instant = false) {
    const def = WEATHERS[id] || WEATHERS.sunny;
    weatherState.id = WEATHERS[id] ? id : 'sunny';
    for (const k of ['rain', 'wind', 'cloud', 'cover', 'mist', 'storm']) weatherState.target[k] = def[k];
    if (instant) {
      for (const k of ['rain', 'wind', 'cloud', 'cover', 'mist', 'storm']) weatherState.cur[k] = weatherState.target[k];
      weatherState.wet = clamp(def.rain * 1.05 + def.mist * 0.24 + def.cover * 0.1, 0, 1);
      weatherState.flash = 0;
      weatherState.flashTimer = 1.8 + Math.random() * 2.4;
    }
    weatherState.dirty = true;
    applyTime(hourState);
  }

  function update(dt, time, playerPos) {
    clockTime = time;
    if (insideInterior) interior.update(time);
    windUniform.value = time;

    // --- Weather blending, lightning & rain particles ---
    const wc = weatherState.cur, wt = weatherState.target;
    let wChanged = weatherState.dirty;
    weatherState.dirty = false;
    for (const k of ['rain', 'wind', 'cloud', 'cover', 'mist', 'storm']) {
      const lambda = k === 'wind' ? 1.0 : k === 'rain' ? 0.8 : k === 'storm' ? 1.2 : 0.85;
      const next = dt > 0 ? damp(wc[k], wt[k], lambda, dt) : wc[k];
      const snapped = Math.abs(next - wt[k]) < 0.0006 ? wt[k] : next;
      if (Math.abs(snapped - wc[k]) > 1e-5) wChanged = true;
      wc[k] = snapped;
    }
    if (dt > 0) {
      const wetTarget = clamp(wc.rain * 1.05 + wc.mist * 0.24 + wc.cover * 0.1, 0, 1);
      const wetNext = damp(weatherState.wet, wetTarget, wc.rain > 0.02 ? 0.55 : 0.16, dt);
      if (Math.abs(wetNext - weatherState.wet) > 1e-5) { weatherState.wet = wetNext; wChanged = true; }
      if (wc.storm > 0.3 && !insideInterior) {
        weatherState.flashTimer -= dt * (0.45 + wc.storm * 0.75);
        if (weatherState.flashTimer <= 0) {
          weatherState.flashTimer = 3.2 + Math.random() * 5.4;
          weatherState.flash = 1;
          const heading = playerPos && Number.isFinite(playerPos.heading) ? playerPos.heading : 0;
          weatherFx.strike(playerPos, heading);
          if (weatherState.onThunder) {
            try { weatherState.onThunder(0.55 + wc.storm * 0.35 + Math.random() * 0.2, 0.45 + Math.random() * 0.95); } catch (err) { /* audio optional */ }
          }
        }
      }
    }
    if (weatherState.flash > 0) {
      weatherState.flash = dt > 0 ? Math.max(0, weatherState.flash - dt * 3.9) : weatherState.flash;
      wChanged = true;
    }
    if (wChanged) applyTime(hourState);

    // The windmill turns faster in a gale and barely stirs in mist.
    windAngle += dt * windmill.speed * (0.5 + wc.wind * 0.6);
    if (windmill.rotor) windmill.rotor.rotation.z = -windAngle;
    // clouds
    const cloudWind = 0.55 + wc.wind * 0.72;
    for (const c of cloudSystem.clouds) {
      c.mesh.position.x += c.speed * cloudWind * dt;
      if (c.mesh.position.x > 150) c.mesh.position.x = -150;
    }
    weatherFx.update(dt, time, wc, playerPos, insideInterior, weatherState.flash);
    // plots
    for (const p of plots) {
      if (p.state !== 'wild') {
        const target = smoothstep(0.06, 0.55, p.moisture);
        p.wet = damp(p.wet, target, 5, dt);
        p.soilMat.color.copy(SOIL_DRY).lerp(SOIL_WET, p.wet);
        p.soilMat.roughness = lerp(0.96, 0.54, p.wet);
      } else {
        p.wet = 0;
      }
      if (p.crop) {
        if (p.popT > 0) p.popT = Math.max(0, p.popT - dt * 3.1);
        const pop = p.popT > 0 ? 1 + Math.sin((1 - p.popT) * Math.PI) * 0.15 : 1;
        p.cropGroup.scale.setScalar(pop);
        p.cropGroup.rotation.z = Math.sin(time * 1.25 + p.id * 1.7) * 0.011;
        p.cropGroup.rotation.x = Math.cos(time * 1.05 + p.id * 0.9) * 0.007;
        if (p.progress >= 1) {
          p.sprite.position.y = RIPE_HEIGHT[p.crop] + 0.48 + Math.sin(time * 2.1 + p.id) * 0.065;
          const s = 0.62 + Math.sin(time * 2.6 + p.id) * 0.025;
          p.sprite.scale.set(s, s, 1);
        }
      }
      // keep visuals in sync if something changed without calling refresh
      const stage = p.crop ? (p.progress >= 1 ? 2 : p.progress >= 0.34 ? 1 : 0) : 0;
      if (stage !== p.visibleStage || p.crop !== p.visibleCrop) refreshPlot(p, true);
    }
    // selector
    if (hoveredPlot >= 0 && plots[hoveredPlot]) {
      const p = plots[hoveredPlot];
      selector.visible = true;
      selector.position.set(p.x, 0.065, p.z);
      selectorMat.opacity = 0.72 + Math.sin(time * 4.2) * 0.18;
    } else {
      selector.visible = false;
    }
    // water shader time
    water.material.uniforms.uTime.value = time;
    // swimmer ripples
    {
      const swimming = !!(playerPos && playerPos.swimming);
      const spd = playerPos && Number.isFinite(playerPos.speed) ? playerPos.speed : 0;
      const drive = clamp(spd / 2.8, 0, 1);
      for (let i = 0; i < swimRipples.length; i++) {
        const ring = swimRipples[i];
        if (!swimming) { if (ring.visible) ring.visible = false; continue; }
        ring.visible = true;
        const phase = (time * (0.5 + drive * 0.55) + i / swimRipples.length) % 1;
        const rad = 0.38 + phase * (1.75 + drive * 0.85);
        ring.position.set(playerPos.x, POND_WATER_Y + 0.022 + i * 0.004, playerPos.z);
        ring.scale.set(rad, 1, rad);
        ring.material.opacity = Math.pow(1 - phase, 1.6) * (0.34 + drive * 0.4);
      }
    }
    // smoke
    if (playerPos) {
      for (const puff of smoke) {
        const u = puff.userData;
        u.age += dt;
        if (u.age > u.life) u.age -= u.life;
        const k = u.age / u.life;
        const y = cottage.smokeOrigin.y + k * 4.2;
        const x = cottage.smokeOrigin.x + k * 1.5 + Math.sin(k * 5 + u.phase) * 0.28 * k;
        const z = cottage.smokeOrigin.z - k * 0.8 + Math.cos(k * 4 + u.phase) * 0.22 * k;
        puff.position.set(x, y, z);
        const s = (0.35 + k * 1.7) * u.baseScale;
        puff.scale.setScalar(s);
        puff.material.opacity = Math.sin(Math.min(1, k * 6) * Math.PI * 0.5) * (1 - k) * 0.34 * (1 - smokeNight * 0.35);
        puff.material.color.setRGB(1 - smokeNight * 0.35, 1 - smokeNight * 0.32, 1 - smokeNight * 0.24);
        puff.rotation.y = k * 1.5 + u.phase;
      }
    }
    // cat tail
    if (catTail) catTail.rotation.z = Math.sin(time * 1.7) * 0.18 + Math.sin(time * 0.5) * 0.06;
    cat.position.y = cottage.catSpot.y + Math.sin(time * 1.5) * 0.004;
    // farm friends
    updateAnimals(dt, time);
    // butterflies
    const showButterflies = nightFactor < 0.5;
    for (const b of butterflies) {
      b.visible = showButterflies;
      if (!showButterflies) continue;
      const u = b.userData;
      const t = time * 0.42 + u.phase;
      const x = u.ax + Math.sin(t * 1.15) * 2.3 + Math.sin(t * 2.7) * 0.45;
      const z = u.az + Math.cos(t * 0.93 + 1.2) * 1.9 + Math.sin(t * 2.2) * 0.4;
      const y = 0.9 + Math.sin(t * 2.5 + u.i) * 0.32 + 0.15;
      b.position.set(x, y, z);
      b.rotation.y = Math.sin(t * 2.1) * 0.8;
      const flap = 0.25 + Math.sin(time * 18 + u.i * 1.7) * 0.9;
      u.wl.rotation.z = flap;
      u.wr.rotation.z = -flap;
    }
    // birds
    const showBirds = nightFactor < 0.6;
    for (const b of birds) {
      b.visible = showBirds;
      if (!showBirds) continue;
      const u = b.userData;
      const a = time * u.speed + u.phase;
      b.position.set(u.cx + Math.cos(a) * u.radius, u.height + Math.sin(a * 2.3) * 1.4, u.cz + Math.sin(a) * u.radius * 0.75);
      b.rotation.y = -a;
      const flap = Math.sin(time * 6.5 + u.phase * 2) * 0.45;
      u.wl.rotation.z = flap;
      u.wr.rotation.z = -flap;
    }
    // pollen drift
    if (pollen.points) {
      const attr = pollen.points.geometry.attributes.position;
      for (let i = 0; i < pollen.bases.length; i++) {
        const b = pollen.bases[i];
        attr.array[i * 3] = b[0] + Math.sin(time * 0.25 * b[4] + b[3]) * 0.9 + Math.sin(time * 0.7 + i) * 0.1;
        attr.array[i * 3 + 1] = b[1] + Math.sin(time * 0.5 * b[4] + b[3] * 2) * 0.45;
        attr.array[i * 3 + 2] = b[2] + Math.cos(time * 0.22 * b[4] + b[3]) * 0.9;
      }
      attr.needsUpdate = true;
    }
    // fireflies
    if (fireflies.points) {
      const attr = fireflies.points.geometry.attributes.position;
      for (let i = 0; i < fireflies.bases.length; i++) {
        const b = fireflies.bases[i];
        attr.array[i * 3] = b[0] + Math.sin(time * 0.35 * b[4] + b[3]) * 0.95;
        attr.array[i * 3 + 1] = b[1] + Math.sin(time * 0.62 * b[4] + b[3] * 1.7) * 0.42;
        attr.array[i * 3 + 2] = b[2] + Math.cos(time * 0.31 * b[4] + b[3] * 0.8) * 0.95;
      }
      attr.needsUpdate = true;
    }
    // particles
    let anyActive = false;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!p.active) {
        _m4.makeScale(0, 0, 0);
        pMesh.setMatrixAt(i, _m4);
        continue;
      }
      anyActive = true;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        _m4.makeScale(0, 0, 0);
        pMesh.setMatrixAt(i, _m4);
        continue;
      }
      p.vy -= p.gravity * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.04) { p.y = 0.04; p.vy *= -0.28; p.vx *= 0.55; p.vz *= 0.55; }
      const k = p.life / p.maxLife;
      const s = p.size * (0.35 + 0.65 * Math.sqrt(k)) * (10 / 7);
      _v3.set(p.x, p.y, p.z);
      _s3.setScalar(s);
      _m4.compose(_v3, _q0, _s3);
      pMesh.setMatrixAt(i, _m4);
    }
    pMesh.instanceMatrix.needsUpdate = true;
  }

  function findFocus(playerPos, preferStationId = null) {
    let best = null;
    if (insideInterior) {
      for (const spot of LAYOUT.INTERIOR.spots) {
        const d = Math.hypot(playerPos.x - spot.x, playerPos.z - spot.z);
        if (d <= spot.radius && (!best || d < best.score)) best = { type: 'interior', spot, dist: d, score: d };
      }
      return best;
    }
    for (const p of plots) {
      const d = Math.hypot(playerPos.x - p.x, playerPos.z - p.z);
      if (d <= 3.0) {
        const score = d;
        if (!best || score < best.score) best = { type: 'plot', plot: p, dist: d, score };
      }
    }
    for (const s of LAYOUT.STATIONS) {
      // While paddling in the pond, the bank-side refill/fishing prompt stays
      // out of the way until the player wades back to shore.
      if (s.id === 'pond' && pondInfo(playerPos.x, playerPos.z).inWater) continue;
      const d = Math.hypot(playerPos.x - s.x, playerPos.z - s.z);
      if (d <= s.radius) {
        // A preferred station (the pond while holding the rod) wins over
        // wandering ducks and other nearby distractions.
        const score = d - 0.35 - (preferStationId === s.id ? 10 : 0);
        if (!best || score < best.score) best = { type: 'station', station: s, dist: d, score };
      }
    }
    for (const a of animals) {
      const d = Math.hypot(playerPos.x - a.x, playerPos.z - a.z);
      // Pond ducks bob a little further out; give them a gentle bank-side reach.
      const reach = a.def.type === 'duck' ? 3.0 : 2.25;
      if (d <= reach) {
        const score = d - 0.5;
        if (!best || score < best.score) best = { type: 'animal', animal: a, dist: d, score };
      }
    }
    return best;
  }

  function setHoveredPlot(index) {
    hoveredPlot = index;
  }

  function setInterior(on) {
    insideInterior = !!on;
    interior.group.visible = insideInterior;
    if (!insideInterior && selector) selector.visible = false;
    interior.setRadio(interiorRadio);
    applyTime(hourState);
  }
  function setRadio(on) {
    interiorRadio = !!on;
    interior.setRadio(interiorRadio);
  }
  function groundHeight(x, z) {
    return insideInterior ? LAYOUT.INTERIOR.floorY : heightAt(x, z);
  }

  return {
    tex, mats, paths, plots, colliders, stations: LAYOUT.STATIONS, pond, pondInfo,
    waterY: POND_WATER_Y, pondDepthAt: pondBasinDepth,
    sun, hemi, sky, water, pitcher: null,
    heightAt: groundHeight, nearestPath, surfaceAt, resolve: resolveCircle, isFreeScatter,
    applyTime, update, refreshPlot, findFocus, setHoveredPlot, burst, selector,
    setInterior, setRadio, interior, setDoorOpen, updateDoor,
    setWeather, setThunderHandler(fn) { weatherState.onThunder = typeof fn === 'function' ? fn : null; },
    get weather() { return weatherState.cur; }, get weatherId() { return weatherState.id; },
    get inside() { return insideInterior; },
    get doorOpen() { return doorTarget > 0; },
    windmill, cottage, get nightFactor() { return nightFactor; }, get hourState() { return hourState; },
    get smoke() { return smoke; },
    animals, setAnimalReady, hopAnimal,
  };
}
