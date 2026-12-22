import { clamp, lerp, smoothstep, distToSegment, wrapAngle } from './utils.js';

export const WORLD = {
  bounds: { minX: -34.0, maxX: 31.4, minZ: -32.30, maxZ: 46.3 },
  spawn: { x: 0.0, z: 44.6, yaw: 0.0, pitch: -0.035 },
  titleCam: { x: 4.2, y: 17.0, z: 48.6, lookX: -2.4, lookY: 8.8, lookZ: -16 },
  eyeHeight: 1.68,
  crouchEye: 1.12,
  walkSpeed: 2.85,
  sprintSpeed: 5.05,
  crouchSpeed: 1.55
};

export const OFUDA_DEFS = [
  {
    id: 'well', kanji: '封', title: 'Offering at the Well', seal: 'Seal of the Offering',
    hint: 'Beside the old well, in the village square.',
    lore: 'The bucket comes up warm. They say Kurose mothers once lowered their newborns here when the harvest failed. The rope has been cut — from the inside.',
    x: -2.95, z: 12.25, yOff: 1.0
  },
  {
    id: 'cradle', kanji: '呪', title: 'A Curse for a Cradle', seal: 'Seal of the Cradle',
    hint: 'On the veranda of the abandoned house, west of the square.',
    lore: 'A wooden cradle rocks on the engawa, though there is no wind. Inside: a lock of wet black hair, and a bowl of salt that will not stay dry.',
    x: -8.95, z: 1.95, yOff: 1.0
  },
  {
    id: 'boat', kanji: '海', title: 'The Boatman’s Debt', seal: 'Seal of the Tide',
    hint: 'Where the rowboat rots in the pond, east of the square.',
    lore: 'The boatman swore he saw a pale boy clinging to his bow, smiling without a mouth. He rowed for shore. The harbour master found the boat empty, and the oars still turning.',
    x: 18.05, z: 15.35, yOff: 1.12, useBoat: true
  },
  {
    id: 'grave', kanji: '名', title: 'Name of the Unnamed', seal: 'Seal of the Nameless',
    hint: 'Among the Jizō stones in the cemetery, south-east of the square.',
    lore: 'The Jizō wear red bibs so travellers will not mistake them for children. One statue has been turned to face the hill. Its bib is wet with seawater.',
    x: 23.25, z: 1.45, yOff: 0.98
  },
  {
    id: 'bamboo', kanji: '子', title: 'Whisper in the Bamboo', seal: 'Seal of the Hollow',
    hint: 'At the far end of the bamboo grove, south-east of the graveyard.',
    lore: 'Bamboo is hollow, and hollow things remember every word spoken beneath them. Listen. It is practising your name.',
    x: 27.35, z: -6.15, yOff: 1.0
  },
  {
    id: 'overlook', kanji: '帰', title: 'Cliff’s Edge', seal: 'Seal of the Return',
    hint: 'At the northern overlook, past the old storehouse.',
    lore: 'From here, the fishermen of Kurose watched the tide bring in their nets. Seventy years ago, the nets brought in a child with no arms and no legs. They threw it back.',
    x: 11.85, z: -17.0, yOff: 1.0
  },
  {
    id: 'tree', kanji: '鎮', title: 'Salt of the Drowned', seal: 'Seal of the Root',
    hint: 'Beneath the great camphor tree, west of the square.',
    lore: 'The old camphor is older than the village. Its roots drink seawater, and its bark is scored with seven seals. Untie them, and the bell may be heard again.',
    x: -12.55, z: 13.55, yOff: 1.0
  }
];

export const PATH_DEFS = [
  { id: 'entrance', surface: 'stone', width: 3.7, mesh: true, pts: [[0, 51], [0, 46], [0.2, 41], [0.4, 37], [0.5, 33], [0.2, 28], [-0.2, 23.5], [0, 19], [-0.1, 15], [0, 11]] },
  { id: 'pond', surface: 'mud', width: 2.5, mesh: true, pts: [[4.8, 11.3], [8.6, 11.7], [11.4, 13.2], [13.3, 15.05]] },
  { id: 'boardwalk', surface: 'wood', width: 2.05, mesh: false, pts: [[13.3, 15.05], [16.65, 15.42]] },
  { id: 'cemetery', surface: 'gravel', width: 2.3, mesh: true, pts: [[4.4, 10.2], [9.6, 8.6], [14.6, 7.0], [19.0, 5.6], [21.6, 4.4], [23.3, 3.3]] },
  { id: 'bamboo', surface: 'mud', width: 1.9, mesh: true, pts: [[21.8, 4.0], [24.0, 1.1], [25.6, -2.1], [27.0, -5.2], [27.6, -6.3]] },
  { id: 'west', surface: 'mud', width: 2.3, mesh: true, pts: [[-4.8, 10.2], [-8.8, 9.6], [-12.5, 7.0], [-17.0, 5.2], [-21.8, 4.2]] },
  { id: 'tree', surface: 'mud', width: 1.8, mesh: true, pts: [[-5.0, 11.6], [-8.8, 12.2], [-11.6, 13.0], [-12.6, 13.7]] },
  { id: 'houseA', surface: 'gravel', width: 1.7, mesh: true, pts: [[-0.2, 23.6], [-4.4, 22.6], [-7.3, 21.7]] },
  { id: 'houseB', surface: 'gravel', width: 1.7, mesh: true, pts: [[0.3, 23.5], [4.6, 22.4], [7.2, 21.6]] },
  { id: 'houseC', surface: 'mud', width: 1.65, mesh: true, pts: [[-4.8, 9.8], [-6.7, 6.3], [-7.5, 3.4], [-7.6, 1.9]] },
  { id: 'houseD', surface: 'mud', width: 1.65, mesh: true, pts: [[4.4, 8.4], [7.3, 4.6], [8.7, 1.2], [8.9, -0.8]] },
  { id: 'shrine', surface: 'stone', width: 2.75, mesh: true, pts: [[-21.8, 4.2], [-22.8, 1.0], [-23.5, -3.5], [-24.5, -8.5], [-25.0, -13.5], [-24.4, -18.5], [-23.6, -23.2], [-23.3, -24.6]] },
  { id: 'overlook', surface: 'mud', width: 2.0, mesh: true, pts: [[1.0, 8.5], [3.6, 4.8], [6.2, 0.4], [8.4, -4.4], [10.2, -10.0], [11.4, -14.2], [11.85, -16.8]] },
  { id: 'store', surface: 'gravel', width: 1.7, mesh: true, pts: [[8.4, -4.4], [4.8, -5.6], [1.2, -6.6], [-0.3, -6.6]] }
];

export const PUDDLE_DEFS = [
  { x: 0.45, z: 31.2, rx: 1.45, rz: 0.6, rot: 0.1 },
  { x: -0.35, z: 26.0, rx: 1.05, rz: 0.48, rot: -0.2 },
  { x: 0.15, z: 18.3, rx: 1.35, rz: 0.52, rot: 0.05 },
  { x: 0.35, z: 13.7, rx: 1.2, rz: 0.54, rot: 0.0 },
  { x: 2.8, z: 11.0, rx: 1.3, rz: 0.6, rot: 0.3 },
  { x: 9.9, z: 12.0, rx: 1.15, rz: 0.48, rot: 0.45 },
  { x: 16.3, z: 6.75, rx: 1.05, rz: 0.44, rot: -0.3 },
  { x: -10.5, z: 8.4, rx: 1.15, rz: 0.48, rot: -0.5 },
  { x: -24.7, z: -11.2, rx: 1.05, rz: 0.45, rot: 0.1 },
  { x: -23.2, z: -21.0, rx: 0.95, rz: 0.42, rot: 0.2 },
  { x: 8.6, z: -4.2, rx: 1.0, rz: 0.45, rot: 0.4 },
  { x: 11.35, z: -12.4, rx: 0.9, rz: 0.42, rot: 0.1 },
  { x: 23.6, z: 3.6, rx: 1.05, rz: 0.5, rot: -0.15 }
];

export const PAD_DEFS = [
  { name: 'square', x: 0, z: 11, rx: 7.4, rz: 6.6, inner: 0.68 },
  { name: 'houseA', x: -10.8, z: 21.1, rx: 5.5, rz: 4.6, inner: 0.7 },
  { name: 'houseB', x: 10.8, z: 21.3, rx: 5.5, rz: 4.6, inner: 0.7 },
  { name: 'houseC', x: -12.2, z: 0.8, rx: 5.3, rz: 4.8, inner: 0.7 },
  { name: 'houseD', x: 12.2, z: -1.2, rx: 4.9, rz: 4.5, inner: 0.7 },
  { name: 'houseE', x: -2.1, z: -7.9, rx: 4.5, rz: 4.0, inner: 0.7 },
  { name: 'pond', x: 18.4, z: 15.8, rx: 6.6, rz: 4.9, inner: 0.55, dy: -0.9 },
  { name: 'cemetery', x: 23.2, z: 2.6, rx: 6.3, rz: 6.0, inner: 0.62 },
  { name: 'bamboo', x: 27.5, z: -5.8, rx: 5.1, rz: 4.9, inner: 0.64 },
  { name: 'shrine', x: -23.2, z: -28.55, rx: 7.4, rz: 4.8, inner: 0.72 },
  { name: 'overlook', x: 12.0, z: -16.9, rx: 3.9, rz: 3.1, inner: 0.66 },
  { name: 'jizo', x: -22.4, z: 3.9, rx: 4.1, rz: 5.3, inner: 0.62 },
  { name: 'tree', x: -15.6, z: 14.8, rx: 4.2, rz: 4.1, inner: 0.55 }
];

export function coastZ(x) {
  const a = (x + 22) / 11;
  const b = (x - 12) / 9;
  return -22.0 - 10.6 * Math.exp(-a * a) - 1.5 * Math.exp(-b * b);
}

export function rawHeight(x, z) {
  const t = smoothstep(-14, 50, z);
  let h = 7.0 + 6.2 * t;
  const dx = x + 23.2;
  const dz = z + 28.55;
  h += 3.25 * Math.exp(-(dx * dx / 130 + dz * dz / 85));
  h += 0.42 * Math.sin(x * 0.17 + 0.4) * Math.cos(z * 0.13);
  h += 0.22 * Math.sin((x + z) * 0.23 + 1.1);
  h += 2.4 * smoothstep(25, 43, x) * smoothstep(-5, 18, z);
  h += 3.4 * smoothstep(-26, -43, x) * smoothstep(-3, 20, z);
  h += 4.2 * smoothstep(44.5, 60, z);
  const edge = coastZ(x);
  const m = smoothstep(edge - 5.5, edge + 1.5, z);
  const bed = -4.0 + 0.55 * Math.sin(x * 0.2) * Math.cos(z * 0.15);
  return lerp(bed, h, m);
}

export const PADS = PAD_DEFS.map((p) => ({ ...p, y: rawHeight(p.x, p.z) + (p.dy || 0) }));

export function getPad(name) {
  return PADS.find((p) => p.name === name);
}

export function getHeight(x, z) {
  let h = rawHeight(x, z);
  for (const p of PADS) {
    const dx = (x - p.x) / p.rx;
    const dz = (z - p.z) / p.rz;
    const r = Math.hypot(dx, dz);
    if (r < 1) {
      const w = 1 - smoothstep(p.inner, 1, r);
      h = lerp(h, p.y, w);
    }
  }
  return h;
}

export const SHRINE = (() => {
  const pad = getPad('shrine');
  return {
    x: pad.x, z: pad.z, padY: pad.y, deckTop: pad.y + 0.74,
    deckMinX: -27.2, deckMaxX: -19.2, deckFrontZ: -25.9, deckBackZ: -31.2,
    stepsMinX: -25.5, stepsMaxX: -20.9, stepsStartZ: -24.25,
    bell: { x: -20.55, z: -26.85 }, honden: { x: -23.3, z: -29.8 },
    baseTop: pad.y + 0.56
  };
})();

export const POND = (() => {
  const pad = getPad('pond');
  return { x: pad.x, z: pad.z, padY: pad.y, waterY: pad.y + 0.58, rx: 4.75, rz: 3.2 };
})();

export const BOARDWALK = (() => {
  const def = PATH_DEFS.find((p) => p.id === 'boardwalk');
  const y = getHeight(13.3, 15.05) + 0.17;
  return { pts: def.pts, width: def.width, y };
})();

export const BOAT = { x: 18.8, z: 15.42, yaw: 0.3, baseY: POND.waterY + 0.06 };

function rotatedEllipse(x, z, o) {
  const c = Math.cos(o.rot || 0);
  const s = Math.sin(o.rot || 0);
  const dx = x - o.x;
  const dz = z - o.z;
  const lx = dx * c + dz * s;
  const lz = -dx * s + dz * c;
  return Math.hypot(lx / o.rx, lz / o.rz);
}

export function isInPond(x, z) {
  return Math.hypot((x - POND.x) / (POND.rx * 0.94), (z - POND.z) / (POND.rz * 0.94)) < 1;
}

export function pondNorm(x, z) {
  return Math.hypot((x - POND.x) / POND.rx, (z - POND.z) / POND.rz);
}

export function isPuddle(x, z) {
  for (const p of PUDDLE_DEFS) {
    if (Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz) < 0.92) return true;
  }
  return false;
}

export function onBoardwalk(x, z) {
  return distToSegment(x, z, BOARDWALK.pts[0][0], BOARDWALK.pts[0][1], BOARDWALK.pts[1][0], BOARDWALK.pts[1][1]).d < BOARDWALK.width / 2;
}

export function onShrineDeck(x, z) {
  return x > SHRINE.deckMinX && x < SHRINE.deckMaxX && z > SHRINE.deckBackZ && z < SHRINE.deckFrontZ;
}

export function onShrineSteps(x, z) {
  return x > SHRINE.stepsMinX && x < SHRINE.stepsMaxX && z >= SHRINE.deckFrontZ && z <= SHRINE.stepsStartZ;
}

export function surfaceAt(x, z) {
  if (onShrineDeck(x, z) || onShrineSteps(x, z)) return 'wood';
  if (onBoardwalk(x, z)) return 'wood';
  if (isInPond(x, z)) return 'water';
  const sq = getPad('square');
  if (Math.hypot((x - sq.x) / (sq.rx * 0.9), (z - sq.z) / (sq.rz * 0.9)) < 1) return 'stone';
  for (const p of PATH_DEFS) {
    if (!p.mesh) continue;
    const half = p.width / 2;
    for (let i = 0; i < p.pts.length - 1; i++) {
      const a = p.pts[i], b = p.pts[i + 1];
      if (distToSegment(x, z, a[0], a[1], b[0], b[1]).d < half * 0.94) return p.surface;
    }
  }
  return 'grass';
}

export function walkYAt(x, z) {
  if (onShrineDeck(x, z)) return SHRINE.deckTop;
  if (onShrineSteps(x, z)) {
    const t = clamp((z - SHRINE.deckFrontZ) / (SHRINE.stepsStartZ - SHRINE.deckFrontZ));
    return lerp(SHRINE.deckTop, SHRINE.padY + 0.04, t);
  }
  let y = getHeight(x, z);
  if (onBoardwalk(x, z)) y = Math.max(y, BOARDWALK.y);
  return y;
}

/** True when a scatter point is not on paths or in built-up pads. */
export function isScatterable(x, z, margin = 0.35, opts = {}) {
  const b = WORLD.bounds;
  if (x < b.minX - 3 || x > b.maxX + 3 || z < b.minZ - 1 || z > b.maxZ + 2.5) return false;
  if (getHeight(x, z) < 3.0) return false;
  for (const p of PATH_DEFS) {
    const half = p.width / 2 + margin;
    for (let i = 0; i < p.pts.length - 1; i++) {
      const a = p.pts[i], c = p.pts[i + 1];
      if (distToSegment(x, z, a[0], a[1], c[0], c[1]).d < half) return false;
    }
  }
  for (const p of PADS) {
    if (p.name === 'tree' && opts.allowTree) {
      const r = Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz);
      if (r < 0.27) return false;
      continue;
    }
    const r = Math.hypot((x - p.x) / (p.rx + margin * 0.35), (z - p.z) / (p.rz + margin * 0.35));
    if (r < 1.04) return false;
  }
  if (isPuddle(x, z)) return false;
  return true;
}

export function headingTo(fromX, fromZ, toX, toZ, yaw) {
  const dx = toX - fromX;
  const dz = toZ - fromZ;
  const bearing = Math.atan2(dx, -dz);
  const targetYaw = -bearing;
  return wrapAngle(targetYaw - yaw);
}
