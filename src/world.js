import * as THREE from 'three';
import {
  WORLD, OFUDA_DEFS, PATH_DEFS, PADS, getPad, getHeight, walkYAt, coastZ,
  POND, SHRINE, BOAT, isScatterable, BOARDWALK
} from './config.js';
import { TAU, clamp, lerp, mulberry32, smoothstep, hash2 } from './utils.js';
import { createEnvironment } from './environment.js';
import {
  createSky, createSea, createDistantRidges, createRain, createMist,
  createFireflies, createLightning
} from './atmosphere.js';
import { createHouse, createShrine } from './buildings.js';
import {
  makeStructureMaterials, createTorii, createStoneLantern, createShimenawa,
  createJizo, createGrave, createHokora, createWell, createBoat, createOfuda,
  createOverlookRailing
} from './structures.js';
import { makeGlowSprite, addBox, addCylinder, setShadow } from './gfx.js';
import {
  makeShojiTexture, makeGlowTexture, makeFogTexture, makePlaqueTexture,
  makeOfudaTexture, makeFoliageTexture, makeBambooLeafTexture, makePlumeTexture
} from './canvases.js';
import { pathDistance } from './physics.js';

// ---------------------------------------------------------------------------
// Collider helpers
// ---------------------------------------------------------------------------
function makeColliders() {
  const circles = [];
  const boxes = [];
  return {
    circles,
    boxes,
    circle(x, z, r) { circles.push({ x, z, r }); return this; },
    box(minX, maxX, minZ, maxZ) { boxes.push({ minX, maxX, minZ, maxZ }); return this; },
    footprint(cx, cz, hx, hz, rotY = 0) {
      // Rotated local rectangle -> axis-aligned world bounds (exact for 90° turns).
      const c = Math.cos(rotY), s = Math.sin(rotY);
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (const [lx, lz] of [[-hx, -hz], [hx, -hz], [-hx, hz], [hx, hz]]) {
        const wx = cx + lx * c + lz * s;
        const wz = cz - lx * s + lz * c;
        minX = Math.min(minX, wx); maxX = Math.max(maxX, wx);
        minZ = Math.min(minZ, wz); maxZ = Math.max(maxZ, wz);
      }
      boxes.push({ minX: minX, maxX, minZ, maxZ });
      return this;
    }
  };
}

// ---------------------------------------------------------------------------
// Vegetation
// ---------------------------------------------------------------------------
function instanced(geo, mat, count) {
  const m = new THREE.InstancedMesh(geo, mat, count);
  m.castShadow = false;
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
}

function buildForest(scene, M, gfx, foliageTex, rng, colliders) {
  const b = WORLD.bounds;
  const trees = [];
  let attempts = 0;
  while (trees.length < 86 && attempts < 3600) {
    attempts++;
    const x = lerp(b.minX - 3.4, b.maxX + 3.4, rng());
    const z = lerp(b.minZ - 1.0, b.maxZ + 3.6, rng());
    if (!isScatterable(x, z, 1.25)) continue;
    if (pathDistance(x, z, PATH_DEFS) < 1.25) continue;
    if (Math.hypot(x - SHRINE.x, z - SHRINE.z) < 11.5) continue;
    if (Math.hypot(x - 0, z - 44.6) < 5.5) continue;
    let ok = true;
    for (const t of trees) if (Math.hypot(t.x - x, t.z - z) < 2.7) { ok = false; break; }
    if (!ok) continue;
    const cedar = rng() < 0.48;
    const height = cedar ? 7.6 + rng() * 4.4 : 4.8 + rng() * 2.4;
    const radius = cedar ? 0.85 + rng() * 0.35 : 0.95 + rng() * 0.42;
    const yaw = rng() * TAU;
    trees.push({ x, z, y: getHeight(x, z), height, radius, cedar, yaw, seed: rng() * 100 });
    if (x > b.minX - 0.5 && x < b.maxX + 0.5 && z > b.minZ - 0.5 && z < b.maxZ + 0.5) {
      colliders.circle(x, z, 0.42);
    }
  }

  const trunkGeo = new THREE.CylinderGeometry(0.55, 1, 1, 6);
  trunkGeo.translate(0, 0.5, 0);
  const trunkMat = gfx.mat('bark', { color: 0x9a8f80, repeat: [1, 3], roughness: 0.95, envMapIntensity: 0.3, normalScale: 1.4 });
  const trunkMesh = instanced(trunkGeo, trunkMat, trees.length);
  trunkMesh.castShadow = false;

  const foliageMat = new THREE.MeshStandardMaterial({
    map: foliageTex, alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.92, metalness: 0,
    color: 0xb9c6b5, envMapIntensity: 0.16
  });
  const cardGeo = new THREE.PlaneGeometry(1, 1);
  const cards = [];
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  trees.forEach((t, i) => {
    dummy.position.set(t.x, t.y - 0.15, t.z);
    dummy.rotation.set(0, t.yaw, 0);
    dummy.scale.set(t.radius, t.height, t.radius);
    dummy.updateMatrix();
    trunkMesh.setMatrixAt(i, dummy.matrix);
    color.setRGB(0.72 + rng() * 0.22, 0.68 + rng() * 0.2, 0.62 + rng() * 0.18);
    trunkMesh.setColorAt(i, color);

    if (t.cedar) {
      // Layered, slightly drooping boughs.
      const levels = 4;
      for (let l = 0; l < levels; l++) {
        const f = 0.42 + l * (0.56 / (levels - 1));
        const y = t.y + t.height * f;
        const w = lerp(4.4, 2.0, l / (levels - 1)) * t.radius * 0.9;
        const h = lerp(3.2, 2.4, l / (levels - 1)) * t.radius;
        for (let k = 0; k < 2; k++) {
          const yaw = t.yaw + l * 0.72 + k * Math.PI / 2;
          cards.push({
            x: t.x + Math.cos(yaw) * 0.2, y, z: t.z + Math.sin(yaw) * 0.2,
            w, h, yaw, tiltX: (rng() - 0.5) * 0.28, tiltZ: (rng() - 0.5) * 0.22,
            tint: [0.72 + rng() * 0.16, 0.84 + rng() * 0.14, 0.72 + rng() * 0.15]
          });
        }
      }
    } else {
      // Broadleaf crown: loose clusters of large leaf cards.
      const count = 7;
      for (let k = 0; k < count; k++) {
        const a = t.yaw + k * 2.399 + rng() * 0.4;
        const rr = k === 0 ? 0.2 : 0.75 + rng() * 1.05;
        const w = lerp(3.3, 4.4, rng()) * t.radius;
        const h = w * (0.78 + rng() * 0.18);
        cards.push({
          x: t.x + Math.cos(a) * rr, y: t.y + t.height * (0.76 + rng() * 0.34),
          z: t.z + Math.sin(a) * rr, w, h, yaw: rng() * TAU,
          tiltX: (rng() - 0.5) * 0.45, tiltZ: (rng() - 0.5) * 0.35,
          tint: [0.78 + rng() * 0.15, 0.87 + rng() * 0.14, 0.7 + rng() * 0.16]
        });
      }
    }
  });
  trunkMesh.instanceMatrix.needsUpdate = true;
  if (trunkMesh.instanceColor) trunkMesh.instanceColor.needsUpdate = true;
  trunkMesh.name = 'forest-trunks';
  scene.add(trunkMesh);

  const foliage = instanced(cardGeo, foliageMat, cards.length);
  cards.forEach((c, i) => {
    dummy.position.set(c.x, c.y, c.z);
    dummy.rotation.set(c.tiltX, c.yaw, c.tiltZ, 'YXZ');
    dummy.scale.set(c.w, c.h, 1);
    dummy.updateMatrix();
    foliage.setMatrixAt(i, dummy.matrix);
    color.setRGB(c.tint[0], c.tint[1], c.tint[2]);
    foliage.setColorAt(i, color);
  });
  foliage.instanceMatrix.needsUpdate = true;
  if (foliage.instanceColor) foliage.instanceColor.needsUpdate = true;
  foliage.name = 'forest-canopy';
  foliage.receiveShadow = false;
  scene.add(foliage);

  // Low understory shrubs and ferns.
  const shrubs = [];
  attempts = 0;
  while (shrubs.length < 95 && attempts < 1800) {
    attempts++;
    const x = lerp(b.minX - 3, b.maxX + 3, rng());
    const z = lerp(b.minZ - 0.5, b.maxZ + 3, rng());
    if (!isScatterable(x, z, 0.7)) continue;
    if (pathDistance(x, z, PATH_DEFS) < 0.9) continue;
    shrubs.push({ x, z, s: 1.0 + rng() * 0.95 });
  }
  const shrubGeo = new THREE.PlaneGeometry(1, 1);
  const shrubMat = new THREE.MeshStandardMaterial({
    map: foliageTex, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.95, color: 0xaebfa8, envMapIntensity: 0.18
  });
  const shrubMesh = instanced(shrubGeo, shrubMat, shrubs.length * 2);
  let si = 0;
  shrubs.forEach((s) => {
    const y = getHeight(s.x, s.z) + s.s * 0.48;
    const baseYaw = rng() * TAU;
    for (let k = 0; k < 2; k++) {
      dummy.position.set(s.x, y, s.z);
      dummy.rotation.set((rng() - 0.5) * 0.25, baseYaw + k * Math.PI / 2, 0, 'YXZ');
      dummy.scale.set(1.7 * s.s, 1.25 * s.s, 1);
      dummy.updateMatrix();
      shrubMesh.setMatrixAt(si, dummy.matrix);
      color.setRGB(0.58 + rng() * 0.18, 0.7 + rng() * 0.16, 0.56 + rng() * 0.16);
      shrubMesh.setColorAt(si, color);
      si++;
    }
  });
  shrubMesh.instanceMatrix.needsUpdate = true;
  if (shrubMesh.instanceColor) shrubMesh.instanceColor.needsUpdate = true;
  shrubMesh.receiveShadow = false;
  shrubMesh.name = 'understory';
  scene.add(shrubMesh);

  return { trees, foliage, trunkMesh, shrubMesh };
}

function buildCamphor(scene, M, gfx, foliageTex, colliders) {
  const x = -14.45, z = 14.05;
  const y = getHeight(x, z);
  const g = new THREE.Group();
  g.name = 'camphor-tree';
  g.position.set(x, y, z);

  const barkMat = gfx.mat('bark', { color: 0x93897a, repeat: [2, 3], roughness: 0.94, envMapIntensity: 0.35, normalScale: 1.55 });
  const trunk = addCylinder(g, 0.74, 1.22, 4.9, barkMat, 0, 2.32, 0, 12);
  trunk.castShadow = true;
  // flared roots
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.25;
    const dir = new THREE.Vector3(Math.cos(a) * 0.86, -0.24, Math.sin(a) * 0.86).normalize();
    const len = 2.1 + (i % 3) * 0.32;
    const root = addCylinder(g, 0.11, 0.4, len, barkMat, Math.cos(a) * 1.05, 0.34, Math.sin(a) * 1.05, 7);
    root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    root.castShadow = true;
  }
  // sweeping boughs
  const branchTips = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.55;
    const up = 0.42 + (i % 2) * 0.16;
    const dir = new THREE.Vector3(Math.cos(a) * 0.9, up, Math.sin(a) * 0.9).normalize();
    const len = 4.2 + (i % 3) * 0.5;
    const base = new THREE.Vector3(0, 3.75 + (i % 2) * 0.45, 0);
    const c = base.clone().addScaledVector(dir, len * 0.5);
    const br = addCylinder(g, 0.12, 0.36, len, barkMat, c.x, c.y, c.z, 8);
    br.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    br.castShadow = true;
    branchTips.push(base.clone().addScaledVector(dir, len * 0.88));
  }
  // dense, layered canopy
  const leafMat = new THREE.MeshStandardMaterial({
    map: foliageTex, alphaTest: 0.32, side: THREE.DoubleSide, roughness: 0.9,
    color: 0xd2dfca, envMapIntensity: 0.25
  });
  const rng = mulberry32(31337);
  const clusters = [];
  for (const tip of branchTips) {
    clusters.push([tip.x, tip.y + 0.3, tip.z]);
    clusters.push([tip.x * 0.7 + (rng() - 0.5), tip.y + 1.35, tip.z * 0.7 + (rng() - 0.5)]);
  }
  clusters.push([0, 8.9, 0], [0, 10.0, 0], [1.6, 8.2, -1.0], [-1.8, 8.1, 1.1], [0.8, 7.5, 2.5], [-1.0, 7.4, -2.4]);
  const cardGeo = new THREE.PlaneGeometry(1, 1);
  const tint = new THREE.Color();
  for (let i = 0; i < clusters.length; i++) {
    const [cx, cy, cz] = clusters[i];
    for (let k = 0; k < 2; k++) {
      const w = 3.6 + rng() * 2.1;
      const mesh = new THREE.Mesh(cardGeo, leafMat.clone());
      mesh.material.color.setRGB(0.78 + rng() * 0.16, 0.88 + rng() * 0.12, 0.72 + rng() * 0.14);
      mesh.position.set(cx + (rng() - 0.5) * 0.6, cy + (rng() - 0.5) * 0.5, cz + (rng() - 0.5) * 0.6);
      mesh.rotation.set((rng() - 0.5) * 0.5, rng() * TAU + k * 1.57, (rng() - 0.5) * 0.35, 'YXZ');
      mesh.scale.set(w, w * (0.72 + rng() * 0.2), 1);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      g.add(mesh);
    }
  }
  // sacred rope around the trunk
  const rope = createShimenawa(M, { radius: 1.27, tube: 0.06, y: 2.38, count: 7, shideScale: 0.62, spread: 0.6 });
  g.add(rope);
  // small offering shelf + stone markers at the roots
  addBox(g, 1.05, 0.12, 0.5, M.stoneDark, 1.25, 0.52, -0.75, 0, 0.55, 0.04);
  addBox(g, 0.28, 0.52, 0.28, M.stoneMoss, 1.12, 0.3, -0.68, 0, 0.55, 0.03);

  scene.add(g);
  colliders.circle(x, z, 1.5);
  return g;
}

function buildBambooGrove(scene, gfx, bambooTex, colliders) {
  const rng = mulberry32(8801);
  const cx = 27.5, cz = -5.8;
  const ofuda = OFUDA_DEFS.find((o) => o.id === 'bamboo');
  const stalks = [];
  let attempts = 0;
  while (stalks.length < 54 && attempts < 900) {
    attempts++;
    const a = rng() * TAU;
    const rr = Math.sqrt(rng()) * 0.96;
    const x = cx + Math.cos(a) * rr * 5.1;
    const z = cz + Math.sin(a) * rr * 4.6;
    if (pathDistance(x, z, PATH_DEFS) < 1.1) continue;
    if (Math.hypot(x - ofuda.x, z - ofuda.z) < 1.55) continue;
    let ok = true;
    for (const s of stalks) if (Math.hypot(s.x - x, s.z - z) < 0.55) { ok = false; break; }
    if (!ok) continue;
    stalks.push({ x, z, y: getHeight(x, z), h: 6.6 + rng() * 3.6, s: 0.82 + rng() * 0.42, rotZ: (rng() - 0.5) * 0.09, rotX: (rng() - 0.5) * 0.08, yaw: rng() * TAU });
  }

  const stalkGeo = new THREE.CylinderGeometry(0.062, 0.082, 1, 6);
  stalkGeo.translate(0, 0.5, 0);
  const stalkMat = new THREE.MeshStandardMaterial({ color: 0x7a9a60, roughness: 0.52, metalness: 0, envMapIntensity: 0.6 });
  const stalkMesh = instanced(stalkGeo, stalkMat, stalks.length);
  stalkMesh.castShadow = false;
  stalkMesh.receiveShadow = false;
  const nodeGeo = new THREE.CylinderGeometry(1, 1, 1, 6);
  const nodeMat = new THREE.MeshStandardMaterial({ color: 0x4c6438, roughness: 0.7 });
  const nodeLevels = [0.24, 0.43, 0.62, 0.8];
  const nodeMesh = instanced(nodeGeo, nodeMat, stalks.length * nodeLevels.length);
  const leafMat = new THREE.MeshStandardMaterial({
    map: bambooTex, alphaTest: 0.28, side: THREE.DoubleSide, roughness: 0.9, color: 0xcfe0c0, envMapIntensity: 0.2
  });
  const leafGeo = new THREE.PlaneGeometry(1, 1);
  const leafCount = stalks.length * 3;
  const leafMesh = instanced(leafGeo, leafMat, leafCount);
  leafMesh.receiveShadow = false;

  const dummy = new THREE.Object3D();
  const euler = new THREE.Euler();
  const v = new THREE.Vector3();
  const color = new THREE.Color();
  let ni = 0, li = 0;
  stalks.forEach((st, i) => {
    const leanX = Math.sin(st.rotZ) * 0 + 0; // keep simple euler lean
    dummy.position.set(st.x, st.y - 0.08, st.z);
    dummy.rotation.set(st.rotX, st.yaw, st.rotZ);
    dummy.scale.set(st.s, st.h, st.s);
    dummy.updateMatrix();
    stalkMesh.setMatrixAt(i, dummy.matrix);
    color.setHSL(0.25 + rng() * 0.05, 0.24 + rng() * 0.16, 0.5 + rng() * 0.16);
    stalkMesh.setColorAt(i, color);
    euler.set(st.rotX, st.yaw, st.rotZ);
    for (const lv of nodeLevels) {
      v.set(0, lv * st.h, 0).applyEuler(euler);
      dummy.position.set(st.x + v.x, st.y - 0.08 + v.y, st.z + v.z);
      dummy.rotation.set(st.rotX, st.yaw, st.rotZ);
      const ns = st.s * (1 - lv * 0.28);
      dummy.scale.set(0.092 * ns, 0.05, 0.092 * ns);
      dummy.updateMatrix();
      nodeMesh.setMatrixAt(ni++, dummy.matrix);
    }
    for (let k = 0; k < 3; k++) {
      const lv = 0.55 + k * 0.16 + rng() * 0.06;
      v.set(Math.cos(st.yaw + k * 2.1) * 0.16, lv * st.h, Math.sin(st.yaw + k * 2.1) * 0.16).applyEuler(euler);
      dummy.position.set(st.x + v.x, st.y - 0.08 + v.y, st.z + v.z);
      dummy.rotation.set((rng() - 0.5) * 0.7, rng() * TAU, (rng() - 0.5) * 0.55, 'YXZ');
      const sc = 1.25 + rng() * 1.15;
      dummy.scale.set(sc, sc, 1);
      dummy.updateMatrix();
      leafMesh.setMatrixAt(li, dummy.matrix);
      color.setRGB(0.72 + rng() * 0.22, 0.85 + rng() * 0.15, 0.6 + rng() * 0.18);
      leafMesh.setColorAt(li, color);
      li++;
    }
  });
  stalkMesh.instanceMatrix.needsUpdate = true;
  if (stalkMesh.instanceColor) stalkMesh.instanceColor.needsUpdate = true;
  nodeMesh.instanceMatrix.needsUpdate = true;
  leafMesh.instanceMatrix.needsUpdate = true;
  if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
  stalkMesh.name = 'bamboo-stalks';
  const group = new THREE.Group();
  group.name = 'bamboo-grove';
  group.add(stalkMesh, nodeMesh, leafMesh);
  scene.add(group);
  return { group, stalks };
}

function buildReedsAndRocks(scene, gfx, plumeTex, rng) {
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const cards = [];

  // Reeds around the pond, leaving the boardwalk and path clear.
  const bw = BOARDWALK.pts;
  const segDist = (px, pz, ax, az, bx, bz) => {
    const vx = bx - ax, vz = bz - az;
    const l2 = vx * vx + vz * vz || 1;
    const t = clamp(((px - ax) * vx + (pz - az) * vz) / l2);
    return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
  };
  let tries = 0;
  while (cards.length < 150 && tries < 1200) {
    tries++;
    const a = rng() * TAU;
    const rr = 1.01 + rng() * 0.26;
    const x = POND.x + Math.cos(a) * POND.rx * rr;
    const z = POND.z + Math.sin(a) * POND.rz * rr;
    if (segDist(x, z, bw[0][0], bw[0][1], bw[1][0], bw[1][1]) < 1.7) continue;
    if (pathDistance(x, z, PATH_DEFS) < 0.55) continue;
    if (Math.hypot(x - 13.3, z - 15.05) < 1.6) continue;
    cards.push({ x, z, y: getHeight(x, z), s: 1.0 + rng() * 0.85, kind: 'reed' });
  }
  // Tall susuki plumes along the cliff edge and scattered on the hillside.
  let cliffTries = 0;
  while (cards.length < 330 && cliffTries < 1400) {
    cliffTries++;
    const x = lerp(-35, 33, rng());
    const off = 1.3 + rng() * 3.2;
    const z = coastZ(x) + off;
    if (z > 46 || z < -36) continue;
    if (Math.hypot(x - SHRINE.x, z + 29) < 11) continue;
    if (pathDistance(x, z, PATH_DEFS) < 0.75) continue;
    let onPad = false;
    for (const p of PADS) {
      if (Math.hypot((x - p.x) / (p.rx * 0.95), (z - p.z) / (p.rz * 0.95)) < 1) { onPad = true; break; }
    }
    if (onPad) continue;
    if (getHeight(x, z) < 3.2) continue;
    cards.push({ x, z, y: getHeight(x, z), s: 1.15 + rng() * 0.95, kind: 'plume' });
  }
  // Extra hillside plumes.
  let hillTries = 0;
  while (cards.length < 430 && hillTries < 1000) {
    hillTries++;
    const x = lerp(-34, 32, rng());
    const z = lerp(-18, 46, rng());
    if (!isScatterable(x, z, 0.95)) continue;
    if (rng() < 0.5) continue;
    cards.push({ x, z, y: getHeight(x, z), s: 0.9 + rng() * 0.8, kind: 'plume' });
  }

  const plumeMat = new THREE.MeshStandardMaterial({
    map: plumeTex, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.95, color: 0xc9bfa6,
    emissive: 0x2b2417, emissiveIntensity: 0.22, envMapIntensity: 0.16
  });
  const plumeGeo = new THREE.PlaneGeometry(1, 1);
  // origin at bottom of the card
  plumeGeo.translate(0, 0.5, 0);
  const mesh = instanced(plumeGeo, plumeMat, cards.length * 2);
  let idx = 0;
  cards.forEach((c) => {
    const yaw = rng() * TAU;
    for (let k = 0; k < 2; k++) {
      dummy.position.set(c.x, c.y - 0.04, c.z);
      dummy.rotation.set((rng() - 0.5) * 0.2, yaw + k * Math.PI / 2, (rng() - 0.5) * 0.26, 'YXZ');
      dummy.scale.set(0.72 * c.s, 1.55 * c.s, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      const warm = 0.82 + rng() * 0.2;
      color.setRGB(warm, warm * (0.94 + rng() * 0.06), warm * (0.82 + rng() * 0.1));
      mesh.setColorAt(idx, color);
      idx++;
    }
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.receiveShadow = false;
  mesh.name = 'reeds-and-plumes';
  scene.add(mesh);

  // Scattered boulders and stones.
  const rockMat = gfx.mat('rock', { color: 0x7d8585, roughness: 0.92, envMapIntensity: 0.4, normalScale: 1.5 });
  const rockGeo = new THREE.DodecahedronGeometry(0.62, 1);
  const rocks = [];
  tries = 0;
  while (rocks.length < 26 && tries < 500) {
    tries++;
    const x = lerp(WORLD.bounds.minX - 2, WORLD.bounds.maxX + 2, rng());
    const z = lerp(-22, 45, rng());
    if (!isScatterable(x, z, 0.8)) continue;
    if (pathDistance(x, z, PATH_DEFS) < 0.9) continue;
    rocks.push({ x, z, y: getHeight(x, z), s: 0.45 + rng() * 1.0, rot: [rng() * TAU, rng() * TAU, rng() * TAU] });
  }
  // a few shoreline boulders around the pond
  const pondRocks = [[12.8, 17.8, 0.9], [21.9, 12.5, 0.75], [22.9, 18.3, 0.65], [14.4, 12.0, 0.6], [17.2, 19.2, 0.7]];
  for (const [x, z, s] of pondRocks) rocks.push({ x, z, y: getHeight(x, z), s, rot: [rng() * TAU, rng() * TAU, rng() * TAU] });

  const rockMesh = instanced(rockGeo, rockMat, rocks.length);
  rockMesh.castShadow = true;
  rocks.forEach((r, i) => {
    dummy.position.set(r.x, r.y + r.s * 0.24, r.z);
    dummy.rotation.set(r.rot[0], r.rot[1], r.rot[2]);
    dummy.scale.set(r.s, r.s * (0.55 + rng() * 0.35), r.s * (0.75 + rng() * 0.4));
    dummy.updateMatrix();
    rockMesh.setMatrixAt(i, dummy.matrix);
  });
  rockMesh.instanceMatrix.needsUpdate = true;
  rockMesh.name = 'rocks';
  scene.add(rockMesh);

  // Lily pads on the pond.
  const padMat = new THREE.MeshStandardMaterial({ color: 0x3f5e3f, roughness: 0.72, side: THREE.DoubleSide, envMapIntensity: 0.45 });
  const padGeo = new THREE.CircleGeometry(1, 10);
  const pads = [];
  tries = 0;
  while (pads.length < 26 && tries < 300) {
    tries++;
    const a = rng() * TAU, rr = Math.sqrt(rng()) * 0.82;
    const x = POND.x + Math.cos(a) * POND.rx * rr;
    const z = POND.z + Math.sin(a) * POND.rz * rr;
    if (segDist(x, z, bw[0][0], bw[0][1], bw[1][0], bw[1][1]) < 1.2) continue;
    if (Math.hypot(x - BOAT.x, z - BOAT.z) < 1.9) continue;
    pads.push({ x, z, s: 0.15 + rng() * 0.2, yaw: rng() * TAU });
  }
  const padMesh = instanced(padGeo, padMat, pads.length);
  pads.forEach((p, i) => {
    dummy.position.set(p.x, POND.waterY + 0.015, p.z);
    dummy.rotation.set(-Math.PI / 2, 0, p.yaw);
    dummy.scale.set(p.s, p.s * 0.85, 1);
    dummy.updateMatrix();
    padMesh.setMatrixAt(i, dummy.matrix);
  });
  padMesh.instanceMatrix.needsUpdate = true;
  padMesh.castShadow = false;
  padMesh.renderOrder = 4;
  scene.add(padMesh);
}

function buildCemetery(scene, M, glowTex, rng, colliders) {
  const ofuda = OFUDA_DEFS.find((o) => o.id === 'grave');
  const hok = createHokora(M, glowTex);
  const hx = 26.9, hz = 4.4;
  hok.group.position.set(hx, getHeight(hx, hz), hz);
  hok.group.rotation.y = Math.atan2(23.3 - hx, 2.2 - hz);
  scene.add(hok.group);
  colliders.circle(hx, hz, 0.85);

  const graves = [];
  let tries = 0;
  while (graves.length < 17 && tries < 500) {
    tries++;
    const a = rng() * TAU, rr = Math.sqrt(rng()) * 0.92;
    const x = 23.9 + Math.cos(a) * rr * 5.1;
    const z = 2.5 + Math.sin(a) * rr * 4.5;
    if (pathDistance(x, z, PATH_DEFS) < 1.35) continue;
    if (Math.hypot(x - ofuda.x, z - ofuda.z) < 1.55) continue;
    if (Math.hypot(x - hx, z - hz) < 1.6) continue;
    if (Math.hypot(x - 23.3, z - 3.3) < 1.8) continue;
    let ok = true;
    for (const g of graves) if (Math.hypot(g.x - x, g.z - z) < 1.45) { ok = false; break; }
    if (!ok) continue;
    graves.push({ x, z, style: Math.floor(rng() * 3), scale: 0.82 + rng() * 0.28, tilt: (rng() - 0.5) * 0.14, yaw: (rng() - 0.5) * 0.5 });
  }
  for (const gr of graves) {
    const grave = createGrave(M, gr);
    const y = getHeight(gr.x, gr.z);
    grave.position.set(gr.x, y, gr.z);
    scene.add(grave);
    colliders.circle(gr.x, gr.z, 0.62 * gr.scale);
  }
  // A trio of Jizō watching the graves.
  const jiz = [[20.6, 1.2, 0.4], [21.7, 0.5, 1.05, 1.05, true], [19.7, 2.2, 0.25]];
  for (const [x, z, yaw, scale = 0.9, cap = false] of jiz) {
    const j = createJizo(M, { scale, tilt: (rng() - 0.5) * 0.05, cap });
    j.position.set(x, getHeight(x, z), z);
    j.rotation.y = yaw;
    scene.add(j);
    colliders.circle(x, z, 0.4);
  }
  return { graves, hokora: hok };
}

function buildJizoGrove(scene, M, glowTex, colliders) {
  const pad = getPad('jizo');
  const hok = createHokora(M, glowTex);
  const hx = -25.3, hz = 5.1;
  hok.group.position.set(hx, getHeight(hx, hz), hz);
  hok.group.rotation.y = Math.PI / 2 + 0.15;
  hok.group.scale.setScalar(1.1);
  scene.add(hok.group);
  colliders.circle(hx, hz, 0.95);

  const defs = [
    [-25.2, 2.6, -0.75, 0.95], [-26.5, 4.2, 0.55, 0.9], [-26.1, 6.5, -0.45, 1.0],
    [-24.3, 7.7, 0.8, 0.92], [-22.6, 8.5, -0.85, 1.05], [-20.9, 7.8, 0.5, 0.88],
    [-18.8, 6.7, -0.55, 0.96], [-19.6, 2.3, 0.6, 0.9], [-20.7, 2.0, -0.3, 1.0]
  ];
  defs.forEach(([x, z, tilt, scale], i) => {
    const j = createJizo(M, { scale, tilt, cap: i % 4 === 1 });
    j.position.set(x, getHeight(x, z), z);
    j.rotation.y = Math.atan2(pad.x - x, pad.z - z) + 0.2;
    // sit slightly above actual terrain; pads are flat here
    scene.add(j);
    colliders.circle(x, z, 0.38);
  });
}

// ---------------------------------------------------------------------------
// World assembly
// ---------------------------------------------------------------------------
export function createWorld(scene, renderer, gfx, audio) {
  const colliders = makeColliders();
  const rng = mulberry32(20261222);

  // Canvas textures (fonts are already loaded by the caller).
  const glowTex = makeGlowTexture();
  const fogTex = makeFogTexture();
  const shojiTex = makeShojiTexture();
  const plaqueTex = makePlaqueTexture();
  const foliageTex = makeFoliageTexture();
  const bambooTex = makeBambooLeafTexture();
  const plumeTex = makePlumeTexture();
  const M = makeStructureMaterials(gfx);

  // --- Atmosphere -----------------------------------------------------------
  const sky = createSky(scene);
  const sea = createSea(scene);
  createDistantRidges(scene);
  const rain = createRain(scene, 1900);
  const mist = createMist(scene, fogTex);
  const fireflies = createFireflies(scene, glowTex);
  const lightning = createLightning(scene, sky, sea, rain, audio);
  mist.forEach((m) => { m.sprite.material.depthTest = true; });

  scene.fog = new THREE.FogExp2(0x0e1f2a, 0.0175);

  // --- Lights ---------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0x55728e, 0x1b1d1a, 0.78);
  scene.add(hemi);
  const moonLight = new THREE.DirectionalLight(0xa9c3e4, 1.55);
  moonLight.position.set(28, 48, 34);
  moonLight.target.position.set(0, 6, 4);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.left = -44;
  moonLight.shadow.camera.right = 44;
  moonLight.shadow.camera.top = 46;
  moonLight.shadow.camera.bottom = -46;
  moonLight.shadow.camera.near = 2;
  moonLight.shadow.camera.far = 130;
  moonLight.shadow.bias = -0.0007;
  moonLight.shadow.normalBias = 0.05;
  scene.add(moonLight, moonLight.target);
  const rimLight = new THREE.DirectionalLight(0x6f9bc9, 0.5);
  rimLight.position.set(-24, 28, -42);
  scene.add(rimLight);
  const dawnLight = new THREE.DirectionalLight(0xffb07a, 0);
  dawnLight.position.set(34, 9, -94);
  scene.add(dawnLight);

  // --- Environment ----------------------------------------------------------
  const environment = createEnvironment(scene, gfx);

  // --- Houses ---------------------------------------------------------------
  const houseLights = [];
  const houseDefs = [
    { pad: 'houseA', x: -11.2, z: 21.7, rotY: Math.PI / 2, opts: { width: 6.8, depth: 4.8, wallH: 2.8, roof: 'thatch', thatch: true, litCols: [1, 2, 3], lantern: true, lanternIntensity: 13 } },
    { pad: 'houseB', x: 11.2, z: 21.6, rotY: -Math.PI / 2, opts: { width: 6.4, depth: 4.6, wallH: 2.72, roof: 'tile', litCols: [0, 1], lantern: true, lanternIntensity: 9, twoTone: true } },
    { pad: 'houseC', x: -12.2, z: 0.8, rotY: Math.PI / 2, opts: { width: 6.8, depth: 4.9, wallH: 2.75, roof: 'tile', abandoned: true, cradle: true, litCols: [] } },
    { pad: 'houseD', x: 12.2, z: -1.2, rotY: -Math.PI / 2, opts: { width: 6.2, depth: 4.6, wallH: 2.65, roof: 'thatch', thatch: true, abandoned: true, ruined: true, litCols: [] } },
    { pad: 'houseE', x: -3.2, z: -7.9, rotY: Math.PI / 2, opts: { width: 5.8, depth: 4.4, wallH: 2.6, roof: 'tile', litCols: [1], lantern: true, lanternIntensity: 10 } }
  ];
  const houses = houseDefs.map((hd) => {
    const p = getPad(hd.pad);
    const h = createHouse(M, { ...hd.opts, glowTex, shojiTex });
    h.group.position.set(hd.x, p.y, hd.z);
    h.group.rotation.y = hd.rotY;
    scene.add(h.group);
    // footprint including the engawa veranda
    const hx = hd.opts.width / 2 + 0.42;
    const hzMin = -hd.opts.depth / 2 - 0.45;
    const hzMax = hd.opts.depth / 2 + 1.28;
    const hzCenter = (hzMin + hzMax) / 2;
    const hzHalf = (hzMax - hzMin) / 2;
    // footprint() expects a local rectangle centred at cx,cz; fold the z offset in.
    const c = Math.cos(hd.rotY), s = Math.sin(hd.rotY);
    colliders.footprint(hd.x + hzCenter * s, hd.z + hzCenter * c, hx, hzHalf, hd.rotY);
    if (h.light) houseLights.push({ light: h.light, base: h.light.intensity, phase: rng() * TAU });
    return { ...hd, ...h, padY: p.y };
  });

  // --- Shrine ---------------------------------------------------------------
  const ofudaTextures = {};
  for (const def of OFUDA_DEFS) ofudaTextures[def.id] = makeOfudaTexture(def.kanji);
  const sealMats = OFUDA_DEFS.map((def) => new THREE.MeshStandardMaterial({
    map: ofudaTextures[def.id], color: 0x4e4a41, roughness: 0.85,
    emissive: 0xffc167, emissiveMap: ofudaTextures[def.id], emissiveIntensity: 0.02, side: THREE.DoubleSide
  }));
  const shrine = createShrine(M, { shojiTex, plaqueTex, glowTex, sealMats });
  scene.add(shrine.group);
  const H = SHRINE.honden, B = SHRINE.bell;
  // Shrine collision: honden, offering box, bell posts, railings.
  colliders.box(H.x - 3.05, H.x + 3.05, H.z - 1.85, H.z + 1.85);
  colliders.box(-25.5, -23.7, -27.65, -26.75);
  colliders.circle(B.x - 1.02, B.z, 0.32);
  colliders.circle(B.x + 1.02, B.z, 0.32);
  colliders.circle(B.x, B.z, 0.38);
  colliders.box(-27.05 - 0.16, -27.05 + 0.16, -30.95, -26.12);
  colliders.box(-19.35 - 0.16, -19.35 + 0.16, -30.95, -26.12);
  colliders.box(-27.05, -19.35, -30.95 - 0.16, -30.95 + 0.16);
  colliders.box(-27.05, -25.42, -26.12 - 0.16, -26.12 + 0.16);
  colliders.box(-20.98, -19.35, -26.12 - 0.16, -26.12 + 0.16);
  // Block the narrow ledge between the deck and the cliff edge.
  colliders.box(-29.6, -27.35, -31.8, -25.6);
  colliders.box(-19.05, -17.0, -31.8, -25.6);
  const hondenLight = shrine.hondenLight;
  const shrineLightInfo = { light: hondenLight, base: hondenLight.intensity, phase: 0.7 };

  // --- Torii gates ----------------------------------------------------------
  const toriiEntrance = createTorii(M, { height: 6.4, width: 5.5, plaqueTex, shide: true });
  const t1x = 0.42, t1z = 35.8;
  toriiEntrance.position.set(t1x, getHeight(t1x, t1z) - 0.04, t1z);
  toriiEntrance.rotation.y = 0.025;
  scene.add(toriiEntrance);
  for (const side of [-1, 1]) {
    const wx = t1x + side * (5.5 / 2) * Math.cos(0.025);
    const wz = t1z - side * (5.5 / 2) * Math.sin(0.025);
    colliders.circle(wx, wz, 0.42);
  }
  const toriiShrine = createTorii(M, { height: 5.3, width: 4.7, plaqueTex, shide: true });
  const t2x = -23.3, t2z = -21.9;
  toriiShrine.position.set(t2x, getHeight(t2x, t2z) - 0.04, t2z);
  toriiShrine.rotation.y = -0.06;
  scene.add(toriiShrine);
  for (const side of [-1, 1]) {
    const wx = t2x + side * (4.7 / 2) * Math.cos(-0.06);
    const wz = t2z - side * (4.7 / 2) * Math.sin(-0.06);
    colliders.circle(wx, wz, 0.4);
  }

  // --- Stone lanterns -------------------------------------------------------
  const lanternDefs = [
    // village square
    [5.0, 13.6, 1.0, true, 13, 0.4], [-5.5, 14.1, 1.0, true, 12, 2.1], [3.9, 6.8, 0.95, false, 0, 1.2],
    // shrine approach
    [-26.5, -14.1, 1.05, true, 13, 0.8], [-21.1, -16.1, 1.0, true, 12, 1.9],
    [-26.2, -20.5, 1.0, false, 0, 2.6], [-20.5, -22.1, 1.0, false, 0, 3.3],
    // others
    [-18.9, 4.5, 0.95, false, 0, 0.9], [12.7, 12.1, 0.95, false, 0, 2.0], [26.0, 7.4, 0.95, false, 0, 4.1]
  ];
  const lanterns = [];
  lanternDefs.forEach(([x, z, scale, lit, intensity, yaw], i) => {
    const l = createStoneLantern(M, glowTex, { scale, light: lit, intensity, glowSize: 2.2, glowOpacity: lit ? 0.55 : 0.36 });
    const y = getHeight(x, z);
    l.group.position.set(x, y, z);
    l.group.rotation.y = yaw;
    scene.add(l.group);
    colliders.circle(x, z, 0.45 * scale);
    lanterns.push({ ...l, baseIntensity: intensity, baseGlow: l.glow.material.opacity, phase: i * 1.37, lit });
  });

  // --- Well, boat, overlook, cemetery, Jizō, camphor ------------------------
  const well = createWell(M, glowTex);
  const wellX = -4.35, wellZ = 12.85;
  well.group.position.set(wellX, getHeight(wellX, wellZ), wellZ);
  well.group.rotation.y = 0.35;
  scene.add(well.group);
  colliders.circle(wellX, wellZ, 1.38);
  const wellLight = new THREE.PointLight(0xffa55a, 5.5, 7, 2);
  wellLight.position.set(wellX + 0.2, getHeight(wellX, wellZ) + 1.7, wellZ + 0.5);
  scene.add(wellLight);

  const boat = createBoat(M, glowTex);
  boat.group.position.set(BOAT.x, BOAT.baseY, BOAT.z);
  boat.group.rotation.y = BOAT.yaw;
  scene.add(boat.group);
  // small blocky hull collider (oriented roughly along the pond)
  colliders.footprint(BOAT.x, BOAT.z, 1.85, 0.72, BOAT.yaw);
  boat.baseGlow = boat.glow.material.opacity;
  const boatLight = new THREE.PointLight(0xff8550, 4.5, 7.5, 2);
  boatLight.position.set(BOAT.x - 1.2, BOAT.baseY + 1.55, BOAT.z);
  scene.add(boatLight);

  const overlook = createOverlookRailing(M);
  const oX = 12.0, oZ = -19.55, oY = getHeight(oX, oZ);
  overlook.position.set(oX, oY, oZ);
  scene.add(overlook);
  colliders.box(oX - 4.45, oX + 4.45, oZ - 0.18, oZ + 0.18);

  buildJizoGrove(scene, M, glowTex, colliders);
  const cemetery = buildCemetery(scene, M, glowTex, rng, colliders);
  const camphor = buildCamphor(scene, M, gfx, foliageTex, colliders);

  // boardwalk posts so it feels solid
  {
    const [a, b] = BOARDWALK.pts;
    const dx = b[0] - a[0], dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const yaw = Math.atan2(-dz, dx);
    const c = Math.cos(yaw), s = Math.sin(yaw);
    for (const lx of [-len / 2 + 0.35, 0, len / 2 - 0.35]) {
      for (const lz of [-0.9, 0.9]) {
        const wx = (a[0] + b[0]) / 2 + lx * c + lz * s;
        const wz = (a[1] + b[1]) / 2 - lx * s + lz * c;
        colliders.circle(wx, wz, 0.18);
      }
    }
  }

  // --- Vegetation -----------------------------------------------------------
  const forest = buildForest(scene, M, gfx, foliageTex, rng, colliders);
  const bamboo = buildBambooGrove(scene, gfx, bambooTex, colliders);
  buildReedsAndRocks(scene, gfx, plumeTex, rng);

  // --- Ofuda (seven seals) --------------------------------------------------
  const faceYaw = {
    well: 0.15, cradle: Math.PI / 2, boat: -Math.PI / 2 + 0.08,
    grave: 0.2, bamboo: 0.55, overlook: 0.05, tree: Math.PI / 2 - 0.15
  };
  const ofuda = OFUDA_DEFS.map((def, index) => {
    const mesh = createOfuda(M, def, glowTex, ofudaTextures[def.id]);
    let y;
    if (def.useBoat) y = BOAT.baseY + 1.05;
    else y = getHeight(def.x, def.z) + def.yOff;
    const yaw = faceYaw[def.id] ?? 0;
    mesh.position.set(def.x, y, def.z);
    mesh.rotation.y = yaw;
    scene.add(mesh);
    const halo = mesh.userData.halo;
    return { def, index, mesh, collected: false, baseY: y, baseYaw: yaw, haloBase: halo ? halo.scale.x : 1 };
  });

  // --- Flicker / update -----------------------------------------------------
  const nightFog = new THREE.Color(0x0e1f2a);
  const dawnFog = new THREE.Color(0x9b817d);
  const flashFog = new THREE.Color(0x4b6074);
  const hemiNightSky = new THREE.Color(0x55728e);
  const hemiDawnSky = new THREE.Color(0xffc8a2);
  const hemiNightGround = new THREE.Color(0x1b1d1a);
  const hemiDawnGround = new THREE.Color(0x59463c);
  let dawn = 0;
  const tmpColor = new THREE.Color();

  function setDawn(v) {
    dawn = clamp(v);
    sky.uniforms.uDawn.value = dawn;
    sea.uniforms.uDawn.value = dawn;
    sky.uniforms.uCloudCover.value = lerp(0.02, 0.12, dawn);
    rain.uniforms.uOpacity.value = lerp(0.42, 0.035, dawn);
    hemi.color.copy(hemiNightSky).lerp(hemiDawnSky, dawn * 0.85);
    hemi.groundColor.copy(hemiNightGround).lerp(hemiDawnGround, dawn * 0.85);
    hemi.intensity = lerp(0.78, 1.05, dawn);
    moonLight.intensity = lerp(1.55, 0.45, dawn);
    rimLight.intensity = lerp(0.5, 0.15, dawn);
    dawnLight.intensity = dawn * 2.6;
    fireflies.points.material.opacity = lerp(0.9, 0.15, dawn);
    environment.group.traverse((o) => {
      if (o.isMesh && o.material && o.material.envMapIntensity !== undefined && o.name !== 'cliff' && o.name !== 'terrain') {
        // no-op hint; individual materials keep their own wet look
      }
    });
    scene.fog.density = lerp(0.0175, 0.0072, dawn);
  }

  function setSealCollected(index) {
    const mat = sealMats[index];
    if (!mat) return;
    mat.color.setHex(0xffffff);
    mat.emissiveIntensity = 1.6;
  }

  function update(dt, t, camera, opts = {}) {
    const allowLightning = opts.allowLightning !== false;
    environment.update(dt);
    sky.uniforms.uTime.value = t;
    sea.uniforms.uTime.value = t;
    rain.uniforms.uTime.value = t;
    if (camera) rain.uniforms.uCamPos.value.copy(camera.position);

    const flash = lightning.update(dt, null, allowLightning);
    tmpColor.copy(nightFog).lerp(dawnFog, dawn);
    tmpColor.lerp(flashFog, clamp(flash * 0.8 * (1 - dawn * 0.5), 0, 1));
    scene.fog.color.copy(tmpColor);

    // drifting mist
    for (const m of mist) {
      const s = m.sprite;
      s.position.x = m.baseX + Math.sin(t * m.speed * 2.1 + m.phase) * 1.7;
      s.position.z = m.baseZ + Math.cos(t * m.speed * 1.7 + m.phase * 1.3) * 1.0;
      s.material.opacity = m.baseOp * (0.8 + 0.28 * Math.sin(t * m.speed * 5 + m.phase)) * (1 - dawn * 0.55);
    }
    fireflies.update(t);

    // Flicker the warm lanterns and shrine lights.
    for (const h of houseLights) {
      h.light.intensity = h.base * (0.9 + 0.07 * Math.sin(t * 5.7 + h.phase) + 0.035 * Math.sin(t * 15.3 + h.phase * 2.3));
    }
    shrineLightInfo.light.intensity = shrineLightInfo.base * (0.9 + 0.08 * Math.sin(t * 4.6 + 0.7) + 0.04 * Math.sin(t * 13.1));
    for (const l of lanterns) {
      if (l.light) l.light.intensity = l.baseIntensity * (0.88 + 0.09 * Math.sin(t * 7.1 + l.phase) + 0.05 * Math.sin(t * 19.7 + l.phase));
      l.glow.material.opacity = l.baseGlow * (0.84 + 0.16 * Math.sin(t * 6.3 + l.phase * 2));
      if (l.window) l.window.material.emissiveIntensity = 2.4 * (0.86 + 0.14 * Math.sin(t * 5.2 + l.phase));
    }
    wellLight.intensity = 5.5 * (0.86 + 0.1 * Math.sin(t * 6.1) + 0.05 * Math.sin(t * 17.3));
    boatLight.intensity = 4.5 * (0.84 + 0.13 * Math.sin(t * 4.4 + 1.2));
    boat.group.position.y = BOAT.baseY + Math.sin(t * 0.82) * 0.028;
    boat.group.rotation.z = Math.sin(t * 0.63) * 0.014;
    boat.group.rotation.x = Math.sin(t * 0.71 + 1.1) * 0.01;
    boat.glow.material.opacity = boat.baseGlow * (0.82 + 0.18 * Math.sin(t * 5.4));
    shrine.update(dt);

    // Ofuda hover + pulse.
    for (const o of ofuda) {
      if (o.collected) continue;
      o.mesh.position.y = o.baseY + Math.sin(t * 1.5 + o.index * 1.1) * 0.07;
      o.mesh.rotation.y = o.baseYaw + Math.sin(t * 0.65 + o.index) * 0.13;
      const u = o.mesh.userData;
      if (u.beam) u.beam.material.opacity = 0.25 + 0.07 * Math.sin(t * 2.1 + o.index);
      if (u.glow) u.glow.material.opacity = 0.46 + 0.12 * Math.sin(t * 2.6 + o.index * 1.7);
      if (u.halo) {
        const s = o.haloBase * (0.92 + 0.12 * Math.sin(t * 3.1 + o.index));
        u.halo.scale.set(s, s, 1);
      }
    }

    return flash;
  }

  function refreshShadows() {
    moonLight.shadow.needsUpdate = true;
  }

  return {
    M, colliders, sky, sea, rain, mist, fireflies, lightning, environment,
    houses, houseLights, shrine, shrineLightInfo, lanterns, toriiEntrance, toriiShrine,
    well, wellLight, wellPos: { x: wellX, z: wellZ }, boat, boatLight, overlook, cemetery, camphor, bamboo,
    forest, ofuda, ofudaTextures, sealMats, glowTex, fogTex, plaqueTex, shojiTex,
    moonLight, rimLight, dawnLight, hemi, setDawn, setSealCollected, update, refreshShadows,
    get dawn() { return dawn; }
  };
}

// ---------------------------------------------------------------------------
// Renderer environment map (HDR panorama with procedural fallback)
// ---------------------------------------------------------------------------
export async function applyEnvironmentMap(renderer, scene, RGBELoader) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  let sourceTex;
  try {
    const hdr = await new RGBELoader().loadAsync('./assets/hdri/moonrise_1k.hdr');
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    sourceTex = hdr;
  } catch (err) {
    console.warn('HDR environment failed, using procedural sky fallback', err);
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#0b1a2b');
    grad.addColorStop(0.48, '#42627c');
    grad.addColorStop(0.52, '#1a2c38');
    grad.addColorStop(1, '#050a0d');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 256);
    const moon = g.createRadialGradient(180, 70, 2, 180, 70, 60);
    moon.addColorStop(0, 'rgba(235,245,255,1)');
    moon.addColorStop(0.2, 'rgba(170,200,235,0.75)');
    moon.addColorStop(1, 'rgba(120,160,210,0)');
    g.fillStyle = moon; g.fillRect(90, 0, 180, 150);
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    sourceTex = tex;
  }
  const rt = pmrem.fromEquirectangular(sourceTex);
  scene.environment = rt.texture;
  scene.environmentIntensity = 0.52;
  if (sourceTex.dispose) sourceTex.dispose();
  pmrem.dispose();
  return rt.texture;
}
