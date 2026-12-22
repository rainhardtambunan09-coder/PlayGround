import * as THREE from 'three';
import { TAU, clamp, lerp, damp, wrapAngle, smoothstep } from './utils.js';
import { WORLD, walkYAt, isInPond, SHRINE, POND, getHeight, coastZ } from './config.js';
import { resolveCircle, isFree } from './physics.js';

const UP = new THREE.Vector3(0, 1, 0);

/**
 * Hiruko — the leech child. A limbless, drowned thing that watches from the
 * treeline, then hunts. Purely procedural geometry: wet pale flesh, lank black
 * hair and a hollow face painted onto a transparent card.
 */
export class Hiruko {
  constructor(scene, { faceTex, glowTex, fogTex, colliders, audio }) {
    this.scene = scene;
    this.colliders = colliders;
    this.audio = audio;
    this.bounds = { minX: WORLD.bounds.minX + 0.6, maxX: WORLD.bounds.maxX - 0.6, minZ: WORLD.bounds.minZ, maxZ: WORLD.bounds.maxZ - 1.0 };
    this.radius = 0.42;

    this.mode = 'dormant';
    this.armed = false;
    this.finalChase = false;
    this.timer = 0;
    this.stun = 0;
    this.stunDir = new THREE.Vector2(0, -1);
    this.lurkTimer = 0;
    this.huntTime = 0;
    this.lostTime = 0;
    this.stuckTime = 0;
    this.sidestep = 0;
    this.sideSign = 1;
    this.lastX = 0; this.lastZ = 0;
    this.checkT = 0;
    this.x = 0; this.z = 0; this.y = 0; this.yaw = 0;
    this.appear = 0; this.appearTarget = 0;
    this.dissolveT = 0;
    this.dissolveDur = 4.4;
    this.event = null;
    this.phase = 1.7;

    const root = (this.root = new THREE.Group());
    root.name = 'hiruko';
    root.visible = false;
    root.scale.setScalar(0.95);
    scene.add(root);

    const sphere = new THREE.SphereGeometry(1, 20, 14);
    const skinMat = (this.skinMat = new THREE.MeshPhysicalMaterial({
      color: 0xa7b8b6, roughness: 0.24, metalness: 0.0, clearcoat: 0.85, clearcoatRoughness: 0.14,
      envMapIntensity: 1.25, emissive: 0x12242a, emissiveIntensity: 0.42, transparent: true, opacity: 1
    }));
    const tailMat = (this.tailMat = new THREE.MeshPhysicalMaterial({
      color: 0x8fa7a7, roughness: 0.2, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.1,
      envMapIntensity: 1.3, emissive: 0x0e1e22, emissiveIntensity: 0.38, transparent: true, opacity: 1
    }));
    const hairMat = (this.hairMat = new THREE.MeshStandardMaterial({
      color: 0x07090a, roughness: 0.3, metalness: 0.15, envMapIntensity: 0.9,
      transparent: true, opacity: 1, side: THREE.DoubleSide
    }));
    this.mats = [skinMat, tailMat, hairMat];

    const body = (this.body = new THREE.Group());
    root.add(body);

    const blob = (r, sx, sy, sz, x, y, z, mat = skinMat, parent = body) => {
      const m = new THREE.Mesh(sphere, mat);
      m.position.set(x, y, z);
      m.scale.set(r * sx, r * sy, r * sz);
      m.castShadow = true;
      m.receiveShadow = false;
      parent.add(m);
      return m;
    };

    // Limbless torso, softly segmented like something boneless.
    blob(1, 0.29, 0.36, 0.24, 0, 0.86, 0.0);
    blob(1, 0.255, 0.26, 0.22, 0.012, 0.63, 0.025);
    blob(1, 0.235, 0.22, 0.205, -0.008, 0.45, 0.06);
    blob(1, 0.26, 0.2, 0.21, 0, 1.08, -0.005);
    // Shoulder ridges / collarbone folds
    blob(1, 0.12, 0.09, 0.12, -0.2, 1.08, 0.04);
    blob(1, 0.12, 0.09, 0.12, 0.2, 1.08, 0.04);

    // Trailing tail curling behind along the ground.
    this.tail = [];
    const tailDefs = [
      [0.115, 0.17, 0.125, 0.03, 0.31, 0.09],
      [0.09, 0.13, 0.11, 0.10, 0.20, 0.225],
      [0.07, 0.1, 0.085, 0.18, 0.125, 0.37],
      [0.055, 0.075, 0.065, 0.235, 0.09, 0.51],
      [0.04, 0.055, 0.05, 0.25, 0.075, 0.645],
      [0.028, 0.04, 0.035, 0.225, 0.06, 0.75]
    ];
    for (const [r, sx, sy, sz, x, y, z] of tailDefs) {
      const seg = blob(r, sx, sy, sz, x, y, z, tailMat);
      seg.userData.base = { x, y, z };
      this.tail.push(seg);
    }

    // Head — a little too large, tilted slightly to one side.
    const headGroup = (this.headGroup = new THREE.Group());
    headGroup.position.set(0, 1.2, 0.01);
    body.add(headGroup);
    blob(1, 0.155, 0.16, 0.15, 0, 0.05, 0, skinMat, headGroup);
    blob(1, 0.32, 0.34, 0.3, 0, 0.29, 0, skinMat, headGroup);
    // cheek hollows
    blob(1, 0.16, 0.15, 0.13, -0.12, 0.19, 0.16, skinMat, headGroup);
    blob(1, 0.16, 0.15, 0.13, 0.12, 0.19, 0.16, skinMat, headGroup);

    // Face card (hollow eyes, gaping mouth, wet glints).
    const faceMat = (this.faceMat = new THREE.MeshStandardMaterial({
      map: faceTex, transparent: true, opacity: 0.97, depthWrite: false, roughness: 0.4, metalness: 0.0,
      emissive: 0xb9d7e4, emissiveMap: faceTex, emissiveIntensity: 0.22, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3
    }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.58), faceMat);
    face.position.set(0, 0.27, 0.298);
    face.renderOrder = 2;
    headGroup.add(face);

    // Lank, wet hair: a dark mass down the back plus dripping strands.
    const hairGroup = new THREE.Group();
    headGroup.add(hairGroup);
    blob(1, 0.315, 0.46, 0.17, 0, 0.08, -0.17, hairMat, hairGroup);
    blob(1, 0.3, 0.2, 0.24, 0, 0.5, -0.05, hairMat, hairGroup);
    const strandGeo = new THREE.CylinderGeometry(0.013, 0.055, 1, 5);
    strandGeo.translate(0, -0.5, 0);
    for (let i = 0; i < 13; i++) {
      const a = lerp(-1.75, 1.75, i / 12) + (i % 2 ? 0.08 : -0.05);
      const len = 0.55 + ((i * 37) % 10) / 10 * 0.5;
      const strand = new THREE.Mesh(strandGeo, hairMat);
      strand.scale.set(0.8 + (i % 3) * 0.18, len, 0.8 + (i % 2) * 0.25);
      strand.position.set(Math.sin(a) * 0.27, 0.5 - (i % 2) * 0.02, Math.cos(a) * 0.2 - 0.06);
      strand.rotation.x = Math.PI + Math.cos(a) * 0.1;
      strand.rotation.z = Math.sin(a) * 0.22;
      hairGroup.add(strand);
    }
    // Strands plastered over the face.
    for (let i = 0; i < 5; i++) {
      const w = 0.022 + (i % 2) * 0.012;
      const h = 0.38 + ((i * 17) % 5) * 0.065;
      const strand = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.012), hairMat);
      strand.position.set(-0.2 + i * 0.1 + (i % 2 ? 0.015 : -0.01), 0.42 - h / 2 + 0.12, 0.312 + (i % 2) * 0.004);
      strand.rotation.z = (i % 2 ? 1 : -1) * (0.05 + i * 0.025);
      strand.rotation.x = 0.08;
      hairGroup.add(strand);
    }

    // Sickly aura, low light and mist at the base.
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: 0x86cfc7, transparent: true, opacity: 0.17, depthWrite: false,
      blending: THREE.AdditiveBlending, fog: false
    }));
    glow.scale.set(2.4, 2.8, 1);
    glow.position.set(0, 1.15, -0.1);
    root.add(glow);
    this.glow = glow;

    const mist = new THREE.Sprite(new THREE.SpriteMaterial({
      map: fogTex, color: 0x8faeb4, transparent: true, opacity: 0.34, depthWrite: false, fog: false
    }));
    mist.scale.set(2.7, 1.35, 1);
    mist.position.set(0, 0.18, -0.1);
    root.add(mist);
    this.mist = mist;

    const light = (this.light = new THREE.PointLight(0x8fd6ce, 2.3, 6.5, 2));
    light.position.set(0, 1.25, 0.4);
    root.add(light);
    this.baseLight = 2.3;
    this.baseScale = 0.95;
  }

  consumeEvent() {
    const e = this.event;
    this.event = null;
    return e;
  }

  isPresent() {
    return this.root.visible && this.appear > 0.15;
  }

  isHunting() {
    return this.mode === 'hunt' && this.appear > 0.55;
  }

  distanceTo(x, z) {
    return Math.hypot(this.x - x, this.z - z);
  }

  faceTowards(tx, tz) {
    return Math.atan2(tx - this.x, tz - this.z);
  }

  /** Choose a dramatic spawn point around the player. */
  pickSpawn(px, pz, { minR = 17, maxR = 23, awayFrom = null, awayDist = 12, tries = 34 } = {}) {
    for (let i = 0; i < tries; i++) {
      const a = Math.random() * TAU;
      const r = lerp(minR, maxR, Math.random());
      const x = px + Math.cos(a) * r;
      const z = pz + Math.sin(a) * r;
      const b = this.bounds;
      if (x < b.minX + 1 || x > b.maxX - 1 || z < b.minZ + 2 || z > b.maxZ - 1.5) continue;
      if (z < coastZ(x) + 2.4) continue;
      if (isInPond(x, z)) continue;
      if (getHeight(x, z) < 3.2) continue;
      if (!isFree(x, z, 0.65, this.colliders, b, 1.6)) continue;
      if (awayFrom && Math.hypot(x - awayFrom.x, z - awayFrom.z) < awayDist) continue;
      return { x, z };
    }
    // Fallback: straight south of the player, nudged to safety.
    const p = resolveCircle(px, pz + 18, 0.5, this.colliders, this.bounds, 1.8);
    return { x: p.x, z: p.z };
  }

  place(x, z, lookX, lookZ) {
    this.x = x; this.z = z;
    this.y = walkYAt(x, z);
    if (lookX != null) this.yaw = Math.atan2(lookX - x, lookZ - z);
  }

  /** Called when the first seal is taken. The child stirs after a short delay. */
  activate() {
    if (this.armed || this.mode !== 'dormant') return;
    this.armed = true;
    this.timer = 5.5 + Math.random() * 4.5;
    this.cooldown = 0;
  }

  spawnLurk(px, pz, seals) {
    const p = this.pickSpawn(px, pz, { minR: 16, maxR: 23 });
    this.place(p.x, p.z, px, pz);
    this.mode = 'lurk';
    this.lurkTimer = 13 + Math.random() * 8;
    this.appear = 0;
    this.appearTarget = 1;
    this.sidestep = 0; this.stuckTime = 0; this.lostTime = 0;
    this.event = 'spawn';
    return { x: p.x, z: p.z };
  }

  startHunt(seals, finalChase = false) {
    this.mode = 'hunt';
    this.finalChase = finalChase;
    this.lurkTimer = 0;
    this.huntTime = 0;
    this.lostTime = 0;
    this.stuckTime = 0;
    this.sidestep = 0;
    this.appearTarget = 1;
    this.event = 'hunt';
  }

  /** Begin the unending final pursuit (all seven seals taken). */
  forceHunt(px, pz, { teleport = true } = {}) {
    this.armed = true;
    this.finalChase = true;
    this.stun = 0;
    if (teleport || this.mode === 'dormant' || this.appear < 0.4) {
      const p = this.pickSpawn(px, pz, { minR: 19, maxR: 25, awayFrom: SHRINE, awayDist: 16 });
      this.place(p.x, p.z, px, pz);
      this.appear = 0;
    }
    this.mode = 'hunt';
    this.appearTarget = 1;
    this.lostTime = 0; this.stuckTime = 0; this.sidestep = 0;
    this.event = 'final';
  }

  /** Stun and knock the creature back; returns true if the ward caught it. */
  repel(px, pz, seconds = 9) {
    if (this.mode !== 'hunt' && this.mode !== 'lurk') return false;
    const dx = this.x - px, dz = this.z - pz;
    const d = Math.hypot(dx, dz);
    if (d > 13.5) return false;
    this.mode = 'stunned';
    this.stun = seconds;
    this.stunDir.set(d > 0.01 ? dx / d : 0, d > 0.01 ? dz / d : -1);
    this.appearTarget = 1;
    this.stuckTime = 0;
    this.event = 'repelled';
    return true;
  }

  /** Teleport visibly for the ending, then dissolve into salt and light. */
  beginDissolve(x, z, lookX, lookZ) {
    this.place(x, z, lookX, lookZ);
    this.appear = 1;
    this.appearTarget = 1;
    this.mode = 'dissolve';
    this.dissolveT = 0;
    this.finalChase = false;
    this.armed = false;
    this.stun = 0;
    this.root.visible = true;
    this.setOpacity(1);
    this.event = null;
  }

  vanish(cooldownSeconds = 7) {
    this.mode = 'dormant';
    this.appearTarget = 0;
    this.armed = true;
    this.timer = cooldownSeconds;
    this.cooldown = 0;
    this.finalChase = false;
    this.stuckTime = 0;
  }

  reset() {
    this.mode = 'dormant';
    this.armed = false;
    this.finalChase = false;
    this.timer = 0;
    this.stun = 0;
    this.appear = 0;
    this.appearTarget = 0;
    this.dissolveT = 0;
    this.huntTime = 0;
    this.lostTime = 0;
    this.root.visible = false;
    this.root.position.y = -100;
    this.setOpacity(1);
    this.glow.material.opacity = 0.17;
    this.mist.material.opacity = 0.34;
    this.light.intensity = this.baseLight;
    this.event = null;
  }

  setOpacity(v) {
    this.skinMat.opacity = v;
    this.tailMat.opacity = v;
    this.hairMat.opacity = Math.min(1, v * 1.4);
    this.faceMat.opacity = v * 0.97;
  }

  update(dt, t, info) {
    const { px, pz, crouching, moving, sprinting, seals } = info;
    const b = this.bounds;
    let moved = 0;

    // --- State machine ------------------------------------------------------
    if (this.mode === 'dormant') {
      if (this.armed) {
        this.timer -= dt;
        if (this.timer <= 0 && seals > 0) {
          this.spawnLurk(px, pz, seals);
        }
      }
    } else if (this.mode === 'lurk') {
      this.yaw = damp(this.yaw, wrapAngle(this.faceTowards(px, pz) - this.yaw) + this.yaw, 3.0, dt);
      this.lurkTimer -= dt;
      const dist = Math.hypot(this.x - px, this.z - pz);
      if (seals >= 7) {
        this.startHunt(seals, true);
      } else if (seals >= 2) {
        const notice = 10.5 + (sprinting ? 4.5 : 0) + (crouching ? -3.0 : 0) + Math.min(3, seals * 0.35);
        if (dist < notice || (this.lurkTimer <= 0 && dist < 27)) this.startHunt(seals, false);
        else if (this.lurkTimer <= -6 || dist > 34) this.vanish(5 + Math.random() * 5);
      } else {
        if (dist < 4.2 || this.lurkTimer <= 0) this.vanish(6 + Math.random() * 6);
      }
    } else if (this.mode === 'hunt') {
      const dx = px - this.x, dz = pz - this.z;
      const dist = Math.hypot(dx, dz) || 0.001;
      this.huntTime += dt;

      if (!this.finalChase) {
        if (dist > 30) this.lostTime += dt;
        else if (crouching && !moving && dist > 11) this.lostTime += dt * 0.9;
        else this.lostTime = Math.max(0, this.lostTime - dt * 0.6);
        if (this.lostTime > 4.2) {
          this.vanish(6 + Math.random() * 6);
          this.event = 'lost';
        }
      } else {
        // Never lose the player during the final pursuit, but catch up if left far behind.
        if (dist > 46) this.lostTime += dt; else this.lostTime = 0;
        if (this.lostTime > 3.2) {
          this.lostTime = 0;
          const p = this.pickSpawn(px, pz, { minR: 19, maxR: 24 });
          this.place(p.x, p.z, px, pz);
          this.appear = 0;
          this.stuckTime = 0;
          this.sidestep = 0;
        }
      }

      if (this.mode === 'hunt') {
        // Base speed: faster with each seal, capped below a sprint.
        let speed = this.finalChase ? 3.52 : 1.98 + Math.min(seals, 6) * 0.155;
        if (this.finalChase && seals >= 7) speed = 3.58;
        if (dist < 4.4) speed *= 1.3;

        let dirX = dx / dist, dirZ = dz / dist;
        // Simple obstacle avoidance: steer around nearby circles, and sidestep when pinned.
        for (const c of this.colliders.circles) {
          const cx = this.x - c.x, cz = this.z - c.z;
          const cd = Math.hypot(cx, cz);
          const reach = c.r + 1.25 + this.radius;
          if (cd < reach && cd > 0.001) {
            const toward = -(cx * dirX + cz * dirZ) / cd;
            if (toward > -0.2) {
              const w = (reach - cd) / reach * 1.5;
              // perpendicular pointing away from the obstacle
              dirX += (cx / cd) * w * 1.35 + (-cz / cd) * w * 0.55 * this.sideSign;
              dirZ += (cz / cd) * w * 1.35 + (cx / cd) * w * 0.55 * this.sideSign;
            }
          }
        }
        if (this.sidestep > 0) {
          this.sidestep -= dt;
          const sx = -dirZ * this.sideSign, sz = dirX * this.sideSign;
          dirX = dirX * 0.35 + sx * 0.95;
          dirZ = dirZ * 0.35 + sz * 0.95;
        }
        const dl = Math.hypot(dirX, dirZ) || 1;
        dirX /= dl; dirZ /= dl;
        const nx = this.x + dirX * speed * dt;
        const nz = this.z + dirZ * speed * dt;
        const r = resolveCircle(nx, nz, this.radius, this.colliders, b, 1.55);
        moved = Math.hypot(r.x - this.x, r.z - this.z);
        this.x = r.x; this.z = r.z;

        // Stuck detection: if we barely moved, try going around the other way.
        this.checkT += dt;
        if (this.checkT >= 0.45) {
          const expect = speed * this.checkT;
          const actual = Math.hypot(this.x - this.lastX, this.z - this.lastZ);
          this.checkT = 0; this.lastX = this.x; this.lastZ = this.z;
          if (actual < expect * 0.35) {
            this.stuckTime += 0.45;
            if (this.stuckTime > 0.55) { this.sidestep = 1.0; this.sideSign *= -1; this.stuckTime = 0; }
          } else {
            this.stuckTime = Math.max(0, this.stuckTime - 0.25);
          }
        }
        this.yaw = damp(this.yaw, wrapAngle(this.faceTowards(px, pz) - this.yaw) + this.yaw, 5.5, dt);
      }
    } else if (this.mode === 'stunned') {
      this.stun -= dt;
      const dx = this.x - px, dz = this.z - pz;
      const d = Math.hypot(dx, dz) || 0.001;
      // Recoils away for the first moment, then writhes helplessly.
      if (this.stun > 6.6) {
        const nx = this.x + this.stunDir.x * 2.7 * dt;
        const nz = this.z + this.stunDir.y * 2.7 * dt;
        const r = resolveCircle(nx, nz, this.radius, this.colliders, b, 1.55);
        this.x = r.x; this.z = r.z;
      }
      this.yaw = damp(this.yaw, wrapAngle(Math.atan2(dx, dz) - this.yaw) + this.yaw, 2.5, dt);
      if (this.stun <= 0) {
        this.mode = 'hunt';
        this.lostTime = 0;
        this.stuckTime = 0;
        this.appearTarget = 1;
        this.event = 'stunEnd';
      }
    } else if (this.mode === 'dissolve') {
      this.dissolveT += dt;
      if (this.dissolveT >= this.dissolveDur) {
        this.mode = 'done';
        this.root.visible = false;
        this.event = 'dissolved';
      }
    }

    // --- Appear / sink ------------------------------------------------------
    const rate = this.appearTarget > this.appear ? 2.4 : 4.2;
    this.appear = damp(this.appear, this.appearTarget, rate, dt);
    if (this.mode === 'dormant' && this.appear < 0.015) {
      this.appear = 0;
      this.root.visible = false;
      return;
    }
    this.root.visible = true;
    this.y = walkYAt(this.x, this.z);

    // --- Animation ----------------------------------------------------------
    let sink = (this.appear - 1) * 1.05;
    let scale = this.baseScale * (0.92 + 0.08 * this.appear);
    let lean = 0;
    let writhing = 0;
    let lightMul = 0.82 + 0.18 * Math.sin(t * 3.1 + this.phase);
    let glowOpacity = 0.17;
    let mistOpacity = 0.34;
    let opacity = 1;

    if (this.mode === 'lurk') {
      lean = 0.04 + Math.sin(t * 0.9 + this.phase) * 0.025;
      writhing = 0.03;
    } else if (this.mode === 'hunt') {
      lean = 0.16 + (this.finalChase ? 0.08 : 0.03) + Math.sin(t * 7.5) * 0.03;
      writhing = 0.075 + (this.finalChase ? 0.03 : 0);
      glowOpacity = 0.2 + 0.07 * Math.sin(t * 5.2);
      mistOpacity = 0.38;
      scale *= this.finalChase ? 1.13 : 1.055;
      lightMul = 1.0 + 0.28 * Math.sin(t * 8.3);
    } else if (this.mode === 'stunned') {
      writhing = 0.22;
      lean = -0.08 + Math.sin(t * 15) * 0.06;
      glowOpacity = 0.34 + 0.18 * Math.sin(t * 22);
      lightMul = 1.6 + 0.9 * Math.sin(t * 24);
      scale *= 0.92;
    } else if (this.mode === 'dissolve') {
      const p = clamp(this.dissolveT / this.dissolveDur);
      const e = smoothstep(0, 1, p);
      sink += e * 1.35;
      opacity = 1 - smoothstep(0.12, 1, p);
      glowOpacity = 0.3 + 0.55 * Math.sin(Math.min(1, p * 1.25) * Math.PI);
      mistOpacity = 0.5 * (1 - p * 0.5);
      lightMul = (1 - p) * 2.2;
      writhing = 0.12 * (1 - p);
      lean = -0.22 * e;
      scale *= 1 + e * 0.1;
    }

    // Fade in/out while rising/sinking.
    scale *= 0.94 + 0.06 * this.appear;
    this.root.position.set(this.x, this.y + sink, this.z);
    this.root.rotation.y = this.yaw;
    this.root.scale.setScalar(scale);

    this.setOpacity(opacity);
    this.light.intensity = this.baseLight * lightMul * (0.35 + 0.65 * this.appear) * (this.mode === 'dissolve' ? Math.max(0, 1 - this.dissolveT / this.dissolveDur) : 1);
    this.glow.material.opacity = glowOpacity * this.appear;
    this.glow.scale.set(2.4, 2.8, 1);
    this.mist.material.opacity = mistOpacity * this.appear;

    // Crawling, boneless body motion.
    const movingSpeed = moved / Math.max(dt, 0.0001);
    const gait = this.mode === 'hunt' || this.mode === 'stunned' ? 1 : 0.35;
    this.body.position.y = Math.abs(Math.sin(t * 5.6 + this.phase)) * 0.055 * gait * (0.4 + Math.min(1, movingSpeed));
    this.body.position.x = Math.sin(t * 2.8 + this.phase) * writhing * 0.4;
    this.body.rotation.x = lean;
    this.body.rotation.z = Math.sin(t * (this.mode === 'stunned' ? 16 : 2.0) + this.phase) * writhing;

    // Head tilt: a slow, curious loll while watching; frantic while stunned.
    const headTilt = this.mode === 'lurk' ? 0.28 + Math.sin(t * 0.7 + this.phase) * 0.08
      : this.mode === 'stunned' ? Math.sin(t * 13) * 0.35
      : Math.sin(t * 1.1 + this.phase) * 0.12 - (this.finalChase ? 0.08 : 0);
    this.headGroup.rotation.z = headTilt;
    this.headGroup.rotation.x = this.mode === 'lurk' ? 0.1 + Math.sin(t * 0.8) * 0.04
      : this.mode === 'hunt' ? -0.12 + Math.sin(t * 3.2) * 0.05
      : Math.sin(t * 12) * 0.2;
    this.headGroup.rotation.y = this.mode === 'lurk' ? Math.sin(t * 0.5 + this.phase) * 0.35 : Math.sin(t * 1.7) * 0.08;
    this.faceMat.emissiveIntensity = 0.22 + 0.12 * Math.sin(t * 2.3 + this.phase) + (this.mode === 'hunt' ? 0.35 : 0);

    // Tail undulation.
    for (let i = 0; i < this.tail.length; i++) {
      const seg = this.tail[i];
      const base = seg.userData.base;
      const w = (0.035 + i * 0.022) * (this.mode === 'stunned' ? 2.1 : this.mode === 'hunt' ? 1.35 : 0.7);
      seg.position.x = base.x + Math.sin(t * 3.2 - i * 0.85 + this.phase) * w;
      seg.position.z = base.z + Math.cos(t * 2.6 - i * 0.85 + this.phase) * w * 0.5;
      seg.position.y = base.y + Math.abs(Math.sin(t * 4.2 - i * 0.7)) * 0.018;
    }
  }
}
