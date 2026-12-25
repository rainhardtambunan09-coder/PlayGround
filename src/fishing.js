// ============================================================
// ReFarm — Willow Pond fishing visuals
// Procedural rods, bobber, ripples, line and five distinct fish
// models. No external assets; everything is built from primitives.
// ============================================================
import * as THREE from 'three';

const TAU = Math.PI * 2;
const UP = new THREE.Vector3(0, 1, 0);

const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.58, metalness: 0.04, flatShading: true, ...opts });

function segment(a, b, r1, r2, material, seg = 7) {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const len = start.distanceTo(end);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, seg, 1), material);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(UP, end.clone().sub(start).normalize());
  return mesh;
}

function buildRod(tipRef) {
  const g = new THREE.Group();
  const pole = mat(0xb6804c, { roughness: 0.55 });
  const poleDark = mat(0x7e5633, { roughness: 0.7 });
  const cork = mat(0xd9b07c, { roughness: 0.92 });
  const metal = mat(0xb8c0bd, { metalness: 0.55, roughness: 0.4 });
  const red = mat(0xb94f3c, { roughness: 0.5 });

  // grip
  const grip = segment([0, 0, 0.26], [0, 0, 0.04], 0.035, 0.033, cork, 9);
  g.add(grip);
  g.add(segment([0, 0, 0.28], [0, 0, 0.24], 0.04, 0.04, poleDark, 9));
  const butt = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), poleDark);
  butt.position.set(0, 0, 0.285);
  g.add(butt);

  // rod shaft with a gentle taper and slight bend
  g.add(segment([0, 0, 0.05], [0, 0.014, -0.56], 0.026, 0.017, pole, 8));
  g.add(segment([0, 0.014, -0.56], [0, 0.06, -1.08], 0.017, 0.011, pole, 7));
  g.add(segment([0, 0.06, -1.08], [0, 0.15, -1.5], 0.011, 0.0055, poleDark, 6));
  // red tip accent
  g.add(segment([0, 0.14, -1.455], [0, 0.15, -1.5], 0.008, 0.006, red, 6));

  // reel under the grip
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.036, 12), metal);
  reel.rotation.x = Math.PI / 2;
  reel.position.set(0, -0.075, -0.06);
  g.add(reel);
  const reelFace = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.042, 12), poleDark);
  reelFace.rotation.x = Math.PI / 2;
  reelFace.position.copy(reel.position);
  g.add(reelFace);
  const crank = segment([0.04, -0.075, -0.06], [0.11, -0.12, 0.02], 0.012, 0.012, metal, 6);
  g.add(crank);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 7, 5), cork);
  knob.position.set(0.115, -0.125, 0.03);
  g.add(knob);

  // line guides
  for (const [gx, gy, gz, gr] of [[0, 0.015, -0.56, 0.035], [0, 0.06, -1.08, 0.026], [0, 0.148, -1.47, 0.018]]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(gr, 0.007, 5, 10), metal);
    ring.position.set(gx, gy, gz);
    ring.rotation.y = Math.PI / 2;
    g.add(ring);
  }

  // First-person hand and sleeve wrapped around the grip
  const skin = mat(0xf0bd92, { roughness: 0.85 });
  const shirt = mat(0xf3e6cc, { roughness: 0.9 });
  const denim = mat(0x43707e, { roughness: 0.9 });
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.078, 9, 7), skin);
  hand.scale.set(0.92, 0.88, 1.18);
  hand.position.set(0.005, -0.025, 0.12);
  g.add(hand);
  const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 5), skin);
  thumb.scale.set(0.9, 0.8, 1.5);
  thumb.position.set(-0.055, 0.022, 0.08);
  g.add(thumb);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.096, 0.36, 9), shirt);
  sleeve.rotation.x = Math.PI / 2 - 0.08;
  sleeve.position.set(0.02, -0.07, 0.38);
  g.add(sleeve);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.09, 0.07, 9), denim);
  cuff.rotation.x = Math.PI / 2 - 0.08;
  cuff.position.set(0.014, -0.045, 0.235);
  g.add(cuff);

  if (tipRef) {
    const tip = new THREE.Object3D();
    tip.position.set(0, 0.155, -1.51);
    g.add(tip);
    tipRef.ref = tip;
  }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return g;
}

// ------------------------------------------------------------
// Procedural fish species
// ------------------------------------------------------------
function addSphere(parent, material, r, x, y, z, sx = 1, sy = 1, sz = 1, ws = 12, hs = 9) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), material);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  parent.add(m);
  return m;
}

function addFin(parent, material, points, x, y, z, rx = 0, ry = 0, rz = 0) {
  // simple flattened triangular/quad fin built from a cone
  const shape = new THREE.Shape();
  points.forEach(([px, py], i) => { if (i === 0) shape.moveTo(px, py); else shape.lineTo(px, py); });
  const geo = new THREE.ShapeGeometry(shape);
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

export function buildFishModel(def) {
  const g = new THREE.Group();
  const base = mat(def.color, { roughness: 0.42, flatShading: false });
  const light = mat(new THREE.Color(def.color).lerp(new THREE.Color('#fff5dc'), 0.52), { roughness: 0.5, flatShading: false });
  const dark = mat(new THREE.Color(def.color).multiplyScalar(0.58), { roughness: 0.6, flatShading: false });
  const finMat = mat(new THREE.Color(def.color).lerp(new THREE.Color('#fff0cf'), 0.3), { roughness: 0.55, side: THREE.DoubleSide, flatShading: false });
  const eyeW = mat(0xfbf7ec, { roughness: 0.3 });
  const eyeB = mat(0x1f1d1a, { roughness: 0.3 });
  const pink = mat(0xf2b6a4, { roughness: 0.6, flatShading: false });
  const white = mat(0xfbf1df, { roughness: 0.5, flatShading: false });
  const orange = mat(0xd8663f, { roughness: 0.5, flatShading: false });

  let L = 0.86, H = 0.34, W = 0.16;
  if (def.id === 'bluegill') { L = 0.62; H = 0.4; W = 0.12; }
  else if (def.id === 'carp') { L = 1.0; H = 0.34; W = 0.18; }
  else if (def.id === 'perch') { L = 0.78; H = 0.3; W = 0.14; }
  else if (def.id === 'koi') { L = 0.98; H = 0.3; W = 0.16; }
  else if (def.id === 'whiskers') { L = 1.28; H = 0.36; W = 0.24; }

  // body — nose points along +X
  const body = addSphere(g, base, 0.5, 0, 0, 0, L, H, W, 16, 12);
  body.geometry.scale(1, 1, 1);
  // paler belly
  addSphere(g, light, 0.5, -0.02, -H * 0.16, 0.015, L * 0.88, H * 0.6, W * 0.88, 14, 9);
  // head/cheek shading
  addSphere(g, base, 0.5, L * 0.25, 0.02, 0, L * 0.38, H * 0.86, W * 0.86, 12, 8);

  // tail fin
  const tail = new THREE.Mesh(new THREE.ConeGeometry(H * 0.62, L * 0.42, 4, 1, true), finMat);
  tail.rotation.z = Math.PI / 2;
  tail.rotation.x = Math.PI / 4;
  tail.scale.set(0.42, 1, 1);
  tail.position.set(-L * 0.62, 0, 0);
  g.add(tail);
  // second tail lobe for a flowing forked look
  const tail2 = tail.clone();
  tail2.rotation.x = -Math.PI / 4;
  tail2.position.y = 0.015;
  g.add(tail2);

  // dorsal fin
  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(H * 0.42, H * 0.8, 3), finMat);
  dorsal.rotation.z = 0.2;
  dorsal.scale.set(1.3, 1, 0.14);
  dorsal.position.set(def.id === 'whiskers' ? L * 0.08 : -L * 0.04, H * 0.68, 0);
  g.add(dorsal);
  if (def.id === 'whiskers') {
    const dorsal2 = dorsal.clone();
    dorsal2.scale.set(0.8, 0.72, 0.13);
    dorsal2.position.set(-L * 0.26, H * 0.58, 0);
    g.add(dorsal2);
  }

  // pectoral fins
  for (const s of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(H * 0.26, H * 0.62, 3), finMat);
    fin.scale.set(0.38, 1, 1);
    fin.position.set(L * 0.13, -H * 0.18, s * W * 0.42);
    fin.rotation.set(s * 0.65, 0, s * 0.35);
    g.add(fin);
  }

  // eyes
  for (const s of [-1, 1]) {
    addSphere(g, eyeW, 1, L * 0.22, H * 0.13, s * W * 0.41, 0.055, 0.06, 0.035, 8, 6);
    addSphere(g, eyeB, 1, L * 0.225, H * 0.13, s * W * 0.445, 0.032, 0.036, 0.025, 8, 6);
  }

  // species markings ------------------------------------------------
  if (def.id === 'bluegill') {
    // dark ear spot and teal cheek stripes
    addSphere(g, dark, 1, L * 0.15, 0.07, W * 0.36, 0.09, 0.1, 0.03, 8, 6);
    for (let i = 0; i < 3; i++) {
      const stripe = addSphere(g, dark, 1, L * (0.17 - i * 0.08), -0.03, W * 0.42, 0.022, 0.22, 0.02, 8, 6);
      stripe.rotation.z = -0.25;
    }
  } else if (def.id === 'perch') {
    for (let i = 0; i < 5; i++) {
      const sx = L * (0.24 - i * 0.13);
      const band = addSphere(g, dark, 1, sx, 0.02, 0, 0.035, H * 0.92, W * 0.94, 9, 7);
      band.rotation.z = -0.32;
    }
    addSphere(g, orange, 1, L * 0.14, -H * 0.12, W * 0.34, 0.13, 0.12, 0.03, 8, 6);
  } else if (def.id === 'carp') {
    // golden scales: rows of little warm dots
    for (let i = 0; i < 6; i++) {
      const cx = L * (0.1 - i * 0.11);
      for (let k = -1; k <= 1; k++) {
        addSphere(g, light, 1, cx, k * H * 0.15, k === 0 ? W * 0.46 : W * 0.3, 0.08, 0.08, 0.02, 7, 5);
      }
    }
    // barbels near mouth
    for (const s of [-1, 1]) {
      const barbel = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.014, 0.17, 5), dark);
      barbel.position.set(L * 0.44, -H * 0.18, s * 0.06);
      barbel.rotation.z = -0.85;
      barbel.rotation.x = s * 0.35;
      g.add(barbel);
    }
  } else if (def.id === 'koi') {
    // rose-gold patches
    addSphere(g, orange, 1, L * 0.12, H * 0.16, W * 0.18, 0.26, 0.2, 0.2, 9, 7);
    addSphere(g, orange, 1, -L * 0.16, 0.02, W * 0.3, 0.2, 0.18, 0.16, 9, 7);
    addSphere(g, pink, 1, -L * 0.34, H * 0.1, -W * 0.22, 0.14, 0.15, 0.14, 8, 6);
    addSphere(g, orange, 1, L * 0.24, -0.03, -W * 0.22, 0.11, 0.12, 0.1, 8, 6);
    // longer flowing tail
    tail.scale.x = 0.58;
    tail.position.x = -L * 0.68;
    tail2.scale.x = 0.58;
    tail2.position.x = -L * 0.68;
  } else if (def.id === 'whiskers') {
    // wide flat head, whiskers, pale spots
    addSphere(g, base, 0.5, L * 0.28, -0.01, 0, L * 0.4, H * 0.9, W * 1.18, 12, 9);
    const mouth = addSphere(g, dark, 1, L * 0.47, -H * 0.2, 0, 0.055, 0.028, 0.12, 8, 5);
    mouth.rotation.z = 0.1;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const whisker = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.014, 0.42 - i * 0.1, 5), dark);
        whisker.position.set(L * 0.48, -H * 0.2 - i * 0.04, s * 0.12);
        whisker.rotation.z = -1.15 + i * 0.15;
        whisker.rotation.x = s * (0.5 + i * 0.25);
        g.add(whisker);
      }
    }
    for (let i = 0; i < 7; i++) {
      addSphere(g, light, 1, L * (0.16 - i * 0.13), H * (i % 2 ? 0.14 : -0.12), W * (i % 2 ? 0.4 : -0.4), 0.06, 0.05, 0.025, 6, 5);
    }
    addSphere(g, dark, 1, -L * 0.2, 0.08, W * 0.36, 0.2, 0.15, 0.02, 7, 5);
  }

  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.baseScale = def.id === 'whiskers' ? 1.12 : def.id === 'bluegill' ? 0.9 : 1;
  return g;
}

// ------------------------------------------------------------
// Fishing rig
// ------------------------------------------------------------
export function createFishingRig(scene, camera, toolRoot) {
  scene.add(camera);

  const fpTipObj = {};
  const fpRod = buildRod(fpTipObj);
  fpRod.position.set(0.36, -0.36, -0.36);
  fpRod.rotation.set(0.26, -0.16, 0.08);
  fpRod.visible = false;
  camera.add(fpRod);

  const tpTipObj = {};
  const tpRod = buildRod(tpTipObj);
  tpRod.scale.setScalar(0.72);
  tpRod.position.set(-0.02, -0.34, 0.24);
  tpRod.rotation.set(-1.0, 0.18, -0.16);
  tpRod.visible = false;
  toolRoot.add(tpRod);

  // Remove the bulky hand/sleeve from the third-person rod by hiding the
  // last five children (hand, thumb, sleeve, cuff are added after guides).
  // (They read fine at distance, so we keep them for a natural hold.)

  // bobber
  const bobber = new THREE.Group();
  const bobTop = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 7), mat(0xd6533f, { roughness: 0.45 }));
  bobTop.scale.set(1, 0.75, 1);
  const bobBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.032, 0.055, 10), mat(0xf8f1df, { roughness: 0.5 }));
  bobBottom.position.y = -0.038;
  const bobStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.12, 6), mat(0x35302b, { roughness: 0.6 }));
  bobStem.position.y = 0.085;
  const bobTip = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5), mat(0xf3cf66, { roughness: 0.4 }));
  bobTip.position.y = 0.15;
  bobber.add(bobTop, bobBottom, bobStem, bobTip);
  bobber.visible = false;
  bobber.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  scene.add(bobber);

  // fishing line
  const LINE_N = 18;
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(LINE_N * 3), 3));
  const lineMat = new THREE.LineBasicMaterial({ color: 0xfbf3dd, transparent: true, opacity: 0.82, depthWrite: false });
  const line = new THREE.Line(lineGeo, lineMat);
  line.frustumCulled = false;
  line.visible = false;
  line.renderOrder = 5;
  scene.add(line);

  // ripple pool
  const ripples = [];
  const rippleGroup = new THREE.Group();
  scene.add(rippleGroup);
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(0.78, 1, 26),
      new THREE.MeshBasicMaterial({ color: 0xf3fbff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
    );
    m.rotation.x = -Math.PI / 2;
    m.visible = false;
    m.renderOrder = 3;
    rippleGroup.add(m);
    ripples.push({ mesh: m, age: 0, life: 1, radius: 1, active: false });
  }
  function spawnRipple(x, z, radius = 0.8, life = 1.25, color = 0xf3fbff) {
    let pick = ripples.find((r) => !r.active);
    if (!pick) pick = ripples.reduce((a, b) => (a.age / a.life > b.age / b.life ? a : b));
    pick.active = true; pick.age = 0; pick.life = life; pick.radius = radius;
    pick.mesh.position.set(x, 0.105, z);
    pick.mesh.material.color.set(color);
    pick.mesh.scale.setScalar(0.15);
    pick.mesh.visible = true;
  }

  // caught fish showcase
  const fishGroup = new THREE.Group();
  scene.add(fishGroup);
  const fishCache = new Map();
  const catchAnim = { active: false, mesh: null, t: 0, dur: 2.0, from: new THREE.Vector3(), baseScale: 1, hold: new THREE.Vector3() };

  const _v1 = new THREE.Vector3();
  const _v2 = new THREE.Vector3();
  const _v3 = new THREE.Vector3();
  const _q1 = new THREE.Quaternion();
  const _q2 = new THREE.Quaternion();
  const _e1 = new THREE.Euler();

  function setRodVisible(visible, firstPerson) {
    fpRod.visible = !!(visible && firstPerson);
    tpRod.visible = !!(visible && !firstPerson);
  }

  function getRodTip(firstPerson, out) {
    const tip = firstPerson ? fpTipObj.ref : tpTipObj.ref;
    if (!tip) return out.set(0, 0, 0);
    return tip.getWorldPosition(out);
  }

  function setBobber(x, y, z, visible) {
    bobber.visible = !!visible;
    if (visible) bobber.position.set(x, y, z);
  }

  function updateLine(from, to, sag, time) {
    const pos = lineGeo.attributes.position;
    for (let i = 0; i < LINE_N; i++) {
      const t = i / (LINE_N - 1);
      _v1.lerpVectors(from, to, t);
      _v1.y -= Math.sin(Math.PI * t) * sag;
      _v1.z += Math.sin(time * 1.7 + t * 5) * 0.008 * Math.sin(Math.PI * t);
      pos.setXYZ(i, _v1.x, _v1.y, _v1.z);
    }
    pos.needsUpdate = true;
    line.visible = true;
  }

  function hideLine() { line.visible = false; }

  function playCatch(def, fromVec) {
    const key = def.id;
    let model = fishCache.get(key);
    if (!model) {
      model = buildFishModel(def);
      model.visible = false;
      fishGroup.add(model);
      fishCache.set(key, model);
    }
    fishCache.forEach((m) => { if (m !== model) m.visible = false; });
    model.visible = true;
    model.scale.setScalar(0.001);
    model.quaternion.identity();
    catchAnim.active = true;
    catchAnim.mesh = model;
    catchAnim.t = 0;
    catchAnim.from.copy(fromVec);
    catchAnim.baseScale = model.userData.baseScale || 1;
    model.position.copy(fromVec);
  }

  function hideCatch() {
    catchAnim.active = false;
    if (catchAnim.mesh) catchAnim.mesh.visible = false;
  }

  function update(dt, time, cam, rodKick = 0) {
    // rod sway & cast kick
    fpRod.position.y = -0.36 + Math.sin(time * 1.4) * 0.006;
    fpRod.position.x = 0.36 + Math.cos(time * 1.1) * 0.005;
    fpRod.rotation.x = 0.26 + Math.sin(time * 1.2) * 0.012 - rodKick * 0.55;
    if (tpRod.visible) tpRod.rotation.x = -1.0 - rodKick * 0.35;

    // bobber gentle float (main sets exact position when casting/biting)
    if (bobber.visible) bobber.rotation.z = Math.sin(time * 2.2) * 0.06;

    // ripples
    for (const r of ripples) {
      if (!r.active) continue;
      r.age += dt;
      const k = r.age / r.life;
      if (k >= 1) { r.active = false; r.mesh.visible = false; continue; }
      const s = 0.12 + k * r.radius;
      r.mesh.scale.set(s, s, s);
      r.mesh.material.opacity = (1 - k) * 0.55;
    }

    // catch showcase
    if (catchAnim.active && catchAnim.mesh) {
      catchAnim.t += dt;
      const t = catchAnim.t;
      const m = catchAnim.mesh;
      // hold point: in front of the camera, slightly right and low
      cam.getWorldDirection(_v1);
      _v2.crossVectors(_v1, UP).normalize();
      _v3.copy(cam.position).addScaledVector(_v1, 1.35).addScaledVector(_v2, 0.26);
      _v3.y -= 0.24;
      catchAnim.hold.copy(_v3);
      const holdQ = _q1.copy(cam.quaternion);

      if (t < 0.55) {
        const k = Math.min(1, t / 0.55);
        const e = 1 - Math.pow(1 - k, 3);
        // parabolic leap from the water up toward the camera
        const cx = (catchAnim.from.x + catchAnim.hold.x) * 0.5;
        const cz = (catchAnim.from.z + catchAnim.hold.z) * 0.5;
        const cy = Math.max(catchAnim.from.y, catchAnim.hold.y) + 1.15;
        const a = (1 - e) * (1 - e), b = 2 * (1 - e) * e, c = e * e;
        m.position.set(
          a * catchAnim.from.x + b * cx + c * catchAnim.hold.x,
          a * catchAnim.from.y + b * cy + c * catchAnim.hold.y,
          a * catchAnim.from.z + b * cz + c * catchAnim.hold.z
        );
        // tumble during the leap
        _e1.set(Math.sin(t * 9) * 0.5, t * 5.5, Math.sin(t * 11) * 0.7);
        _q2.setFromEuler(_e1);
        m.quaternion.slerpQuaternions(_q2, holdQ, e * e);
        const s = catchAnim.baseScale * (0.35 + 0.65 * e);
        m.scale.setScalar(s);
      } else if (t < 1.45) {
        const k = (t - 0.55) / 0.9;
        m.position.copy(catchAnim.hold);
        m.position.y += Math.sin(k * Math.PI * 2) * 0.045 + Math.sin(time * 2.3) * 0.012;
        m.position.x += Math.sin(time * 2.1) * 0.008;
        _e1.set(0.08 + Math.sin(time * 5.2) * 0.07, Math.sin(time * 3.4) * 0.16, Math.sin(time * 7.5) * 0.16);
        _q2.setFromEuler(_e1);
        m.quaternion.copy(holdQ).multiply(_q2);
        const pop = 1 + 0.14 * Math.sin(Math.min(1, k * 2.2) * Math.PI * 0.5);
        m.scale.setScalar(catchAnim.baseScale * pop);
      } else {
        const k = Math.min(1, (t - 1.45) / 0.55);
        m.position.copy(catchAnim.hold);
        m.position.y -= k * 0.55;
        m.quaternion.copy(holdQ);
        m.scale.setScalar(catchAnim.baseScale * Math.max(0.001, 1 - k * k));
        if (k >= 1) { m.visible = false; catchAnim.active = false; }
      }
      if (rodKick > 0 && catchAnim.mesh) {
        // small line shake while a catch is held
        if (bobber.visible) bobber.position.x += Math.sin(time * 16) * 0.004;
      }
    }
  }

  function reset() {
    setRodVisible(false, true);
    bobber.visible = false;
    line.visible = false;
    hideCatch();
    for (const r of ripples) { r.active = false; r.mesh.visible = false; }
  }

  return {
    fpRod, tpRod, bobber, line, ripples,
    setRodVisible, getRodTip, setBobber, updateLine, hideLine,
    spawnRipple, playCatch, hideCatch, update, reset,
    get catching() { return catchAnim.active; },
  };
}
