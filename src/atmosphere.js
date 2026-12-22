import * as THREE from 'three';
import { TAU, clamp, lerp, fbm, mulberry32, smoothstep } from './utils.js';
import { coastZ, rawHeight, getHeight, POND, getPad } from './config.js';
import { makeGlowSprite, addBox } from './gfx.js';

export const MOON_DIR = new THREE.Vector3(-0.2, 0.25, -0.95).normalize();
export const DAWN_DIR = new THREE.Vector3(0.34, 0.07, -0.94).normalize();

const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */`
  uniform vec3 uZenith, uHorizon, uMoonDir, uMoonColor, uCloudDark, uCloudLit, uFlashColor;
  uniform vec3 uDawnZenith, uDawnHorizon, uDawnGlow, uDawnDir;
  uniform float uTime, uFlash, uDawn, uCloudCover;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm5(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      s += a * vnoise(p);
      p = p * 2.03 + vec2(17.1, 9.7);
      a *= 0.5;
    }
    return s;
  }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 zen = mix(uZenith, uDawnZenith, uDawn);
    vec3 hor = mix(uHorizon, uDawnHorizon, uDawn);
    vec3 col = mix(hor, zen, pow(clamp(h, 0.0, 1.0), 0.46));

    // Low amber light pollution on the southern horizon.
    col += vec3(0.10, 0.07, 0.045) * exp(-max(h, 0.0) * 15.0) * (0.55 + 0.45 * uDawn);

    // Stars
    vec2 sp = d.xz / (abs(d.y) + 0.38) * 13.0;
    vec2 id = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float rnd = hash21(id);
    vec2 jitter = vec2(hash21(id + 3.1), hash21(id + 7.7)) - 0.5;
    float star = smoothstep(0.991, 1.0, rnd) * smoothstep(0.36, 0.02, length(f + jitter * 0.5));
    star *= 0.55 + 0.45 * sin(uTime * 1.4 + rnd * 90.0);
    star *= smoothstep(0.04, 0.34, h) * (1.0 - uDawn) * (1.0 - uCloudCover * 0.85);
    col += vec3(0.72, 0.83, 1.0) * star * 1.35;

    // Moon
    float md = max(dot(d, uMoonDir), 0.0);
    float disc = smoothstep(0.99958, 0.99982, md);
    float halo = pow(md, 900.0) * 0.9 + pow(md, 90.0) * 0.34 + pow(md, 9.0) * 0.085;
    float moonVis = (1.0 - uDawn * 0.92);

    // Drifting overcast
    vec2 cuv = d.xz / (max(h, 0.0) + 0.24) * 0.82;
    float c1 = fbm5(cuv * 0.9 + vec2(uTime * 0.010, uTime * 0.0035));
    float c2 = fbm5(cuv * 2.6 - vec2(uTime * 0.017, 0.0) + 4.7);
    float dens = c1 * 0.74 + c2 * 0.3;
    float clouds = smoothstep(0.43 + uCloudCover * 0.1, 0.75, dens);
    clouds *= smoothstep(-0.01, 0.13, h);
    // thinner clouds right around the moon so it glows through
    float moonBreak = 1.0 - 0.45 * pow(md, 22.0);
    clouds *= moonBreak;
    float cloudMask = clouds * (1.0 - uDawn * 0.55);

    col += uMoonColor * (disc * 4.2 + halo * 1.35) * moonVis * (1.0 - clouds * 0.72);

    // Dawn glow and rising sun
    float dd = max(dot(d, uDawnDir), 0.0);
    vec3 dawnGrad = mix(uDawnHorizon, uDawnZenith, smoothstep(0.0, 0.55, max(h, 0.0)));
    float horizonWeight = 1.0 - smoothstep(0.0, 0.42, max(h, 0.0));
    col = mix(col, dawnGrad, uDawn * horizonWeight * 0.86);
    col += uDawnGlow * uDawn * (pow(dd, 26.0) * 1.15 + pow(dd, 5.0) * 0.24 + smoothstep(0.9992, 0.99985, dd) * 2.2) * smoothstep(-0.02, 0.06, h);

    // Cloud bodies
    vec2 moonSide = normalize(uMoonDir.xz);
    vec2 sunSide = normalize(uDawnDir.xz);
    float litNight = pow(max(dot(normalize(d.xz + vec2(0.0001)), moonSide), 0.0), 4.0) * 0.8 + 0.14;
    float litDawn = pow(max(dot(normalize(d.xz + vec2(0.0001)), sunSide), 0.0), 3.0);
    vec3 cloudCol = mix(uCloudDark, uCloudLit, clamp(litNight * 0.92, 0.0, 1.0));
    vec3 dawnCloud = mix(vec3(0.13, 0.12, 0.15), uDawnGlow * 0.9, clamp(litDawn * 1.15 + 0.16, 0.0, 1.0));
    cloudCol = mix(cloudCol, dawnCloud, uDawn * 0.88);
    // fake cloud-top volume detail
    cloudCol *= 0.72 + 0.55 * smoothstep(0.45, 0.9, dens);
    col = mix(col, cloudCol, clouds * (0.86 - 0.28 * uDawn));

    // Flash
    col += uFlashColor * uFlash * (0.28 + clouds * 2.2 + (1.0 - smoothstep(0.0, 0.6, h)) * 0.6);

    // Haze band on the horizon
    col = mix(col, hor, exp(-max(h, 0.0) * 24.0) * 0.62 * (1.0 - uDawn * 0.35));
    // Below horizon, fall to fog colour.
    col = mix(col, hor * 0.72, smoothstep(0.0, -0.14, h));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSky(scene) {
  const uniforms = {
    uTime: { value: 0 },
    uFlash: { value: 0 },
    uDawn: { value: 0 },
    uCloudCover: { value: 0.02 },
    uZenith: { value: new THREE.Color(0x03070f) },
    uHorizon: { value: new THREE.Color(0x0f2531) },
    uMoonDir: { value: MOON_DIR.clone() },
    uMoonColor: { value: new THREE.Color(0xcfe2ff) },
    uCloudDark: { value: new THREE.Color(0x08121b) },
    uCloudLit: { value: new THREE.Color(0x56708a) },
    uFlashColor: { value: new THREE.Color(0xc5ddff) },
    uDawnZenith: { value: new THREE.Color(0x1a334b) },
    uDawnHorizon: { value: new THREE.Color(0x9b7f7a) },
    uDawnGlow: { value: new THREE.Color(0xffa15e) },
    uDawnDir: { value: DAWN_DIR.clone() }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(560, 48, 24), mat);
  mesh.renderOrder = -1000;
  mesh.frustumCulled = false;
  scene.add(mesh);
  return { mesh, uniforms };
}

const SEA_VERT = /* glsl */`
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const SEA_FRAG = /* glsl */`
  uniform float uTime, uDawn, uFlash, uFogDensity;
  uniform vec3 uMoonDir, uMoonColor, uDeep, uHorizon, uDawnHorizon, uFogColor, uDawnFog, uFlashColor;
  varying vec3 vWorld;

  float wave(vec2 p, float t) {
    return sin(p.x * 0.085 + t * 0.52) * 0.5
      + sin(p.y * 0.14 + t * 0.41 + p.x * 0.032) * 0.36
      + sin((p.x + p.y) * 0.28 + t * 0.92) * 0.14
      + sin((p.x - p.y) * 0.66 + t * 1.48) * 0.055;
  }
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  void main() {
    vec2 p = vWorld.xz;
    float e = 0.55;
    float h0 = wave(p, uTime);
    float hx = wave(p + vec2(e, 0.0), uTime);
    float hz = wave(p + vec2(0.0, e), uTime);
    vec2 rip = vec2(
      sin(p.x * 2.3 + p.y * 0.9 + uTime * 1.9),
      cos(p.y * 2.7 - p.x * 0.6 - uTime * 1.6)
    ) * 0.07;
    vec3 n = normalize(vec3(-(hx - h0) / e * 1.75 - rip.x, 1.0, -(hz - h0) / e * 1.75 - rip.y));
    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = max(dot(n, V), 0.0);
    float fres = mix(0.05, 0.94, pow(1.0 - ndv, 4.2));
    vec3 hor = mix(uHorizon, uDawnHorizon, uDawn);
    vec3 col = mix(uDeep, hor, fres);
    vec3 R = reflect(-V, n);
    float md = max(dot(R, uMoonDir), 0.0);
    float spec = pow(md, 220.0) * 3.2 + pow(md, 30.0) * 0.45 + pow(md, 7.0) * 0.1;
    col += uMoonColor * spec * (1.0 - uDawn * 0.9);
    // broken moon-glitter highlights
    float glit = step(0.93, hash21(floor(p * 2.4) + floor(uTime * 3.0))) * pow(md, 9.0) * 0.55;
    col += uMoonColor * glit * (1.0 - uDawn);
    // Dawn reflection path
    float sunSpec = pow(max(dot(R, normalize(vec3(0.34, 0.07, -0.94))), 0.0), 42.0);
    col += vec3(1.0, 0.55, 0.32) * sunSpec * uDawn * 1.7;
    // pale foam lines
    float foamField = sin(p.x * 0.24 + p.y * 0.31 + uTime * 0.35) * 0.5 + 0.5;
    float foam = smoothstep(0.88, 0.995, foamField + rip.x * 1.5) * 0.12;
    col = mix(col, vec3(0.38, 0.46, 0.5) * (0.5 + 0.7 * uDawn), foam);
    // Distance haze
    float dist = length(cameraPosition - vWorld);
    float f = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
    col = mix(col, mix(uFogColor, uDawnFog, uDawn), f);
    col += uFlashColor * uFlash * 0.16 * fres;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSea(scene) {
  const uniforms = {
    uTime: { value: 0 }, uDawn: { value: 0 }, uFlash: { value: 0 }, uFogDensity: { value: 0.0068 },
    uMoonDir: { value: MOON_DIR.clone() }, uMoonColor: { value: new THREE.Color(0xcfe2ff) },
    uDeep: { value: new THREE.Color(0x020a10) },
    uHorizon: { value: new THREE.Color(0x0f2531) },
    uDawnHorizon: { value: new THREE.Color(0x9b7f7a) },
    uFogColor: { value: new THREE.Color(0x0f2531) },
    uDawnFog: { value: new THREE.Color(0x8f7e7a) },
    uFlashColor: { value: new THREE.Color(0xc5ddff) }
  };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1100, 640, 1, 1),
    new THREE.ShaderMaterial({ uniforms, vertexShader: SEA_VERT, fragmentShader: SEA_FRAG })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0, -1.15, -190);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  scene.add(mesh);
  return { mesh, uniforms };
}

function ridgeGeometry(xMin, xMax, zBase, baseY, heightFn, seed = 1, steps = 96) {
  const pos = [];
  const idx = [];
  for (let i = 0; i <= steps; i++) {
    const x = lerp(xMin, xMax, i / steps);
    const jag = (fbm(x * 0.07 + seed * 9.1, seed * 3.7, 3) - 0.5) * 2.2;
    const y = baseY + Math.max(0.2, heightFn(x, seed)) + jag;
    pos.push(x, baseY - 20, zBase, x, y, zBase);
    if (i < steps) {
      const a = i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function createDistantRidges(scene) {
  const group = new THREE.Group();
  const mk = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, fog: false, side: THREE.DoubleSide, transparent: opacity < 1, opacity, depthWrite: true });
  const ridges = [
    // Far mountains across the bay.
    { xMin: -420, xMax: 420, z: -310, baseY: -1, mat: mk(0x1b3342), seed: 3, fn: (x) => 26 + 34 * fbm(x * 0.008 + 2.1, 4.2, 4) + 16 * Math.pow(Math.abs(Math.sin(x * 0.016 + 1.2)), 2) },
    { xMin: -350, xMax: 370, z: -250, baseY: -1, mat: mk(0x142b39), seed: 5, fn: (x) => 20 + 30 * fbm(x * 0.011 + 7.3, 1.2, 4) + 13 * Math.pow(Math.abs(Math.sin(x * 0.024 + 4.1)), 2.2) },
    // Nearer headland silhouettes, leaving open sea in the centre-left.
    { xMin: -380, xMax: -95, z: -195, baseY: -1, mat: mk(0x0f2330), seed: 7, fn: (x) => 13 + 30 * fbm(x * 0.015 + 11.3, 2.2, 4) * smoothstep(-380, -160, x) + 8 * smoothstep(-180, -100, x) },
    { xMin: 55, xMax: 420, z: -195, baseY: -1, mat: mk(0x0f2330), seed: 9, fn: (x) => 9 + 24 * fbm(x * 0.014 + 3.3, 8.2, 4) * (1 - 0.55 * smoothstep(80, 300, x)) + 10 * Math.pow(Math.abs(Math.sin(x * 0.03 + 1.0)), 2) },
    // Mountains behind the village (south).
    { xMin: -360, xMax: 360, z: 128, baseY: -2, mat: mk(0x0b171d), seed: 11, fn: (x) => 34 + 44 * fbm(x * 0.009 + 1.2, 5.6, 4) + 18 * Math.pow(Math.abs(Math.sin(x * 0.021 + 0.5)), 2) },
    { xMin: -420, xMax: 420, z: 195, baseY: -2, mat: mk(0x152a35), seed: 13, fn: (x) => 48 + 58 * fbm(x * 0.007 + 6.2, 4.6, 4) + 24 * Math.pow(Math.abs(Math.sin(x * 0.015 + 2.5)), 2) }
  ];
  for (const r of ridges) {
    const mesh = new THREE.Mesh(ridgeGeometry(r.xMin, r.xMax, r.z, r.baseY, r.fn, r.seed), r.mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = -5;
    group.add(mesh);
  }
  scene.add(group);
  return group;
}

/** Wet footpath, square and puddles are built by environment.js; this holds the weather. */
export function createRain(scene, count = 1700) {
  const rng = mulberry32(1234);
  const seeds = new Float32Array(count * 2 * 3);
  const speeds = new Float32Array(count * 2);
  const ends = new Float32Array(count * 2);
  const pos = new Float32Array(count * 2 * 3);
  for (let i = 0; i < count; i++) {
    const sx = rng(), sy = rng(), sz = rng(), sp = rng();
    for (let k = 0; k < 2; k++) {
      const j = i * 2 + k;
      seeds[j * 3] = sx; seeds[j * 3 + 1] = sy; seeds[j * 3 + 2] = sz;
      speeds[j] = sp;
      ends[j] = k;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
  geo.setAttribute('aEnd', new THREE.BufferAttribute(ends, 1));
  const uniforms = {
    uTime: { value: 0 }, uCamPos: { value: new THREE.Vector3() },
    uArea: { value: new THREE.Vector3(26, 19, 26) },
    uWind: { value: new THREE.Vector2(0.2, 0.065) },
    uColor: { value: new THREE.Color(0xa9c9de) },
    uOpacity: { value: 0.42 }, uFlash: { value: 0 }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aSeed; attribute float aSpeed; attribute float aEnd;
      uniform float uTime; uniform vec3 uCamPos; uniform vec3 uArea; uniform vec2 uWind;
      varying float vFade;
      void main() {
        float fall = 13.5 + aSpeed * 10.5;
        float y = mod(aSeed.y * uArea.y - uTime * fall, uArea.y);
        float c = y / uArea.y; // 0 bottom .. 1 top
        float x = (aSeed.x - 0.5) * uArea.x + (1.0 - c) * 3.0;
        float z = (aSeed.z - 0.5) * uArea.z + (1.0 - c) * 0.9;
        float yy = uArea.y * (c - 0.36);
        vec3 dir = normalize(vec3(uWind.x, -1.0, uWind.y));
        float len = 0.26 + aSpeed * 0.78;
        vec3 p = vec3(x, yy, z) + dir * len * aEnd;
        vec3 world = uCamPos + p;
        vFade = (0.35 + 0.65 * aSpeed) * smoothstep(0.5, 1.4, length(p)) * (0.75 + 0.25 * c);
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uOpacity; uniform float uFlash;
      varying float vFade;
      void main() {
        gl_FragColor = vec4(uColor * (uOpacity + uFlash * 0.5) * vFade, 1.0);
      }
    `
  });
  const mesh = new THREE.LineSegments(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 20;
  scene.add(mesh);
  return { mesh, uniforms };
}

export function createMist(scene, fogTex) {
  const spots = [
    [18.0, POND.waterY + 0.7, 15.6, 22, 6.5], [21.5, POND.waterY + 1.0, 13.2, 16, 5],
    [-22.0, getHeight(-22, -22) + 1.6, -23.5, 26, 8], [-25.0, getHeight(-25, -9) + 1.2, -10, 18, 6],
    [27.0, getHeight(27, -5.5) + 1.6, -6.0, 18, 6.5], [23.0, getHeight(23, 2.4) + 1.4, 1.0, 20, 6],
    [0.0, getHeight(0, -2) + 2.0, -2.0, 24, 7], [-10.5, getHeight(-10.5, 31.0) + 1.6, 31.0, 18, 5.5],
    [10.5, getHeight(10.5, 27.5) + 1.4, 27.5, 20, 6], [-16.0, getHeight(-16, 12.5) + 1.5, 12.5, 20, 6],
    [12.0, getHeight(12, -17.5) + 1.4, -18.5, 22, 7], [-29.0, getHeight(-30, -2) + 1.0, -10, 26, 8]
  ];
  const items = [];
  const rng = mulberry32(4711);
  spots.forEach(([x, y, z, w, h], i) => {
    const m = new THREE.SpriteMaterial({
      map: fogTex, color: i % 3 === 0 ? 0x93b1c1 : 0x7d99ab, transparent: true,
      opacity: 0.11, depthWrite: false, fog: false, rotation: (rng() - 0.5) * 0.25
    });
    const s = new THREE.Sprite(m);
    s.position.set(x, y, z);
    s.scale.set(w, h, 1);
    s.renderOrder = 8;
    scene.add(s);
    items.push({ sprite: s, baseX: x, baseY: y, baseZ: z, phase: rng() * TAU, speed: 0.05 + rng() * 0.07, baseOp: 0.08 + rng() * 0.06 });
  });
  return items;
}

export function createFireflies(scene, glowTex) {
  const rng = mulberry32(90210);
  const defs = [];
  const zones = [
    { x: 0, z: 11, rx: 9, rz: 8, n: 12, y: 1.0 },
    { x: 18.4, z: 15.8, rx: 6.5, rz: 4.5, n: 16, y: 0.7 },
    { x: -15.6, z: 14.8, rx: 6, rz: 5, n: 14, y: 1.2 },
    { x: 27.5, z: -5.8, rx: 5, rz: 5, n: 14, y: 1.2 },
    { x: 23.2, z: 2.5, rx: 6, rz: 5.5, n: 10, y: 1.0 },
    { x: -22.5, z: 3.9, rx: 5, rz: 5, n: 8, y: 0.9 },
    { x: 0, z: 31, rx: 10, rz: 9, n: 10, y: 1.1 },
    { x: 12, z: -16.5, rx: 5, rz: 4, n: 8, y: 1.0 }
  ];
  for (const zn of zones) {
    for (let i = 0; i < zn.n; i++) {
      const a = rng() * TAU, rr = Math.sqrt(rng());
      const x = zn.x + Math.cos(a) * rr * zn.rx;
      const z = zn.z + Math.sin(a) * rr * zn.rz;
      const y = getHeight(x, z) + zn.y + rng() * 1.9;
      defs.push({ x, y, z, ph: rng() * TAU, sx: 0.3 + rng() * 0.5, sy: 0.5 + rng() * 0.7, amp: 0.6 + rng() * 1.1, teal: rng() < 0.28 });
    }
  }
  const n = defs.length;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = defs[i].x; pos[i * 3 + 1] = defs[i].y; pos[i * 3 + 2] = defs[i].z;
    const c = defs[i].teal ? [0.45, 0.95, 0.8] : [1.0, 0.78, 0.38];
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.2, map: glowTex, transparent: true, opacity: 0.9, depthWrite: false,
    blending: THREE.AdditiveBlending, vertexColors: true, sizeAttenuation: true, fog: false
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 6;
  scene.add(pts);
  return { points: pts, defs, update(t) {
    const attr = geo.attributes.position;
    for (let i = 0; i < n; i++) {
      const d = defs[i];
      attr.array[i * 3] = d.x + Math.sin(t * d.sx + d.ph) * d.amp + Math.sin(t * 0.21 + d.ph * 2.0) * 0.5;
      attr.array[i * 3 + 1] = d.y + Math.sin(t * d.sy + d.ph * 1.7) * 0.35;
      attr.array[i * 3 + 2] = d.z + Math.cos(t * d.sx * 0.83 + d.ph) * d.amp + Math.cos(t * 0.17 + d.ph) * 0.5;
    }
    attr.needsUpdate = true;
  } };
}

export function createLightning(scene, sky, sea, rain, audio) {
  const light = new THREE.DirectionalLight(0xcfe1ff, 0);
  light.position.set(28, 62, 24);
  light.target.position.set(0, 5, 5);
  scene.add(light, light.target);
  const state = { flash: 0, timer: 6.0, lt: 0, pulses: [], active: false, strength: 1 };
  const colors = { fogBase: new THREE.Color(0x0e1f2a), fogFlash: new THREE.Color(0x44586a) };

  function trigger(strength = 1, thunderDelay = null, allowThunder = true) {
    state.active = true;
    state.lt = 0;
    state.strength = strength;
    const n = 1 + Math.floor(Math.random() * 3);
    state.pulses = [];
    let t = 0;
    for (let i = 0; i < n; i++) {
      state.pulses.push({ t, a: (i === 0 ? 1 : 0.45 + Math.random() * 0.55) * strength, d: 11 + Math.random() * 8 });
      t += 0.06 + Math.random() * 0.15;
    }
    state.pulses.push({ t: t + 0.18 + Math.random() * 0.2, a: 0.35 * strength, d: 6 });
    if (allowThunder && audio) {
      const d = thunderDelay ?? (0.5 + Math.random() * 1.4);
      audio.thunder(d, 0.55 + strength * 0.55);
    }
  }

  return {
    light, trigger, state,
    update(dt, fog, allowAuto = true) {
      state.timer -= dt;
      if (allowAuto && state.timer <= 0) {
        state.timer = 8 + Math.random() * 8;
        const s = 0.55 + Math.random() * 0.45;
        trigger(s, 0.6 + Math.random() * 1.6, true);
      }
      let f = 0;
      if (state.active) {
        state.lt += dt;
        for (const p of state.pulses) {
          if (state.lt >= p.t) f += p.a * Math.exp(-(state.lt - p.t) * p.d);
        }
        // occasional flicker
        f *= 0.82 + 0.18 * Math.sin(state.lt * 130.0);
        if (state.lt > 2.2) { state.active = false; f = 0; }
      }
      state.flash = f;
      sky.uniforms.uFlash.value = f * 0.85;
      sea.uniforms.uFlash.value = f;
      rain.uniforms.uFlash.value = f;
      light.intensity = f * 5.2;
      if (fog) fog.color.copy(colors.fogBase).lerp(colors.fogFlash, Math.min(1, f * 0.7));
      return f;
    }
  };
}
