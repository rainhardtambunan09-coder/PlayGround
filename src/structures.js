// ============================================================
// ReFarm — Hand-built farm structures
// All static props are composed from simple primitives and merged
// into a handful of draw calls by StaticBatch. Coupled with the
// procedural textures this gives the world a warm, hand-made feel.
// ============================================================
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeGateSignTexture, makeSignTexture } from './textures.js';
import { LAYOUT } from './layout.js';

export const D = Math.PI / 180;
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

function scaleUV(g, su, sv) {
  const uv = g.attributes.uv;
  if (!uv) return g;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  uv.needsUpdate = true;
  return g;
}

export class StaticBatch {
  constructor() {
    this.buckets = new Map();
  }
  add(mat, geom, matrix) {
    let list = this.buckets.get(mat);
    if (!list) {
      list = [];
      this.buckets.set(mat, list);
    }
    // mergeGeometries requires every geometry in a bucket to agree on the
    // index type and attribute set. Primitives vary (IcosahedronGeometry and
    // ExtrudeGeometry are non-indexed, others carry extra attributes), so
    // flatten everything to position/normal/uv non-indexed triangles.
    let g = geom.index ? geom.toNonIndexed() : geom;
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      const count = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    }
    g.morphAttributes = {};
    g.clearGroups();
    g.applyMatrix4(matrix);
    list.push(g);
  }
  build(scene) {
    let meshes = 0;
    for (const [mat, geoms] of this.buckets) {
      if (!mat || !mat.isMaterial) { console.warn('ReFarm: skipped a batch with a missing material'); continue; }
      const merged = mergeGeometries(geoms, false);
      if (!merged) {
        console.warn('ReFarm: could not merge a batch for', mat.name || mat.uuid);
        continue;
      }
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = !mat.userData.noCast;
      mesh.receiveShadow = !mat.userData.noReceive;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      scene.add(mesh);
      geoms.forEach((g) => g.dispose());
      meshes++;
    }
    this.buckets.clear();
    return meshes;
  }
}

function M(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const e = new THREE.Euler(rx, ry, rz, 'YXZ');
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(e), new THREE.Vector3(sx, sy, sz));
}

export function addGeo(batch, mat, geom, x, y, z, opts = {}) {
  const { rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, uv = null } = opts;
  if (uv) {
    if (Array.isArray(uv)) scaleUV(geom, uv[0], uv[1]);
    else scaleUV(geom, uv, uv);
  }
  batch.add(mat, geom, M(x, y, z, rx, ry, rz, sx, sy, sz));
}

export function addBox(batch, mat, w, h, d, x, y, z, opts = {}) {
  addGeo(batch, mat, new THREE.BoxGeometry(w, h, d), x, y, z, opts);
}

export function addCyl(batch, mat, rTop, rBot, h, x, y, z, opts = {}) {
  const seg = opts.seg ?? 10;
  addGeo(batch, mat, new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, !!opts.open), x, y, z, opts);
}

export function addCone(batch, mat, r, h, x, y, z, opts = {}) {
  const seg = opts.seg ?? 10;
  addGeo(batch, mat, new THREE.ConeGeometry(r, h, seg, 1, !!opts.open), x, y, z, opts);
}

export function addSphere(batch, mat, r, x, y, z, opts = {}) {
  addGeo(batch, mat, new THREE.SphereGeometry(r, opts.ws ?? 10, opts.hs ?? 7), x, y, z, opts);
}

export function addIco(batch, mat, r, x, y, z, opts = {}) {
  addGeo(batch, mat, new THREE.IcosahedronGeometry(r, opts.detail ?? 1), x, y, z, opts);
}

function addSignPlane(scene, texture, w, h, x, y, z, opts = {}) {
  const geo = new THREE.PlaneGeometry(w, h);
  const mat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.62, metalness: 0, transparent: !!opts.transparent, side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(opts.rx ?? 0, opts.ry ?? 0, opts.rz ?? 0);
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

// ------------------------------------------------------------
// Windows
// ------------------------------------------------------------
function frontWindow(ctx, x, y, z, w, h, opts = {}) {
  const { batch, mats } = ctx;
  const { shutters = true, flowerBox = true } = opts;
  addBox(batch, mats.woodCream, w + 0.34, 0.14, 0.18, x, y + h / 2 + 0.07, z, { uv: [1, 0.2] });
  addBox(batch, mats.woodCream, w + 0.34, 0.14, 0.18, x, y - h / 2 - 0.07, z, { uv: [1, 0.2] });
  addBox(batch, mats.woodCream, 0.14, h, 0.18, x - w / 2 - 0.07, y, z, { uv: [0.2, 1] });
  addBox(batch, mats.woodCream, 0.14, h, 0.18, x + w / 2 + 0.07, y, z, { uv: [0.2, 1] });
  addBox(batch, mats.glass, w, h, 0.06, x, y, z + 0.035);
  addBox(batch, mats.woodCream, 0.055, h, 0.08, x, y, z + 0.07);
  addBox(batch, mats.woodCream, w, 0.055, 0.08, x, y, z + 0.07);
  addBox(batch, mats.woodCream, w + 0.16, 0.07, 0.24, x, y - h / 2 - 0.15, z + 0.07);
  if (shutters) {
    for (const s of [-1, 1]) {
      addBox(batch, mats.matShutter, 0.36, h + 0.14, 0.07, x + s * (w / 2 + 0.36), y, z + 0.05, { uv: [0.5, 1] });
      for (let k = -1; k <= 1; k++) {
        addBox(batch, mats.matShutterDark, 0.28, 0.045, 0.03, x + s * (w / 2 + 0.36), y + k * h * 0.28, z + 0.095);
      }
    }
  }
  if (flowerBox) {
    addBox(batch, mats.woodDark, w + 0.2, 0.22, 0.28, x, y - h / 2 - 0.29, z + 0.2, { uv: [1, 0.3] });
    addBox(batch, mats.soilBase, w + 0.12, 0.06, 0.2, x, y - h / 2 - 0.17, z + 0.2, { uv: [1, 0.25] });
    const r = rng(Math.floor(x * 37 + y * 11));
    const blossom = [mats.blossomPink, mats.blossomYellow, mats.blossomWhite, mats.blossomLilac, mats.blossomRed];
    for (let i = 0; i < 6; i++) {
      const bx = x - w / 2 + 0.1 + (i / 5) * (w - 0.2) + (r() - 0.5) * 0.06;
      addIco(batch, mats.foliageC, 0.11, bx, y - h / 2 - 0.1 + r() * 0.04, z + 0.22 + (r() - 0.5) * 0.08, { detail: 0, sx: 1.15, sy: 0.8, sz: 1 });
      addIco(batch, blossom[Math.floor(r() * blossom.length)], 0.075, bx + (r() - 0.5) * 0.1, y - h / 2 - 0.0 + r() * 0.08, z + 0.27 + (r() - 0.5) * 0.07, { detail: 0 });
    }
  }
}

function sideWindow(ctx, side, wallX, y, z, w, h) {
  const { batch, mats } = ctx;
  const sx = wallX + side * 0.05;
  addBox(batch, mats.woodCream, 0.18, 0.14, w + 0.34, sx, y + h / 2 + 0.07, z, { uv: [0.2, 1] });
  addBox(batch, mats.woodCream, 0.18, 0.14, w + 0.34, sx, y - h / 2 - 0.07, z, { uv: [0.2, 1] });
  addBox(batch, mats.woodCream, 0.18, h, 0.14, sx, y, z - w / 2 - 0.07, { uv: [1, 0.2] });
  addBox(batch, mats.woodCream, 0.18, h, 0.14, sx, y, z + w / 2 + 0.07, { uv: [1, 0.2] });
  addBox(batch, mats.glass, 0.06, h, w, wallX + side * 0.035, y, z);
  addBox(batch, mats.woodCream, 0.08, h, 0.055, wallX + side * 0.07, y, z);
  addBox(batch, mats.woodCream, 0.08, 0.055, w, wallX + side * 0.07, y, z);
  for (const s of [-1, 1]) {
    addBox(batch, mats.matShutter, 0.07, h + 0.14, 0.36, wallX + side * 0.06, y, z + s * (w / 2 + 0.36), { uv: [0.5, 1] });
  }
  addBox(batch, mats.woodCream, 0.26, 0.08, w + 0.16, wallX + side * 0.1, y - h / 2 - 0.15, z);
}

// ------------------------------------------------------------
// Cozy gabled cottage
// ------------------------------------------------------------
export function buildCottage(ctx) {
  const { batch, mats, scene } = ctx;
  const HX = 5.5, FZ = -7.2, BZ = -11.4, CZ = -9.3, W = 6.4, EAVE = 3.45;

  // Stone footing and plaster walls
  addBox(batch, mats.stone, W + 0.34, 0.35, 4.6, HX, 0.175, CZ, { uv: [5, 0.8] });
  addBox(batch, mats.plaster, W, 3.1, 4.2, HX, 0.35 + 1.55, CZ, { uv: [3.2, 1.6] });

  // Timber framing
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(batch, mats.woodDark, 0.17, 3.16, 0.17, HX + sx * (W / 2 - 0.02), 1.9, CZ + sz * 2.08, { uv: [0.25, 2.6] });
    }
    addBox(batch, mats.woodDark, 0.14, 0.18, 4.28, HX + sx * (W / 2 + 0.03), EAVE - 0.03, CZ, { uv: [0.25, 2.8] });
    addBox(batch, mats.woodDark, 0.14, 0.16, 4.28, HX + sx * (W / 2 + 0.03), 0.43, CZ, { uv: [0.25, 2.8] });
  }
  addBox(batch, mats.woodDark, W + 0.12, 0.17, 0.14, HX, EAVE - 0.03, FZ + 0.03, { uv: [3.6, 0.25] });
  addBox(batch, mats.woodDark, W + 0.12, 0.15, 0.14, HX, 0.43, FZ + 0.03, { uv: [3.6, 0.25] });
  addBox(batch, mats.woodDark, W + 0.12, 0.17, 0.14, HX, EAVE - 0.03, BZ - 0.03, { uv: [3.6, 0.25] });

  // Front gable wall (extruded triangle)
  const gable = new THREE.Shape();
  gable.moveTo(-W / 2, 0);
  gable.lineTo(W / 2, 0);
  gable.lineTo(0, 2.42);
  gable.closePath();
  const gGeo = new THREE.ExtrudeGeometry(gable, { depth: 0.16, bevelEnabled: false });
  addGeo(batch, mats.plaster, gGeo, HX, EAVE, FZ - 0.1, { uv: [0.28, 0.28] });
  // gable trim + king post
  addBox(batch, mats.woodDark, 0.13, 2.45, 0.1, HX, EAVE + 1.18, FZ + 0.08);
  addBox(batch, mats.woodDark, 2.9, 0.13, 0.1, HX, EAVE + 0.95, FZ + 0.08);
  for (const s of [-1, 1]) {
    addBox(batch, mats.woodDark, 2.25, 0.11, 0.09, HX + s * 1.45, EAVE + 0.42, FZ + 0.07, { rz: s * -0.56 });
  }
  // attic window
  addBox(batch, mats.woodCream, 0.86, 0.08, 0.14, HX, EAVE + 1.26, FZ + 0.1);
  addBox(batch, mats.woodCream, 0.86, 0.08, 0.14, HX, EAVE + 0.6, FZ + 0.1);
  addBox(batch, mats.woodCream, 0.08, 0.74, 0.14, HX - 0.39, EAVE + 0.93, FZ + 0.1);
  addBox(batch, mats.woodCream, 0.08, 0.74, 0.14, HX + 0.39, EAVE + 0.93, FZ + 0.1);
  addBox(batch, mats.glass, 0.72, 0.6, 0.06, HX, EAVE + 0.93, FZ + 0.11);
  addBox(batch, mats.woodCream, 0.045, 0.62, 0.08, HX, EAVE + 0.93, FZ + 0.15);
  addBox(batch, mats.woodCream, 0.72, 0.045, 0.08, HX, EAVE + 0.93, FZ + 0.15);

  // Main gable roof
  const roofAngle = Math.atan2(2.4, 3.2);
  const halfSpan = 3.95;
  const panelLen = halfSpan / Math.cos(roofAngle);
  for (const s of [-1, 1]) {
    const cx = HX + s * halfSpan * 0.5;
    const cy = EAVE + (3.2 - halfSpan * 0.5) * Math.tan(roofAngle) + 0.11;
    addBox(batch, mats.roof, panelLen, 0.2, 5.35, cx, cy, CZ - 0.12, { rz: -s * roofAngle, uv: [4.2, 4.4] });
  }
  addBox(batch, mats.roofRidge, 0.34, 0.16, 5.42, HX, EAVE + 2.42, CZ - 0.12, { uv: [0.4, 4] });
  // eave fascia
  for (const s of [-1, 1]) {
    addBox(batch, mats.woodCream, 0.1, 0.2, 5.4, HX + s * 3.92, EAVE - 0.53, CZ - 0.12);
  }

  // Chimney
  addBox(batch, mats.brick, 0.74, 3.3, 0.74, 7.55, 5.35, -9.95, { uv: [1.1, 4.2] });
  addBox(batch, mats.stone, 0.9, 0.16, 0.9, 7.55, 7.04, -9.95, { uv: [1.5, 0.3] });
  addBox(batch, mats.stone, 0.54, 0.22, 0.54, 7.55, 7.2, -9.95, { uv: [0.9, 0.4] });

  // Front windows
  frontWindow(ctx, 3.65, 2.0, FZ + 0.06, 1.08, 1.02);
  frontWindow(ctx, 7.42, 2.0, FZ + 0.06, 1.02, 1.02);
  sideWindow(ctx, -1, HX - W / 2, 1.95, -9.15, 0.95, 0.95);
  sideWindow(ctx, 1, HX + W / 2, 1.95, -9.15, 0.95, 0.95);

  // Door frame stays part of the static batch; the blue door leaf is a
  // separate hinged group so it can swing open when the player steps inside.
  addBox(batch, mats.woodCream, 0.14, 2.1, 0.16, HX - 0.55, 1.42, FZ + 0.06, { uv: [0.2, 1.8] });
  addBox(batch, mats.woodCream, 0.14, 2.1, 0.16, HX + 0.55, 1.42, FZ + 0.06, { uv: [0.2, 1.8] });
  const arch = new THREE.TorusGeometry(0.5, 0.07, 6, 22, Math.PI);
  addGeo(batch, mats.woodCream, arch, HX, 2.33, FZ + 0.06, { uv: [2.4, 0.3] });
  const door = new THREE.Group();
  door.name = 'cottage-door';
  door.position.set(HX - 0.48, 0, FZ + 0.03);
  const addDoorMesh = (mat, geom, x, y, z, uv = null) => {
    if (uv) scaleUV(geom, uv[0], uv[1]);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    door.add(mesh);
  };
  addDoorMesh(mats.matDoor, new THREE.BoxGeometry(0.96, 1.98, 0.09), 0.48, 1.34, 0, [0.8, 1.7]);
  addDoorMesh(mats.matDoor, new THREE.CircleGeometry(0.48, 22, 0, Math.PI), 0.48, 2.33, 0.05);
  for (const dx of [-0.26, 0, 0.26]) {
    addDoorMesh(mats.matDoorDark, new THREE.BoxGeometry(0.035, 1.95, 0.03), 0.48 + dx, 1.34, 0.055);
  }
  addDoorMesh(mats.brass, new THREE.TorusGeometry(0.155, 0.038, 6, 16), 0.48, 2.03, 0.07);
  addDoorMesh(mats.glass, new THREE.CircleGeometry(0.135, 16), 0.48, 2.03, 0.065);
  addDoorMesh(mats.brass, new THREE.SphereGeometry(0.06, 8, 6), 0.82, 1.38, 0.09);
  scene.add(door);
  addBox(batch, mats.stone, 1.36, 0.09, 0.55, HX, 0.4, FZ + 0.3, { uv: [1.6, 0.5] });

  // Porch deck, steps and posts
  addBox(batch, mats.wood, 3.62, 0.2, 1.55, HX, 0.31, -6.43, { uv: [3.2, 1.4] });
  addBox(batch, mats.woodDark, 3.7, 0.16, 0.16, HX, 0.22, -5.68, { uv: [3.2, 0.2] });
  addBox(batch, mats.wood, 2.3, 0.14, 0.5, HX, 0.25, -5.5, { uv: [2.2, 0.5] });
  addBox(batch, mats.stone, 2.5, 0.12, 0.5, HX, 0.1, -5.08, { uv: [2.2, 0.5] });

  for (const sx of [-1, 1]) {
    const px = HX + sx * 1.64;
    addBox(batch, mats.woodCream, 0.15, 2.46, 0.15, px, 1.63, -5.86, { uv: [0.25, 2] });
    addBox(batch, mats.woodCream, 0.2, 0.12, 0.2, px, 2.86, -5.86);
    addBox(batch, mats.stone, 0.26, 0.22, 0.26, px, 0.31, -5.86, { uv: [0.4, 0.4] });
    // side railings
    addBox(batch, mats.woodCream, 0.07, 0.08, 1.35, px, 1.18, -6.5);
    addBox(batch, mats.woodCream, 0.06, 0.06, 1.35, px, 0.66, -6.5);
    for (let k = 0; k < 4; k++) addBox(batch, mats.woodCream, 0.055, 0.5, 0.055, px, 0.92, -6.0 - k * 0.34);
    // short front railings beside the steps
    const fx = HX + sx * 1.2;
    addBox(batch, mats.woodCream, 0.74, 0.08, 0.07, fx, 1.18, -5.86);
    addBox(batch, mats.woodCream, 0.74, 0.06, 0.06, fx, 0.66, -5.86);
    for (let k = 0; k < 3; k++) addBox(batch, mats.woodCream, 0.055, 0.5, 0.055, HX + sx * (0.86 + k * 0.3), 0.92, -5.86);
  }
  addBox(batch, mats.woodCream, 3.62, 0.16, 0.16, HX, 2.84, -5.86, { uv: [3.2, 0.25] });
  for (const sx of [-1, 1]) addBox(batch, mats.woodCream, 0.14, 0.14, 1.4, HX + sx * 1.64, 2.86, -6.52);
  addBox(batch, mats.roof, 3.9, 0.13, 1.9, HX, 3.03, -6.52, { rx: 0.14, uv: [3.2, 1.5] });
  addBox(batch, mats.woodCream, 3.9, 0.1, 0.1, HX, 2.915, -5.59);

  // Hanging ReFarm sign under the porch beam
  addBox(batch, mats.woodDark, 1.64, 0.54, 0.08, HX, 2.2, -5.86, { uv: [1.5, 0.5] });
  for (const s of [-1, 1]) addCyl(batch, mats.metalDark, 0.018, 0.018, 0.42, HX + s * 0.62, 2.7, -5.86, { seg: 5 });
  addSignPlane(scene, makeGateSignTexture(), 1.56, 0.464, HX, 2.2, -5.81);

  // Wall lantern
  addBox(batch, mats.metalDark, 0.06, 0.06, 0.3, 6.86, 2.9, FZ + 0.17);
  addCyl(batch, mats.metalDark, 0.018, 0.018, 0.28, 6.86, 2.75, FZ + 0.3, { seg: 5 });
  addBox(batch, mats.lantern, 0.2, 0.28, 0.2, 6.86, 2.5, FZ + 0.3);
  addBox(batch, mats.metalDark, 0.27, 0.06, 0.27, 6.86, 2.67, FZ + 0.3);
  addBox(batch, mats.metalDark, 0.24, 0.05, 0.24, 6.86, 2.34, FZ + 0.3);

  // Porch lantern by the steps
  addCyl(batch, mats.metalDark, 0.018, 0.018, 0.32, HX - 1.64, 2.62, -5.62, { seg: 5 });
  addBox(batch, mats.lantern, 0.2, 0.27, 0.2, HX - 1.64, 2.36, -5.62);
  addBox(batch, mats.metalDark, 0.27, 0.06, 0.27, HX - 1.64, 2.52, -5.62);
  addBox(batch, mats.metalDark, 0.23, 0.05, 0.23, HX - 1.64, 2.2, -5.62);

  // Bushes & blossoms around the right corner
  const r = rng(1414);
  const bushMats = [mats.foliageA, mats.foliageB, mats.foliageC];
  for (const [bx, by, bz, rad] of [[8.95, 0.48, -6.85, 0.55], [8.45, 0.36, -6.55, 0.4], [2.05, 0.42, -6.9, 0.45]]) {
    for (let k = 0; k < 4; k++) {
      addIco(batch, bushMats[k % 3], rad * (0.7 + r() * 0.4), bx + (r() - 0.5) * rad * 1.2, by + (r() - 0.5) * rad * 0.5, bz + (r() - 0.5) * rad * 0.9, { detail: 1, sy: 0.85 });
    }
    for (let k = 0; k < 7; k++) {
      addIco(batch, [mats.blossomPink, mats.blossomWhite, mats.blossomLilac][k % 3], 0.075 + r() * 0.035, bx + (r() - 0.5) * rad * 1.6, by + 0.15 + r() * rad * 0.7, bz + 0.2 + r() * rad * 0.7, { detail: 0 });
    }
  }

  return { smokeOrigin: new THREE.Vector3(7.55, 7.36, -9.95), porchLight: new THREE.Vector3(5.5 - 1.64, 2.36, -5.42), catSpot: new THREE.Vector3(4.38, 0.41, -6.4), door };
}

// ------------------------------------------------------------
// Red gambrel-roofed barn + silo
// ------------------------------------------------------------
export function buildBarn(ctx) {
  const { batch, mats } = ctx;
  const BX = LAYOUT.BARN.x, BZ = LAYOUT.BARN.z, W = 6.2;
  addBox(batch, mats.stone, W + 0.34, 0.34, 5.3, BX, 0.17, BZ, { uv: [5, 0.8] });
  addBox(batch, mats.barnRed, W, 3.65, 5.0, BX, 0.3 + 1.825, BZ, { uv: [5.2, 3.2] });

  // White corner boards & eaves trim
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(batch, mats.woodCream, 0.17, 3.7, 0.17, BX + sx * (W / 2 - 0.01), 2.12, BZ + sz * 2.5, { uv: [0.25, 3] });
    }
  }
  for (const z of [BZ - 2.53, BZ + 2.53]) addBox(batch, mats.woodCream, W + 0.2, 0.18, 0.12, BX, 3.94, z, { uv: [5, 0.25] });

  // Gambrel gable infill (front & back)
  const gable = new THREE.Shape();
  gable.moveTo(-W / 2, 0);
  gable.lineTo(W / 2, 0);
  gable.lineTo(2.55, 0.95);
  gable.lineTo(1.55, 1.9);
  gable.lineTo(0, 2.45);
  gable.lineTo(-1.55, 1.9);
  gable.lineTo(-2.55, 0.95);
  gable.closePath();
  for (const z of [BZ + 2.43, BZ - 2.56]) {
    addGeo(batch, mats.barnRed, new THREE.ExtrudeGeometry(gable, { depth: 0.14, bevelEnabled: false }), BX, 3.6, z, { uv: [0.3, 0.3] });
  }

  // Gambrel roof segments
  const prof = [[0, 2.52], [1.55, 1.95], [2.8, 1.0], [3.48, -0.12]];
  for (const s of [-1, 1]) {
    for (let i = 0; i < prof.length - 1; i++) {
      const [x1, y1] = prof[i];
      const [x2, y2] = prof[i + 1];
      const midX = (x1 + x2) / 2, midY = (y1 + y2) / 2;
      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.hypot(dx, dy) + (i === prof.length - 2 ? 0.18 : 0.04);
      const ang = Math.atan2(dy, dx);
      addBox(batch, mats.barnRoof, len, 0.2, 5.72, BX + s * midX, 3.6 + midY + 0.07, BZ - 0.06, { rz: s * ang, uv: [len / 1.2, 4.6] });
    }
  }
  addBox(batch, mats.roofRidgeBarn, 0.34, 0.15, 5.74, BX, 6.2, BZ - 0.06, { uv: [0.4, 4.6] });

  // Big double doors with cream cross-braces
  const doorZ = BZ + 2.53;
  addBox(batch, mats.barnDoor, 1.22, 2.8, 0.1, BX - 0.64, 1.52, doorZ, { uv: [1.1, 2.5] });
  addBox(batch, mats.barnDoor, 1.22, 2.8, 0.1, BX + 0.64, 1.52, doorZ, { uv: [1.1, 2.5] });
  for (const s of [-1, 1]) {
    addBox(batch, mats.woodCream, 0.18, 3.02, 0.16, BX + s * 1.36, 1.62, doorZ + 0.02, { uv: [0.25, 2.4] });
    const cx = BX + s * 0.64;
    addBox(batch, mats.woodCream, 0.1, 2.86, 0.09, cx, 1.52, doorZ + 0.09, { rz: 0.41 });
    addBox(batch, mats.woodCream, 0.1, 2.86, 0.09, cx, 1.52, doorZ + 0.09, { rz: -0.41 });
    addBox(batch, mats.woodCream, 1.22, 0.13, 0.09, cx, 1.52, doorZ + 0.085);
    addBox(batch, mats.woodCream, 1.22, 0.13, 0.09, cx, 0.2, doorZ + 0.085);
    addBox(batch, mats.woodCream, 1.22, 0.13, 0.09, cx, 2.86, doorZ + 0.085);
  }
  addBox(batch, mats.woodCream, 3.02, 0.18, 0.16, BX, 3.12, doorZ + 0.02, { uv: [3, 0.25] });

  // Hayloft door & pulley beam
  addBox(batch, mats.woodCream, 1.12, 0.1, 0.14, BX, 5.75, BZ + 2.63);
  addBox(batch, mats.woodCream, 1.12, 0.1, 0.14, BX, 4.75, BZ + 2.63);
  addBox(batch, mats.woodCream, 0.1, 1.0, 0.14, BX - 0.51, 5.25, BZ + 2.63);
  addBox(batch, mats.woodCream, 0.1, 1.0, 0.14, BX + 0.51, 5.25, BZ + 2.63);
  addBox(batch, mats.barnDoor, 0.92, 0.9, 0.08, BX, 5.25, BZ + 2.64, { uv: [0.8, 0.8] });
  addBox(batch, mats.woodCream, 0.08, 1.14, 0.08, BX, 5.25, BZ + 2.69, { rz: 0.79 });
  addBox(batch, mats.woodCream, 0.08, 1.14, 0.08, BX, 5.25, BZ + 2.69, { rz: -0.79 });
  addBox(batch, mats.woodDark, 0.16, 0.15, 1.2, BX, 6.02, BZ + 3.02);
  addCyl(batch, mats.woodDark, 0.07, 0.07, 0.12, BX, 5.9, BZ + 3.52, { rx: Math.PI / 2, seg: 8 });
  addCyl(batch, mats.rope, 0.022, 0.022, 0.72, BX, 5.55, BZ + 3.56, { seg: 5 });
  // side windows
  for (const s of [-1, 1]) {
    addBox(batch, mats.woodCream, 0.72, 0.08, 0.12, BX + s * (W / 2 + 0.04), 2.26, BZ + 0.2);
    addBox(batch, mats.woodCream, 0.72, 0.08, 0.12, BX + s * (W / 2 + 0.04), 1.62, BZ + 0.2);
    addBox(batch, mats.woodCream, 0.08, 0.76, 0.12, BX + s * (W / 2 + 0.04), 1.94, BZ - 0.14);
    addBox(batch, mats.woodCream, 0.08, 0.76, 0.12, BX + s * (W / 2 + 0.04), 1.94, BZ + 0.54);
    addBox(batch, mats.glass, 0.06, 0.6, 0.62, BX + s * (W / 2 + 0.04), 1.94, BZ + 0.2);
    addBox(batch, mats.woodCream, 0.08, 0.62, 0.045, BX + s * (W / 2 + 0.07), 1.94, BZ + 0.2);
    addBox(batch, mats.woodCream, 0.08, 0.045, 0.62, BX + s * (W / 2 + 0.07), 1.94, BZ + 0.2);
  }

  // Silo tucked behind
  const siloX = BX - 4.15, siloZ = BZ - 1.1;
  addCyl(batch, mats.stone, 1.35, 1.42, 1.3, siloX, 0.65, siloZ, { seg: 14, uv: [4, 1] });
  addCyl(batch, mats.silo, 1.22, 1.34, 4.6, siloX, 3.6, siloZ, { seg: 14, uv: [4, 2] });
  for (let k = 0; k < 4; k++) {
    const ry = 0.95 + k * 1.15;
    const rr = 1.34 - k * 0.03;
    const ring = new THREE.TorusGeometry(rr, 0.055, 5, 18);
    addGeo(batch, mats.metalDark, ring, siloX, ry, siloZ, { rx: Math.PI / 2 });
  }
  addSphere(batch, mats.silo, 1.3, siloX, 5.9, siloZ, { ws: 14, hs: 8, sy: 0.72 });
  addCyl(batch, mats.metalDark, 0.08, 0.08, 0.4, siloX, 6.85, siloZ, { seg: 6 });

  // Hay bales by the barn
  const bales = [[-6.15, 0.3, -8.05, 0.15], [-5.35, 0.3, -8.25, -0.1], [-5.8, 0.84, -8.15, 0.05]];
  for (const [x, y, z, ry] of bales) {
    addBox(batch, mats.straw, 0.95, 0.52, 0.6, x, y, z, { ry, uv: [0.9, 0.5] });
    for (const dx of [-0.25, 0.25]) addBox(batch, mats.rope, 0.045, 0.54, 0.62, x + dx, y, z, { ry });
  }
}

// ------------------------------------------------------------
// Windmill tower (rotor built dynamically in world.js)
// ------------------------------------------------------------
export function buildWindmillTower(ctx) {
  const { batch, mats } = ctx;
  const { x, z } = LAYOUT.WINDMILL;
  addCyl(batch, mats.stone, 1.55, 1.75, 2.0, x, 1.0, z, { seg: 12, uv: [5, 0.9] });
  addCyl(batch, mats.plaster, 0.86, 1.44, 4.35, x, 4.15, z, { seg: 12, uv: [5, 2.4] });
  addCyl(batch, mats.woodDark, 0.94, 0.94, 0.2, x, 6.38, z, { seg: 12, uv: [3, 0.2] });
  addCone(batch, mats.roof, 1.18, 1.3, x, 7.1, z, { seg: 12, uv: [3, 1.3] });
  addSphere(batch, mats.brass, 0.12, x, 7.82, z, { ws: 8, hs: 6 });
  // little door + window facing the farm
  addBox(batch, mats.matDoor, 0.72, 1.55, 0.12, x, 1.1, z + 1.52, { uv: [0.6, 1.4] });
  addBox(batch, mats.woodCream, 0.9, 0.12, 0.16, x, 1.95, z + 1.47);
  addBox(batch, mats.woodCream, 0.62, 0.7, 0.1, x, 4.4, z + 1.13, { rx: -0.14 });
  addBox(batch, mats.glass, 0.5, 0.58, 0.08, x, 4.4, z + 1.16, { rx: -0.14 });
  addBox(batch, mats.woodCream, 0.05, 0.6, 0.1, x, 4.4, z + 1.2, { rx: -0.14 });
  addBox(batch, mats.woodCream, 0.52, 0.05, 0.1, x, 4.4, z + 1.2, { rx: -0.14 });
}

// ------------------------------------------------------------
// Farm stand with striped awning
// ------------------------------------------------------------
export function buildFarmStand(ctx) {
  const { batch, mats, scene } = ctx;
  const SX = LAYOUT.STAND.x, SZ = 1.68;
  const front = 2.48;

  // Back shelf unit
  addBox(batch, mats.wood, 3.1, 0.16, 0.55, SX, 0.42, SZ - 0.45, { uv: [3, 0.5] });
  addBox(batch, mats.wood, 3.1, 2.1, 0.12, SX, 1.35, SZ - 0.72, { uv: [3, 2] });
  for (const x of [SX - 1.5, SX + 1.5]) addBox(batch, mats.woodDark, 0.12, 2.1, 1.05, x, 1.35, SZ - 0.25, { uv: [0.2, 2] });
  for (const y of [1.22, 1.85]) addBox(batch, mats.woodCream, 2.86, 0.09, 0.5, SX, y, SZ - 0.4, { uv: [3, 0.5] });

  // Counter
  addBox(batch, mats.woodCream, 3.32, 0.9, 0.16, SX, 0.55, front - 0.12, { uv: [3.2, 0.9] });
  addBox(batch, mats.woodDark, 3.46, 0.11, 0.68, SX, 1.04, front - 0.2, { uv: [3.2, 0.6] });
  for (const s of [-1, 1]) addBox(batch, mats.woodCream, 0.16, 0.9, 0.75, SX + s * 1.58, 0.55, front - 0.55, { uv: [0.9, 0.8] });
  // counter front slats
  for (let i = 0; i < 5; i++) {
    addBox(batch, mats.wood, 0.05, 0.78, 0.05, SX - 1.3 + i * 0.65, 0.55, front - 0.03, { uv: [0.1, 0.8] });
  }

  // Corner posts
  for (const sx of [-1, 1]) {
    addBox(batch, mats.woodDark, 0.14, 2.72, 0.14, SX + sx * 1.64, 1.36, front - 0.02, { uv: [0.2, 2.4] });
    addBox(batch, mats.woodDark, 0.14, 3.05, 0.14, SX + sx * 1.64, 1.52, SZ - 0.72, { uv: [0.2, 2.6] });
  }
  addBox(batch, mats.woodDark, 3.48, 0.13, 0.13, SX, 2.63, front - 0.02);
  addBox(batch, mats.woodDark, 3.48, 0.13, 0.13, SX, 3.02, SZ - 0.72);

  // Striped awning, slightly sloped toward the customer
  addBox(batch, mats.awning, 3.88, 0.075, 2.12, SX, 2.86, SZ + 0.22, { rx: 0.13, uv: [3.4, 1.7] });
  addBox(batch, mats.woodDark, 3.92, 0.07, 0.08, SX, 2.7, front + 0.34);
  // scalloped valance
  for (let i = 0; i < 10; i++) {
    const x = SX - 1.78 + i * 0.395;
    addBox(batch, i % 2 === 0 ? mats.awningValanceCream : mats.awningValanceGreen, 0.38, 0.26, 0.045, x, 2.58, front + 0.265);
    addCyl(batch, i % 2 === 0 ? mats.awningValanceCream : mats.awningValanceGreen, 0.19, 0.19, 0.045, x, 2.45, front + 0.265, { rx: Math.PI / 2, seg: 10, open: false });
  }

  // Hanging sign
  addBox(batch, mats.woodDark, 1.86, 0.48, 0.07, SX, 2.16, front + 0.19, { uv: [1.8, 0.4] });
  for (const s of [-1, 1]) addCyl(batch, mats.metalDark, 0.018, 0.018, 0.25, SX + s * 0.68, 2.5, front + 0.19, { seg: 5 });
  addSignPlane(scene, makeSignTexture(['FARM STAND', 'fresh from the field'], { width: 560, height: 150, bg: '#2f5135', fg: '#f8efdc', accent: '#e9b554', border: '#e9b554' }), 1.78, 0.477, SX, 2.16, front + 0.23);

  // Counter produce crates
  const crateY = 1.16;
  const crateZ = front - 0.2;
  for (const [cx, kind] of [[SX - 1.08, 'pumpkin'], [SX - 0.32, 'carrot'], [SX + 0.46, 'greens'], [SX + 1.16, 'pumpkin']]) {
    addBox(batch, mats.wood, 0.62, 0.16, 0.48, cx, crateY, crateZ, { uv: [0.6, 0.4] });
    addBox(batch, mats.woodDark, 0.62, 0.1, 0.045, cx, crateY + 0.04, crateZ + 0.225);
    addBox(batch, mats.woodDark, 0.62, 0.1, 0.045, cx, crateY + 0.04, crateZ - 0.225);
    const r = rng(Math.floor(cx * 100) + 7);
    if (kind === 'pumpkin') {
      for (const dx of [-0.14, 0.15]) {
        addSphere(batch, mats.producePumpkin, 0.14, cx + dx, crateY + 0.2, crateZ + (r() - 0.5) * 0.1, { ws: 8, hs: 6, sy: 0.82 });
        addCyl(batch, mats.stemGreen, 0.02, 0.028, 0.08, cx + dx + 0.01, crateY + 0.32, crateZ, { seg: 5, rz: 0.2 });
      }
    } else if (kind === 'carrot') {
      for (let i = 0; i < 6; i++) {
        addCone(batch, mats.produceCarrot, 0.055, 0.34, cx - 0.2 + i * 0.08, crateY + 0.24, crateZ + (i % 2 ? 0.07 : -0.05), { rx: 0.25 + (r() - 0.5) * 0.2, rz: 0.2 + (r() - 0.5) * 0.3, seg: 6 });
        addCone(batch, mats.stemGreen, 0.05, 0.16, cx - 0.2 + i * 0.08, crateY + 0.44, crateZ + (i % 2 ? 0.04 : -0.08), { rx: 0.25, rz: 0.2, seg: 5 });
      }
    } else {
      for (let i = 0; i < 6; i++) {
        addIco(batch, i % 2 ? mats.produceApple : mats.produceGreen, 0.105, cx - 0.18 + (i % 3) * 0.18, crateY + 0.19 + Math.floor(i / 3) * 0.11, crateZ + (r() - 0.5) * 0.14, { detail: 1 });
      }
    }
  }

  // Shelf jars and baskets behind the counter
  for (let i = 0; i < 4; i++) {
    const jx = SX - 1.05 + i * 0.7;
    addCyl(batch, mats.jarGlass, 0.1, 0.11, 0.22, jx, 1.36, SZ - 0.38, { seg: 9 });
    addCyl(batch, mats.woodDark, 0.11, 0.11, 0.04, jx, 1.49, SZ - 0.38, { seg: 9 });
    addCyl(batch, mats.producePumpkin, 0.085, 0.085, 0.12, jx, 1.33, SZ - 0.38, { seg: 8 });
  }
  // Stacked crates beside the stand
  addBox(batch, mats.wood, 0.8, 0.55, 0.7, 7.55, 0.3, 1.85, { ry: 0.2, uv: [0.8, 0.5] });
  addBox(batch, mats.wood, 0.7, 0.5, 0.62, 7.52, 0.84, 1.83, { ry: -0.1, uv: [0.7, 0.5] });
  addSphere(batch, mats.producePumpkin, 0.27, 7.5, 1.28, 1.83, { ws: 9, hs: 7, sy: 0.8 });
  addCyl(batch, mats.stemGreen, 0.035, 0.045, 0.14, 7.52, 1.52, 1.83, { rz: 0.2, seg: 5 });

  // Little hanging lanterns on the front posts
  for (const s of [-1, 1]) {
    addBox(batch, mats.lantern, 0.17, 0.23, 0.17, SX + s * 1.64, 2.3, front + 0.12);
    addBox(batch, mats.metalDark, 0.23, 0.05, 0.23, SX + s * 1.64, 2.44, front + 0.12);
    addBox(batch, mats.metalDark, 0.2, 0.05, 0.2, SX + s * 1.64, 2.17, front + 0.12);
  }
  return { lightPos: new THREE.Vector3(SX, 2.28, front + 0.35) };
}

// ------------------------------------------------------------
// Old stone well
// ------------------------------------------------------------
export function buildWell(ctx) {
  const { batch, mats } = ctx;
  const { x: WX, z: WZ } = LAYOUT.WELL;
  addCyl(batch, mats.stone, 1.0, 1.08, 0.9, WX, 0.45, WZ, { seg: 12, uv: [4, 0.8] });
  addCyl(batch, mats.woodDark, 1.08, 1.12, 0.12, WX, 0.92, WZ, { seg: 12, uv: [4, 0.2] });
  addCyl(batch, mats.wellWater, 0.76, 0.76, 0.05, WX, 0.94, WZ, { seg: 14 });
  // little stone lip blocks
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    addBox(batch, mats.stone, 0.34, 0.16, 0.3, WX + Math.cos(a) * 0.87, 1.03, WZ + Math.sin(a) * 0.87, { ry: -a + Math.PI / 4, uv: [0.5, 0.25] });
  }
  for (const s of [-1, 1]) {
    addBox(batch, mats.woodDark, 0.14, 2.15, 0.14, WX + s * 0.98, 1.08, WZ, { uv: [0.2, 2] });
  }
  addBox(batch, mats.wood, 2.1, 0.13, 0.13, WX, 2.14, WZ, { uv: [2, 0.2] });
  addCyl(batch, mats.woodDark, 0.09, 0.09, 1.72, WX, 1.62, WZ, { rz: Math.PI / 2, seg: 8 });
  addCyl(batch, mats.rope, 0.48, 0.48, 0.1, WX, 1.62, WZ, { rz: Math.PI / 2, seg: 10, open: false });
  addCyl(batch, mats.rope, 0.02, 0.02, 0.62, WX + 0.14, 1.28, WZ, { seg: 5 });
  addCyl(batch, mats.wood, 0.19, 0.15, 0.29, WX + 0.14, 0.83, WZ, { seg: 9 });
  addCyl(batch, mats.metalDark, 0.2, 0.2, 0.045, WX + 0.14, 0.93, WZ, { seg: 9 });
  // small pitched roof
  for (const s of [-1, 1]) {
    addBox(batch, mats.roof, 1.26, 0.12, 1.72, WX + s * 0.43, 2.46, WZ, { rz: -s * 0.72, uv: [1.3, 1.5] });
  }
  addBox(batch, mats.roofRidge, 0.16, 0.13, 1.75, WX, 2.87, WZ, { uv: [0.2, 1.5] });
  // bucket handle
  const handle = new THREE.TorusGeometry(0.19, 0.022, 5, 12, Math.PI);
  addGeo(batch, mats.metalDark, handle, WX + 0.14, 0.98, WZ, { uv: [1, 0.2] });
  // tiny daisies around the base
  const r = rng(8282);
  for (let i = 0; i < 8; i++) {
    const a = r() * TAU, rr = 1.2 + r() * 0.28;
    addCyl(batch, mats.stemGreen, 0.016, 0.02, 0.22, WX + Math.cos(a) * rr, 0.11, WZ + Math.sin(a) * rr, { seg: 4 });
    addIco(batch, i % 2 ? mats.blossomWhite : mats.blossomYellow, 0.065, WX + Math.cos(a) * rr, 0.25, WZ + Math.sin(a) * rr, { detail: 0 });
  }
}

// ------------------------------------------------------------
// White picket garden with sunflowers
// ------------------------------------------------------------
export function buildGarden(ctx) {
  const { batch, mats } = ctx;
  const { minX, maxX, minZ, maxZ } = LAYOUT.GARDEN;
  const r = rng(2626);

  // Raised soil bed + stepping edge
  addBox(batch, mats.gardenSoil, 2.26, 0.14, 1.95, (minX + maxX) / 2, 0.09, (minZ + maxZ) / 2, { uv: [1, 1] });
  addBox(batch, mats.woodDark, 2.38, 0.13, 0.09, (minX + maxX) / 2, 0.1, minZ + 0.24, { uv: [2.2, 0.15] });
  addBox(batch, mats.woodDark, 2.38, 0.13, 0.09, (minX + maxX) / 2, 0.1, maxZ - 0.24, { uv: [2.2, 0.15] });
  addBox(batch, mats.woodDark, 0.09, 0.13, 1.85, minX + 0.25, 0.1, (minZ + maxZ) / 2, { uv: [0.15, 1.8] });
  addBox(batch, mats.woodDark, 0.09, 0.13, 1.85, maxX - 0.25, 0.1, (minZ + maxZ) / 2, { uv: [0.15, 1.8] });

  // Picket fence: front, back, left, right
  const picket = (x, z, alongX) => {
    addBox(batch, mats.fence, alongX ? 0.065 : 0.04, 0.62, alongX ? 0.04 : 0.065, x, 0.42, z, { uv: [0.08, 0.6] });
    addBox(batch, mats.fence, alongX ? 0.075 : 0.04, 0.075, alongX ? 0.04 : 0.075, x, 0.76, z, { rz: Math.PI / 4 });
  };
  const runX = (z) => {
    for (let x = minX + 0.16; x <= maxX - 0.14; x += 0.235) picket(x, z, true);
    addBox(batch, mats.fence, maxX - minX, 0.065, 0.045, (minX + maxX) / 2, 0.26, z);
    addBox(batch, mats.fence, maxX - minX, 0.065, 0.045, (minX + maxX) / 2, 0.58, z);
  };
  const runZ = (x) => {
    for (let z = minZ + 0.16; z <= maxZ - 0.14; z += 0.235) picket(x, z, false);
    addBox(batch, mats.fence, 0.045, 0.065, maxZ - minZ, x, 0.26, (minZ + maxZ) / 2);
    addBox(batch, mats.fence, 0.045, 0.065, maxZ - minZ, x, 0.58, (minZ + maxZ) / 2);
  };
  runX(minZ);
  runX(maxZ);
  runZ(minX);
  runZ(maxX);
  for (const x of [minX, maxX]) {
    for (const z of [minZ, maxZ]) {
      addBox(batch, mats.fence, 0.12, 0.88, 0.12, x, 0.44, z, { uv: [0.15, 0.9] });
      addSphere(batch, mats.fence, 0.09, x, 0.92, z, { ws: 8, hs: 6 });
    }
  }

  // A little arched arbor gate on the front fence? Keep simple: stepping stone at entry gap
  addBox(batch, mats.stone, 0.55, 0.06, 0.42, 3.62, 0.06, maxZ + 0.35, { uv: [0.8, 0.6] });

  // Sunflowers toward the right-back of the garden
  const sunflower = (sx, sz, h, lean, face) => {
    addCyl(batch, mats.stemGreen, 0.038, 0.055, h, sx, h / 2 + 0.1, sz, { rz: lean, seg: 6 });
    const hx = sx + Math.sin(lean) * h * -0.96, hy = 0.1 + h * 0.97;
    // leaves
    for (const [side, ly, s] of [[-1, 0.42, 1], [1, 0.62, -1], [-1, 0.78, 1]]) {
      addSphere(batch, mats.foliageC, 0.2 * s, hx + side * 0.28, 0.1 + h * ly - 0.1, sz + 0.06, { ws: 8, hs: 5, rz: side * 0.45, sy: 0.22, sz: 0.8 });
    }
    // head faces +z, shifted by lean
    const cx = hx, cy = hy, cz = sz + 0.03;
    addSphere(batch, mats.sunflowerCenter, 0.23, cx, cy, cz, { ws: 12, hs: 8, sz: 0.28 });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU;
      const px = cx + Math.cos(a) * 0.38, py = cy + Math.sin(a) * 0.38;
      addSphere(batch, mats.sunflowerPetal, 0.16, px, py, cz - 0.02, { ws: 8, hs: 5, rz: a, sx: 0.52, sy: 1.0, sz: 0.16 });
    }
    // inner ring
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU + 0.2;
      addSphere(batch, mats.sunflowerPetalDark, 0.13, cx + Math.cos(a) * 0.27, cy + Math.sin(a) * 0.27, cz + 0.03, { ws: 7, hs: 4, rz: a, sx: 0.5, sy: 0.86, sz: 0.14 });
    }
  };
  sunflower(3.35, -6.12, 1.72, -0.07, 0.2);
  sunflower(3.56, -5.62, 1.4, 0.08, 0.3);
  sunflower(1.72, -6.02, 1.32, -0.06, 0.12);

  // Daisies, tulips & foliage clumps
  const blossomMats = [mats.blossomPink, mats.blossomYellow, mats.blossomWhite, mats.blossomLilac, mats.blossomRed];
  for (let i = 0; i < 34; i++) {
    const fx = minX + 0.55 + r() * (maxX - minX - 1.1);
    const fz = minZ + 0.5 + r() * (maxZ - minZ - 1.0);
    // keep the sunflower stems clear
    if (Math.hypot(fx - 3.4, fz + 5.9) < 0.35) continue;
    const h = 0.24 + r() * 0.3;
    addCyl(batch, mats.stemGreen, 0.018, 0.024, h, fx, 0.14 + h / 2, fz, { seg: 4, rz: (r() - 0.5) * 0.25 });
    addIco(batch, mats.foliageB, 0.13 + r() * 0.07, fx + (r() - 0.5) * 0.1, 0.22, fz, { detail: 1, sy: 0.75 });
    addIco(batch, blossomMats[Math.floor(r() * blossomMats.length)], 0.075 + r() * 0.045, fx + (r() - 0.5) * 0.08, 0.14 + h, fz + (r() - 0.5) * 0.08, { detail: 0 });
  }
}

// ------------------------------------------------------------
// Rustic field fence + wooden scarecrow
// ------------------------------------------------------------
export function buildFieldBorder(ctx) {
  const { batch, mats } = ctx;
  const r = rng(3131);
  // Back rail fence at z = -0.62 and left fence at x = -11.85
  for (let i = 0; i < 6; i++) {
    const x = -11.85 + i * 2.02;
    addBox(batch, mats.fenceRustic, 0.16, 1.08, 0.16, x, 0.52, -0.64, { rz: (i % 2 ? 1 : -1) * 0.025, uv: [0.2, 1] });
    addCone(batch, mats.fenceRustic, 0.11, 0.16, x, 1.12, -0.64, { rz: (i % 2 ? -1 : 1) * 0.04, seg: 4 });
  }
  addBox(batch, mats.fenceRustic, 10.25, 0.11, 0.09, -6.85, 0.44, -0.59, { rz: 0.012, uv: [6, 0.12] });
  addBox(batch, mats.fenceRustic, 10.25, 0.11, 0.09, -6.85, 0.86, -0.6, { rz: -0.014, uv: [6, 0.12] });
  for (let i = 0; i < 6; i++) {
    const z = -0.64 + i * 1.92;
    addBox(batch, mats.fenceRustic, 0.16, 1.1, 0.16, -11.86, 0.53, z, { rz: (i % 2 ? -1 : 1) * 0.028, uv: [0.2, 1] });
    addCone(batch, mats.fenceRustic, 0.11, 0.16, -11.86, 1.14, z, { seg: 4 });
  }
  for (const [y, tilt] of [[0.44, 0.01], [0.88, -0.012]]) {
    addBox(batch, mats.fenceRustic, 10.2, 0.11, 0.09, -11.8, y, 4.25, { ry: Math.PI / 2, rz: tilt, uv: [6, 0.12] });
  }

  // Scarecrow at the back-left corner
  const SX = -11.65, SZ = 0.35, SY = 0.0;
  addBox(batch, mats.woodDark, 0.12, 2.55, 0.12, SX, 1.27, SZ, { uv: [0.2, 2.4] });
  addBox(batch, mats.woodDark, 1.95, 0.1, 0.09, SX, 1.84, SZ + 0.08, { rz: 0.04 });
  // flannel shirt
  addBox(batch, mats.scarecrowShirt, 0.72, 0.74, 0.34, SX, 1.62, SZ + 0.04, { rz: 0.02, uv: [0.7, 0.7] });
  for (const s of [-1, 1]) {
    addBox(batch, mats.scarecrowShirt, 0.56, 0.24, 0.24, SX + s * 0.56, 1.8, SZ + 0.08, { rz: s * 0.08, uv: [0.5, 0.25] });
    addCone(batch, mats.straw, 0.11, 0.34, SX + s * 0.98, 1.82, SZ + 0.08, { rz: -s * Math.PI / 2, seg: 6 });
  }
  // overalls patch, buttons
  addBox(batch, mats.scarecrowDenim, 0.44, 0.36, 0.36, SX, 1.36, SZ + 0.04, { uv: [0.5, 0.4] });
  addBox(batch, mats.straw, 0.2, 0.2, 0.03, SX + 0.16, 1.66, SZ + 0.22, { rz: 0.2 });
  addBox(batch, mats.straw, 0.16, 0.16, 0.03, SX - 0.18, 1.52, SZ + 0.22, { rz: -0.2 });
  // burlap head
  addSphere(batch, mats.burlap, 0.32, SX, 2.25, SZ + 0.08, { ws: 12, hs: 9, sy: 1.05 });
  addSphere(batch, mats.ink, 0.045, SX - 0.11, 2.31, SZ + 0.36, { ws: 6, hs: 5 });
  addSphere(batch, mats.ink, 0.045, SX + 0.11, 2.31, SZ + 0.36, { ws: 6, hs: 5 });
  addBox(batch, mats.strawDark, 0.22, 0.045, 0.04, SX, 2.13, SZ + 0.37, { rz: 0.08 });
  // stitched smile
  addBox(batch, mats.ink, 0.06, 0.03, 0.03, SX - 0.07, 2.15, SZ + 0.38, { rz: 0.5 });
  addBox(batch, mats.ink, 0.06, 0.03, 0.03, SX + 0.07, 2.15, SZ + 0.38, { rz: -0.5 });
  // straw hat
  addCyl(batch, mats.straw, 0.52, 0.56, 0.055, SX, 2.5, SZ + 0.08, { seg: 14, rx: 0.06, rz: -0.05 });
  addCone(batch, mats.straw, 0.3, 0.42, SX, 2.73, SZ + 0.08, { seg: 12, rx: 0.06, rz: -0.06 });
  addCyl(batch, mats.scarecrowDenim, 0.31, 0.31, 0.07, SX, 2.58, SZ + 0.08, { seg: 12, rx: 0.06, rz: -0.05 });
  // straw poking from cuffs, collar & hem
  for (let i = 0; i < 5; i++) {
    addCone(batch, mats.straw, 0.06, 0.26, SX - 0.24 + i * 0.12, 1.25, SZ + 0.1, { rx: Math.PI + (r() - 0.5) * 0.5, seg: 5 });
  }
}

// ------------------------------------------------------------
// Trees, bushes, rocks & distant peaks
// ------------------------------------------------------------
export function addTree(ctx, x, z, scale, kind, seed, opts = {}) {
  const { batch, mats, heightAt } = ctx;
  const y = (heightAt ? heightAt(x, z) : 0) + (opts.yOffset ?? 0);
  const r = rng(seed * 131 + 7);
  const trunkH = kind === 'pine' ? 2.5 : kind === 'birch' ? 3.1 : 2.9;
  if (kind === 'pine') {
    addCyl(batch, mats.bark, 0.17 * scale, 0.32 * scale, trunkH * scale, x, y + trunkH * scale * 0.5, z, { seg: 7, uv: [1, 2] });
    const layers = 4;
    for (let i = 0; i < layers; i++) {
      const rad = (1.75 - i * 0.34) * scale;
      const h = (2.3 - i * 0.18) * scale;
      const cy = y + (2.25 + i * 1.02) * scale;
      addCone(batch, i % 2 ? mats.foliagePine : mats.foliagePine2, rad, h, x, cy, z, { seg: 8, ry: r() * TAU });
    }
  } else {
    const barkMat = kind === 'birch' ? mats.barkBirch : mats.bark;
    addCyl(batch, barkMat, 0.2 * scale, 0.42 * scale, trunkH * scale, x, y + trunkH * scale * 0.5, z, { seg: 8, uv: kind === 'birch' ? [1, 2.2] : [1.5, 2] });
    // root flare
    addCone(batch, barkMat, 0.55 * scale, 0.5 * scale, x, y + 0.2 * scale, z, { seg: 8, ry: r() * 3 });
    // a couple of branches
    if (kind === 'oak') {
      addCyl(batch, mats.bark, 0.1 * scale, 0.2 * scale, 1.7 * scale, x + 0.52 * scale, y + 3.2 * scale, z + 0.1 * scale, { rz: -0.8, seg: 6 });
      addCyl(batch, mats.bark, 0.08 * scale, 0.17 * scale, 1.5 * scale, x - 0.45 * scale, y + 3.5 * scale, z - 0.18 * scale, { rz: 0.72, seg: 6 });
    }
    const matsList = kind === 'birch' ? [mats.foliageLight, mats.foliageWarm, mats.foliageC] : [mats.foliageA, mats.foliageB, mats.foliageC, mats.foliageB, mats.foliageWarm];
    const n = kind === 'birch' ? 6 : 8;
    const baseY = kind === 'birch' ? 3.5 : 3.7;
    const spread = kind === 'birch' ? 0.95 : 1.45;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + r() * 0.9;
      const rr = (i === 0 ? 0 : (0.45 + r() * 0.65) * spread) * scale;
      const rad = (i === 0 ? 1.9 : 1.1 + r() * 0.62) * scale * (kind === 'birch' ? 0.88 : 1);
      const cy = y + (i === 0 ? baseY + 1.75 : baseY + r() * 1.85) * scale;
      addIco(batch, matsList[Math.floor(r() * matsList.length)], rad, x + Math.cos(a) * rr, cy, z + Math.sin(a) * rr, {
        detail: 1,
        ry: r() * TAU,
        sx: 1.06 + r() * 0.14,
        sy: 0.8 + r() * 0.2,
        sz: 1.0 + r() * 0.14,
      });
    }
  }
}

export function buildTrees(ctx) {
  // Feature trees in and around the playable meadow (with colliders added in world.js)
  const hero = [
    [-15.9, 3.4, 1.28, 'oak', 11],
    [-14.7, -4.6, 1.08, 'birch', 17],
    [-2.6, -15.6, 1.32, 'oak', 23],
    [11.3, 8.6, 1.16, 'oak', 31],
    [18.4, 6.6, 1.24, 'birch', 37],
    [0.7, -18.2, 1.1, 'oak', 41],
    [-18.2, 11.4, 1.24, 'oak', 53],
    [9.9, 13.8, 1.05, 'oak', 59],
    [-13.2, 14.5, 1.12, 'birch', 61],
    [17.0, 14.6, 1.18, 'oak', 67],
    [22.4, -9.6, 1.3, 'oak', 71],
    [-6.0, 17.8, 1.2, 'oak', 73],
    [-4.8, -21.5, 1.38, 'pine', 79],
    [7.6, -22.8, 1.4, 'pine', 83],
    [22.0, -18.3, 1.25, 'pine', 89],
    [-21.5, -12.5, 1.42, 'oak', 97],
  ];
  for (const [x, z, s, kind, seed] of hero) addTree(ctx, x, z, s, kind, seed);
  ctx.heroTrees = hero;

  // Forest belt around the meadow
  const r = rng(424242);
  for (let i = 0; i < 54; i++) {
    const a = (i / 54) * TAU + r() * 0.08;
    const rad = 35.5 + r() * 12;
    const x = Math.cos(a) * rad;
    const z = Math.sin(a) * rad;
    const kind = r() < 0.42 ? 'pine' : r() < 0.85 ? 'oak' : 'birch';
    addTree(ctx, x, z, (kind === 'pine' ? 1.35 : 1.25) + r() * 0.55, kind, 500 + i);
  }
  // A second, bluer ring of trees further out for depth
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU + r() * 0.15 + 0.05;
    const rad = 52 + r() * 14;
    addTree(ctx, Math.cos(a) * rad, Math.sin(a) * rad, 1.5 + r() * 0.6, r() < 0.55 ? 'pine' : 'oak', 900 + i);
  }
}

export function buildBushesAndRocks(ctx) {
  const { batch, mats } = ctx;
  const r = rng(717171);
  const palettes = [mats.foliageA, mats.foliageB, mats.foliageC, mats.foliageDark];
  const blossomMats = [mats.blossomPink, mats.blossomYellow, mats.blossomWhite, mats.blossomLilac];

  // Bush clusters around the farmyard and boundaries
  const bushSpots = [
    [-13.0, 0.7, 0.8], [-13.2, 8.6, 0.75], [-7.6, -7.5, 0.8], [-14.9, -8.2, 1.0],
    [10.6, -7.2, 0.8], [9.9, 3.9, 0.6], [3.3, -4.0, 0.55], [-1.5, -0.8, 0.55],
    [17.8, 2.0, 0.85], [9.5, -4.9, 0.6], [-12.7, 12.3, 0.8], [5.0, 13.0, 0.7],
    [-1.9, 12.4, 0.65], [14.4, 11.5, 0.85], [-18.6, -1.2, 0.9], [20.8, 2.8, 0.9],
    [1.4, -13.6, 0.7], [-7.0, -16.2, 0.9], [9.8, -13.2, 0.7], [-2.9, -8.4, 0.6],
  ];
  for (const [bx, bz, scale] of bushSpots) {
    const y = ctx.heightAt(bx, bz);
    const n = 3 + Math.floor(r() * 3);
    for (let k = 0; k < n; k++) {
      const rad = (0.42 + r() * 0.32) * scale * 1.25;
      addIco(batch, palettes[Math.floor(r() * palettes.length)], rad, bx + (r() - 0.5) * scale * 1.3, y + rad * 0.6, bz + (r() - 0.5) * scale * 1.1, { detail: 1, sy: 0.85 + r() * 0.15, ry: r() * 3 });
    }
    if (r() < 0.65) {
      for (let k = 0; k < 5; k++) {
        addIco(batch, blossomMats[Math.floor(r() * blossomMats.length)], 0.075 + r() * 0.03, bx + (r() - 0.5) * scale * 1.5, y + 0.45 * scale + r() * 0.35, bz + scale * 0.35 + r() * 0.3 * scale, { detail: 0 });
      }
    }
  }

  // Rocks scattered around the meadow, pond and hills
  const rockMats = [mats.rock, mats.rockLight, mats.rockDark];
  for (let i = 0; i < 46; i++) {
    let x = 0, z = 0, ok = false;
    for (let tries = 0; tries < 20 && !ok; tries++) {
      const a = r() * TAU, rad = 6 + Math.sqrt(r()) * 32;
      x = Math.cos(a) * rad; z = Math.sin(a) * rad;
      ok = ctx.isFreeGround(x, z, 1.0);
    }
    if (!ok) continue;
    const y = ctx.heightAt(x, z);
    const rad = 0.22 + r() * 0.5;
    addIco(batch, rockMats[Math.floor(r() * rockMats.length)], rad, x, y + rad * 0.42, z, { detail: 0, sy: 0.6 + r() * 0.3, sx: 0.85 + r() * 0.5, ry: r() * TAU, rz: (r() - 0.5) * 0.4 });
  }
}

export function buildMountains(ctx) {
  const { batch, mats, heightAt } = ctx;
  const r = rng(999111);
  const specs = [
    [-115, -110, 34, 38, 30], [-62, -150, 42, 48, 36], [-12, -128, 26, 30, 26], [48, -155, 48, 54, 40],
    [96, -118, 36, 42, 32], [135, -50, 32, 36, 30], [-150, -40, 30, 34, 28], [-88, -190, 50, 62, 42],
    [12, -200, 44, 50, 38], [112, -190, 52, 58, 44], [160, 20, 34, 38, 32], [-170, 40, 38, 40, 34],
    [-90, 140, 34, 38, 32], [135, 100, 30, 34, 30],
  ];
  specs.forEach(([x, z, rad, h, depth], i) => {
    const y = heightAt(x, z) - 4;
    addCone(batch, i % 2 ? mats.mountainFar : mats.mountain, rad, h, x, y + h / 2, z, { seg: 6 + (i % 3), ry: r() * TAU, sz: depth / rad, detail: 0 });
    // snowy shoulder for a couple of peaks
    if (i === 1 || i === 3 || i === 7) {
      addCone(batch, mats.snow, rad * 0.3, h * 0.26, x, y + h * 0.9, z, { seg: 6, ry: r() * TAU, sz: depth / rad });
    }
  });
}

// ------------------------------------------------------------
// Still-life extras: mailbox, wagon wheel, flower pots
// ------------------------------------------------------------
export function buildYardExtras(ctx) {
  const { batch, mats } = ctx;
  // Mailbox by the lane
  addBox(batch, mats.woodDark, 0.12, 1.15, 0.12, 2.08, 0.57, 5.62, { rz: -0.04 });
  addBox(batch, mats.mailbox, 0.34, 0.28, 0.58, 2.08, 1.22, 5.62, { uv: [0.4, 0.3] });
  addCyl(batch, mats.mailbox, 0.17, 0.17, 0.58, 2.08, 1.36, 5.62, { rx: Math.PI / 2, seg: 10, open: false });
  addBox(batch, mats.terracotta, 0.06, 0.25, 0.06, 2.28, 1.46, 5.5);
  addBox(batch, mats.terracotta, 0.16, 0.1, 0.05, 2.36, 1.55, 5.5);
  // Flower pots by the porch steps
  for (const [px, pz, s] of [[4.18, -5.15, 1], [6.95, -5.2, 0.85]]) {
    addCone(batch, mats.terracotta, 0.28 * s, 0.46 * s, px, 0.23 * s + 0.06, pz, { seg: 9 });
    addCyl(batch, mats.terracotta, 0.31 * s, 0.31 * s, 0.08, px, 0.46 * s + 0.06, pz, { seg: 9 });
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU + 0.4;
      addIco(batch, k % 2 ? mats.foliageB : mats.foliageC, 0.17 * s, px + Math.cos(a) * 0.14 * s, 0.66 * s + 0.06, pz + Math.sin(a) * 0.14 * s, { detail: 1, sy: 0.9 });
      addIco(batch, k % 2 ? mats.blossomPink : mats.blossomYellow, 0.08 * s, px + Math.cos(a) * 0.2 * s, 0.82 * s + 0.06, pz + Math.sin(a) * 0.2 * s, { detail: 0 });
    }
  }
  // Wheelbarrow near the field
  const wx = -1.25, wz = 9.15;
  addBox(batch, mats.wood, 0.85, 0.3, 0.56, wx, 0.55, wz, { rx: 0.16, uv: [0.8, 0.5] });
  addBox(batch, mats.metalDark, 0.95, 0.07, 0.66, wx, 0.42, wz, { rx: 0.14 });
  addCyl(batch, mats.metalDark, 0.27, 0.27, 0.1, wx + 0.15, 0.27, wz + 0.5, { rz: Math.PI / 2, seg: 12 });
  addBox(batch, mats.woodDark, 0.08, 0.08, 1.15, wx - 0.55, 0.66, wz - 0.42, { rx: -0.42 });
  addBox(batch, mats.woodDark, 0.08, 0.08, 0.05, wx - 0.55, 0.88, wz - 0.95, { rx: 0 });
  // some carrots in the barrow
  for (let i = 0; i < 4; i++) {
    addCone(batch, mats.produceCarrot, 0.075, 0.34, wx - 0.22 + i * 0.15, 0.72, wz + (i % 2 ? 0.08 : -0.07), { rx: 0.5, rz: 1.1 + i * 0.15, seg: 6 });
  }
  // Bench near the pond path
  addBox(batch, mats.wood, 1.6, 0.1, 0.45, 9.8, 0.48, -1.35, { ry: 0.35, uv: [1.5, 0.4] });
  addBox(batch, mats.wood, 1.6, 0.42, 0.09, 10.05, 0.8, -1.62, { ry: 0.35, rx: -0.16, uv: [1.5, 0.4] });
  for (const s of [-1, 1]) {
    addBox(batch, mats.woodDark, 0.11, 0.46, 0.42, 9.8 + s * 0.62, 0.25, -1.35 - s * 0.22, { ry: 0.35, uv: [0.2, 0.5] });
    addBox(batch, mats.woodDark, 0.1, 1.0, 0.1, 10.05 + s * 0.62, 0.5, -1.62 - s * 0.22, { ry: 0.35, rx: -0.16, uv: [0.2, 0.9] });
  }
  // A small lantern post at the fork in the path
  addCyl(batch, mats.woodDark, 0.075, 0.1, 2.65, 2.82, 1.32, 4.15, { seg: 8, uv: [0.2, 2.4] });
  addBox(batch, mats.woodDark, 0.62, 0.08, 0.08, 2.56, 2.56, 4.15);
  addCyl(batch, mats.metalDark, 0.014, 0.014, 0.22, 2.32, 2.42, 4.15, { seg: 5 });
  addBox(batch, mats.lantern, 0.19, 0.26, 0.19, 2.32, 2.22, 4.15);
  addBox(batch, mats.metalDark, 0.27, 0.055, 0.27, 2.32, 2.38, 4.15);
  addBox(batch, mats.metalDark, 0.23, 0.05, 0.23, 2.32, 2.06, 4.15);
  // small stone cairn/steps near the seed beds
  addBox(batch, mats.wood, 0.9, 0.16, 0.5, -1.38, 0.08, 4.35, { uv: [0.9, 0.5] });
  // beehive near the garden
  addBox(batch, mats.woodCream, 0.7, 0.2, 0.7, 0.75, 0.68, -5.55, { uv: [0.8, 0.25] });
  addBox(batch, mats.wood, 0.58, 0.42, 0.58, 0.75, 0.95, -5.55, { uv: [0.7, 0.5] });
  addBox(batch, mats.woodCream, 0.66, 0.14, 0.66, 0.75, 1.21, -5.55, { uv: [0.8, 0.2] });
  addCone(batch, mats.beehiveRoof, 0.52, 0.32, 0.75, 1.43, -5.55, { seg: 4, ry: Math.PI / 4 });
  for (const s of [-1, 1]) addBox(batch, mats.woodDark, 0.08, 0.55, 0.08, 0.75 + s * 0.28, 0.3, -5.55);
  addBox(batch, mats.ink, 0.16, 0.05, 0.03, 0.75, 0.86, -5.25);
}
