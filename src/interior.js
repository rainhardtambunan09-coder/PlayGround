// ============================================================
// ReFarm — Rosewood Cottage interior
// A complete, hand-built room placed far from the farm meadow.
// Static pieces merge into a handful of material batches; flames,
// steam, lights and the radio dial stay dynamic.
// ============================================================
import * as THREE from 'three';
import {
  StaticBatch, addGeo, addBox, addCyl, addSphere, addIco, addCone,
} from './structures.js';

const TAU = Math.PI * 2;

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

export function buildCottageInterior(mats, tex, L) {
  const cx = L.x, cz = L.z, fy = L.floorY;
  const group = new THREE.Group();
  group.name = 'rosewood-interior';
  group.visible = false;

  const batch = new StaticBatch();
  const m = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0, ...opts });
  const floorWood = new THREE.MeshStandardMaterial({ map: tex.wood, color: 0xd8ae7c, roughness: 0.8 });
  const floorWoodDark = new THREE.MeshStandardMaterial({ map: tex.wood, color: 0xa77b52, roughness: 0.86 });
  const rugRose = m(0xb65a43);
  const rugCream = m(0xf0dfc0);
  const rugSage = m(0x7d9b72);
  const rugBlue = m(0x5f8189);
  const quiltCream = m(0xf4e6ca);
  const quiltSage = m(0x8da978);
  const quiltRose = m(0xd18c76);
  const quiltGold = m(0xe4b45c);
  const pillowMat = m(0xfbf2df);
  const curtainMat = m(0xcc8a62);
  const curtainCream = m(0xf4e4c8);
  const enamelTeal = m(0x4f8087, { roughness: 0.55, metalness: 0.15 });
  const enamelCream = m(0xf2e7d2, { roughness: 0.55 });
  const copper = m(0xc98855, { roughness: 0.35, metalness: 0.55 });
  const ceramic = m(0xf3e8d3, { roughness: 0.45 });
  const ceramicSage = m(0x8ba888, { roughness: 0.5 });
  const ceramicBlue = m(0x648a94, { roughness: 0.5 });
  const paper = m(0xf2e4c8, { roughness: 0.9 });
  const inkDark = m(0x3c3229, { roughness: 0.85 });
  const fabricSage = m(0x768f6e, { roughness: 0.96 });
  const fabricRose = m(0xc57d69, { roughness: 0.96 });
  const fabricCream = m(0xf1e3c8, { roughness: 0.96 });
  const bookCols = [m(0xa9533d), m(0x496e73), m(0xddb15c), m(0x63805a), m(0x865b4b), m(0x8a7aa8)].map((x) => x);
  const fruitRed = m(0xc95842, { roughness: 0.6 });
  const fruitGreen = m(0x82a558, { roughness: 0.7 });

  // Local-space helpers -------------------------------------------------
  const B = (mat, w, h, d, lx, y, lz, opts = {}) => addBox(batch, mat, w, h, d, cx + lx, y, cz + lz, opts);
  const C = (mat, top, bot, h, lx, y, lz, opts = {}) => addCyl(batch, mat, top, bot, h, cx + lx, y, cz + lz, opts);
  const S = (mat, r, lx, y, lz, opts = {}) => addSphere(batch, mat, r, cx + lx, y, cz + lz, opts);
  const I = (mat, r, lx, y, lz, opts = {}) => addIco(batch, mat, r, cx + lx, y, cz + lz, opts);
  const K = (mat, r, h, lx, y, lz, opts = {}) => addCone(batch, mat, r, h, cx + lx, y, cz + lz, opts);
  const E = (mat, geom, lx, y, lz, opts = {}) => addGeo(batch, mat, geom, cx + lx, y, cz + lz, opts);

  // ------------------------------------------------------------
  // Shell: floor, walls, ceiling, beams
  // ------------------------------------------------------------
  const H = fy + 2.95;           // underside of ceiling
  const roomW = 9.46, roomD = 7.44;
  B(floorWood, roomW, 0.18, roomD, 0, fy - 0.09, 0, { uv: [9, 7] });
  // floor planks seams
  for (let i = -4; i <= 4; i++) {
    B(floorWoodDark, 0.028, 0.012, roomD - 0.2, i * 0.92, fy + 0.004, 0);
  }
  B(mats.plaster, 0.24, 3.12, roomD + 0.2, -4.7, fy + 1.5, 0, { uv: [1, 3.4] });
  B(mats.plaster, 0.24, 3.12, roomD + 0.2, 4.7, fy + 1.5, 0, { uv: [1, 3.4] });
  B(mats.plaster, roomW + 0.24, 3.12, 0.24, 0, fy + 1.5, -3.66, { uv: [7, 3.4] });
  B(mats.plaster, roomW + 0.24, 3.12, 0.24, 0, fy + 1.5, 3.66, { uv: [7, 3.4] });
  B(mats.woodDark, roomW + 0.2, 0.18, roomD + 0.2, 0, H + 0.09, 0, { uv: [8, 7] });
  // ceiling boards (warm cream across the dark beams)
  B(mats.woodCream, roomW - 0.3, 0.035, roomD - 0.3, 0, H - 0.012, 0, { uv: [8, 7] });
  // crown moulding
  B(mats.woodCream, roomW - 0.2, 0.12, 0.12, 0, H - 0.06, -3.48, { uv: [8, 0.2] });
  B(mats.woodCream, roomW - 0.2, 0.12, 0.12, 0, H - 0.06, 3.48, { uv: [8, 0.2] });
  B(mats.woodCream, 0.12, 0.12, roomD - 0.3, -4.54, H - 0.06, 0, { uv: [0.2, 7] });
  B(mats.woodCream, 0.12, 0.12, roomD - 0.3, 4.54, H - 0.06, 0, { uv: [0.2, 7] });
  // exposed beams
  for (const lz of [-3.3, -1.2, 0.9, 3.0]) {
    B(mats.woodDark, roomW - 0.1, 0.16, 0.2, 0, H - 0.09, lz, { uv: [8, 0.25] });
  }
  B(mats.woodDark, 0.2, 0.14, roomD - 0.2, 0.1, H - 0.07, 0, { uv: [0.25, 7] });
  // lower wainscot panels on plaster walls
  B(mats.woodCream, 8.9, 0.78, 0.06, 0, fy + 0.41, -3.51, { uv: [8, 0.8] });
  B(mats.woodCream, 0.06, 0.78, 7.0, -4.56, fy + 0.41, 0, { uv: [0.8, 7] });
  B(mats.woodCream, 0.06, 0.78, 7.0, 4.56, fy + 0.41, 0, { uv: [0.8, 7] });
  B(mats.woodCream, 8.9, 0.78, 0.06, 0, fy + 0.41, 3.51, { uv: [8, 0.8] });
  B(mats.woodDark, 8.94, 0.08, 0.11, 0, fy + 0.83, -3.49, { uv: [8, 0.2] });
  B(mats.woodDark, 0.11, 0.08, 7.04, -4.54, fy + 0.83, 0, { uv: [0.2, 7] });
  B(mats.woodDark, 0.11, 0.08, 7.04, 4.54, fy + 0.83, 0, { uv: [0.2, 7] });
  B(mats.woodDark, 8.94, 0.08, 0.11, 0, fy + 0.83, 3.49, { uv: [8, 0.2] });
  // skirting boards
  B(mats.woodDark, 8.9, 0.16, 0.09, 0, fy + 0.08, -3.49, { uv: [8, 0.2] });
  B(mats.woodDark, 0.09, 0.16, 7.0, -4.53, fy + 0.08, 0, { uv: [0.2, 7] });
  B(mats.woodDark, 0.09, 0.16, 7.0, 4.53, fy + 0.08, 0, { uv: [0.2, 7] });
  B(mats.woodDark, 3.5, 0.16, 0.09, -2.65, fy + 0.08, 3.49, { uv: [4, 0.2] });
  B(mats.woodDark, 3.5, 0.16, 0.09, 2.65, fy + 0.08, 3.49, { uv: [4, 0.2] });

  // ------------------------------------------------------------
  // Windows (emissive sky panes + curtains)
  // ------------------------------------------------------------
  const windowMat = new THREE.MeshBasicMaterial({ color: 0xcfe8f4 });
  function backWindow(lx, lz, w, h, cy) {
    // frame
    B(mats.woodCream, w + 0.26, 0.12, 0.16, lx, cy + h / 2 + 0.06, lz + 0.06);
    B(mats.woodCream, w + 0.26, 0.12, 0.16, lx, cy - h / 2 - 0.06, lz + 0.06);
    B(mats.woodCream, 0.12, h, 0.16, lx - w / 2 - 0.06, cy, lz + 0.06);
    B(mats.woodCream, 0.12, h, 0.16, lx + w / 2 + 0.06, cy, lz + 0.06);
    B(mats.woodCream, 0.055, h, 0.09, lx, cy, lz + 0.1);
    B(mats.woodCream, w, 0.055, 0.09, lx, cy, lz + 0.1);
    B(mats.woodCream, w + 0.34, 0.08, 0.26, lx, cy - h / 2 - 0.17, lz + 0.15);
    // sky pane
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), windowMat);
    pane.position.set(cx + lx, cy, cz + lz + 0.02);
    group.add(pane);
    // curtains and rod
    C(mats.metalDark, 0.025, 0.025, w + 0.85, lx, cy + h / 2 + 0.28, lz + 0.24, { rz: Math.PI / 2, seg: 6 });
    for (const s of [-1, 1]) {
      const cxp = lx + s * (w / 2 + 0.26);
      B(curtainMat, 0.3, h + 0.56, 0.07, cxp, cy + 0.02, lz + 0.2, { uv: [0.3, 2] });
      B(curtainMat, 0.36, 0.13, 0.1, cxp, cy - h / 2 + 0.16, lz + 0.22, { uv: [0.4, 0.2] });
      for (let k = 0; k < 3; k++) B(mats.woodDark, 0.018, h + 0.42, 0.075, cxp - 0.1 + k * 0.1, cy + 0.04, lz + 0.205);
    }
  }
  backWindow(0.35, -3.53, 1.55, 1.05, fy + 1.98);
  // small potted herbs on the windowsill
  for (const [lx, scale, mat] of [[-0.08, 0.86, ceramicSage], [0.55, 0.72, ceramicBlue]]) {
    C(mat, 0.1 * scale, 0.075 * scale, 0.16 * scale, lx, fy + 1.31, -3.36, { seg: 8 });
    for (let k = 0; k < 4; k++) I(mats.foliageC, 0.085 * scale, lx + Math.cos(k * 1.57) * 0.055, fy + 1.44 + (k % 2) * 0.03, -3.36 + Math.sin(k * 1.57) * 0.055, { detail: 0 });
  }

  // side window over the kitchen sink (faces -x)
  {
    const cy = fy + 2.02, lz = -0.65, lx = 4.53, w = 0.95, h = 0.9;
    B(mats.woodCream, 0.14, 0.11, w + 0.24, lx - 0.05, cy + h / 2 + 0.055, lz);
    B(mats.woodCream, 0.14, 0.11, w + 0.24, lx - 0.05, cy - h / 2 - 0.055, lz);
    B(mats.woodCream, 0.14, h, 0.11, lx - 0.05, cy, lz - w / 2 - 0.055);
    B(mats.woodCream, 0.14, h, 0.11, lx - 0.05, cy, lz + w / 2 + 0.055);
    B(mats.woodCream, 0.09, h, 0.05, lx - 0.09, cy, lz);
    B(mats.woodCream, 0.09, 0.05, w, lx - 0.09, cy, lz);
    B(mats.woodCream, 0.24, 0.08, w + 0.3, lx - 0.12, cy - h / 2 - 0.16, lz);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), windowMat);
    pane.position.set(cx + lx - 0.02, cy, cz + lz);
    pane.rotation.y = -Math.PI / 2;
    group.add(pane);
    C(mats.metalDark, 0.023, 0.023, w + 0.8, lx - 0.2, cy + h / 2 + 0.25, lz, { rx: Math.PI / 2, seg: 6 });
    for (const s of [-1, 1]) {
      B(curtainMat, 0.06, h + 0.46, 0.27, lx - 0.18, cy + 0.01, lz + s * (w / 2 + 0.24), { uv: [0.3, 2] });
      B(curtainMat, 0.08, 0.12, 0.33, lx - 0.19, cy - h / 2 + 0.14, lz + s * (w / 2 + 0.24));
    }
  }

  // ------------------------------------------------------------
  // Front door (inside face), coat pegs and welcome mat
  // ------------------------------------------------------------
  {
    const dz = 3.5, dx = 0, dw = 1.02, dh = 2.12, dy = fy + dh / 2;
    B(mats.woodCream, 0.16, dh + 0.2, 0.18, dx - dw / 2 - 0.07, dy + 0.02, dz - 0.02, { uv: [0.2, 2] });
    B(mats.woodCream, 0.16, dh + 0.2, 0.18, dx + dw / 2 + 0.07, dy + 0.02, dz - 0.02, { uv: [0.2, 2] });
    B(mats.woodCream, dw + 0.36, 0.18, 0.2, dx, dy + dh / 2 + 0.08, dz - 0.02, { uv: [1.2, 0.2] });
    B(mats.matDoor, dw, dh, 0.12, dx, dy, dz - 0.01, { uv: [0.9, 2] });
    // recessed panels & trim
    for (const px of [-0.22, 0.22]) {
      for (const [py, ph] of [[fy + 0.58, 0.72], [fy + 1.52, 0.92]]) {
        B(mats.matDoorDark, 0.3, ph, 0.035, dx + px, py, dz - 0.075, { uv: [0.35, 1] });
        B(mats.matDoor, 0.24, ph - 0.08, 0.04, dx + px, py, dz - 0.085, { uv: [0.3, 0.9] });
      }
    }
    S(mats.brass, 0.055, dx + 0.37, fy + 1.06, dz - 0.13, { ws: 8, hs: 6 });
    B(mats.brass, 0.04, 0.16, 0.04, dx + 0.37, fy + 0.98, dz - 0.13);
    B(mats.brass, 0.52, 0.07, 0.02, dx, fy + 1.98, dz - 0.085);
    B(mats.brass, 0.22, 0.15, 0.02, dx, fy + 1.98, dz - 0.086);
    // little shelf with boots & umbrella stand beside door
    B(mats.wood, 1.3, 0.05, 0.42, -1.15, fy + 0.025, 3.12, { uv: [1.2, 0.4] });
    // coat pegs on the front wall right of door
    B(mats.woodDark, 1.2, 0.13, 0.07, 1.62, fy + 1.62, 3.51, { uv: [1, 0.2] });
    for (let k = 0; k < 3; k++) {
      C(mats.wood, 0.035, 0.045, 0.12, 1.25 + k * 0.34, fy + 1.56, 3.44, { rx: Math.PI / 2, seg: 6 });
    }
    // straw hat on a peg
    C(mats.straw, 0.26, 0.3, 0.045, 1.59, fy + 1.5, 3.42, { rx: Math.PI / 2, seg: 12 });
    C(mats.straw, 0.14, 0.17, 0.15, 1.59, fy + 1.5, 3.35, { rx: Math.PI / 2, seg: 10 });
    // rose scarf
    B(fabricRose, 0.16, 0.72, 0.06, 1.25, fy + 1.15, 3.42, { rz: 0.04, uv: [0.2, 0.8] });
    B(curtainCream, 0.17, 0.09, 0.07, 1.25, fy + 0.87, 3.42);
    // welcome mat
    B(mats.strawDark, 1.15, 0.018, 0.55, 0, fy + 0.012, 3.06, { uv: [1.1, 0.5] });
    B(mats.straw, 1.02, 0.02, 0.43, 0, fy + 0.017, 3.06, { uv: [1, 0.4] });
  }

  // ------------------------------------------------------------
  // Fireplace on the left wall
  // ------------------------------------------------------------
  const fireGroup = new THREE.Group();
  {
    const fz = 0.5;
    B(mats.stone, 0.52, 2.6, 2.3, -4.44, fy + 1.38, fz, { uv: [0.8, 3.4] });
    B(mats.stone, 0.74, 0.16, 2.42, -4.32, fy + 0.08, fz, { uv: [1, 0.4] });
    B(mats.brick, 0.56, 0.14, 2.38, -4.3, fy + 0.17, fz, { uv: [1, 0.3] });
    // firebox opening
    B(mats.ink, 0.06, 1.08, 1.3, -4.165, fy + 0.73, fz);
    B(mats.stone, 0.56, 1.08, 0.42, -4.27, fy + 0.73, fz - 0.84, { uv: [0.9, 1.2] });
    B(mats.stone, 0.56, 1.08, 0.42, -4.27, fy + 0.73, fz + 0.84, { uv: [0.9, 1.2] });
    B(mats.woodDark, 0.64, 0.2, 2.5, -4.25, fy + 1.4, fz, { uv: [0.6, 1.6] });
    B(mats.woodCream, 0.76, 0.12, 2.68, -4.2, fy + 1.56, fz, { uv: [0.8, 2.4] });
    B(mats.stone, 0.46, 1.3, 2.14, -4.42, fy + 2.26, fz, { uv: [0.8, 2] });
    // hearth grate & logs
    for (const s of [-1, 1]) B(mats.metalDark, 0.5, 0.06, 0.06, -4.02, fy + 0.26, fz + s * 0.34);
    C(mats.woodDark, 0.08, 0.09, 0.74, -4.04, fy + 0.3, fz - 0.05, { rx: Math.PI / 2, seg: 7 });
    C(mats.woodDark, 0.075, 0.09, 0.68, -4.0, fy + 0.38, fz + 0.06, { rx: Math.PI / 2, rz: 0.25, seg: 7 });
    C(mats.woodDark, 0.07, 0.085, 0.6, -4.08, fy + 0.31, fz + 0.16, { rx: Math.PI / 2, rz: -0.35, seg: 7 });
    // mantel decor: candles, vase, framed picture
    for (const [lz, h, s] of [[fz - 0.85, 0.24, 1], [fz - 0.66, 0.17, 0.85]]) {
      C(ceramic, 0.045 * s, 0.055 * s, h, -4.18, fy + 1.62 + h / 2, lz, { seg: 8 });
      I(new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false }), 0.035, -4.18, fy + 1.65 + h, lz, { detail: 0 });
    }
    // framed little landscape
    B(mats.woodDark, 0.07, 0.62, 0.86, -4.175, fy + 2.18, fz, { uv: [0.1, 0.7] });
    B(paper, 0.035, 0.5, 0.72, -4.13, fy + 2.18, fz);
    B(ceramicBlue, 0.02, 0.18, 0.72, -4.105, fy + 2.08, fz);
    B(mats.foliageC, 0.02, 0.16, 0.3, -4.095, fy + 2.26, fz - 0.16, { rz: 0.5 });
    B(mats.blossomPink, 0.022, 0.07, 0.07, -4.085, fy + 2.32, fz + 0.18, { rz: 0.6 });
    // small ceramic jug & dried flowers
    S(ceramicSage, 0.13, -4.15, fy + 1.76, fz + 0.92, { sy: 1.2 });
    for (let k = 0; k < 4; k++) {
      C(mats.cattail, 0.014, 0.018, 0.42, -4.13, fy + 2.02, fz + 0.86 + k * 0.045, { rz: (k - 1.5) * 0.1, seg: 5 });
      I(mats.blossomYellow, 0.055, -4.08 + (k % 2) * 0.04, fy + 2.2 + k * 0.025, fz + 0.84 + k * 0.06, { detail: 0 });
    }
    // fire glow bricks (emissive face)
    B(mats.terracotta, 0.03, 0.3, 0.6, -4.13, fy + 0.5, fz);

    // animated flames
    const flameOuter = new THREE.MeshBasicMaterial({ color: 0xff813d, transparent: true, opacity: 0.92, toneMapped: false });
    const flameInner = new THREE.MeshBasicMaterial({ color: 0xffdf86, transparent: true, opacity: 0.96, toneMapped: false });
    const flameSpecs = [[0, 0.3, 0, 0.17, 0.62, flameOuter], [-0.01, 0.25, -0.15, 0.13, 0.46, flameOuter], [-0.01, 0.25, 0.14, 0.12, 0.5, flameOuter], [0.02, 0.22, 0, 0.1, 0.4, flameInner], [0.02, 0.2, 0.1, 0.075, 0.32, flameInner]];
    const flames = [];
    for (const [fx, fh, fz2, fr, fhh, fmat] of flameSpecs) {
      const mesh = new THREE.Mesh(new THREE.ConeGeometry(fr, fhh, 6), fmat);
      mesh.position.set(fx, fh, fz2);
      mesh.userData = { baseX: fx, baseZ: fz2, baseH: fhh, baseR: fr, phase: Math.random() * TAU };
      fireGroup.add(mesh);
      flames.push(mesh);
    }
    fireGroup.position.set(cx - 4.03, fy + 0.17, cz + fz);
    group.add(fireGroup);
    var flamesRef = flames;
  }
  const fireLight = new THREE.PointLight(0xff9a4e, 22, 8.5, 1.8);
  fireLight.position.set(cx - 3.5, fy + 0.95, cz + 0.5);
  group.add(fireLight);

  // ------------------------------------------------------------
  // Bed corner (back left): patchwork bed, nightstand, slippers
  // ------------------------------------------------------------
  {
    const bx = -3.0, bz = -2.2;
    // frame & legs
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(mats.woodDark, 0.13, 0.3, 0.13, bx + sx * 0.72, fy + 0.15, bz + sz * 1.0, { uv: [0.2, 0.3] });
    B(mats.wood, 1.72, 0.24, 2.24, bx, fy + 0.3, bz, { uv: [1.8, 2.2] });
    B(mats.woodDark, 1.8, 1.05, 0.12, bx, fy + 0.7, bz - 1.12, { uv: [1.8, 1] });
    B(mats.wood, 1.74, 0.2, 0.1, bx, fy + 1.2, bz - 1.12, { uv: [1.8, 0.2] });
    B(mats.woodDark, 1.8, 0.56, 0.11, bx, fy + 0.44, bz + 1.1, { uv: [1.8, 0.6] });
    B(mats.wood, 1.74, 0.1, 0.15, bx, fy + 0.73, bz + 1.1, { uv: [1.8, 0.15] });
    // mattress & linen
    B(pillowMat, 1.55, 0.26, 2.08, bx, fy + 0.55, bz, { uv: [1.6, 2] });
    // patchwork quilt
    const qz = bz + 0.36, qy = fy + 0.7;
    B(quiltSage, 1.58, 0.09, 1.36, bx, qy, qz, { uv: [1.6, 1.4] });
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const mat = [quiltRose, quiltCream, quiltGold, quiltSage][(r * 3 + c * 2 + (r === 1 ? 1 : 0)) % 4];
        B(mat, 0.35, 0.025, 0.39, bx - 0.58 + c * 0.387, qy + 0.052, qz - 0.44 + r * 0.44);
      }
    }
    // folded throw at the foot
    B(quiltRose, 1.62, 0.09, 0.3, bx, fy + 0.77, bz + 0.86, { uv: [1.6, 0.35] });
    B(quiltCream, 1.63, 0.04, 0.08, bx, fy + 0.81, bz + 0.78);
    // pillows
    S(pillowMat, 0.48, bx - 0.36, fy + 0.84, bz - 0.74, { sx: 1.22, sy: 0.42, sz: 0.72, ws: 12, hs: 8 });
    S(pillowMat, 0.48, bx + 0.36, fy + 0.84, bz - 0.74, { sx: 1.22, sy: 0.42, sz: 0.72, ws: 12, hs: 8 });
    S(fabricRose, 0.3, bx, fy + 0.9, bz - 0.5, { sx: 1.15, sy: 0.42, sz: 0.72, ws: 10, hs: 7 });
    // folded blanket on a little stool / chest at the foot
    B(mats.wood, 1.0, 0.38, 0.44, bx + 0.1, fy + 0.2, bz + 1.42, { uv: [1, 0.5] });
    B(mats.woodCream, 1.06, 0.07, 0.5, bx + 0.1, fy + 0.42, bz + 1.42);
    B(curtainCream, 0.7, 0.12, 0.36, bx + 0.1, fy + 0.52, bz + 1.42);
    B(curtainMat, 0.68, 0.04, 0.34, bx + 0.1, fy + 0.6, bz + 1.42);
    // nightstand
    B(mats.wood, 0.5, 0.5, 0.46, -1.78, fy + 0.3, -3.0, { uv: [0.5, 0.6] });
    B(mats.woodCream, 0.56, 0.06, 0.52, -1.78, fy + 0.58, -3.0);
    B(mats.woodDark, 0.4, 0.19, 0.035, -1.78, fy + 0.42, -2.76);
    S(mats.brass, 0.032, -1.78, fy + 0.42, -2.73, { ws: 7, hs: 5 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(mats.woodDark, 0.055, 0.1, 0.055, -1.78 + sx * 0.2, fy + 0.05, -3.0 + sz * 0.18);
    // little lamp on nightstand
    C(ceramicBlue, 0.1, 0.13, 0.06, -1.78, fy + 0.64, -3.0, { seg: 10 });
    C(mats.brass, 0.025, 0.035, 0.22, -1.78, fy + 0.77, -3.0, { seg: 6 });
    K(curtainCream, 0.18, 0.24, -1.78, fy + 0.98, -3.0, { seg: 12 });
    // slippers on the rug beside the bed
    for (const s of [-1, 1]) {
      S(fabricRose, 0.13, -1.95 + s * 0.17, fy + 0.06, -1.38 + s * 0.07, { sx: 0.8, sy: 0.55, sz: 1.55, ws: 9, hs: 6 });
    }
    // botanical print above the bed
    B(mats.woodDark, 0.72, 0.58, 0.06, -3.0, fy + 2.2, -3.5);
    B(paper, 0.6, 0.46, 0.03, -3.0, fy + 2.2, -3.46);
    B(mats.stemGreen, 0.03, 0.3, 0.015, -3.0, fy + 2.2, -3.435, { rz: 0.2 });
    for (let k = 0; k < 4; k++) I(mats.foliageC, 0.07, -3.1 + k * 0.07, fy + 2.24 + (k % 2) * 0.08, -3.425, { detail: 0, sy: 0.7 });
  }

  // ------------------------------------------------------------
  // Kitchen run along the right wall
  // ------------------------------------------------------------
  {
    const kx = 4.02, kz = -1.65, topY = fy + 0.84;
    B(mats.wood, 0.96, 0.8, 3.3, kx, fy + 0.42, kz, { uv: [1, 3.3] });
    B(mats.woodDark, 0.08, 0.18, 3.3, 3.66, fy + 0.09, kz, { uv: [0.1, 3.3] });
    B(mats.stone, 1.06, 0.09, 3.44, kx, topY + 0.045, kz, { uv: [1, 3.4] });
    B(mats.woodDark, 0.09, 0.16, 3.44, 3.51, topY - 0.03, kz, { uv: [0.1, 3.4] });
    // cabinet doors on the room-facing side
    for (const lz of [-2.88, -2.2, -1.52, -0.84, -0.16]) {
      B(mats.woodCream, 0.04, 0.6, 0.56, 3.535, fy + 0.46, lz, { uv: [0.05, 0.65] });
      B(mats.wood, 0.045, 0.08, 0.36, 3.525, fy + 0.76, lz, { uv: [0.1, 0.4] });
      S(mats.brass, 0.03, 3.5, fy + 0.6, lz + (lz < -1 ? 0.18 : -0.18), { ws: 6, hs: 5 });
    }
    // tile backsplash
    B(mats.woodCream, 0.035, 0.62, 3.36, 4.545, topY + 0.4, kz, { uv: [0.1, 1] });
    for (let i = 0; i < 9; i++) B(mats.stone, 0.038, 0.015, 3.36, 4.54, topY + 0.16 + i * 0.065, kz);
    for (let i = 0; i < 8; i++) B(mats.stone, 0.038, 0.62, 0.018, 4.54, topY + 0.4, -3.24 + i * 0.45);

    // stove plates & burners
    B(mats.metalDark, 0.86, 0.045, 0.86, 3.95, topY + 0.115, -2.5, { uv: [0.9, 0.9] });
    for (const [sx, sz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) {
      C(mats.ink, 0.15, 0.16, 0.025, 3.95 + sx, topY + 0.15, -2.5 + sz, { seg: 12 });
      C(mats.brass, 0.07, 0.07, 0.03, 3.95 + sx, topY + 0.158, -2.5 + sz, { seg: 10 });
    }
    // enamel kettle on the back-left burner
    const ktx = 3.9, ktz = -2.5, kty = topY + 0.16;
    S(enamelTeal, 0.23, ktx, kty + 0.26, ktz, { sx: 1, sy: 0.82, sz: 1, ws: 14, hs: 10 });
    C(enamelTeal, 0.14, 0.17, 0.08, ktx, kty + 0.05, ktz, { seg: 12 });
    C(enamelCream, 0.11, 0.13, 0.05, ktx, kty + 0.47, ktz, { seg: 12 });
    S(mats.woodDark, 0.045, ktx, kty + 0.52, ktz, { ws: 8, hs: 6 });
    C(enamelTeal, 0.035, 0.065, 0.28, ktx - 0.18, kty + 0.35, ktz - 0.19, { rz: 0.9, rx: -0.35, seg: 8 });
    const handle = new THREE.TorusGeometry(0.17, 0.025, 6, 12, Math.PI);
    E(mats.woodDark, handle, ktx, kty + 0.36, ktz, { rz: 0.25, rx: 0, uv: [1, 1] });

    // sink and faucet
    B(mats.metalDark, 0.62, 0.05, 0.56, 3.95, topY + 0.1, -0.65);
    B(mats.ink, 0.5, 0.035, 0.44, 3.95, topY + 0.115, -0.65);
    C(mats.metalDark, 0.035, 0.045, 0.34, 4.27, topY + 0.27, -0.65, { seg: 8 });
    const spout = new THREE.TorusGeometry(0.16, 0.03, 6, 12, Math.PI / 2);
    E(mats.metalDark, spout, 4.11, topY + 0.44, -0.65, { rz: 0, ry: 0, rx: 0 });
    C(mats.metalDark, 0.032, 0.032, 0.16, 4.27, topY + 0.5, -0.65, { rz: Math.PI / 2, seg: 8 });
    B(mats.metalDark, 0.045, 0.045, 0.1, 4.01, topY + 0.44, -0.65);
    // dish rack: plates & mugs
    B(mats.wood, 0.34, 0.04, 0.62, 3.7, topY + 0.11, -0.1, { uv: [0.4, 0.6] });
    for (let k = 0; k < 3; k++) C(ceramic, 0.14, 0.14, 0.025, 3.62, topY + 0.16 + k * 0.035, -0.25, { rx: 0.28, seg: 14 });
    for (const [lz, mat] of [[-0.02, ceramicBlue], [0.14, ceramicSage]]) {
      C(mat, 0.065, 0.055, 0.13, 3.7, topY + 0.19, lz, { seg: 9 });
      const mugH = new THREE.TorusGeometry(0.05, 0.016, 5, 9, Math.PI);
      E(mat, mugH, 3.7, topY + 0.19, lz + 0.075, { ry: 0 });
    }
    // cutting board & bread
    B(mats.woodDark, 0.06, 0.5, 0.68, 4.05, topY + 0.32, -1.45, { rx: -0.18, uv: [0.7, 0.5] });
    // jars & canisters on the open wall shelf
    B(mats.wood, 0.34, 0.06, 2.35, 4.36, fy + 2.0, -1.55, { uv: [0.4, 2.3] });
    for (const s of [-1, 1]) B(mats.woodDark, 0.26, 0.16, 0.06, 4.3, fy + 1.9, -1.55 + s * 0.9);
    const jarMats = [ceramic, ceramicSage, enamelTeal, copper, ceramicBlue];
    for (let k = 0; k < 7; k++) {
      const lz = -2.48 + k * 0.29;
      const h = 0.2 + (k % 3) * 0.055;
      const jm = jarMats[k % jarMats.length];
      C(jm, 0.085, 0.095, h, 4.32, fy + 2.03 + h / 2, lz, { seg: 9 });
      C(mats.woodDark, 0.075, 0.085, 0.04, 4.32, fy + 2.03 + h + 0.02, lz, { seg: 9 });
    }
    // upper cabinet
    B(mats.wood, 0.36, 0.62, 0.88, 4.4, fy + 2.48, -2.78, { uv: [0.4, 0.7] });
    B(mats.woodCream, 0.04, 0.5, 0.74, 4.21, fy + 2.48, -2.78);
    S(mats.brass, 0.028, 4.18, fy + 2.3, -2.78, { ws: 6, hs: 5 });
    // produce bowl & fruit on the counter
    C(ceramicBlue, 0.24, 0.16, 0.13, 3.82, topY + 0.16, -1.25, { seg: 12 });
    S(fruitRed, 0.095, 3.76, topY + 0.25, -1.3, { ws: 9, hs: 7 });
    S(fruitRed, 0.085, 3.89, topY + 0.24, -1.2, { ws: 9, hs: 7 });
    S(fruitGreen, 0.09, 3.82, topY + 0.25, -1.11, { ws: 9, hs: 7 });
    C(mats.woodDark, 0.18, 0.18, 0.045, 3.65, topY + 0.12, -1.75, { seg: 12 });
  }

  // animated kettle steam
  const steamGroup = new THREE.Group();
  const steamMat = new THREE.MeshBasicMaterial({ color: 0xfff7e8, transparent: true, opacity: 0.26, depthWrite: false });
  const steamPuffs = [];
  for (let i = 0; i < 4; i++) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 1), steamMat.clone());
    puff.userData = { phase: i / 4, drift: 0.05 + i * 0.012 };
    steamGroup.add(puff);
    steamPuffs.push(puff);
  }
  steamGroup.position.set(cx + 3.66, fy + 1.35, cz - 2.32);
  group.add(steamGroup);

  // ------------------------------------------------------------
  // Dining table, chairs, and cozy living rug
  // ------------------------------------------------------------
  {
    // living rug underfoot between the hearth and the table
    const rx = -0.45, rz = 0.3, ry = fy + 0.014;
    B(rugRose, 3.15, 0.028, 2.35, rx, ry, rz, { uv: [3.2, 2.4] });
    B(rugCream, 2.86, 0.012, 2.06, rx, ry + 0.02, rz, { uv: [2.9, 2.1] });
    B(rugSage, 2.62, 0.012, 1.82, rx, ry + 0.026, rz, { uv: [2.6, 1.8] });
    B(rugRose, 2.36, 0.012, 1.56, rx, ry + 0.032, rz, { uv: [2.4, 1.6] });
    B(rugBlue, 1.9, 0.012, 1.1, rx, ry + 0.038, rz, { uv: [2, 1.2] });
    // diamond motif
    for (const [dx, dz, s] of [[0, 0, 0.46], [-0.72, 0, 0.3], [0.72, 0, 0.3], [0, -0.5, 0.26], [0, 0.5, 0.26]]) {
      B(rugCream, s, 0.014, s, rx + dx, ry + 0.046, rz + dz, { ry: Math.PI / 4 });
    }
    // table
    const tx = 0.9, tz = -0.55, topY = fy + 0.8;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(mats.woodDark, 0.1, 0.76, 0.1, tx + sx * 0.58, fy + 0.38, tz + sz * 0.4, { uv: [0.2, 0.8] });
    B(mats.wood, 1.48, 0.1, 1.08, tx, topY, tz, { uv: [1.5, 1.1] });
    B(mats.woodCream, 0.54, 0.02, 1.1, tx, topY + 0.06, tz, { uv: [0.6, 1.1] });
    B(quiltRose, 0.58, 0.016, 0.08, tx, topY + 0.07, tz - 0.38);
    B(quiltRose, 0.58, 0.016, 0.08, tx, topY + 0.07, tz + 0.38);
    // place settings
    for (const s of [-1, 1]) {
      C(ceramic, 0.17, 0.15, 0.025, tx - 0.36, topY + 0.075, tz + s * 0.32, { seg: 14 });
      C(ceramicSage, 0.11, 0.1, 0.018, tx - 0.36, topY + 0.096, tz + s * 0.32, { seg: 12 });
      C(s > 0 ? ceramicBlue : ceramicSage, 0.06, 0.052, 0.12, tx + 0.26, topY + 0.125, tz + s * 0.32, { seg: 9 });
      const handle = new THREE.TorusGeometry(0.045, 0.014, 5, 8, Math.PI);
      E(s > 0 ? ceramicBlue : ceramicSage, handle, tx + 0.26, topY + 0.125, tz + s * 0.32 + 0.06, { ry: 0 });
    }
    // flower jug & bread board
    C(ceramicSage, 0.075, 0.1, 0.22, tx, topY + 0.16, tz, { seg: 10 });
    for (const [dx, dz, col] of [[-0.09, 0.03, mats.blossomPink], [0.08, 0.06, mats.blossomYellow], [0.02, -0.08, mats.blossomWhite], [-0.03, 0.1, mats.blossomLilac]]) {
      C(mats.stemGreen, 0.012, 0.014, 0.25, tx + dx * 0.5, topY + 0.34, tz + dz * 0.5, { rz: dx * 1.6, rx: dz * 1.4, seg: 5 });
      I(col, 0.075, tx + dx, topY + 0.48, tz + dz, { detail: 0 });
    }
    B(mats.wood, 0.44, 0.035, 0.3, tx + 0.24, topY + 0.07, tz - 0.18, { ry: 0.22, uv: [0.5, 0.3] });
    S(mats.straw, 0.14, tx + 0.24, topY + 0.15, tz - 0.18, { sx: 1.25, sy: 0.62, sz: 0.82, ws: 10, hs: 7 });
    // chairs
    for (const s of [-1, 1]) {
      const czc = tz + s * 0.79;
      const backZ = czc + s * 0.2;
      B(mats.wood, 0.5, 0.07, 0.44, tx, fy + 0.52, czc, { uv: [0.5, 0.5] });
      B(fabricRose, 0.44, 0.055, 0.38, tx, fy + 0.575, czc);
      for (const sx of [-1, 1]) {
        B(mats.woodDark, 0.07, 0.53, 0.07, tx + sx * 0.2, fy + 0.265, czc - s * 0.16);
        B(mats.woodDark, 0.07, 1.12, 0.07, tx + sx * 0.2, fy + 0.56, backZ);
        B(mats.woodDark, 0.06, 0.05, 0.38, tx + sx * 0.2, fy + 0.68, czc);
      }
      B(mats.wood, 0.48, 0.12, 0.07, tx, fy + 1.03, backZ, { uv: [0.5, 0.2] });
      B(mats.wood, 0.48, 0.09, 0.06, tx, fy + 0.84, backZ, { uv: [0.5, 0.15] });
    }
  }

  // ------------------------------------------------------------
  // Sage armchair drawn up to the fire
  // ------------------------------------------------------------
  {
    const ax = -2.8, az = 0.9;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(mats.woodDark, 0.09, 0.22, 0.09, ax + sx * 0.34, fy + 0.11, az + sz * 0.32);
    B(fabricSage, 0.86, 0.36, 0.82, ax, fy + 0.34, az, { uv: [0.9, 0.9] });
    B(fabricSage, 0.78, 0.15, 0.66, ax - 0.03, fy + 0.56, az, { uv: [0.8, 0.7] });
    B(fabricSage, 0.24, 0.9, 0.88, ax + 0.35, fy + 0.7, az, { uv: [0.3, 1] });
    B(fabricSage, 0.82, 0.3, 0.17, ax - 0.01, fy + 0.62, az - 0.43, { uv: [0.8, 0.3] });
    B(fabricSage, 0.82, 0.3, 0.17, ax - 0.01, fy + 0.62, az + 0.43, { uv: [0.8, 0.3] });
    B(fabricCream, 0.1, 0.2, 0.86, ax - 0.01, fy + 0.79, az - 0.43, { uv: [0.1, 0.8] });
    B(fabricCream, 0.1, 0.2, 0.86, ax - 0.01, fy + 0.79, az + 0.43, { uv: [0.1, 0.8] });
    // throw pillow and draped blanket
    S(fabricRose, 0.27, ax + 0.2, fy + 0.78, az - 0.1, { sx: 0.6, sy: 1, sz: 1, ws: 10, hs: 7 });
    B(fabricCream, 0.5, 0.06, 0.62, ax - 0.08, fy + 0.65, az + 0.43, { rz: 0.12, uv: [0.5, 0.6] });
    // small stack of books on the floor
    for (let k = 0; k < 3; k++) B(bookCols[k % bookCols.length], 0.34, 0.065, 0.26, ax - 0.15 + k * 0.02, fy + 0.035 + k * 0.067, az + 0.72, { ry: 0.2 - k * 0.12, uv: [0.35, 0.28] });
  }

  // ------------------------------------------------------------
  // Tall bookshelf on the right wall, near the door
  // ------------------------------------------------------------
  {
    const sx = 4.3, sz = 1.55, sw = 1.42; // width runs along z
    B(mats.wood, 0.46, 0.08, sw + 0.08, sx, fy + 0.05, sz, { uv: [0.5, 1.5] });
    B(mats.wood, 0.46, 0.08, sw + 0.08, sx, fy + 2.28, sz, { uv: [0.5, 1.5] });
    B(mats.wood, 0.06, 2.24, sw + 0.04, 4.51, fy + 1.16, sz, { uv: [0.1, 2.4] });
    for (const s of [-1, 1]) B(mats.wood, 0.46, 2.24, 0.08, sx, fy + 1.16, sz + s * (sw / 2 + 0.02), { uv: [0.5, 2.3] });
    for (let k = 0; k < 4; k++) B(mats.wood, 0.4, 0.055, sw, 4.32, fy + 0.47 + k * 0.46, sz, { uv: [0.4, 1.4] });
    // rows of colourful book spines (facing into the room)
    const r = rng(8181);
    for (let row = 0; row < 4; row++) {
      const shelfY = fy + 0.5 + row * 0.46;
      let lz = sz - sw / 2 + 0.09;
      for (let i = 0; i < 12; i++) {
        const thick = 0.045 + r() * 0.055;
        if (lz + thick > sz + sw / 2 - 0.07) break;
        if (row === 2 && i === 6) { lz += 0.15; continue; }
        const h = 0.26 + r() * 0.14;
        const lean = r() < 0.12 ? (r() - 0.5) * 0.14 : 0;
        const depth = 0.26 + r() * 0.07;
        B(bookCols[Math.floor(r() * bookCols.length)], depth, h, thick, 4.1 - (0.3 - depth) * 0.2, shelfY + h / 2, lz + thick / 2, { rz: lean, uv: [0.3, 0.4] });
        lz += thick + 0.008;
      }
    }
    // trinkets on the top shelf: basket, little boat, trailing plant
    B(mats.wood, 0.34, 0.28, 0.46, 4.28, fy + 2.45, sz - 0.36, { uv: [0.4, 0.5] });
    B(mats.rope, 0.36, 0.06, 0.48, 4.28, fy + 2.59, sz - 0.36);
    I(ceramicBlue, 0.15, 4.27, fy + 2.51, sz + 0.28, { sy: 1.05, detail: 1 });
    for (let k = 0; k < 4; k++) I(mats.foliageB, 0.1, 4.2 - k * 0.03, fy + 2.68 + (k % 2) * 0.05, sz + 0.26 + (k - 1.5) * 0.06, { detail: 0 });
    B(mats.woodCream, 0.28, 0.08, 0.52, 4.12, fy + 2.37, sz + 0.42, { uv: [0.3, 0.5] });
  }

  // ------------------------------------------------------------
  // Radio table in the front-left corner
  // ------------------------------------------------------------
  const radioLightMat = new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffa63d, emissiveIntensity: 1.8, roughness: 0.4 });
  {
    const tx = -4.02, tz = 2.55, topY = fy + 0.78;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(mats.woodDark, 0.07, 0.76, 0.07, tx + sx * 0.3, fy + 0.38, tz + sz * 0.29);
    B(mats.wood, 0.76, 0.08, 0.72, tx, topY, tz, { uv: [0.8, 0.75] });
    B(mats.wood, 0.62, 0.05, 0.58, tx, fy + 0.3, tz, { uv: [0.65, 0.6] });
    B(curtainCream, 0.68, 0.012, 0.64, tx, topY + 0.05, tz);
    // radio body
    B(mats.woodDark, 0.22, 0.34, 0.52, tx + 0.06, topY + 0.22, tz, { uv: [0.25, 0.4] });
    B(mats.wood, 0.23, 0.05, 0.54, tx + 0.06, topY + 0.4, tz);
    B(ceramic, 0.04, 0.28, 0.44, tx - 0.065, topY + 0.22, tz);
    // speaker ring & dial
    C(mats.ink, 0.115, 0.115, 0.025, tx - 0.09, topY + 0.22, tz - 0.11, { rz: Math.PI / 2, seg: 16 });
    C(mats.wood, 0.075, 0.075, 0.03, tx - 0.1, topY + 0.22, tz - 0.11, { rz: Math.PI / 2, seg: 14 });
    C(mats.brass, 0.04, 0.045, 0.04, tx - 0.095, topY + 0.22, tz + 0.12, { rz: Math.PI / 2, seg: 10 });
    const indicator = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.035), radioLightMat);
    indicator.position.set(cx + tx - 0.09, topY + 0.34, cz + tz + 0.06);
    indicator.rotation.y = -Math.PI / 2;
    group.add(indicator);
    // antenna
    C(mats.metalDark, 0.012, 0.012, 0.48, tx + 0.02, topY + 0.62, tz + 0.2, { rz: -0.28, rx: 0.18, seg: 5 });
    // little mug and postcards beside it
    C(ceramicBlue, 0.055, 0.05, 0.11, tx - 0.13, topY + 0.12, tz + 0.27, { seg: 9 });
    B(paper, 0.24, 0.02, 0.17, tx - 0.12, topY + 0.07, tz - 0.28, { ry: 0.2 });
    // woven basket underneath
    B(mats.straw, 0.46, 0.26, 0.46, tx, fy + 0.17, tz, { uv: [0.5, 0.3] });
    B(mats.strawDark, 0.48, 0.06, 0.48, tx, fy + 0.31, tz);
  }

  // ------------------------------------------------------------
  // Ceiling lamp
  // ------------------------------------------------------------
  const lampLight = new THREE.PointLight(0xffd9a0, 30, 10.5, 1.7);
  {
    const lx = 0.45, lz = -0.45, cy = H - 0.55;
    C(mats.woodDark, 0.018, 0.018, 0.62, lx, H - 0.31, lz, { seg: 6 });
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff0c2, toneMapped: false });
    const shadeMat = new THREE.MeshStandardMaterial({ color: 0xf5e5c2, roughness: 0.8, side: THREE.DoubleSide });
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.28, 16, 1, true), shadeMat);
    shade.position.set(cx + lx, cy, cz + lz);
    group.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), bulbMat);
    bulb.position.set(cx + lx, cy - 0.12, cz + lz);
    group.add(bulb);
    lampLight.position.set(cx + lx, cy - 0.16, cz + lz);
    group.add(lampLight);
  }

  // ------------------------------------------------------------
  // Potted fern, wall clock, and extra homely touches
  // ------------------------------------------------------------
  {
    // fern between bed and kitchen, against the back wall
    C(mats.terracotta, 0.2, 0.16, 0.3, 2.0, fy + 0.15, -3.15, { seg: 10 });
    C(mats.terracotta, 0.23, 0.23, 0.07, 2.0, fy + 0.32, -3.15, { seg: 10 });
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * TAU;
      const mat = k % 2 ? mats.foliageB : mats.foliageC;
      B(mat, 0.16, 0.04, 0.55, 2.0 + Math.cos(a) * 0.19, fy + 0.53 + (k % 3) * 0.07, -3.15 + Math.sin(a) * 0.16, { rx: -Math.sin(a) * 0.65, rz: Math.cos(a) * 0.6, uv: [0.2, 0.6] });
    }
    // wall clock above the door
    C(mats.woodDark, 0.26, 0.26, 0.06, 0, fy + 2.56, 3.52, { rx: Math.PI / 2, seg: 18 });
    C(paper, 0.21, 0.21, 0.07, 0, fy + 2.56, 3.505, { rx: Math.PI / 2, seg: 18 });
    B(inkDark, 0.025, 0.15, 0.02, 0, fy + 2.6, 3.46);
    B(inkDark, 0.11, 0.025, 0.02, 0.04, fy + 2.55, 3.46, { rz: 0.15 });
    // framed pond map on the front wall between door and pegs
    B(mats.woodDark, 0.62, 0.76, 0.06, 2.25, fy + 1.9, 3.52);
    B(paper, 0.52, 0.66, 0.035, 2.25, fy + 1.9, 3.485);
    I(rugBlue, 0.17, 2.25, fy + 1.94, 3.465, { sy: 0.8, detail: 1 });
    B(mats.foliageC, 0.3, 0.05, 0.015, 2.12, fy + 1.7, 3.46, { rz: 0.4 });
    // walking stick and boots by the door
    C(mats.woodDark, 0.03, 0.035, 1.05, 0.83, fy + 0.55, 3.34, { rz: -0.08, seg: 7 });
    for (const s of [-1, 1]) {
      B(mats.bootMat || mats.woodDark, 0.14, 0.34, 0.18, 0.83 + s * 0.09, fy + 0.17, 3.32);
      B(mats.woodDark, 0.14, 0.12, 0.28, 0.83 + s * 0.09, fy + 0.06, 3.24);
    }
  }

  batch.build(group);

  // setAmbient: tint the window panes with the time of day
  const dayPane = new THREE.Color('#d4edf8');
  const duskPane = new THREE.Color('#f4b17e');
  const nightPane = new THREE.Color('#16294c');
  const lampDay = 30;
  const fireDay = 20;
  let radioOn = true;
  let ambientNight = 0;

  function setAmbient(night) {
    ambientNight = clamp01(night);
    if (ambientNight < 0.35) windowMat.color.copy(dayPane).lerp(duskPane, ambientNight / 0.35);
    else windowMat.color.copy(duskPane).lerp(nightPane, (ambientNight - 0.35) / 0.65);
    lampLight.intensity = lampDay * (0.82 + ambientNight * 0.55);
    fireLight.intensity = fireDay * (0.8 + ambientNight * 0.7);
    radioLightMat.emissiveIntensity = radioOn ? 1.8 : 0.08;
  }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function setRadio(on) {
    radioOn = !!on;
    radioLightMat.emissiveIntensity = radioOn ? 1.8 : 0.08;
  }
  function update(time) {
    // fire flicker
    fireLight.intensity = fireDay * (0.8 + ambientNight * 0.7) + Math.sin(time * 11.3) * 2.6 + Math.sin(time * 23.7) * 1.4 + Math.sin(time * 5.1) * 1.2;
    for (let i = 0; i < flamesRef.length; i++) {
      const f = flamesRef[i];
      const u = f.userData;
      const k = 0.84 + 0.2 * Math.sin(time * (7.4 + i * 1.6) + u.phase) + 0.1 * Math.sin(time * (15.2 + i * 0.7) + u.phase * 2);
      f.scale.set(0.86 + 0.16 * Math.sin(time * 9.1 + u.phase), k, 0.86 + 0.16 * Math.cos(time * 8.3 + u.phase));
      f.position.x = u.baseX + 0.02 * Math.sin(time * 6.3 + u.phase);
      f.position.z = u.baseZ + 0.025 * Math.sin(time * 7.7 + u.phase * 1.3);
    }
    lampLight.intensity = lampDay * (0.82 + ambientNight * 0.55) + Math.sin(time * 1.8) * 0.7;
    // kettle steam
    for (const puff of steamPuffs) {
      const k = (time * 0.24 + puff.userData.phase) % 1;
      const rise = k * 0.55;
      puff.position.set(Math.sin(time * 1.3 + k * 6) * 0.05 + k * 0.08, rise, -k * 0.08 + Math.cos(time * 1.1 + k * 5) * 0.03);
      const s = 0.45 + k * 1.35;
      puff.scale.setScalar(s);
      puff.material.opacity = Math.sin(Math.min(1, k * 5) * Math.PI * 0.5) * (1 - k) * 0.3;
    }
  }
  setAmbient(0);
  update(0);

  return {
    group, fireGroup, lampLight, fireLight, windowMat, radioLightMat,
    setAmbient, setRadio, update,
  };
}
