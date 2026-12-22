import { clamp } from './utils.js';
import { coastZ } from './config.js';

/**
 * Push a circle out of the static colliders (circles + axis-aligned boxes).
 * Runs a few relaxation passes so corners and overlapping colliders settle cleanly.
 */
export function resolveCircle(x, z, radius, colliders, bounds = null, coastMargin = 1.35) {
  const circles = colliders?.circles || [];
  const boxes = colliders?.boxes || [];
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < circles.length; i++) {
      const c = circles[i];
      const dx = x - c.x;
      const dz = z - c.z;
      const min = radius + c.r;
      const d2 = dx * dx + dz * dz;
      if (d2 < min * min) {
        const d = Math.sqrt(d2) || 0.0001;
        const push = min - d;
        x += (dx / d) * push;
        z += (dz / d) * push;
      }
    }
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      const nx = clamp(x, b.minX, b.maxX);
      const nz = clamp(z, b.minZ, b.maxZ);
      const dx = x - nx;
      const dz = z - nz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          const push = radius - d;
          x += (dx / d) * push;
          z += (dz / d) * push;
        } else {
          // Centre is inside the box: leave through the nearest face.
          const dl = x - b.minX;
          const dr = b.maxX - x;
          const dt = z - b.minZ;
          const db = b.maxZ - z;
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) x = b.minX - radius;
          else if (m === dr) x = b.maxX + radius;
          else if (m === dt) z = b.minZ - radius;
          else z = b.maxZ + radius;
        }
      }
    }
  }
  if (bounds) {
    x = clamp(x, bounds.minX, bounds.maxX);
    z = clamp(z, bounds.minZ, bounds.maxZ);
  }
  if (coastMargin != null) {
    const minZ = coastZ(x) + coastMargin;
    if (z < minZ) z = minZ;
  }
  return { x, z };
}

/** True when a circle placed at x,z does not intersect any collider or bound. */
export function isFree(x, z, radius, colliders, bounds = null, coastMargin = 1.35) {
  if (bounds && (x < bounds.minX || x > bounds.maxX || z < bounds.minZ || z > bounds.maxZ)) return false;
  if (coastMargin != null && z < coastZ(x) + coastMargin) return false;
  for (const c of colliders?.circles || []) {
    const min = radius + c.r;
    if ((x - c.x) ** 2 + (z - c.z) ** 2 < min * min) return false;
  }
  for (const b of colliders?.boxes || []) {
    const nx = clamp(x, b.minX, b.maxX);
    const nz = clamp(z, b.minZ, b.maxZ);
    if ((x - nx) ** 2 + (z - nz) ** 2 < radius * radius) return false;
  }
  return true;
}

/** Shortest distance from a point to one of the walking paths. */
export function pathDistance(x, z, paths) {
  let best = Infinity;
  for (const p of paths) {
    const half = p.width / 2;
    const pts = p.pts;
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = pts[i][0], az = pts[i][1];
      const bx = pts[i + 1][0], bz = pts[i + 1][1];
      const vx = bx - ax, vz = bz - az;
      const l2 = vx * vx + vz * vz || 1;
      const t = clamp(((x - ax) * vx + (z - az) * vz) / l2);
      const d = Math.hypot(x - (ax + vx * t), z - (az + vz * t)) - half;
      if (d < best) best = d;
    }
  }
  return best;
}
