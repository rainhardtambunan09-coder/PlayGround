// ============================================================
// ReFarm — Crop & wild-plant meshes
// Low-poly, vertex-coloured geometry merged per growth stage so
// each field bed draws a whole patch of plants in a single call.
// ============================================================
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const RIPE_HEIGHT = { wheat: 1.5, carrot: 1.12, pumpkin: 1.08 };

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

const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();

function transform(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  _v.set(x, y, z);
  _s.set(sx, sy, sz);
  g.applyMatrix4(new THREE.Matrix4().compose(_v, _q, _s));
  return g;
}

function colorize(geo, hex) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(hex);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function merge(parts) {
  const clean = parts.filter(Boolean);
  const merged = mergeGeometries(clean, false);
  if (!merged) {
    console.warn('ReFarm: crop geometry merge failed');
    return clean[0];
  }
  clean.forEach((g) => g.dispose());
  return merged;
}

// A tapered, slightly curved leaf blade.
function blade(len, wid, color, x, y, z, ry = 0, rz = 0, bend = 0.06, rx = 0) {
  const g = new THREE.PlaneGeometry(wid, len, 1, 3);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const local = pos.getY(i) + len / 2; // 0 at base, len at tip
    const t = local / len;
    pos.setX(i, pos.getX(i) * (1 - 0.86 * t) + bend * t * t);
  }
  g.translate(0, len / 2, 0);
  transform(g, x, y, z, rx, ry, rz);
  return colorize(g, color);
}

function fm(parts) {
  return merge(parts.map(([geo, hex]) => colorize(geo, hex)));
}

// ------------------------------------------------------------
// Wheat
// ------------------------------------------------------------
function buildWheat() {
  const geos = [];

  // Stage 0 — fresh green shoots
  {
    const r = rng(101);
    const parts = [];
    const cols = ['#7ba94c', '#90bd5b', '#6d9d44', '#a2c96b'];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const x = -0.82 + col * 0.55 + (r() - 0.5) * 0.18;
        const z = -0.78 + row * 0.52 + (r() - 0.5) * 0.18;
        const h = 0.15 + r() * 0.11;
        const c = cols[Math.floor(r() * cols.length)];
        parts.push(blade(h, 0.07, c, x, 0, z, r() * 6.28, 0.45 + r() * 0.35, 0.03 + r() * 0.04));
        parts.push(blade(h * 0.85, 0.06, c, x, 0, z, r() * 6.28, -(0.4 + r() * 0.4), -(0.02 + r() * 0.04)));
        if (r() < 0.55) parts.push(blade(h * 0.65, 0.055, '#a8cd70', x + 0.05, 0, z - 0.03, r() * 6.28, 0.15, 0.03));
      }
    }
    geos.push(merge(parts));
  }

  // Stage 1 — tall green stalks
  {
    const r = rng(202);
    const parts = [];
    const stemCols = ['#7fa54a', '#8fb658', '#6f9942', '#9bc15f'];
    const leafCols = ['#8ab556', '#77a449', '#9dc565'];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const x = -0.84 + col * 0.42 + (r() - 0.5) * 0.14;
        const z = -0.78 + row * 0.52 + (r() - 0.5) * 0.14;
        const h = 0.52 + r() * 0.2;
        const lean = (r() - 0.5) * 0.22;
        parts.push(blade(h, 0.06, stemCols[Math.floor(r() * stemCols.length)], x, 0, z, r() * 6.28, lean, (r() - 0.5) * 0.08));
        parts.push(blade(0.34 + r() * 0.1, 0.07, leafCols[Math.floor(r() * leafCols.length)], x, h * 0.18, z, r() * 6.28, 0.55 + r() * 0.35, 0.08));
        parts.push(blade(0.3 + r() * 0.1, 0.065, leafCols[Math.floor(r() * leafCols.length)], x, h * 0.34, z, r() * 6.28, -(0.55 + r() * 0.35), -0.08));
      }
    }
    geos.push(merge(parts));
  }

  // Stage 2 — golden, heavy-headed wheat
  {
    const r = rng(303);
    const parts = [];
    const stemCols = ['#c9a04b', '#d4b05a', '#bd9442'];
    const headCols = ['#edbf58', '#f4cd6d', '#e7b34b', '#f0c45f'];
    const leafCols = ['#d8b762', '#c9a34e', '#e3c06b'];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const x = -0.85 + col * 0.425 + (r() - 0.5) * 0.15;
        const z = -0.8 + row * 0.53 + (r() - 0.5) * 0.15;
        const h = 0.74 + r() * 0.16;
        const lean = (r() - 0.5) * 0.28;
        const ry = r() * 6.28;
        parts.push(blade(h, 0.06, stemCols[Math.floor(r() * stemCols.length)], x, 0, z, ry, lean, (r() - 0.5) * 0.08));
        // leaf blades
        parts.push(blade(0.32 + r() * 0.1, 0.07, leafCols[Math.floor(r() * leafCols.length)], x, h * 0.26, z, r() * 6.28, 0.5 + r() * 0.4, 0.09));
        parts.push(blade(0.28 + r() * 0.08, 0.065, leafCols[Math.floor(r() * leafCols.length)], x, h * 0.46, z, r() * 6.28, -(0.5 + r() * 0.4), -0.08));
        // heavy grain head at the tip (slight offset with the lean)
        const hx = x + Math.sin(lean) * h * 0.86;
        const hy = h * 0.97;
        const head = new THREE.SphereGeometry(1, 6, 5);
        head.scale(0.082, 0.215, 0.082);
        transform(head, hx, hy, z, 0, ry, lean * 1.35);
        parts.push(colorize(head, headCols[Math.floor(r() * headCols.length)]));
        // a couple of plump grains lower on the head for a fuller ear
        for (let k = 0; k < 2; k++) {
          const gr = new THREE.SphereGeometry(1, 5, 4);
          gr.scale(0.055, 0.11, 0.055);
          transform(gr, hx + Math.cos(ry + k * 1.5) * 0.055, hy - 0.11 - k * 0.08, z + Math.sin(ry + k * 1.5) * 0.055, 0, ry, lean * 1.35 + (k ? 0.25 : -0.25));
          parts.push(colorize(gr, headCols[Math.floor(r() * headCols.length)]));
        }
      }
    }
    geos.push(merge(parts));
  }
  return geos;
}

// ------------------------------------------------------------
// Carrots
// ------------------------------------------------------------
function buildCarrot() {
  const geos = [];
  const rows = 4, cols = 3;
  const cellPos = (r, i, j) => [-0.68 + j * 0.68 + (r() - 0.5) * 0.2, -0.68 + i * 0.46 + (r() - 0.5) * 0.16];

  // Stage 0 — feathery seedlings
  {
    const r = rng(404);
    const parts = [];
    const colsC = ['#73a047', '#88b558', '#63903e', '#9bc466'];
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const [x, z] = cellPos(r, i, j);
        const n = 3;
        for (let k = 0; k < n; k++) {
          const h = 0.16 + r() * 0.12;
          parts.push(blade(h, 0.06, colsC[Math.floor(r() * colsC.length)], x + (r() - 0.5) * 0.08, 0, z + (r() - 0.5) * 0.08, (k / n) * 6.28 + r(), 0.35 + r() * 0.4, 0.04 + r() * 0.03));
        }
      }
    }
    geos.push(merge(parts));
  }

  // Stage 1 — leafy tops + first orange shoulders
  {
    const r = rng(505);
    const parts = [];
    const colsC = ['#5f9845', '#75aa52', '#8dbb61', '#538a3b'];
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const [x, z] = cellPos(r, i, j);
        // root shoulder
        const root = new THREE.SphereGeometry(1, 7, 5);
        root.scale(0.115, 0.085, 0.115);
        transform(root, x, 0.09, z, 0, r() * 6.28, 0);
        parts.push(colorize(root, r() < 0.5 ? '#eb8a3b' : '#f09440'));
        for (let k = 0; k < 4; k++) {
          const h = 0.28 + r() * 0.14;
          parts.push(blade(h, 0.095, colsC[Math.floor(r() * colsC.length)], x, 0.04, z, (k / 4) * 6.28 + r() * 0.5, 0.4 + r() * 0.4, 0.07));
        }
      }
    }
    geos.push(merge(parts));
  }

  // Stage 2 — lush fronds and plump orange crowns
  {
    const r = rng(606);
    const parts = [];
    const colsC = ['#4f8a3c', '#639c47', '#79ae54', '#8bc063', '#477e36'];
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const [x, z] = cellPos(r, i, j);
        const root = new THREE.SphereGeometry(1, 8, 6);
        root.scale(0.155, 0.12, 0.155);
        transform(root, x, 0.12, z, (r() - 0.5) * 0.25, r() * 6.28, (r() - 0.5) * 0.25);
        parts.push(colorize(root, r() < 0.45 ? '#ee8a38' : r() < 0.8 ? '#f39845' : '#e67e31'));
        // a little soil ring around each crown
        const ring = new THREE.CylinderGeometry(0.17, 0.2, 0.035, 8);
        transform(ring, x, 0.04, z);
        parts.push(colorize(ring, '#5a3f2b'));
        for (let k = 0; k < 6; k++) {
          const h = 0.38 + r() * 0.2;
          parts.push(blade(h, 0.105, colsC[Math.floor(r() * colsC.length)], x + (r() - 0.5) * 0.06, 0.07, z + (r() - 0.5) * 0.06, (k / 6) * 6.28 + r() * 0.5, 0.38 + r() * 0.42, 0.07 + r() * 0.04));
        }
      }
    }
    geos.push(merge(parts));
  }
  return geos;
}

// ------------------------------------------------------------
// Pumpkins
// ------------------------------------------------------------
function buildPumpkin() {
  const geos = [];
  const spots = [[-0.55, 0.45], [0.5, 0.38], [0.05, -0.5], [-0.58, -0.45], [0.62, -0.35]];

  const leaf = (parts, x, z, rad, color, y = 0.07) => {
    const g = new THREE.SphereGeometry(1, 7, 4);
    g.scale(rad, 0.032, rad * 0.82);
    transform(g, x, y, z, 0, 0, 0);
    parts.push(colorize(g, color));
  };

  // Stage 0 — leafy mounds & sprouts
  {
    const r = rng(707);
    const parts = [];
    const colsL = ['#5b8d45', '#6b9b4f', '#7eaa5c'];
    for (const [sx, sz] of spots) {
      leaf(parts, sx + 0.1, sz, 0.25 + r() * 0.08, colsL[Math.floor(r() * colsL.length)]);
      leaf(parts, sx - 0.16, sz + 0.08, 0.2 + r() * 0.06, colsL[Math.floor(r() * colsL.length)], 0.085);
      for (let k = 0; k < 2; k++) {
        parts.push(blade(0.12 + r() * 0.08, 0.075, '#96bf63', sx + (r() - 0.5) * 0.2, 0.05, sz + (r() - 0.5) * 0.2, r() * 6.28, (r() - 0.5) * 0.7, 0.04));
      }
    }
    geos.push(merge(parts));
  }

  // Stage 1 — sprawling vines, broad leaves & golden blossoms
  {
    const r = rng(808);
    const parts = [];
    const colsL = ['#568942', '#67984d', '#7aa75a', '#4d7e3b'];
    // low vine arcs
    for (let i = 0; i < 4; i++) {
      const arc = new THREE.TorusGeometry(0.42 + r() * 0.28, 0.028, 5, 10, Math.PI * (0.65 + r() * 0.35));
      transform(arc, -0.55 + i * 0.38, 0.085, (i % 2 ? 0.2 : -0.18), Math.PI / 2, r() * 3 + i, 0);
      parts.push(colorize(arc, '#5d8f45'));
    }
    for (const [sx, sz] of spots) {
      leaf(parts, sx, sz, 0.34 + r() * 0.08, colsL[Math.floor(r() * colsL.length)], 0.09);
      leaf(parts, sx + 0.25 * (r() - 0.3), sz - 0.22, 0.27 + r() * 0.07, colsL[Math.floor(r() * colsL.length)], 0.11);
      if (r() < 0.72) {
        const fl = new THREE.SphereGeometry(1, 6, 4);
        fl.scale(0.095, 0.07, 0.095);
        transform(fl, sx - 0.15 + r() * 0.3, 0.2, sz + (r() - 0.5) * 0.25);
        parts.push(colorize(fl, r() < 0.5 ? '#f4cc4f' : '#f7d66d'));
        parts.push(blade(0.16, 0.05, '#7ba257', sx - 0.15, 0.04, sz + 0.1, r() * 3, 0.1, 0.02));
      }
    }
    geos.push(merge(parts));
  }

  // Stage 2 — plump ripe pumpkins nestled in leaves
  {
    const r = rng(909);
    const parts = [];
    const colsL = ['#4f833d', '#629349', '#76a356', '#467638'];
    // big leaves around the edges
    const leafSpots = [[-0.72, 0.05], [0.72, 0.02], [0.0, 0.78], [-0.38, -0.7], [0.42, -0.72], [-0.68, 0.72], [0.7, 0.68]];
    for (const [lx, lz] of leafSpots) {
      leaf(parts, lx + (r() - 0.5) * 0.1, lz + (r() - 0.5) * 0.1, 0.3 + r() * 0.1, colsL[Math.floor(r() * colsL.length)], 0.1 + r() * 0.09);
    }
    const pumpkins = [
      [-0.42, 0.22, 0.36, '#eb8838'],
      [0.4, 0.26, 0.33, '#f09242'],
      [-0.02, -0.42, 0.4, '#e98034'],
      [0.58, -0.4, 0.24, '#f39a47'],
    ];
    for (const [px, pz, base, hex] of pumpkins) {
      const lobes = 6;
      for (let k = 0; k < lobes; k++) {
        const a = (k / lobes) * Math.PI * 2;
        const lobe = new THREE.SphereGeometry(1, 7, 6);
        lobe.scale(base * 0.5, base * 0.76, base * 0.34);
        const lx = px + Math.cos(a) * base * 0.42;
        const lz = pz + Math.sin(a) * base * 0.42;
        transform(lobe, lx, base * 0.62, lz, 0, -a - Math.PI / 2, 0);
        parts.push(colorize(lobe, hex));
      }
      const core = new THREE.SphereGeometry(1, 8, 6);
      core.scale(base * 0.62, base * 0.8, base * 0.62);
      transform(core, px, base * 0.63, pz);
      parts.push(colorize(core, hex));
      // stem
      const stem = new THREE.CylinderGeometry(base * 0.11, base * 0.16, base * 0.42, 6);
      transform(stem, px, base * 1.38, pz, 0.22, 0, 0.16);
      parts.push(colorize(stem, '#5e7b3f'));
      // a curly tendril
      const tendril = new THREE.TorusGeometry(base * 0.24, 0.022, 4, 8, Math.PI * 1.3);
      transform(tendril, px + base * 0.5, base * 0.95, pz + base * 0.2, 0.5, r() * 3, 0.4);
      parts.push(colorize(tendril, '#6f984e'));
    }
    // one cheerful blossom
    const blossom = new THREE.SphereGeometry(1, 6, 4);
    blossom.scale(0.1, 0.075, 0.1);
    transform(blossom, 0.08, 0.27, 0.58);
    parts.push(colorize(blossom, '#f6ce52'));
    geos.push(merge(parts));
  }
  return geos;
}

// ------------------------------------------------------------
// Wild bed vegetation (shown on un-tilled plots)
// ------------------------------------------------------------
export function buildWildGeometry(seed = 1) {
  const r = rng(seed * 977 + 13);
  const parts = [];
  const cols = ['#6e9c4a', '#81ac57', '#5e8c41', '#93bb66', '#78a550'];
  for (let i = 0; i < 14; i++) {
    const a = r() * Math.PI * 2;
    const rad = Math.sqrt(r()) * 0.86;
    const x = Math.cos(a) * rad;
    const z = Math.sin(a) * rad;
    const h = 0.18 + r() * 0.22;
    const c = cols[Math.floor(r() * cols.length)];
    parts.push(blade(h, 0.075, c, x, 0, z, r() * 6.28, 0.3 + r() * 0.5, 0.04, 0));
    parts.push(blade(h * 0.8, 0.07, c, x, 0, z, r() * 6.28, -(0.3 + r() * 0.5), -0.04, 0));
  }
  // a few tiny wildflowers
  const flowerCols = ['#f7efdc', '#f6d45c', '#f2b1c2'];
  for (let i = 0; i < 4; i++) {
    const a = r() * 6.28, rad = 0.25 + r() * 0.55;
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    parts.push(blade(0.26, 0.03, '#6c9847', x, 0, z, 0, (r() - 0.5) * 0.3, 0.02, 0));
    const head = new THREE.SphereGeometry(1, 5, 4);
    head.scale(0.065, 0.05, 0.065);
    transform(head, x, 0.27, z);
    parts.push(colorize(head, flowerCols[Math.floor(r() * flowerCols.length)]));
  }
  return merge(parts);
}

export function buildCropGeometries() {
  const wheat = buildWheat();
  const carrot = buildCarrot();
  const pumpkin = buildPumpkin();
  // dispose build-time temporaries where possible
  return { wheat, carrot, pumpkin };
}
