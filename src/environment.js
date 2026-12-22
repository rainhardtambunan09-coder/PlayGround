import * as THREE from 'three';
import {
  PADS, getPad, rawHeight, getHeight, coastZ, PATH_DEFS, PUDDLE_DEFS, POND, BOARDWALK, SHRINE
} from './config.js';
import { clamp, lerp, mulberry32, TAU, distToSegment } from './utils.js';
import { addBox, addCylinder } from './gfx.js';
import { makeWaterRippleNormal } from './canvases.js';

function makeTerrain(gfx) {
  const size = 150;
  const seg = 164;
  const cx = 0, cz = 10;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const wx = x + cx;
    const wz = z + cz;
    pos.setY(i, getHeight(wx, wz));
    uv.setXY(i, wx / 5.6, wz / 5.6);
  }
  geo.computeVertexNormals();
  const mat = gfx.mat('sparse_grass', {
    color: 0xa9af9c, roughness: 0.96, normalScale: 1.5, envMapIntensity: 0.35
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(cx, 0, cz);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  return mesh;
}

function makeCliff(gfx) {
  const rows = 4;
  const steps = 100;
  const positions = [];
  const uvs = [];
  const indices = [];
  const rng = mulberry32(778);
  for (let i = 0; i <= steps; i++) {
    const x = lerp(-80, 80, i / steps);
    const zc = coastZ(x);
    const jag = (rng() - 0.5) * 0.9;
    const rowsData = [
      [x, rawHeight(x, zc + 0.7) + 0.25, zc + 0.75, 0.0],
      [x + (rng() - 0.5) * 0.8, lerp(rawHeight(x, zc + 0.7), -4.2, 0.34), zc - 0.15 + jag * 0.3, 0.34],
      [x + (rng() - 0.5) * 1.0, lerp(rawHeight(x, zc + 0.7), -4.2, 0.68), zc - 1.2 + jag * 0.6, 0.68],
      [x + (rng() - 0.5) * 1.2, -4.5, zc - 3.2 + jag, 1.0]
    ];
    for (const [px, py, pz, v] of rowsData) {
      positions.push(px, py, pz);
      uvs.push(px / 6.5, v * 1.55);
    }
    if (i < steps) {
      for (let r = 0; r < rows - 1; r++) {
        const a = i * rows + r;
        const b = (i + 1) * rows + r;
        indices.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mat = gfx.mat('cliff', {
    color: 0x8d979a, roughness: 0.9, normalScale: 1.7, envMapIntensity: 0.45, side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  mesh.name = 'cliff';
  return mesh;
}

function buildRibbon(def, gfx, surfaceMats) {
  const pts = def.pts.map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.35);
  const len = curve.getLength();
  const segs = Math.max(8, Math.ceil(len / 0.55));
  const across = [-1, -0.84, -0.5, 0, 0.5, 0.84, 1];
  const alpha = [0, 0.93, 1, 1, 1, 0.93, 0];
  const pos = [], uv = [], col = [], idx = [];
  const half = def.width / 2;
  const uScale = def.width / 2.55;
  const lift = 0.055;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const nx = -tan.z, nz = tan.x;
    for (let k = 0; k < across.length; k++) {
      const s = across[k];
      const x = p.x + nx * s * half;
      const z = p.z + nz * s * half;
      pos.push(x, getHeight(x, z) + lift, z);
      uv.push(s * uScale, (t * len) / 2.55);
      const v = 0.9 + 0.1 * Math.sin(x * 1.3 + z * 0.7);
      col.push(v, v, v, alpha[k]);
    }
    if (i < segs) {
      const n = across.length;
      for (let k = 0; k < n - 1; k++) {
        const a = i * n + k, b = (i + 1) * n + k;
        idx.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, surfaceMats[def.surface]);
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  mesh.name = 'path-' + def.id;
  return mesh;
}

function makeSurfaceMats(gfx) {
  const common = { vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 };
  return {
    stone: gfx.mat('stone', { ...common, color: 0xa7afb1, roughness: 0.8, normalScale: 1.35, envMapIntensity: 1.05 }),
    gravel: gfx.mat('gravel', { ...common, color: 0xa5a092, roughness: 0.86, normalScale: 1.3, envMapIntensity: 0.8 }),
    mud: gfx.mat('mud', { ...common, color: 0x948c7f, roughness: 0.74, normalScale: 1.4, envMapIntensity: 1.15 }),
    wood: gfx.mat('wood', { ...common, color: 0x9b8f80, roughness: 0.7, normalScale: 1.3 })
  };
}

function makeDisc(cx, cz, rx, rz, mat, lift = 0.07, rings = 10, segs = 56) {
  const pos = [], uv = [], col = [], idx = [];
  pos.push(cx, getHeight(cx, cz) + lift, cz);
  uv.push(cx / 3.4, cz / 3.4);
  col.push(1, 1, 1, 1);
  for (let r = 1; r <= rings; r++) {
    const fr = r / rings;
    const a = fr > 0.82 ? 1 - (fr - 0.82) / 0.18 * 0.98 : 1;
    for (let s = 0; s < segs; s++) {
      const th = (s / segs) * TAU;
      const x = cx + Math.cos(th) * rx * fr;
      const z = cz + Math.sin(th) * rz * fr;
      pos.push(x, getHeight(x, z) + lift, z);
      uv.push(x / 3.4, z / 3.4);
      col.push(1, 1, 1, clamp(a, 0, 1));
    }
  }
  for (let s = 0; s < segs; s++) idx.push(0, 1 + s, 1 + ((s + 1) % segs));
  for (let r = 1; r < rings; r++) {
    for (let s = 0; s < segs; s++) {
      const a = 1 + (r - 1) * segs + s;
      const b = 1 + (r - 1) * segs + ((s + 1) % segs);
      const c = 1 + r * segs + s;
      const d = 1 + r * segs + ((s + 1) % segs);
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;
  return mesh;
}

function makePuddle(p, mat) {
  const rings = 4, segs = 30;
  const pos = [], col = [], idx = [];
  const c = Math.cos(p.rot || 0), s = Math.sin(p.rot || 0);
  const place = (lx, lz) => {
    const rx = lx * c - lz * s;
    const rz = lx * s + lz * c;
    const x = p.x + rx, z = p.z + rz;
    return [x, getHeight(x, z) + 0.09, z];
  };
  pos.push(...place(0, 0));
  col.push(0.82, 0.9, 0.95, 0.86);
  for (let r = 1; r <= rings; r++) {
    const fr = r / rings;
    for (let k = 0; k < segs; k++) {
      const th = (k / segs) * TAU;
      const wobble = 0.9 + 0.1 * Math.sin(th * 3 + p.x) + 0.05 * Math.sin(th * 7 + p.z);
      const lx = Math.cos(th) * p.rx * fr * wobble;
      const lz = Math.sin(th) * p.rz * fr * wobble;
      pos.push(...place(lx, lz));
      const a = fr > 0.72 ? (1 - (fr - 0.72) / 0.28) * 0.8 : 0.82;
      col.push(0.82, 0.9, 0.95, Math.max(0, a));
    }
  }
  for (let k = 0; k < segs; k++) idx.push(0, 1 + k, 1 + ((k + 1) % segs));
  for (let r = 1; r < rings; r++) {
    for (let k = 0; k < segs; k++) {
      const a = 1 + (r - 1) * segs + k;
      const b = 1 + (r - 1) * segs + ((k + 1) % segs);
      const c2 = 1 + r * segs + k;
      const d = 1 + r * segs + ((k + 1) % segs);
      idx.push(a, c2, b, b, c2, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 3;
  mesh.receiveShadow = true;
  return mesh;
}

function makePond(gfx, waterNormal) {
  const rings = 6, segs = 64;
  const pos = [], uv = [], col = [], idx = [];
  const y = POND.waterY;
  pos.push(POND.x, y, POND.z);
  uv.push(0.5, 0.5);
  col.push(0.8, 0.9, 0.95, 0.92);
  for (let r = 1; r <= rings; r++) {
    const fr = r / rings;
    for (let k = 0; k < segs; k++) {
      const th = (k / segs) * TAU;
      const wob = 1 + 0.035 * Math.sin(th * 5 + 1.2) + 0.02 * Math.sin(th * 9);
      const x = POND.x + Math.cos(th) * POND.rx * 1.03 * fr * wob;
      const z = POND.z + Math.sin(th) * POND.rz * 1.03 * fr * wob;
      pos.push(x, y, z);
      uv.push((x - POND.x) / 3.2, (z - POND.z) / 3.2);
      const a = fr > 0.86 ? (1 - (fr - 0.86) / 0.14) * 0.92 : 0.92;
      col.push(0.8, 0.9, 0.95, Math.max(0, a));
    }
  }
  for (let k = 0; k < segs; k++) idx.push(0, 1 + k, 1 + ((k + 1) % segs));
  for (let r = 1; r < rings; r++) {
    for (let k = 0; k < segs; k++) {
      const a = 1 + (r - 1) * segs + k;
      const b = 1 + (r - 1) * segs + ((k + 1) % segs);
      const c2 = 1 + r * segs + k;
      const d = 1 + r * segs + ((k + 1) % segs);
      idx.push(a, c2, b, b, c2, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x07141a, roughness: 0.1, metalness: 0.28, transparent: true, opacity: 1,
    vertexColors: true, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.06,
    envMapIntensity: 2.6, normalMap: waterNormal, normalScale: new THREE.Vector2(0.55, 0.55)
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 3;
  mesh.receiveShadow = true;
  return mesh;
}

function makeBoardwalk(gfx) {
  const [a, b] = BOARDWALK.pts;
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  const yaw = Math.atan2(-dz, dx);
  const group = new THREE.Group();
  group.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2);
  group.rotation.y = yaw;
  const deckY = BOARDWALK.y + 0.045;
  const wood = gfx.mat('wood', { color: 0x9a9388, roughness: 0.62, repeat: [1, 1.4], normalScale: 1.3, envMapIntensity: 0.9 });
  const woodDark = gfx.mat('wood', { color: 0x4d453c, roughness: 0.8 });
  const n = 13;
  for (let i = 0; i < n; i++) {
    const lx = -len / 2 + 0.14 + (i / (n - 1)) * (len - 0.28);
    addBox(group, 0.235, 0.09, BOARDWALK.width, wood, lx, deckY, (i % 2 ? 0.015 : -0.012), 0, 0, (Math.random() - 0.5) * 0.015);
  }
  // stringers and posts down into the pond
  addBox(group, len, 0.16, 0.14, woodDark, 0, deckY - 0.13, -0.82);
  addBox(group, len, 0.16, 0.14, woodDark, 0, deckY - 0.13, 0.82);
  for (const lx of [-len / 2 + 0.35, 0, len / 2 - 0.35]) {
    for (const lz of [-0.9, 0.9]) {
      addCylinder(group, 0.085, 0.1, 1.8, woodDark, lx, deckY - 0.95, lz, 7);
      // low rail rails
      addBox(group, 0.09, 0.95, 0.09, woodDark, lx, deckY + 0.44, lz);
    }
  }
  addBox(group, len, 0.075, 0.075, woodDark, 0, deckY + 0.83, -0.9);
  addBox(group, len, 0.075, 0.075, woodDark, 0, deckY + 0.83, 0.9);
  return group;
}

export function createEnvironment(scene, gfx) {
  const env = new THREE.Group();
  env.name = 'environment';
  scene.add(env);

  env.add(makeTerrain(gfx));
  env.add(makeCliff(gfx));

  const surfaceMats = makeSurfaceMats(gfx);
  for (const def of PATH_DEFS) {
    if (def.mesh) env.add(buildRibbon(def, gfx, surfaceMats));
  }

  // Stone-paved square around the well.
  const sq = getPad('square');
  const sqMat = gfx.mat('tiles', {
    vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    color: 0x9aa3a6, roughness: 0.74, normalScale: 1.35, envMapIntensity: 1.2
  });
  env.add(makeDisc(sq.x, sq.z, sq.rx * 0.86, sq.rz * 0.86, sqMat, 0.075, 10, 60));

  // Reflective puddles.
  const puddleMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d1a20, roughness: 0.055, metalness: 0.34, transparent: true, opacity: 1,
    vertexColors: true, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 2.8
  });
  for (const p of PUDDLE_DEFS) env.add(makePuddle(p, puddleMat));

  const waterNormal = makeWaterRippleNormal();
  env.add(makePond(gfx, waterNormal));
  env.add(makeBoardwalk(gfx));

  return {
    group: env,
    waterNormal,
    update(dt) {
      waterNormal.offset.x = (waterNormal.offset.x + dt * 0.018) % 1;
      waterNormal.offset.y = (waterNormal.offset.y + dt * 0.011) % 1;
    }
  };
}
