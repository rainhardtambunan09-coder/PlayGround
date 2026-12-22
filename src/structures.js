import * as THREE from 'three';
import { TAU, clamp, lerp } from './utils.js';
import { addBox, addCylinder, makeGlowSprite, makeBeam, makeShideGeometry, setShadow } from './gfx.js';
import { makeOfudaTexture } from './canvases.js';

/** Shared materials for all hand-built structures. */
export function makeStructureMaterials(gfx) {
  return {
    gfx,
    red: gfx.mat('wood', { color: 0xc23524, repeat: [1, 2], roughness: 0.5, envMapIntensity: 0.95, normalScale: 1.4 }),
    redDark: gfx.mat('wood', { color: 0x8e281c, repeat: [1, 2], roughness: 0.58, envMapIntensity: 0.8, normalScale: 1.4 }),
    black: gfx.mat('wood', { color: 0x15161a, repeat: [1, 2], roughness: 0.42, envMapIntensity: 1.0, normalScale: 1.3 }),
    darkWood: gfx.mat('wood', { color: 0x463a30, repeat: [1, 2], roughness: 0.82, envMapIntensity: 0.5, normalScale: 1.4 }),
    wood: gfx.mat('wood', { color: 0x9d9080, repeat: [1, 1], roughness: 0.72, envMapIntensity: 0.75, normalScale: 1.35 }),
    woodGrey: gfx.mat('wood', { color: 0x746d64, repeat: [1, 2], roughness: 0.86, envMapIntensity: 0.55, normalScale: 1.4 }),
    woodDarkWet: gfx.mat('wood', { color: 0x3f342c, repeat: [2, 2], roughness: 0.55, envMapIntensity: 1.0, normalScale: 1.4 }),
    stone: gfx.mat('rock', { color: 0x929a93, repeat: [1, 1], roughness: 0.94, envMapIntensity: 0.45, normalScale: 1.5 }),
    stoneDark: gfx.mat('cliff', { color: 0x707a7d, repeat: [1, 1], roughness: 0.93, envMapIntensity: 0.5, normalScale: 1.55 }),
    stoneMoss: gfx.mat('rock', { color: 0x76806f, repeat: [1, 1], roughness: 0.95, envMapIntensity: 0.4 }),
    plaster: gfx.mat('plaster', { color: 0xb8b1a2, repeat: [2, 1.5], roughness: 0.95, envMapIntensity: 0.3, normalScale: 1.2 }),
    plasterDark: gfx.mat('plaster', { color: 0x8d897f, repeat: [2, 1.5], roughness: 0.95, envMapIntensity: 0.3, normalScale: 1.2 }),
    roofTile: gfx.mat('tile', { color: 0x7e8c96, repeat: [3, 2], roughness: 0.8, envMapIntensity: 1.0, normalScale: 1.5 }),
    roofTileDark: gfx.mat('tile', { color: 0x4b565e, repeat: [3, 2], roughness: 0.76, envMapIntensity: 1.0, normalScale: 1.5 }),
    thatch: gfx.mat('thatch', { color: 0x8f7d65, repeat: [3, 2], roughness: 1.0, envMapIntensity: 0.25, normalScale: 1.7 }),
    bronze: gfx.flat(0x7d6036, { metalness: 0.86, roughness: 0.38, envMapIntensity: 1.6 }),
    bronzeDark: gfx.flat(0x3b3022, { metalness: 0.8, roughness: 0.5, envMapIntensity: 1.2 }),
    gold: gfx.flat(0xc09a52, { metalness: 0.8, roughness: 0.36, envMapIntensity: 1.4 }),
    rope: gfx.flat(0xa8946c, { roughness: 0.95, envMapIntensity: 0.3 }),
    ropeRed: gfx.flat(0x8c2c22, { roughness: 0.92 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xe8e2d1, roughness: 0.9, side: THREE.DoubleSide, emissive: 0x3a3226, emissiveIntensity: 0.2 }),
    paperWarm: new THREE.MeshStandardMaterial({ color: 0xffc57c, roughness: 0.85, emissive: 0xff9a45, emissiveIntensity: 2.4 }),
    lanternRed: new THREE.MeshStandardMaterial({ color: 0x9e2a1e, roughness: 0.8, emissive: 0xd8381d, emissiveIntensity: 0.65 }),
    bib: gfx.flat(0x8c1c18, { roughness: 0.9, envMapIntensity: 0.3 }),
    paperLantern: new THREE.MeshStandardMaterial({ color: 0xffd9a0, roughness: 0.85, emissive: 0xffa14e, emissiveIntensity: 1.8 }),
    waterDark: new THREE.MeshPhysicalMaterial({ color: 0x03090c, roughness: 0.05, metalness: 0.4, envMapIntensity: 2.2, clearcoat: 1 })
  };
}

export function curvedBeamGeometry(w, thick, depth, rise) {
  const shape = new THREE.Shape();
  const half = w / 2;
  const n = 28;
  const top = (x) => thick + rise * Math.pow(Math.abs(x) / half, 2.15);
  const bot = (x) => rise * 0.76 * Math.pow(Math.abs(x) / half, 2.5) - 0.05;
  shape.moveTo(-half, bot(-half));
  for (let i = 1; i <= n; i++) { const x = lerp(-half, half, i / n); shape.lineTo(x, bot(x)); }
  for (let i = n; i >= 0; i--) { const x = lerp(-half, half, i / n); shape.lineTo(x, top(x)); }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2, curveSegments: 4, steps: 1
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

export function createTorii(M, { height = 6.2, width = 5.2, plaqueTex = null, shide = false } = {}) {
  const g = new THREE.Group();
  const s = height / 6.2;
  const half = width / 2;
  const r = 0.235 * s;
  const pillarH = height * 0.92;
  for (const side of [-1, 1]) {
    const p = addCylinder(g, r * 0.9, r * 1.06, pillarH, M.red, side * half, pillarH / 2 + 0.12, 0, 14, 0, 0, side * 0.026);
    addCylinder(g, r * 2.1, r * 2.25, 0.34 * s, M.stoneDark, side * half, 0.12, 0, 12);
    addCylinder(g, r * 1.22, r * 1.22, 0.16 * s, M.black, side * half, pillarH - 0.02, 0, 14);
    p.userData.pillar = true;
  }
  // nuki (lower tie beam)
  addBox(g, width + 1.18 * s, 0.32 * s, 0.26 * s, M.red, 0, height * 0.7, 0);
  for (const side of [-1, 1]) {
    addBox(g, 0.13 * s, 0.19 * s, 0.33 * s, M.black, side * (half + r + 0.12 * s), height * 0.7, 0);
    addBox(g, 0.13 * s, 0.19 * s, 0.33 * s, M.black, side * (half - r - 0.12 * s), height * 0.7, 0);
  }
  // shimaki (upper tie beam)
  addBox(g, width + 2.05 * s, 0.28 * s, 0.36 * s, M.red, 0, height * 0.925, 0);
  // kasagi (curved top lintel)
  const kasagi = new THREE.Mesh(curvedBeamGeometry(width + 2.7 * s, 0.27 * s, 0.64 * s, 0.52 * s), M.black);
  kasagi.position.set(0, height * 0.952, 0);
  kasagi.castShadow = true; kasagi.receiveShadow = true;
  g.add(kasagi);
  // gakuzuka & plaque
  addBox(g, 0.16 * s, height * 0.21, 0.14 * s, M.red, 0, height * 0.822, 0);
  if (plaqueTex) {
    const mat = new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.7, emissive: 0x5a4620, emissiveMap: plaqueTex, emissiveIntensity: 0.3 });
    for (const dir of [1, -1]) {
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.44 * s, 0.66 * s), mat);
      pl.position.set(0, height * 0.822, dir * 0.095 * s);
      if (dir < 0) pl.rotation.y = Math.PI;
      g.add(pl);
    }
  }
  if (shide) {
    for (const side of [-1, 1]) {
      const sh = new THREE.Mesh(makeShideGeometry(0.55 * s), M.paper);
      sh.position.set(side * width * 0.2, height * 0.68, 0.2);
      g.add(sh);
    }
  }
  setShadow(g, true, true);
  g.userData.pillars = [-1, 1].map((side) => ({ x: side * half, z: 0, r: r * 1.45 }));
  return g;
}

export function createStoneLantern(M, glowTex, { scale = 1, light = false, intensity = 10, color = 0xffa256, glowSize = 2.4, glowOpacity = 0.55 } = {}) {
  const g = new THREE.Group();
  const s = scale;
  addBox(g, 0.62 * s, 0.16 * s, 0.62 * s, M.stoneDark, 0, 0.08 * s, 0);
  addCylinder(g, 0.145 * s, 0.2 * s, 0.84 * s, M.stone, 0, 0.58 * s, 0, 7);
  addBox(g, 0.56 * s, 0.12 * s, 0.56 * s, M.stone, 0, 1.04 * s, 0);
  const win = addBox(g, 0.33 * s, 0.37 * s, 0.33 * s, M.paperWarm, 0, 1.3 * s, 0, 0, 0, 0, false, false);
  win.userData.window = true;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(g, 0.07 * s, 0.4 * s, 0.07 * s, M.stone, sx * 0.205 * s, 1.3 * s, sz * 0.205 * s);
  }
  addBox(g, 0.58 * s, 0.1 * s, 0.58 * s, M.stone, 0, 1.54 * s, 0);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.63 * s, 0.38 * s, 4, 1), M.stone);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 1.75 * s;
  roof.castShadow = true; roof.receiveShadow = true;
  g.add(roof);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.095 * s, 10, 8), M.stone);
  finial.position.y = 1.99 * s;
  g.add(finial);
  const glow = makeGlowSprite(glowTex, color, glowSize * s, glowOpacity);
  glow.position.set(0, 1.3 * s, 0);
  g.add(glow);
  let pt = null;
  if (light) {
    pt = new THREE.PointLight(color, intensity, 11.5, 2);
    pt.position.set(0, 1.34 * s, 0);
    g.add(pt);
  }
  setShadow(g, true, true);
  win.castShadow = false;
  return { group: g, light: pt, glow, window: win };
}

export function createShimenawa(M, { radius = 0.9, tube = 0.065, y = 0, count = 4, shideScale = 1, mat = null, spread = 0.36 } = {}) {
  const g = new THREE.Group();
  const ropeMat = mat || M.rope;
  for (const dy of [-tube * 0.45, tube * 0.55]) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 40), ropeMat);
    t.rotation.x = Math.PI / 2;
    t.position.y = y + dy;
    t.castShadow = true;
    g.add(t);
  }
  for (let i = 0; i < count; i++) {
    const a = count === 1 ? 0 : lerp(-spread, spread, i / (count - 1));
    const sh = new THREE.Mesh(makeShideGeometry(shideScale), M.paper);
    sh.position.set(Math.sin(a) * (radius + tube * 0.8), y - tube * 0.4, Math.cos(a) * (radius + tube * 0.8));
    sh.rotation.y = a;
    g.add(sh);
  }
  return g;
}

export function createJizo(M, { scale = 1, tilt = 0, cap = false } = {}) {
  const g = new THREE.Group();
  addBox(g, 0.58, 0.12, 0.58, M.stoneDark, 0, 0.06, 0);
  const body = addCylinder(g, 0.155, 0.255, 0.66, M.stone, 0, 0.45, 0, 10);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 12, 10), M.stone);
  head.position.set(0, 0.89, 0.005);
  head.scale.set(1, 0.95, 0.94);
  head.castShadow = true;
  g.add(head);
  // red bib
  const bib = addBox(g, 0.36, 0.25, 0.045, M.bib, 0, 0.67, 0.215, -0.1);
  addBox(g, 0.055, 0.3, 0.06, M.bib, -0.11, 0.68, 0.19, 0, 0, 0.5);
  addBox(g, 0.055, 0.3, 0.06, M.bib, 0.11, 0.68, 0.19, 0, 0, -0.5);
  if (cap) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.16, 12), M.bib);
    c.position.set(0, 1.07, 0);
    c.castShadow = true;
    g.add(c);
  }
  g.scale.setScalar(scale);
  g.rotation.z = tilt;
  return g;
}

export function createGrave(M, { style = 0, scale = 1, tilt = 0, yaw = 0 } = {}) {
  const g = new THREE.Group();
  if (style === 0) {
    addBox(g, 0.95, 0.2, 0.78, M.stoneDark, 0, 0.1, 0);
    addBox(g, 0.72, 0.16, 0.6, M.stone, 0, 0.28, 0);
    addBox(g, 0.48, 1.35, 0.22, M.stoneMoss, 0, 1.03, 0);
    addBox(g, 0.57, 0.12, 0.3, M.stoneDark, 0, 1.74, 0);
  } else if (style === 1) {
    addBox(g, 0.86, 0.18, 0.86, M.stoneDark, 0, 0.09, 0);
    addBox(g, 0.62, 0.22, 0.62, M.stone, 0, 0.29, 0);
    const sph = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), M.stoneMoss);
    sph.position.y = 0.53; g.add(sph);
    const tri = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.5, 4), M.stone); tri.position.y = 0.9; tri.rotation.y = Math.PI / 4; g.add(tri);
    addCylinder(g, 0.07, 0.13, 0.46, M.stoneMoss, 0, 1.34, 0, 6);
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), M.stone); top.position.y = 1.63; g.add(top);
  } else {
    addBox(g, 0.9, 0.22, 0.74, M.stoneDark, 0, 0.11, 0);
    addBox(g, 1.05, 0.14, 0.5, M.stone, 0, 0.3, 0.1);
    addBox(g, 0.42, 1.55, 0.16, M.stoneMoss, -0.25, 1.0, 0);
    addBox(g, 0.42, 1.25, 0.16, M.stoneMoss, 0.25, 0.86, 0);
  }
  setShadow(g, true, true);
  g.scale.setScalar(scale);
  g.rotation.z = tilt;
  g.rotation.y = yaw;
  return g;
}

export function createHokora(M, glowTex) {
  const g = new THREE.Group();
  addBox(g, 1.1, 0.22, 0.85, M.stoneDark, 0, 0.11, 0);
  addBox(g, 0.8, 0.72, 0.62, M.stone, 0, 0.58, 0);
  addBox(g, 0.44, 0.48, 0.04, M.black, 0, 0.58, 0.325, -0.04);
  // little gabled stone roof
  const roofL = addBox(g, 1.18, 0.1, 0.58, M.stoneDark, 0, 1.08, -0.26, -0.6);
  const roofR = addBox(g, 1.18, 0.1, 0.58, M.stoneDark, 0, 1.08, 0.26, 0.6);
  roofL.castShadow = roofR.castShadow = true;
  addBox(g, 1.28, 0.12, 0.14, M.stoneDark, 0, 1.26, 0);
  const paper = new THREE.Mesh(makeShideGeometry(0.48), M.paper);
  paper.position.set(0, 1.0, 0.38);
  g.add(paper);
  const glow = makeGlowSprite(glowTex, 0xffb45e, 1.5, 0.45);
  glow.position.set(0, 0.64, 0.42);
  g.add(glow);
  return { group: g, glow };
}

export function createCradle(M) {
  const g = new THREE.Group();
  const wood = M.wood;
  // basket
  addBox(g, 0.78, 0.08, 0.46, wood, 0, 0.34, 0);
  addBox(g, 0.78, 0.2, 0.05, wood, 0, 0.47, 0.215);
  addBox(g, 0.78, 0.2, 0.05, wood, 0, 0.47, -0.215);
  addBox(g, 0.05, 0.42, 0.46, wood, 0.38, 0.52, 0);
  addBox(g, 0.05, 0.3, 0.46, wood, -0.38, 0.47, 0);
  for (let i = 0; i < 6; i++) addBox(g, 0.035, 0.42, 0.035, wood, -0.3 + i * 0.12, 0.58, 0.225);
  for (let i = 0; i < 5; i++) addBox(g, 0.035, 0.42, 0.035, wood, -0.3 + i * 0.14, 0.58, -0.225);
  // curved hood at the head
  addBox(g, 0.52, 0.06, 0.48, wood, -0.25, 0.84, 0, 0, 0, 0.25);
  addBox(g, 0.06, 0.42, 0.46, wood, -0.44, 0.62, 0);
  // rockers
  addBox(g, 1.02, 0.07, 0.07, M.darkWood, 0, 0.16, 0.24, 0, 0, 0.05);
  addBox(g, 1.02, 0.07, 0.07, M.darkWood, 0, 0.16, -0.24, 0, 0, 0.05);
  // small wet blanket inside
  addBox(g, 0.5, 0.05, 0.34, new THREE.MeshStandardMaterial({ color: 0x777b7c, roughness: 1 }), 0.1, 0.42, 0, 0, 0.2, 0.04, false);
  setShadow(g, true, true);
  return g;
}

export function createWell(M, glowTex) {
  const g = new THREE.Group();
  const stone = M.stoneDark;
  addCylinder(g, 1.02, 1.08, 0.9, stone, 0, 0.45, 0, 14);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.135, 8, 24), M.stone);
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.92; rim.castShadow = true; rim.receiveShadow = true;
  g.add(rim);
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.73, 24), M.waterDark);
  water.rotation.x = -Math.PI / 2; water.position.y = 0.84;
  g.add(water);
  // posts and little roof
  for (const sx of [-1, 1]) {
    addBox(g, 0.13, 2.35, 0.13, M.darkWood, sx * 0.98, 1.18, 0);
    addBox(g, 0.09, 0.9, 0.09, M.darkWood, sx * 0.98, 2.05, 0.18, -0.42);
  }
  addBox(g, 2.2, 0.14, 0.16, M.darkWood, 0, 2.25, 0);
  addCylinder(g, 0.06, 0.06, 2.25, M.darkWood, 0, 2.34, 0, 8, 0, 0, Math.PI / 2);
  // tiny roof planes
  addBox(g, 2.6, 0.09, 0.72, M.roofTileDark, 0, 2.56, 0.31, 0.48);
  addBox(g, 2.6, 0.09, 0.72, M.roofTileDark, 0, 2.56, -0.31, -0.48);
  addBox(g, 2.66, 0.12, 0.16, M.black, 0, 2.74, 0);
  // rope + bucket
  addCylinder(g, 0.02, 0.02, 1.15, M.rope, 0.02, 1.78, 0.02, 6);
  addCylinder(g, 0.19, 0.155, 0.3, M.darkWood, 0.02, 1.15, 0.02, 10, 0, 0, 0, true, true, true);
  // small roof charm
  const glow = makeGlowSprite(glowTex, 0xffa85a, 1.4, 0.35);
  glow.position.set(0, 1.55, 0.55);
  g.add(glow);
  setShadow(g, true, true);
  water.castShadow = false;
  return { group: g, glow };
}

export function createBoat(M, glowTex) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-2.0, 0);
  shape.quadraticCurveTo(-1.25, 0.74, -0.35, 0.76);
  shape.lineTo(0.7, 0.68);
  shape.quadraticCurveTo(1.45, 0.52, 2.0, 0.02);
  shape.quadraticCurveTo(1.5, -0.52, 0.7, -0.68);
  shape.lineTo(-0.35, -0.76);
  shape.quadraticCurveTo(-1.25, -0.74, -2.0, 0);
  const hullGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.52, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2, curveSegments: 10, steps: 1
  });
  hullGeo.rotateX(-Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, M.woodGrey);
  hull.position.y = 0.12;
  hull.castShadow = true; hull.receiveShadow = true;
  g.add(hull);
  // dark bilge floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 1.05), M.black);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.685, 0);
  g.add(floor);
  // benches
  addBox(g, 0.3, 0.07, 1.32, M.wood, -0.65, 0.73, 0);
  addBox(g, 0.3, 0.07, 1.25, M.wood, 0.55, 0.73, 0);
  // gunwale rails
  addBox(g, 3.6, 0.12, 0.12, M.woodDarkWet, 0, 0.7, 0.72, 0, 0, 0.03);
  addBox(g, 3.6, 0.12, 0.12, M.woodDarkWet, 0, 0.7, -0.72, 0, 0, -0.03);
  // broken rib planks
  addBox(g, 0.07, 0.85, 0.07, M.woodGrey, 0.95, 0.95, 0.42, 0.35, 0, -0.25);
  addBox(g, 0.07, 0.65, 0.07, M.woodGrey, -1.15, 0.88, -0.45, -0.4, 0, 0.2);
  // oar
  const oar = addCylinder(g, 0.035, 0.045, 2.7, M.wood, 0.3, 0.86, 0.42, 8, 0, 0.25, Math.PI / 2 - 0.08);
  addBox(g, 0.58, 0.1, 0.24, M.wood, 2.0, 0.86, 0.05, 0, -0.25, 0.06);
  // bow lantern on a crooked post
  addBox(g, 0.07, 0.95, 0.07, M.darkWood, -1.62, 1.12, 0, 0, 0, 0.2);
  addBox(g, 0.26, 0.035, 0.035, M.darkWood, -1.48, 1.59, 0);
  const cap = addCylinder(g, 0.075, 0.08, 0.04, M.black, -1.35, 1.56, 0, 10);
  const lant = addBox(g, 0.16, 0.22, 0.16, M.lanternRed, -1.35, 1.43, 0, 0, 0, 0, false, false);
  addCylinder(g, 0.075, 0.08, 0.04, M.black, -1.35, 1.31, 0, 10);
  const glow = makeGlowSprite(glowTex, 0xff7d45, 2.2, 0.5);
  glow.position.set(-1.35, 1.43, 0);
  g.add(glow);
  // fishing net heap
  const netMat = new THREE.MeshStandardMaterial({ color: 0x4a4a42, roughness: 1, wireframe: true });
  const net = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 6, 0, TAU, 0, Math.PI / 2), netMat);
  net.position.set(0.45, 0.68, -0.12); net.scale.set(1.5, 0.55, 1.1);
  g.add(net);
  setShadow(g, true, true);
  lant.castShadow = false;
  return { group: g, glow, lantern: lant };
}

export function createOfuda(M, def, glowTex, paperTex) {
  const g = new THREE.Group();
  const texture = paperTex || makeOfudaTexture(def.kanji);
  const mat = new THREE.MeshStandardMaterial({
    map: texture, emissiveMap: texture, emissive: 0xffd28d, emissiveIntensity: 0.72,
    roughness: 0.72, side: THREE.DoubleSide, transparent: false
  });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.79), mat);
  paper.castShadow = false;
  g.add(paper);
  addCylinder(g, 0.018, 0.018, 0.4, M.darkWood, 0, 0.405, 0, 6, 0, 0, Math.PI / 2);
  const cord = addCylinder(g, 0.012, 0.012, 0.5, M.ropeRed, 0, 0.62, 0, 5);
  cord.castShadow = false;
  const glow = makeGlowSprite(glowTex, 0xffce7e, 2.4, 0.55);
  glow.position.set(0, 0.05, 0);
  g.add(glow);
  const beam = makeBeam(glowTex, 0xffcf82, 8.5, 0.5);
  beam.position.y = 3.8;
  g.add(beam);
  const halo = makeGlowSprite(glowTex, 0xffe1a8, 1.0, 0.75);
  halo.position.set(0, 0.63, 0);
  g.add(halo);
  g.userData = { def, mat, glow, beam, halo, paper, cord };
  return g;
}

export function createOverlookRailing(M) {
  const g = new THREE.Group();
  const wood = M.woodGrey;
  for (let i = 0; i <= 6; i++) {
    const x = -4.2 + i * 1.4;
    addBox(g, 0.13, 1.12, 0.13, wood, x, 0.56, 0, 0, 0, (i % 2 ? 0.02 : -0.025));
  }
  addBox(g, 8.7, 0.09, 0.1, wood, 0, 0.95, 0.02);
  addBox(g, 8.7, 0.08, 0.1, wood, 0, 0.52, 0.02, 0, 0, 0.01);
  setShadow(g, true, true);
  return g;
}
