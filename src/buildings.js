import * as THREE from 'three';
import { TAU, clamp, lerp } from './utils.js';
import { addBox, addCylinder, makeGlowSprite, makeShideGeometry, setShadow } from './gfx.js';
import { createCradle, createShimenawa } from './structures.js';
import { SHRINE } from './config.js';

function gableGeometry(x, z0, z1, eaveY, ridgeY, flip = false) {
  const g = new THREE.BufferGeometry();
  const pos = flip
    ? [x, eaveY, z0, x, ridgeY, (z0 + z1) / 2, x, eaveY, z1]
    : [x, eaveY, z0, x, eaveY, z1, x, ridgeY, (z0 + z1) / 2];
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0.05, 0.05, 0.95, 0.05, 0.5, 0.95], 2));
  g.computeVertexNormals();
  return g;
}

function slopedRoof(g, { panelW, halfSpan, eaveY, roofH, thickness, mat, ridgeMat, thatch = false }) {
  const angle = Math.atan2(roofH, halfSpan);
  const slopeLen = Math.hypot(halfSpan, roofH);
  const geo = new THREE.BoxGeometry(panelW, thickness, slopeLen + 0.14);
  for (const side of [1, -1]) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(0, eaveY + roofH / 2 + thickness * 0.15, side * halfSpan / 2);
    m.rotation.x = side * angle;
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  }
  const ridgeY = eaveY + roofH;
  if (thatch) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, panelW + 0.32, 8, 1), mat);
    cyl.rotation.z = Math.PI / 2;
    cyl.position.set(0, ridgeY + 0.12, 0);
    cyl.castShadow = true; g.add(cyl);
    addBox(g, panelW + 0.45, 0.085, 0.085, ridgeMat, 0, ridgeY + 0.5, 0);
    addBox(g, panelW + 0.62, 0.1, 0.14, ridgeMat, 0, ridgeY + 0.36, 0);
    for (const side of [-1, 1]) {
      addBox(g, 0.12, 0.1, 2.1, ridgeMat, side * (panelW / 2 - 0.1), ridgeY + 0.36, 0, 0, 0, side * 0.5);
    }
  } else {
    addBox(g, panelW + 0.16, 0.25, 0.44, ridgeMat, 0, ridgeY + 0.09, 0);
    for (const side of [-1, 1]) {
      addBox(g, 0.34, 0.42, 0.56, ridgeMat, side * (panelW / 2 + 0.02), ridgeY + 0.19, 0);
      addBox(g, 0.5, 0.12, 0.2, ridgeMat, side * (panelW / 2 + 0.14), ridgeY + 0.38, 0, 0, 0, side * -0.35);
    }
  }
}

/**
 * Traditional minka / farmhouse. Facing local +Z.
 */
export function createHouse(M, opts) {
  const {
    width: w = 6.6, depth: d = 4.8, wallH = 2.7, roof = 'tile', rotY = 0, roofH = roof === 'thatch' ? 2.9 : 2.05,
    lit = false, litCols = [], abandoned = false, cradle = false, lantern = false, lanternIntensity = 11,
    ruined = false, doorOpen = false, openCol = 1, glowTex, shojiTex, thatch = false, twoTone = false
  } = opts;

  const g = new THREE.Group();
  const wood = abandoned ? M.woodGrey : M.darkWood;
  const wallMat = abandoned || ruined ? M.plasterDark : (twoTone ? M.plaster : M.plasterDark);
  const floorY = 0.4;
  const wallTop = floorY + wallH;

  // foundation & walls
  addBox(g, w + 0.9, 0.5, d + 0.9, M.stoneDark, 0, 0.08, 0);
  addBox(g, w, wallH, d, wallMat, 0, floorY + wallH / 2, 0);
  addBox(g, w + 0.07, 0.86, d + 0.07, wood, 0, floorY + 0.43, 0);

  // timber frame
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(g, 0.24, wallH + 0.1, 0.24, wood, sx * w / 2, floorY + wallH / 2 + 0.03, sz * d / 2);
  }
  for (const sx of [-1, 1]) {
    addBox(g, 0.15, wallH, 0.17, wood, sx * w / 4, floorY + wallH / 2, d / 2 + 0.01);
    addBox(g, 0.17, wallH * 0.5, 0.17, wood, sx * (w / 2), floorY + wallH * 0.72, 0);
  }
  addBox(g, w + 0.22, 0.22, 0.22, wood, 0, wallTop - 0.06, d / 2 + 0.04);
  addBox(g, w + 0.16, 0.17, 0.2, wood, 0, floorY + 0.87, d / 2 + 0.04);
  addBox(g, 0.22, 0.22, d + 0.2, wood, w / 2 + 0.03, wallTop - 0.06, 0);

  // shoji panels across the front
  const cols = w >= 6.2 ? 5 : 4;
  const usable = w - 1.15;
  const gap = 0.065;
  const pw = (usable - gap * (cols - 1)) / cols;
  const ph = wallH - 1.18;
  const sy = floorY + 0.93 + ph / 2;
  const sz = d / 2 + 0.05;
  const litMat = new THREE.MeshStandardMaterial({
    map: shojiTex, color: 0xfff0d6, emissive: 0xffa348, emissiveMap: shojiTex, emissiveIntensity: 1.15, roughness: 0.92
  });
  const darkMat = new THREE.MeshStandardMaterial({
    map: shojiTex, color: 0x7d8890, roughness: 0.92, emissive: 0x213244, emissiveIntensity: 0.35
  });
  const glowMats = [];
  for (let c = 0; c < cols; c++) {
    const x = -usable / 2 + pw / 2 + c * (pw + gap);
    if ((doorOpen && c === openCol) || (ruined && c === 1)) {
      addBox(g, pw + 0.02, ph + 0.02, 0.035, M.black, x, sy, sz - 0.015);
      addBox(g, 0.07, ph, 0.06, wood, x - pw * 0.25, sy, sz + 0.012);
      addBox(g, 0.07, ph, 0.06, wood, x + pw * 0.25, sy, sz + 0.012);
      addBox(g, pw, 0.06, 0.06, wood, x, sy + 0.15, sz + 0.012);
    } else {
      const isLit = litCols.includes(c) || (lit && litCols.length === 0);
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), isLit ? litMat : darkMat);
      pm.position.set(x, sy, sz + 0.02);
      g.add(pm);
      if (isLit) glowMats.push(pm);
    }
    if (c < cols - 1) addBox(g, 0.07, ph + 0.08, 0.09, wood, x + pw / 2 + gap / 2, sy, sz + 0.035);
  }
  addBox(g, usable + 0.16, 0.1, 0.11, wood, 0, sy + ph / 2 + 0.05, sz + 0.035);
  addBox(g, usable + 0.16, 0.1, 0.11, wood, 0, sy - ph / 2 - 0.05, sz + 0.035);

  // side window (lattice) for silhouette interest
  {
    const wx = w / 2 + 0.045;
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.12), lit && litCols.length ? litMat : darkMat);
    wm.position.set(wx, floorY + 1.62, 0.45);
    wm.rotation.y = Math.PI / 2;
    g.add(wm);
    addBox(g, 0.07, 1.26, 0.1, wood, wx + 0.01, floorY + 1.62, 0.45 - 0.5);
    addBox(g, 0.07, 1.26, 0.1, wood, wx + 0.01, floorY + 1.62, 0.45 + 0.5);
    addBox(g, 0.07, 0.1, 1.1, wood, wx + 0.01, floorY + 1.62 + 0.58, 0.45);
    addBox(g, 0.07, 0.1, 1.1, wood, wx + 0.01, floorY + 1.62 - 0.58, 0.45);
  }

  // engawa veranda
  const engW = w * 0.86;
  const engZ = d / 2 + 0.62;
  addBox(g, engW, 0.14, 1.15, M.wood, 0, 0.5, engZ);
  addBox(g, 1.8, 0.16, 0.46, M.wood, 0, 0.27, engZ + 0.8);
  for (const side of [-1, 1]) {
    addBox(g, 0.14, wallH + 0.1, 0.14, wood, side * (engW / 2 - 0.08), floorY + (wallH + 0.1) / 2, d / 2 + 1.08);
  }
  addBox(g, engW + 0.15, 0.17, 0.17, wood, 0, wallTop - 0.07, d / 2 + 1.08);
  addBox(g, engW, 0.1, 0.1, wood, 0, 0.98, d / 2 + 1.07);

  // roof
  const overX = roof === 'thatch' ? 1.3 : 1.12;
  const overZ = roof === 'thatch' ? 1.25 : 0.98;
  const panelW = w + overX * 2;
  const halfSpan = d / 2 + overZ;
  const eaveY = wallTop + 0.02;
  const slopeLen = Math.hypot(halfSpan, roofH);
  const roofMat = M.gfx.mat(thatch ? 'thatch' : 'tile', {
    repeat: [Math.max(2, Math.round(panelW / 1.8)), Math.max(1, Math.round(slopeLen / 1.7))],
    color: thatch ? 0x8e7c64 : (ruined ? 0x5f6b72 : 0x7d8a93), roughness: thatch ? 1.0 : 0.8, envMapIntensity: thatch ? 0.25 : 1.0, normalScale: 1.55
  });
  slopedRoof(g, {
    panelW, halfSpan, eaveY, roofH, thickness: thatch ? 0.42 : 0.14, mat: roofMat,
    ridgeMat: thatch ? M.darkWood : M.black, thatch
  });
  // gable infill
  for (const side of [-1, 1]) {
    const gm = new THREE.Mesh(gableGeometry(side * (w / 2 + 0.012), -d / 2, d / 2, eaveY, eaveY + roofH, side < 0), wallMat);
    gm.castShadow = true; gm.receiveShadow = true;
    g.add(gm);
    addBox(g, 0.12, 0.12, d * 0.62, wood, side * (w / 2 + 0.06), eaveY + roofH * 0.34, 0);
  }
  // eave fascia
  addBox(g, panelW, 0.1, 0.12, wood, 0, eaveY - 0.06, halfSpan - 0.12);
  addBox(g, panelW, 0.1, 0.12, wood, 0, eaveY - 0.06, -halfSpan + 0.12);

  let cradleObj = null;
  if (cradle) {
    cradleObj = createCradle(M);
    cradleObj.position.set(-1.15, 0.58, d / 2 + 0.68);
    g.add(cradleObj);
  }

  // paper lantern under the eave
  let light = null, glow = null;
  if (lantern) {
    const lx = -engW / 2 + 0.36, lz = d / 2 + 1.1, ly = wallTop - 0.46;
    addCylinder(g, 0.014, 0.014, 0.26, M.darkWood, lx, ly + 0.29, lz, 5);
    addCylinder(g, 0.13, 0.13, 0.045, M.black, lx, ly + 0.16, lz, 10);
    addCylinder(g, 0.13, 0.13, 0.045, M.black, lx, ly - 0.16, lz, 10);
    const body = addCylinder(g, 0.14, 0.14, 0.29, M.paperLantern, lx, ly, lz, 12, 0, 0, 0, false, false);
    body.castShadow = false;
    glow = makeGlowSprite(glowTex, 0xffa458, 2.5, 0.55);
    glow.position.set(lx, ly, lz + 0.06);
    g.add(glow);
    light = new THREE.PointLight(0xffa052, lanternIntensity, 12, 2);
    light.position.set(lx, ly - 0.08, lz + 0.25);
    g.add(light);
  }

  // firewood / leaning debris
  if (thatch || abandoned) {
    for (let i = 0; i < 5; i++) {
      const log = addCylinder(g, 0.08, 0.09, 1.35, M.woodGrey, -w / 2 - 0.24, 0.24 + (i % 2) * 0.16 + (i > 3 ? 0.16 : 0), -0.6 + (i % 3) * 0.2, 7, 0, 0.06, Math.PI / 2);
      log.castShadow = true;
    }
  }
  if (ruined) {
    addBox(g, 0.14, 2.8, 0.14, wood, w / 4 + 0.4, 1.35, d / 2 + 1.25, 0.28, 0, 0.52);
    addBox(g, 1.7, 0.11, 0.24, M.woodGrey, -w / 4, 1.0, d / 2 + 1.35, 0.16, 0.2, -0.42);
  }

  setShadow(g, true, true);
  if (glow) glow.material.depthWrite = false;
  return { group: g, cradle: cradleObj, light, glow, glowMats, floorY, wallTop, engW, engZ, cols, pw, ph, sy, sz };
}

/** Cliff-top Nagi shrine: honden, offertory deck and bell pavilion. */
export function createShrine(M, { shojiTex, plaqueTex, glowTex, sealMats }) {
  const g = new THREE.Group();
  const padY = SHRINE.padY, deckTop = SHRINE.deckTop;
  const cx = SHRINE.x, cz = -28.55;
  const H = SHRINE.honden;
  const B = SHRINE.bell;
  const deckMat = M.gfx.mat('wood', { repeat: [4, 3], color: 0x9b8e7e, roughness: 0.56, envMapIntensity: 1.15, normalScale: 1.35 });
  const stoneBaseMat = M.gfx.mat('rock', { repeat: [3, 2], color: 0x8b9393, roughness: 0.9, envMapIntensity: 0.5, normalScale: 1.5 });

  // Stone podium, wooden deck and steps
  addBox(g, 8.9, 0.56, 5.5, stoneBaseMat, cx, padY + 0.28, cz);
  addBox(g, 8.0, 0.17, 5.28, deckMat, cx, deckTop - 0.085, cz);
  addBox(g, 8.15, 0.12, 0.2, M.redDark, cx, deckTop - 0.22, SHRINE.deckFrontZ + 0.02);
  addBox(g, 8.15, 0.12, 0.2, M.redDark, cx, deckTop - 0.22, SHRINE.deckBackZ - 0.02);
  // plank seams on deck
  for (let i = 0; i < 9; i++) addBox(g, 0.025, 0.012, 5.2, M.darkWood, cx - 3.6 + i * 0.9, deckTop + 0.008, cz, 0, 0, 0, false, false);

  // Steps
  const stepTops = [0.17, 0.33, 0.49, 0.64];
  stepTops.forEach((t, i) => {
    addBox(g, 4.7, t + 0.2, 0.46, stoneBaseMat, cx, padY + (t + 0.2) / 2 - 0.2, -24.45 - i * 0.38 + (i === 3 ? -0.02 : 0));
    addBox(g, 4.56, 0.08, 0.5, deckMat, cx, padY + t - 0.01, -24.45 - i * 0.38 + (i === 3 ? -0.02 : 0));
  });

  // Vermilion railings
  const railPost = (x, z, h = 1.0) => addBox(g, 0.13, h, 0.13, M.red, x, deckTop + h / 2, z);
  const railX = (x, z0, z1, level) => addBox(g, 0.09, 0.09, Math.abs(z1 - z0), M.red, x, deckTop + level, (z0 + z1) / 2);
  const railZ = (x0, x1, z, level) => addBox(g, Math.abs(x1 - x0), 0.09, 0.09, M.red, (x0 + x1) / 2, deckTop + level, z);
  for (const z of [-26.12, -27.7, -29.3, -30.95]) { railPost(-27.05, z); railPost(-19.35, z); }
  for (const x of [-27.05, -26.2, -25.4, -21.0, -20.2, -19.35]) railPost(x, -26.1);
  railX(-27.05, -26.12, -30.95, 0.9); railX(-27.05, -26.12, -30.95, 0.46);
  railX(-19.35, -26.12, -30.95, 0.9); railX(-19.35, -26.12, -30.95, 0.46);
  railZ(-27.05, -19.35, -30.95, 0.9); railZ(-27.05, -19.35, -30.95, 0.46);
  railZ(-27.05, -25.42, -26.12, 0.9); railZ(-27.05, -25.42, -26.12, 0.46);
  railZ(-20.98, -19.35, -26.12, 0.9); railZ(-20.98, -19.35, -26.12, 0.46);
  // railing top caps
  addBox(g, 0.19, 0.06, 4.95, M.black, -27.05, deckTop + 0.97, -28.53);
  addBox(g, 0.19, 0.06, 4.95, M.black, -19.35, deckTop + 0.97, -28.53);

  // ---------------- Honden ----------------
  const hw = 5.3, hd = 2.95, hh = 2.25;
  const plinth = 0.3;
  const hBase = deckTop + plinth;
  addBox(g, hw + 0.7, plinth, hd + 0.7, deckMat, H.x, deckTop + plinth / 2, H.z);
  addBox(g, hw, hh, hd, M.plaster, H.x, hBase + hh / 2, H.z);
  addBox(g, hw + 0.07, 0.9, hd + 0.07, M.redDark, H.x, hBase + 0.45, H.z);
  // posts
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addCylinder(g, 0.14, 0.15, hh + 0.16, M.red, H.x + sx * hw / 2, hBase + hh / 2, H.z + sz * hd / 2, 10);
  }
  for (const sx of [-1, 1]) addCylinder(g, 0.12, 0.13, hh + 0.1, M.red, H.x + sx * hw / 6, hBase + hh / 2, H.z + hd / 2, 10);
  addBox(g, hw + 0.25, 0.22, 0.25, M.red, H.x, hBase + hh - 0.05, H.z + hd / 2 + 0.03);
  addBox(g, hw + 0.18, 0.16, 0.2, M.red, H.x, hBase + 0.93, H.z + hd / 2 + 0.03);
  // doors and lattice
  const frontZ = H.z + hd / 2 + 0.045;
  for (let i = -1; i <= 1; i += 2) {
    addBox(g, 1.15, 1.55, 0.05, M.black, H.x + i * 0.62, hBase + 1.32, frontZ);
    for (let k = 0; k < 4; k++) addBox(g, 0.05, 1.55, 0.045, M.darkWood, H.x + i * 0.62 - 0.42 + k * 0.28, hBase + 1.32, frontZ + 0.03);
    for (let k = 0; k < 4; k++) addBox(g, 1.1, 0.045, 0.045, M.darkWood, H.x + i * 0.62, hBase + 0.7 + k * 0.4, frontZ + 0.03);
  }
  const emblem = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), M.gold);
  emblem.position.set(H.x, hBase + 2.08, frontZ + 0.06);
  g.add(emblem);
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.78), new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.65, emissive: 0x5a431d, emissiveMap: plaqueTex, emissiveIntensity: 0.4 }));
  plaque.position.set(H.x, hBase + 2.2, H.z + hd / 2 + 0.16);
  g.add(plaque);

  // Curved shrine roof (tile)
  const overX = 1.35, overZ = 1.05;
  const roofH = 2.15;
  const panelW = hw + overX * 2;
  const halfSpan = hd / 2 + overZ;
  const eaveY = hBase + hh + 0.02;
  const slopeLen = Math.hypot(halfSpan, roofH);
  const shrineRoofMat = M.gfx.mat('tile', { repeat: [5, 3], color: 0x657572, roughness: 0.68, envMapIntensity: 1.25, normalScale: 1.55 });
  const roofGroup = new THREE.Group();
  roofGroup.position.set(H.x, 0, H.z);
  slopedRoof(roofGroup, { panelW, halfSpan, eaveY, roofH, thickness: 0.17, mat: shrineRoofMat, ridgeMat: M.black, thatch: false });
  g.add(roofGroup);
  for (const side of [-1, 1]) {
    const gm = new THREE.Mesh(gableGeometry(side * (hw / 2 + 0.015) + H.x, H.z - hd / 2, H.z + hd / 2, eaveY, eaveY + roofH, side < 0), M.plaster);
    g.add(gm);
  }
  // Chigi (forked finials) and katsuogi (ridge logs)
  const ridgeY = eaveY + roofH + 0.14;
  for (const side of [-1, 1]) {
    const x = H.x + side * (panelW / 2 - 0.05);
    addBox(g, 0.14, 2.35, 0.17, M.darkWood, x, ridgeY + 0.58, -0.24, -0.5);
    addBox(g, 0.14, 2.35, 0.17, M.darkWood, x, ridgeY + 0.58, 0.24, 0.5);
  }
  for (let i = -2; i <= 2; i++) {
    const kx = H.x + i * 0.95;
    const log = addCylinder(g, 0.14, 0.14, 1.05, M.darkWood, kx, ridgeY + 0.33, H.z, 10, Math.PI / 2);
    addCylinder(g, 0.155, 0.155, 0.09, M.gold, kx, ridgeY + 0.33, H.z + 0.54, 10, Math.PI / 2);
    addCylinder(g, 0.155, 0.155, 0.09, M.gold, kx, ridgeY + 0.33, H.z - 0.54, 10, Math.PI / 2);
  }

  // Shimenawa rope with shide and seven seal tags
  {
    const ropeZ = H.z + hd / 2 + 0.34;
    const y0 = hBase + 2.12;
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(H.x - hw / 2 + 0.1, y0, ropeZ),
      new THREE.Vector3(H.x, y0 - 0.52, ropeZ + 0.25),
      new THREE.Vector3(H.x + hw / 2 - 0.1, y0, ropeZ)
    );
    const rope = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.085, 8, false), M.rope);
    rope.castShadow = true;
    g.add(rope);
    for (const sx of [-1, 1]) {
      addCylinder(g, 0.1, 0.05, 0.45, M.paper, H.x + sx * 1.9, y0 - 0.46, ropeZ + 0.1, 7);
      addCylinder(g, 0.055, 0.055, 0.95, M.paper, H.x + sx * 2.0, y0 - 0.38, ropeZ + 0.12, 7);
    }
    for (let i = 0; i < 5; i++) {
      const t = 0.16 + i * 0.17;
      const p = curve.getPoint(t);
      const sh = new THREE.Mesh(makeShideGeometry(0.8), M.paper);
      sh.position.set(p.x, p.y - 0.03, p.z + 0.05);
      g.add(sh);
    }
    // Seven tags strung across the beam
    for (let i = 0; i < 7; i++) {
      const sx = (i - 3) * 0.52;
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.36), sealMats[i]);
      tag.position.set(H.x + sx, hBase + 0.52, frontZ + 0.08);
      g.add(tag);
    }
  }

  // Incense / offering box in front of honden
  addBox(g, 1.35, 0.42, 0.6, M.darkWood, -24.6, deckTop + 0.21, -27.15);
  addBox(g, 1.25, 0.06, 0.5, M.black, -24.6, deckTop + 0.45, -27.15);
  for (let i = 0; i < 5; i++) addCylinder(g, 0.018, 0.018, 0.42, M.darkWood, -25.05 + i * 0.22, deckTop + 0.5, -27.15, 5);

  // ---------------- Bell pavilion ----------------
  const bz = B.z;
  for (const side of [-1, 1]) {
    addBox(g, 0.25, 2.95, 0.25, M.red, B.x + side * 1.02, deckTop + 1.475, bz);
    addBox(g, 0.2, 0.2, 0.95, M.redDark, B.x + side * 1.02, deckTop + 0.1, bz);
    // rear diagonal braces
    addBox(g, 0.12, 1.5, 0.12, M.red, B.x + side * 1.02, deckTop + 1.2, bz - 0.62, 0.82);
    addBox(g, 0.16, 0.3, 1.1, M.stoneDark, B.x + side * 1.02, deckTop + 0.02, bz - 0.1);
  }
  addBox(g, 2.75, 0.28, 0.3, M.red, B.x, deckTop + 2.94, bz);
  addBox(g, 2.5, 0.15, 0.2, M.redDark, B.x, deckTop + 2.62, bz);
  // little gabled roof over the bell frame
  {
    const pav = new THREE.Group();
    pav.position.set(B.x, deckTop + 3.16, bz);
    const pw = 3.5, hs = 1.15, rh = 0.72;
    const rMat = M.gfx.mat('tile', { repeat: [3, 2], color: 0x5d6d6c, roughness: 0.7, envMapIntensity: 1.2, normalScale: 1.5 });
    slopedRoof(pav, { panelW: pw, halfSpan: hs, eaveY: 0, roofH: rh, thickness: 0.12, mat: rMat, ridgeMat: M.black, thatch: false });
    for (const sx of [-1, 1]) {
      const gm = new THREE.Mesh(gableGeometry(sx * 1.3, -0.25, 0.25, 0, rh * 0.82, sx < 0), M.redDark);
      pav.add(gm);
    }
    g.add(pav);
  }

  // Bronze bell (tsurigane) on a pivot so it can swing when rung.
  const pivot = new THREE.Group();
  pivot.position.set(B.x, deckTop + 2.56, bz);
  const profile = [
    new THREE.Vector2(0.0, -1.04), new THREE.Vector2(0.38, -1.04), new THREE.Vector2(0.43, -1.0),
    new THREE.Vector2(0.44, -0.92), new THREE.Vector2(0.42, -0.72), new THREE.Vector2(0.385, -0.45),
    new THREE.Vector2(0.34, -0.24), new THREE.Vector2(0.27, -0.08), new THREE.Vector2(0.16, 0.0), new THREE.Vector2(0.0, 0.02)
  ];
  const bellMat = M.gfx.flat(0x7a5d35, { metalness: 0.88, roughness: 0.36, envMapIntensity: 1.7 });
  const bell = new THREE.Mesh(new THREE.LatheGeometry(profile, 28), bellMat);
  bell.castShadow = true; bell.receiveShadow = true;
  pivot.add(bell);
  for (const [r, y] of [[0.435, -0.86], [0.40, -0.55], [0.34, -0.26], [0.24, -0.08]]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 6, 28), M.gold);
    band.rotation.x = Math.PI / 2;
    band.position.y = y;
    pivot.add(band);
  }
  // bosses on the bell
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU + row * 0.2;
      const boss = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 5), M.gold);
      const r = [0.415, 0.38, 0.345][row];
      const y = [-0.66, -0.5, -0.34][row];
      boss.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      pivot.add(boss);
    }
  }
  // dragon loop and hanger
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.045, 8, 18), bellMat);
  loop.position.y = 0.12; loop.rotation.y = Math.PI / 2;
  pivot.add(loop);
  addCylinder(g, 0.045, 0.045, 0.45, M.bronzeDark, B.x, deckTop + 2.78, bz, 8, 0, 0, Math.PI / 2);
  g.add(pivot);
  // Bell striker log (shumoku) and ropes
  const logY = deckTop + 1.86;
  addCylinder(g, 0.1, 0.1, 2.05, M.wood, B.x, logY, bz + 0.62, 10, 0, 0, Math.PI / 2);
  addCylinder(g, 0.115, 0.115, 0.14, M.darkWood, B.x - 1.02, logY, bz + 0.62, 10, 0, 0, Math.PI / 2);
  addCylinder(g, 0.115, 0.115, 0.14, M.darkWood, B.x + 1.02, logY, bz + 0.62, 10, 0, 0, Math.PI / 2);
  for (const sx of [-0.72, 0.72]) {
    addCylinder(g, 0.022, 0.022, 0.78, M.rope, B.x + sx, logY + 0.4, bz + 0.62, 5);
  }
  // Ringing rope with red/white braid
  addCylinder(g, 0.032, 0.032, 1.42, M.rope, B.x + 0.36, deckTop + 1.42, bz + 0.72, 7);
  addCylinder(g, 0.055, 0.045, 0.22, M.paper, B.x + 0.36, deckTop + 2.08, bz + 0.72, 7);
  addCylinder(g, 0.055, 0.045, 0.2, M.ropeRed, B.x + 0.36, deckTop + 1.46, bz + 0.72, 7);

  // Small warm lanterns at the honden corners (real lights added by world)
  const glowL = makeGlowSprite(glowTex, 0xffb265, 2.6, 0.5);
  glowL.position.set(H.x - 2.6, hBase + 1.7, H.z + hd / 2 + 0.25);
  g.add(glowL);
  const glowR = makeGlowSprite(glowTex, 0xffb265, 2.6, 0.5);
  glowR.position.set(H.x + 2.6, hBase + 1.7, H.z + hd / 2 + 0.25);
  g.add(glowR);
  const hondenLight = new THREE.PointLight(0xffa252, 12, 11, 2);
  hondenLight.position.set(H.x, hBase + 1.85, H.z + hd / 2 + 0.6);
  g.add(hondenLight);
  const bellGlow = makeGlowSprite(glowTex, 0xffbe7a, 3.0, 0.32);
  bellGlow.position.set(B.x, deckTop + 1.6, bz + 0.25);
  g.add(bellGlow);

  setShadow(g, true, true);
  g.traverse((o) => { if (o.isSprite) o.castShadow = false; });

  function swingBell(amp = 0.2) {
    pivot.userData.swing = { t: 0, amp };
  }
  function update(dt) {
    const sw = pivot.userData.swing;
    if (sw) {
      sw.t += dt;
      pivot.rotation.x = Math.sin(sw.t * 2.9) * sw.amp * Math.exp(-sw.t * 0.16);
      if (sw.t > 9) pivot.userData.swing = null;
    }
  }

  return { group: g, bellPivot: pivot, bellMat, hondenLight, bellGlow, swingBell, update };
}
