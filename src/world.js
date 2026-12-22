// HIRUKO — Shirasagi-sō, a condemned Kobe apartment block built entirely from
// primitives and procedural textures. No external models or images.
import * as THREE from 'three'
import { mulberry32 } from './textures.js'

export const H = 2.7

export const ANCHORS = {
  spawn: [-23.8, 16.6],
  yaw: 0,
  takeda: [-26.85, -3.1],
  mika: [-13.6, -5.95],
  salt: [-16.56, 1.02, -2.9],
  cassette: [-3.0, 0.88, -7.96],
  doll: [5.75, 1.02, -8.12],
  door404: [18.9, 0],
  ritual: [24.72, 0],
  ritualPlayer: [22.2, 0],
  ghostRitual: [24.12, 0, 0.05],
  mirror: [0.93, 0, 3.45],
  poster: [-26.82, 1.55, 6.22],
  journal: [-5.05, 0.9, -7.6],
  drawing: [-14.8, 1.65, -8.44],
  wash: [-2.0, 3.6],
  board: [-3.7, 1.75, -8.3],
}

export const NAV_NODES = {
  L0: [-23.8, 0.4],
  L1: [-23.8, 3.9],
  L2: [-26.4, -1.9],
  L3: [-20.9, 3.6],
  C0: [-19.7, 0],
  C1: [-17.0, 0],
  C2: [-13.9, 0],
  C3: [-9.4, 0],
  C4: [-3.9, 0],
  C10: [-2.0, 0.2],
  C5: [2.4, 0],
  C6: [7.6, 0],
  C7: [12.4, 0],
  C8: [17.1, 0],
  C9: [20.1, 0],
  R404: [22.4, 0],
  A203a: [-13.9, -2.8],
  A203b: [-13.9, -4.0],
  A203k: [-15.7, -4.2],
  A203e: [-11.6, -5.4],
  A304a: [-3.9, -2.8],
  A304b: [-3.9, -5.2],
  A304c: [-5.4, -6.4],
  A403a: [7.6, -2.8],
  A403b: [7.5, -5.2],
  A403c: [5.9, -6.3],
  A403d: [8.9, -6.5],
  Washa: [-2.0, 2.25],
  Washb: [-2.8, 3.9],
}

export const NAV_EDGES = [
  ['L0', 'L1'], ['L0', 'L2'], ['L0', 'L3'], ['L0', 'C0'], ['L3', 'C0'],
  ['C0', 'C1'], ['C1', 'C2'], ['C2', 'C3'], ['C3', 'C4'], ['C4', 'C10'], ['C10', 'C5'],
  ['C5', 'C6'], ['C6', 'C7'], ['C7', 'C8'], ['C8', 'C9'], ['C9', 'R404'],
  ['A203a', 'A203b'], ['A203b', 'A203k'], ['A203b', 'A203e'],
  ['A304a', 'A304b'], ['A304b', 'A304c'],
  ['A403a', 'A403b'], ['A403b', 'A403c'], ['A403b', 'A403d'],
  ['Washa', 'Washb'],
]

// Door thresholds: the edge only opens when the matching door is open.
export const NAV_DOOR_EDGES = {
  door203: ['C2', 'A203a'],
  door304: ['C4', 'A304a'],
  door403: ['C6', 'A403a'],
  door404: ['C9', 'R404'],
}

export function createWorld(scene, T, opts = {}) {
  const tier = opts.tier || 'high'
  const group = new THREE.Group()
  group.name = 'shirasagi'
  scene.add(group)

  const colliders = []
  const doors = {}
  const flickers = []
  const npcState = {}
  const glowPools = []
  const corridorLamps = []
  let random = mulberry32(31337)
  let indoor = false
  let indoorMix = 0
  let burst = 0
  let flash = 0
  let lightningTimer = 7
  let mirrorGhost = 0
  let mirrorGhostTarget = 0
  let ritualLevel = 0
  let ritualTarget = 0
  let frontDoor = null
  let rain = null
  let sky = null
  let stars = null
  let mobile = null

  const ctx = {
    group, scene, T, colliders, doors, flickers, npcState, glowPools, corridorLamps, tier,
    addCollider, addBox, addPlane, addFloor, addCeiling, addCyl, addSphere, addTorus, addSprite,
    addPool, addSpotGlow, boxGeo, planeMat, materials, createDoor, frontDoorRef: () => frontDoor,
    state: { get indoorMix() { return indoorMix }, setBurst: (v) => (burst = Math.max(burst, v)) },
  }

  /* ------------------------------------------------------------------ */
  /* Geometry helpers                                                    */
  /* ------------------------------------------------------------------ */

  function boxGeo(w, h, d, uv = 1) {
    const g = new THREE.BoxGeometry(w, h, d)
    const pos = g.attributes.position
    const nor = g.attributes.normal
    const uvs = g.attributes.uv
    for (let i = 0; i < pos.count; i++) {
      const nx = Math.abs(nor.getX(i))
      const ny = Math.abs(nor.getY(i))
      const nz = Math.abs(nor.getZ(i))
      let u, v
      if (nx >= ny && nx >= nz) {
        u = pos.getZ(i)
        v = pos.getY(i)
      } else if (ny >= nx && ny >= nz) {
        u = pos.getX(i)
        v = pos.getZ(i)
      } else {
        u = pos.getX(i)
        v = pos.getY(i)
      }
      uvs.setXY(i, u * uv, v * uv)
    }
    return g
  }

  function addCollider(minX, maxX, minZ, maxZ, o = {}) {
    const c = {
      minX, maxX, minZ, maxZ,
      enabled: o.enabled !== false,
      blocksSight: o.blocksSight !== false,
      tag: o.tag || 'solid',
    }
    colliders.push(c)
    return c
  }

  function addBox(parent, w, h, d, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(boxGeo(w, h, d, o.uv ?? 1), mat)
    m.position.set(x, y, z)
    if (o.rx) m.rotation.x = o.rx
    if (o.ry) m.rotation.y = o.ry
    if (o.rz) m.rotation.z = o.rz
    m.castShadow = o.cast ?? false
    m.receiveShadow = o.recv ?? true
    parent.add(m)
    if (o.collider) {
      const [a, b, c, dd, extra] = o.collider
      addCollider(a, b, c, dd, { tag: o.tag || 'prop', blocksSight: o.blocksSight ?? false, ...(extra || {}) })
    }
    return m
  }

  function addPlane(parent, w, h, mat, x, y, z, o = {}) {
    const g = new THREE.PlaneGeometry(w, h, o.sx || 1, o.sy || 1)
    if (o.uv && o.uv !== 1) {
      const uvs = g.attributes.uv
      for (let i = 0; i < uvs.count; i++) uvs.setXY(i, uvs.getX(i) * w * o.uv, uvs.getY(i) * h * o.uv)
    }
    const m = new THREE.Mesh(g, mat)
    m.position.set(x, y, z)
    if (o.rx) m.rotation.x = o.rx
    if (o.ry) m.rotation.y = o.ry
    if (o.rz) m.rotation.z = o.rz
    m.castShadow = o.cast ?? false
    m.receiveShadow = o.recv ?? true
    if (o.order !== undefined) m.renderOrder = o.order
    parent.add(m)
    return m
  }

  function addFloor(parent, w, d, mat, x, z, y, uvScale) {
    const g = new THREE.PlaneGeometry(w, d, 1, 1)
    g.rotateX(-Math.PI / 2)
    const p = g.attributes.position
    const uvs = g.attributes.uv
    for (let i = 0; i < p.count; i++) {
      uvs.setXY(i, (p.getX(i) + x) * uvScale, (p.getZ(i) + z) * uvScale)
    }
    const m = new THREE.Mesh(g, mat)
    m.position.set(x, y, z)
    m.receiveShadow = true
    parent.add(m)
    return m
  }

  function addCeiling(parent, w, d, mat, x, z, y, uvScale) {
    const g = new THREE.PlaneGeometry(w, d, 1, 1)
    g.rotateX(Math.PI / 2)
    const p = g.attributes.position
    const uvs = g.attributes.uv
    for (let i = 0; i < p.count; i++) {
      uvs.setXY(i, (p.getX(i) + x) * uvScale, (p.getZ(i) + z) * uvScale)
    }
    const m = new THREE.Mesh(g, mat)
    m.position.set(x, y, z)
    m.receiveShadow = true
    parent.add(m)
    return m
  }

  function addCyl(parent, rTop, rBot, h, mat, x, y, z, o = {}) {
    const g = new THREE.CylinderGeometry(rTop, rBot, h, o.seg || 12, 1, o.open || false)
    const m = new THREE.Mesh(g, mat)
    m.position.set(x, y, z)
    if (o.rx) m.rotation.x = o.rx
    if (o.ry) m.rotation.y = o.ry
    if (o.rz) m.rotation.z = o.rz
    m.castShadow = o.cast ?? true
    m.receiveShadow = o.recv ?? true
    parent.add(m)
    return m
  }

  function addSphere(parent, r, mat, x, y, z, o = {}) {
    const g = new THREE.SphereGeometry(r, o.seg || 14, o.rings || 10)
    const m = new THREE.Mesh(g, mat)
    m.position.set(x, y, z)
    m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1)
    if (o.rx) m.rotation.x = o.rx
    if (o.ry) m.rotation.y = o.ry
    if (o.rz) m.rotation.z = o.rz
    m.castShadow = o.cast ?? true
    m.receiveShadow = o.recv ?? true
    parent.add(m)
    return m
  }

  function addTorus(parent, r, tube, mat, x, y, z, o = {}) {
    const g = new THREE.TorusGeometry(r, tube, o.radial || 8, o.tubular || 24, o.arc || Math.PI * 2)
    const m = new THREE.Mesh(g, mat)
    m.position.set(x, y, z)
    if (o.rx) m.rotation.x = o.rx
    if (o.ry) m.rotation.y = o.ry
    if (o.rz) m.rotation.z = o.rz
    m.castShadow = o.cast ?? true
    parent.add(m)
    return m
  }

  function addSprite(parent, map, color, scale, x, y, z, o = {}) {
    const mat = new THREE.SpriteMaterial({
      map, color, transparent: true, opacity: o.opacity ?? 1,
      blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false, depthTest: o.depthTest ?? true, fog: o.fog ?? false,
      rotation: o.rotation || 0,
    })
    const s = new THREE.Sprite(mat)
    s.position.set(x, y, z)
    s.scale.set(scale, scale * (o.aspect || 1), 1)
    if (o.order !== undefined) s.renderOrder = o.order
    parent.add(s)
    return s
  }

  function addPool(x, z, w, d, color, opacity, parent = group) {
    const mat = new THREE.MeshBasicMaterial({
      map: T.pool, color, transparent: true, opacity,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    })
    const g = new THREE.PlaneGeometry(w, d)
    g.rotateX(-Math.PI / 2)
    const m = new THREE.Mesh(g, mat)
    m.position.set(x, 0.018, z)
    m.renderOrder = 2
    parent.add(m)
    glowPools.push({ mesh: m, base: opacity })
    return m
  }

  function addSpotGlow(x, y, z, size, color, opacity, parent = group) {
    const mat = new THREE.MeshBasicMaterial({
      map: T.glow, color, transparent: true, opacity,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    })
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat)
    m.position.set(x, y, z)
    m.renderOrder = 3
    parent.add(m)
    return m
  }

  function planeMat(tex, o = {}) {
    return new THREE.MeshBasicMaterial({
      map: tex, transparent: o.transparent ?? false, opacity: o.opacity ?? 1,
      side: o.side ?? THREE.FrontSide, depthWrite: o.depthWrite ?? true,
      alphaTest: o.alphaTest ?? 0, color: o.color ?? 0xffffff, fog: o.fog ?? true,
      toneMapped: o.toneMapped ?? true,
    })
  }

  /* ------------------------------------------------------------------ */
  /* Materials                                                           */
  /* ------------------------------------------------------------------ */

  const std = (p) => new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0.0, ...p })
  const mats = {
    plaster: std({ map: T.plaster, bumpMap: T.plaster, bumpScale: 0.6, color: 0xd8d6cc, roughness: 0.98 }),
    plasterClean: std({ map: T.plasterClean, bumpMap: T.plasterClean, bumpScale: 0.4, color: 0xcfcbc0, roughness: 0.97 }),
    plasterPeel: std({ map: T.plasterPeel, bumpMap: T.plasterPeel, bumpScale: 0.8, color: 0xc9c7bc, roughness: 0.98 }),
    concrete: std({ map: T.concrete, bumpMap: T.concrete, bumpScale: 0.5, color: 0xc2c2bc, roughness: 0.96 }),
    concreteDark: std({ map: T.concreteDark, bumpMap: T.concreteDark, bumpScale: 0.5, color: 0xbfc0bc, roughness: 0.95 }),
    facade: std({ map: T.facade, bumpMap: T.facade, bumpScale: 0.6, color: 0xbcbab4, roughness: 0.97 }),
    facadeTrim: std({ color: 0x393a38, roughness: 0.9 }),
    floorWood: std({ map: T.woodFloor, bumpMap: T.woodFloor, bumpScale: 0.4, color: 0xd7c9bb, roughness: 0.82 }),
    floorWoodWorn: std({ map: T.woodFloor, bumpMap: T.woodFloor, bumpScale: 0.4, color: 0xbcae9f, roughness: 0.86 }),
    floorWoodDark: std({ map: T.woodFloor, bumpMap: T.woodFloor, bumpScale: 0.4, color: 0x9c8d80, roughness: 0.88 }),
    tileLobby: std({ map: T.tileLobby, bumpMap: T.tileLobby, bumpScale: 0.3, color: 0xc7c3b8, roughness: 0.55 }),
    tileWash: std({ map: T.tileWash, bumpMap: T.tileWash, bumpScale: 0.4, color: 0xb9beb9, roughness: 0.45 }),
    wallTileWash: std({ map: T.tileWash, bumpMap: T.tileWash, bumpScale: 0.4, color: 0xaeb4b0, roughness: 0.5 }),
    ceiling: std({ map: T.ceiling, color: 0xb5b2a5, roughness: 0.98 }),
    tatami: std({ map: T.tatami, bumpMap: T.tatami, bumpScale: 0.3, color: 0xbdb68f, roughness: 0.95 }),
    woodDark: std({ map: T.woodDark, bumpMap: T.woodDark, bumpScale: 0.35, color: 0xa8998c, roughness: 0.8 }),
    woodMid: std({ map: T.woodMid, bumpMap: T.woodMid, bumpScale: 0.35, color: 0xb4a696, roughness: 0.8 }),
    woodDoor: std({ map: T.woodDark, bumpMap: T.woodDark, bumpScale: 0.35, color: 0x938476, roughness: 0.78 }),
    woodPanel: std({ map: T.woodMid, color: 0x877668, roughness: 0.82 }),
    black: std({ color: 0x0c0d0e, roughness: 0.9 }),
    metalDark: std({ color: 0x303336, roughness: 0.48, metalness: 0.82 }),
    metalRust: std({ color: 0x4d3728, roughness: 0.82, metalness: 0.35 }),
    brass: std({ color: 0x8b6b34, roughness: 0.38, metalness: 0.85 }),
    steel: std({ color: 0x8f9598, roughness: 0.34, metalness: 0.86 }),
    porcelain: std({ color: 0xc9ccc6, roughness: 0.28, metalness: 0.05 }),
    stoneTop: std({ color: 0x77756c, roughness: 0.55, metalness: 0.08 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x86a3ad, roughness: 0.1, metalness: 0.25, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false }),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x18262d, roughness: 0.08, metalness: 0.55, transparent: true, opacity: 0.82 }),
    cloth: std({ color: 0xa8a08e, roughness: 1 }),
    paper: std({ color: 0xc4b99e, roughness: 0.95 }),
    paperBright: std({ color: 0xd6cbb0, roughness: 0.95 }),
    redThread: std({ color: 0x9c211b, roughness: 0.85 }),
    skinOld: std({ color: 0xb7977a, roughness: 0.82 }),
    skinYoung: std({ color: 0xc7ac96, roughness: 0.8 }),
    hairGrey: std({ color: 0x8c8982, roughness: 0.95 }),
    hairBlack: std({ color: 0x100f0f, roughness: 0.7 }),
    cardigan: std({ color: 0x5c4632, roughness: 1 }),
    shirt: std({ color: 0xb7ad98, roughness: 0.95 }),
    trousers: std({ color: 0x2c2f34, roughness: 0.95 }),
    cap: std({ color: 0x33383a, roughness: 0.9 }),
    sweaterMika: std({ color: 0x77483c, roughness: 1 }),
    jeans: std({ color: 0x1e2733, roughness: 0.95 }),
    blanket: std({ color: 0x5b4a40, roughness: 1 }),
    futon: std({ color: 0x9b9788, roughness: 1 }),
    pillow: std({ color: 0xb8b3a2, roughness: 1 }),
    fabricRed: std({ color: 0x7a2e27, roughness: 1 }),
    fabricOlive: std({ color: 0x5f5e45, roughness: 1 }),
    fabricBlue: std({ color: 0x394a56, roughness: 1 }),
    childBlanket: std({ color: 0x775a5d, roughness: 1 }),
    toyRed: std({ color: 0x8e2f26, roughness: 0.7 }),
    toyBlue: std({ color: 0x335a76, roughness: 0.7 }),
    toyYellow: std({ color: 0xb9933d, roughness: 0.7 }),
    toyGreen: std({ color: 0x4b6a4c, roughness: 0.7 }),
    candle: std({ color: 0xcfc3a5, roughness: 0.75 }),
    candleWax: std({ color: 0x8f846b, roughness: 0.85 }),
    redLacquer: std({ color: 0x571714, roughness: 0.35, metalness: 0.1 }),
    gild: std({ color: 0xb08c45, roughness: 0.32, metalness: 0.8 }),
    leaf: std({ color: 0x17241e, roughness: 0.95 }),
    bark: std({ color: 0x2a241f, roughness: 1 }),
    mud: std({ color: 0x20201c, roughness: 0.9 }),
    asphalt: std({ map: T.asphalt, bumpMap: T.asphalt, bumpScale: 0.35, color: 0x8a9094, roughness: 0.42, metalness: 0.12 }),
  }

  const emissive = {}
  function emat(name, color, emissiveColor, intensity = 1, o = {}) {
    const m = new THREE.MeshStandardMaterial({
      color, emissive: emissiveColor, emissiveIntensity: intensity, roughness: o.roughness ?? 0.4,
      metalness: o.metalness ?? 0, transparent: o.transparent ?? false, opacity: o.opacity ?? 1,
      map: o.map || null, side: o.side ?? THREE.FrontSide,
    })
    emissive[name] = m
    return m
  }
  mats.lobbyTube = emat('lobbyTube', 0xdfeee8, 0xd5ede6, 2.1)
  mats.washTube = emat('washTube', 0xdfeee8, 0xd2ebe6, 2.0)
  mats.washTube2 = emat('washTube2', 0x9fb0aa, 0xbfd6d2, 0.4)
  mats.corridorTube1 = emat('corridorTube1', 0x33403d, 0xbfdad2, 0.12)
  mats.corridorTube2 = emat('corridorTube2', 0x5f6f6b, 0xcfe7df, 0.9)
  mats.corridorTube3 = emat('corridorTube3', 0x232827, 0x8a9a95, 0.04)
  mats.corridorTube4 = emat('corridorTube4', 0x5c5546, 0xffd9a0, 0.55)
  mats.lantern = emat('lantern', 0xffc58a, 0xff9a4d, 2.4)
  mats.lampShade = emat('lampShade', 0xc49a5a, 0xffb45e, 1.6)
  mats.candleFlame = emat('candleFlame', 0xffd28a, 0xffb04a, 5)
  mats.screenTV = emat('screenTV', 0x0a1014, 0x16303c, 0.55)
  mats.screenCRT = emat('screenCRT', 0x121a18, 0x2a443c, 0.35)
  mats.spiritFlame = emat('spiritFlame', 0xffc070, 0xff8c3a, 3)

  /* ------------------------------------------------------------------ */
  /* Walls and doors                                                     */
  /* ------------------------------------------------------------------ */

  function wallX(x1, x2, z, mat, o = {}) {
    const height = o.h ?? H
    const thick = o.thick ?? 0.26
    const uv = o.uv ?? 0.5
    const collisions = o.collide !== false
    const ops = (o.openings || []).slice().sort((a, b) => a.x1 - b.x1)
    const solid = (a, b) => {
      if (b - a < 0.02) return
      addBox(group, b - a, height, thick, mat, (a + b) / 2, height / 2, z, { uv, cast: true, recv: true })
      if (collisions) addCollider(a, b, z - thick / 2, z + thick / 2, { tag: o.tag || 'wall' })
    }
    let cursor = x1
    for (const op of ops) {
      solid(cursor, op.x1)
      const oh = op.h ?? 2.12
      if (height - oh > 0.03) {
        addBox(group, op.x2 - op.x1, height - oh, thick, mat, (op.x1 + op.x2) / 2, oh + (height - oh) / 2, z, { uv, cast: true, recv: true })
      }
      cursor = op.x2
    }
    solid(cursor, x2)
  }

  function wallZ(x, z1, z2, mat, o = {}) {
    const height = o.h ?? H
    const thick = o.thick ?? 0.26
    const uv = o.uv ?? 0.5
    const collisions = o.collide !== false
    const ops = (o.openings || []).slice().sort((a, b) => a.z1 - b.z1)
    const solid = (a, b) => {
      if (b - a < 0.02) return
      addBox(group, thick, height, b - a, mat, x, height / 2, (a + b) / 2, { uv, cast: true, recv: true })
      if (collisions) addCollider(x - thick / 2, x + thick / 2, a, b, { tag: o.tag || 'wall' })
    }
    let cursor = z1
    for (const op of ops) {
      solid(cursor, op.z1)
      const oh = op.h ?? 2.12
      if (height - oh > 0.03) {
        addBox(group, thick, height - oh, op.z2 - op.z1, mat, x, oh + (height - oh) / 2, (op.z1 + op.z2) / 2, { uv, cast: true, recv: true })
      }
      cursor = op.z2
    }
    solid(cursor, z2)
  }

  function doorFrameX(xc, z, width, height, mat = mats.woodDark) {
    const post = 0.11
    const dp = 0.38
    addBox(group, post, height + 0.1, dp, mat, xc - width / 2 - post / 2 + 0.025, (height + 0.1) / 2, z, { uv: 0.8, cast: true })
    addBox(group, post, height + 0.1, dp, mat, xc + width / 2 + post / 2 - 0.025, (height + 0.1) / 2, z, { uv: 0.8, cast: true })
    addBox(group, width + post * 2 + 0.04, 0.15, dp, mat, xc, height + 0.085, z, { uv: 0.8, cast: true })
    addBox(group, width + 0.1, 0.025, 0.33, mats.woodDark, xc, 0.012, z, { uv: 0.8 })
  }

  function doorFrameZ(zc, x, width, height, mat = mats.woodDark) {
    const post = 0.11
    const dp = 0.38
    addBox(group, dp, height + 0.1, post, mat, x, (height + 0.1) / 2, zc - width / 2 - post / 2 + 0.025, { uv: 0.8, cast: true })
    addBox(group, dp, height + 0.1, post, mat, x, (height + 0.1) / 2, zc + width / 2 + post / 2 - 0.025, { uv: 0.8, cast: true })
    addBox(group, dp, 0.15, width + post * 2 + 0.04, mat, x, height + 0.085, zc, { uv: 0.8, cast: true })
    addBox(group, 0.33, 0.025, width + 0.1, mats.woodDark, x, 0.012, zc, { uv: 0.8 })
  }

  function createDoor(o) {
    // o: { id, x, z, width, height, axis:'x'|'z', angle, plate, mat }
    const width = o.width ?? 1.0
    const height = o.height ?? 2.12
    const g = new THREE.Group()
    const root = new THREE.Group()
    root.add(g)
    group.add(root)
    let hx, hz
    if (o.axis === 'z') {
      hx = o.x
      hz = o.z - width / 2
      root.position.set(hx, 0, hz)
      addBox(g, 0.06, height - 0.03, width - 0.02, o.mat || mats.woodDoor, 0, height / 2, width / 2, { uv: 0.75, cast: true })
      // raised panels on the corridor-facing (-x) side
      addBox(g, 0.02, 0.66, width - 0.3, mats.woodMid, -0.04, 1.52, width / 2, { uv: 0.8 })
      addBox(g, 0.02, 0.7, width - 0.3, mats.woodMid, -0.04, 0.6, width / 2, { uv: 0.8 })
      addSphere(g, 0.035, mats.brass, -0.09, 1.02, width - 0.13, { seg: 8, rings: 6 })
      if (o.plate) addPlane(g, 0.32, 0.16, planeMat(T.plates[o.plate]), -0.062, 1.72, width / 2, { ry: -Math.PI / 2 })
      addPlane(g, 0.09, 0.2, mats.brass, -0.062, 1.02, width - 0.13, { ry: -Math.PI / 2 })
    } else {
      hx = o.x - width / 2
      hz = o.z
      root.position.set(hx, 0, hz)
      addBox(g, width - 0.02, height - 0.03, 0.06, o.mat || mats.woodDoor, width / 2, height / 2, 0, { uv: 0.75, cast: true })
      addBox(g, width - 0.3, 0.66, 0.02, mats.woodMid, width / 2, 1.52, 0.04, { uv: 0.8 })
      addBox(g, width - 0.3, 0.7, 0.02, mats.woodMid, width / 2, 0.6, 0.04, { uv: 0.8 })
      addSphere(g, 0.035, mats.brass, width - 0.13, 1.02, 0.075, { seg: 8, rings: 6 })
      if (o.plate) addPlane(g, 0.32, 0.16, planeMat(T.plates[o.plate]), width / 2, 1.72, 0.066)
    }
    const collider = addCollider(
      Math.min(hx, hx + (o.axis === 'z' ? 0.14 : width)), Math.max(hx + (o.axis === 'z' ? 0.14 : width), o.axis === 'z' ? hx + 0.14 : hx),
      o.axis === 'z' ? hz : hz - 0.14,
      o.axis === 'z' ? hz + width : hz + 0.14,
      { tag: 'door' },
    )
    // Exact cleaner bounds
    if (o.axis === 'z') {
      collider.minX = hx - 0.1; collider.maxX = hx + 0.1
      collider.minZ = hz; collider.maxZ = hz + width
    } else {
      collider.minX = hx; collider.maxX = hx + width
      collider.minZ = hz - 0.1; collider.maxZ = hz + 0.1
    }
    const door = {
      id: o.id, root, group: g, width, height, axis: o.axis, hx, hz,
      angle: o.angle ?? 1.72, progress: 0, target: 0, open: false, collider,
      center: o.axis === 'z' ? [hx, hz + width / 2] : [hx + width / 2, hz],
      seals: [], rootPos: root.position.clone(), hx,
    }
    if (o.seals) {
      const sealParent = o.axis === 'z' ? g : g
      const zs = [-0.3, 0.0, 0.3]
      zs.forEach((zz, i) => {
        const seal = addPlane(sealParent, 0.26, 0.78, planeMat(T.ofuda[i % T.ofuda.length], { transparent: true, alphaTest: 0.05 }), o.axis === 'z' ? -0.075 : width / 2 + zz * 0.95, 1.25 + (i === 1 ? 0.16 : 0), o.axis === 'z' ? width / 2 + zz * 0.95 : 0.07, {
          ry: o.axis === 'z' ? -Math.PI / 2 : 0,
          rz: (i - 1) * (o.axis === 'z' ? 0 : 0.09),
        })
        seal.rotation.x = o.axis === 'z' ? (i - 1) * -0.09 : 0
        // second overlay on the inside face for the ritual room
        if (o.axis === 'z') {
          const inside = addPlane(sealParent, 0.26, 0.78, planeMat(T.ofuda[(i + 1) % T.ofuda.length]), 0.075, 1.25, width / 2 + zz * 0.95, { ry: Math.PI / 2, rz: (i - 1) * -0.08 })
          door.seals.push(inside)
        }
        door.seals.push(seal)
      })
    }
    doors[o.id] = door
    return door
  }

  /* ------------------------------------------------------------------ */
  /* Architecture: walls, floors, ceilings, doors                        */
  /* ------------------------------------------------------------------ */

  // ---- Interior walls
  wallX(-18.8, 19, -1.4, mats.plaster, {
    openings: [
      { x1: -14.4, x2: -13.4 },
      { x1: -4.4, x2: -3.4 },
      { x1: 7.1, x2: 8.1 },
    ],
  })
  wallX(-18.8, 19, 1.4, mats.plaster, { openings: [{ x1: -2.6, x2: -1.4, h: 2.15 }] })
  wallX(-29, -18.8, -5.6, mats.concrete, { uv: 0.42 })
  wallZ(-29, -5.6, 5.6, mats.concrete, { uv: 0.42 })
  wallX(-29, -18.8, 5.6, mats.plaster, { openings: [{ x1: -25.2, x2: -22.4, h: 2.45 }] })
  wallZ(-18.8, -5.6, 5.6, mats.concrete, { uv: 0.42, openings: [{ z1: -1.15, z2: 1.15, h: 2.32 }] })

  // Apartment 203
  wallZ(-17.2, -8.6, -1.4, mats.plaster)
  wallX(-17.2, -10.2, -8.6, mats.plaster)
  wallZ(-10.2, -8.6, -1.4, mats.plaster)
  // Apartment 304
  wallZ(-7.2, -8.6, -1.4, mats.plasterPeel)
  wallX(-7.2, -0.2, -8.6, mats.plasterPeel)
  wallZ(-0.2, -8.6, -1.4, mats.plasterPeel)
  // Apartment 403
  wallZ(4.2, -8.6, -1.4, mats.plasterPeel)
  wallX(4.2, 11.2, -8.6, mats.plasterPeel)
  wallZ(11.2, -8.6, -1.4, mats.plasterPeel)
  // Washroom
  wallZ(-5, 1.4, 5.6, mats.wallTileWash, { uv: 0.85 })
  wallZ(1, 1.4, 5.6, mats.wallTileWash, { uv: 0.85 })
  wallX(-5, 1, 5.6, mats.wallTileWash, { uv: 0.85 })
  // Room 404
  wallZ(19, -4.5, 4.5, mats.plasterPeel, { openings: [{ z1: -0.55, z2: 0.55 }] })
  wallZ(27, -4.5, 4.5, mats.plasterClean)
  wallX(19, 27, -4.5, mats.plasterClean)
  wallX(19, 27, 4.5, mats.plasterClean)

  // ---- Floors
  addFloor(group, 37.8, 2.8, mats.floorWood, 0.1, 0, 0, 0.48) // corridor
  addFloor(group, 10.2, 11.2, mats.tileLobby, -23.9, 0, 0, 0.42) // lobby
  addFloor(group, 7.0, 7.2, mats.floorWood, -13.7, -5.0, 0, 0.48) // 203
  addFloor(group, 7.0, 7.2, mats.floorWoodDark, -3.7, -5.0, 0, 0.48) // 304
  addFloor(group, 7.0, 7.2, mats.floorWoodWorn, 7.7, -5.0, 0, 0.48) // 403
  addFloor(group, 6.0, 4.2, mats.tileWash, -2.0, 3.5, 0, 0.8) // wash
  addFloor(group, 8.0, 9.0, mats.tatami, 23.0, 0, 0, 0.52) // 404
  // entrance threshold + courtyard
  addFloor(group, 3.0, 0.95, mats.stoneTop, -23.8, 5.85, 0.004, 0.6)
  addFloor(group, 48, 20.9, mats.asphalt, -8.0, 16.4, 0.0, 0.34)
  addFloor(group, 3.7, 20.6, mats.concreteDark, -23.8, 16.5, 0.006, 0.3)
  addFloor(group, 11.5, 2.0, mats.concreteDark, -19.5, 8.6, 0.007, 0.3)

  // ---- Ceilings
  addCeiling(group, 37.8, 2.8, mats.ceiling, 0.1, 0, H, 0.52)
  addCeiling(group, 10.2, 11.2, mats.ceiling, -23.9, 0, H + 0.02, 0.48)
  addCeiling(group, 7.0, 7.2, mats.ceiling, -13.7, -5.0, H, 0.5)
  addCeiling(group, 7.0, 7.2, mats.ceiling, -3.7, -5.0, H, 0.5)
  addCeiling(group, 7.0, 7.2, mats.ceiling, 7.7, -5.0, H, 0.5)
  addCeiling(group, 6.0, 4.2, mats.ceiling, -2.0, 3.5, H, 0.6)
  addCeiling(group, 8.0, 9.0, mats.woodDark, 23.0, 0, H, 0.55)
  // entrance passage ceiling
  addBox(group, 2.8, 0.08, 0.95, mats.concreteDark, -23.8, 2.49, 5.85, { uv: 0.5, recv: true })

  // ---- Door frames + corridor-to-lobby arch
  doorFrameX(-13.9, -1.4, 1.0, 2.12)
  doorFrameX(-3.9, -1.4, 1.0, 2.12)
  doorFrameX(7.6, -1.4, 1.0, 2.12)
  doorFrameZ(0, 19, 1.1, 2.12)
  doorFrameX(-2.0, 1.4, 1.2, 2.15)
  ;(function lobbyArch() {
    const zc = 0, x = -18.8
    addBox(group, 0.42, 2.42, 0.16, mats.woodDark, x, 1.21, -1.24, { uv: 0.8, cast: true })
    addBox(group, 0.42, 2.42, 0.16, mats.woodDark, x, 1.21, 1.24, { uv: 0.8, cast: true })
    addBox(group, 0.42, 0.16, 2.64, mats.woodDark, x, 2.38, 0, { uv: 0.8, cast: true })
  })()

  // ---- Interior doors
  createDoor({ id: 'door203', x: -13.9, z: -1.4, width: 1.0, axis: 'x', plate: '203', mat: mats.woodDoor })
  createDoor({ id: 'door304', x: -3.9, z: -1.4, width: 1.0, axis: 'x', plate: '304', mat: mats.woodDoor })
  createDoor({ id: 'door403', x: 7.6, z: -1.4, width: 1.0, axis: 'x', plate: '403', mat: mats.woodDoor })
  createDoor({ id: 'door404', x: 19, z: 0, width: 1.1, height: 2.12, axis: 'z', angle: 1.68, plate: '404', mat: mats.woodDoor, seals: true })

  // ---- Skirting boards in the corridor and rooms (visual only)
  function skirtX(a, b, z, face) {
    addBox(group, b - a, 0.14, 0.035, mats.woodDark, (a + b) / 2, 0.07, z + face * 0.018, { uv: 0.8 })
  }
  function skirtZ(x, a, b, face) {
    addBox(group, 0.035, 0.14, b - a, mats.woodDark, x + face * 0.018, 0.07, (a + b) / 2, { uv: 0.8 })
  }
  for (const [a, b] of [[-18.6, -14.5], [-13.3, -4.5], [-3.3, 7.05], [8.15, 18.9]]) {
    skirtX(a, b, -1.4, 1)
    skirtX(a, b, 1.4, -1)
  }
  skirtZ(-17.07, -8.4, -1.6, 1); skirtZ(-10.33, -8.4, -1.6, -1); skirtX(-17.0, -10.4, -8.47, 1)
  skirtZ(-7.07, -8.4, -1.6, 1); skirtZ(-0.33, -8.4, -1.6, -1); skirtX(-7.0, -0.4, -8.47, 1)
  skirtZ(4.33, -8.4, -1.6, 1); skirtZ(11.07, -8.4, -1.6, -1); skirtX(4.4, 11.0, -8.47, 1)

  // ---- Building exterior shell
  const FZ = 6.0
  addBox(group, 6.8, 3.0, 0.4, mats.facade, -28.6, 1.5, FZ, { uv: 0.3, cast: true })
  addBox(group, 46.4, 3.0, 0.4, mats.facade, 0.8, 1.5, FZ, { uv: 0.3, cast: true })
  addBox(group, 2.8, 0.6, 0.4, mats.facade, -23.8, 2.7, FZ, { uv: 0.3, cast: true })
  addBox(group, 56, 7.6, 0.4, mats.facade, -4.0, 6.8, FZ, { uv: 0.3, cast: true })
  addBox(group, 56.4, 0.26, 0.62, mats.facadeTrim, -4.0, 10.72, FZ, { cast: true })
  addBox(group, 56.2, 0.14, 0.1, mats.facadeTrim, -4.0, 3.02, FZ + 0.24)
  addBox(group, 56.2, 0.1, 0.1, mats.facadeTrim, -4.0, 6.82, FZ + 0.24)
  // facade colliders (including the strip through the outer wall)
  addCollider(-32, -25.2, 5.55, 6.25, { tag: 'wall' })
  addCollider(-22.4, 16, 5.55, 6.25, { tag: 'wall' })
  // entrance portal posts
  addBox(group, 0.34, 2.8, 0.56, mats.concrete, -25.37, 1.4, FZ + 0.28, { uv: 0.5, cast: true })
  addBox(group, 0.34, 2.8, 0.56, mats.concrete, -22.23, 1.4, FZ + 0.28, { uv: 0.5, cast: true })
  addBox(group, 3.48, 0.36, 0.56, mats.concrete, -23.8, 2.66, FZ + 0.28, { uv: 0.5, cast: true })
  addCollider(-25.56, -25.2, 5.55, 6.4, { tag: 'wall' })
  addCollider(-22.4, -22.04, 5.55, 6.4, { tag: 'wall' })
  addBox(group, 3.6, 0.12, 0.95, mats.concreteDark, -23.8, 0.06, 6.42, { uv: 0.4, cast: false })
  addSpotGlow(-23.8, 0.02, 6.9, 7.5, 0xffc78a, 0.06).rotation.x = -Math.PI / 2

  // downpipes
  for (const px of [-31.3, -8.2, 9.4, 23.4]) {
    addCyl(group, 0.075, 0.075, 10.4, mats.metalRust, px, 5.2, FZ + 0.27, { seg: 8, recv: false })
  }

  // entrance sign, backlit
  addBox(group, 4.9, 1.72, 0.12, mats.black, -23.8, 3.68, FZ + 0.24, { cast: false })
  addBox(group, 4.6, 1.46, 0.04, mats.woodDark, -23.8, 3.68, FZ + 0.31, { uv: 0.6 })
  addPlane(group, 4.4, 1.28, planeMat(T.sign), -23.8, 3.68, FZ + 0.335)
  addSpotGlow(-23.8, 3.68, FZ + 0.34, 7.4, 0xffd28a, 0.12)

  // ---- Fake windows on the facade
  const upperFrameMat = new THREE.MeshBasicMaterial({ color: 0x14171a, fog: true })
  const winMats = {
    dark: planeMat(T.windowDark),
    cool: planeMat(T.windowCool),
    warm: planeMat(T.windowWarm),
  }
  const frameGeo = new THREE.PlaneGeometry(1, 1)
  function facadeWindow(x, y, w, h, kind, bars = false) {
    const frame = new THREE.Mesh(frameGeo, upperFrameMat)
    frame.scale.set(w + 0.16, h + 0.16, 1)
    frame.position.set(x, y, FZ + 0.206)
    group.add(frame)
    const win = new THREE.Mesh(frameGeo, winMats[kind])
    win.scale.set(w, h, 1)
    win.position.set(x, y, FZ + 0.212)
    group.add(win)
    // sill
    addBox(group, w + 0.34, 0.09, 0.16, mats.facadeTrim, x, y - h / 2 - 0.12, FZ + 0.28, { recv: false })
    if (bars) {
      for (const off of [-0.28, 0, 0.28]) {
        addBox(group, 0.035, h, 0.035, mats.metalRust, x + off * w, y, FZ + 0.25, { cast: false, recv: false })
      }
    }
    return win
  }
  // ground floor windows
  facadeWindow(-30.1, 1.6, 1.25, 1.25, 'cool')
  facadeWindow(-27.15, 1.6, 1.1, 1.25, 'dark')
  facadeWindow(-19.6, 1.6, 1.4, 1.3, 'dark', true)
  facadeWindow(-16.4, 1.6, 1.2, 1.3, 'cool', true)
  facadeWindow(-12.9, 1.6, 1.25, 1.3, 'dark')
  facadeWindow(3.4, 1.6, 1.3, 1.3, 'dark', true)
  facadeWindow(6.6, 1.6, 1.3, 1.3, 'warm')
  facadeWindow(10.0, 1.6, 1.3, 1.3, 'dark')
  facadeWindow(13.4, 1.6, 1.3, 1.3, 'cool')
  // upper floors
  const upperKinds = ['dark', 'dark', 'cool', 'dark', 'dark', 'warm', 'dark', 'dark', 'cool', 'dark', 'dark', 'dark', 'warm', 'dark', 'dark', 'cool', 'dark', 'dark', 'dark']
  let flickerWin = null
  for (let row = 0; row < 2; row++) {
    const y = row === 0 ? 4.95 : 8.55
    for (let i = 0; i < 19; i++) {
      const x = -30.2 + i * 3.05
      let kind = upperKinds[(i * 3 + row * 5) % upperKinds.length]
      if (row === 1 && i === 13) kind = 'dark'
      const win = facadeWindow(x, y, 1.2, 1.4, kind)
      if (row === 1 && i === 13) flickerWin = win
    }
  }
  // balcony rails / AC units
  for (const ax of [-28.7, -19.9, -13.8, 4.7, 12.1, 17.4]) {
    addBox(group, 0.78, 0.52, 0.3, mats.metalRust, ax, 6.5, FZ + 0.5, { cast: false })
    addBox(group, 0.62, 0.4, 0.02, mats.metalDark, ax, 6.5, FZ + 0.66, { cast: false })
  }
  // roof water tank silhouette
  addCyl(group, 1.15, 1.15, 1.7, mats.facadeTrim, 10.5, 11.65, FZ - 0.6, { seg: 16, recv: false })
  addCyl(group, 1.3, 1.2, 0.2, mats.facadeTrim, 10.5, 12.6, FZ - 0.6, { seg: 16, recv: false })

  // ---- Sliding entrance doors
  function buildDoorPanel(side) {
    const p = new THREE.Group()
    const w = 1.38, h = 2.38
    addBox(p, w, 0.07, 0.06, mats.metalDark, 0, 0.045, 0, { recv: false })
    addBox(p, w, 0.07, 0.06, mats.metalDark, 0, h - 0.04, 0, { recv: false })
    addBox(p, 0.07, h, 0.06, mats.metalDark, -w / 2 + 0.035, h / 2, 0, { recv: false })
    addBox(p, 0.07, h, 0.06, mats.metalDark, w / 2 - 0.035, h / 2, 0, { recv: false })
    addBox(p, w, 0.055, 0.06, mats.metalDark, 0, 1.0, 0, { recv: false })
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.12, h - 0.12), mats.glass)
    glass.position.set(0, h / 2, 0.02)
    glass.renderOrder = 1
    p.add(glass)
    // grime decal on the glass
    addPlane(p, w - 0.14, h - 0.14, planeMat(T.grime, { transparent: true, opacity: 0.45, depthWrite: false, toneMapped: false }), 0, h / 2, 0.03 + (side > 0 ? 0.002 : 0), { recv: false })
    // push bar
    addBox(p, 0.035, 0.62, 0.05, mats.steel, side > 0 ? -w / 2 + 0.16 : w / 2 - 0.16, 1.12, 0.07, { recv: false })
    return p
  }
  const fdRoot = new THREE.Group()
  fdRoot.position.set(-23.8, 0, 5.99)
  const panelL = buildDoorPanel(-1)
  const panelR = buildDoorPanel(1)
  panelL.position.set(-0.69, 0.02, 0)
  panelR.position.set(0.69, 0.02, 0.055)
  fdRoot.add(panelL, panelR)
  group.add(fdRoot)
  const fdCollider = addCollider(-25.15, -22.45, 5.9, 6.1, { tag: 'door' })
  frontDoor = {
    root: fdRoot, panelL, panelR, progress: 0, target: 0, open: false, collider: fdCollider,
    threshold: -23.8, z: 5.99, half: 2.1,
  }

  /* ------------------------------------------------------------------ */
  /* Night sky, rain and the courtyard                                   */
  /* ------------------------------------------------------------------ */

  // Sky dome
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x02040a) },
      horizonColor: { value: new THREE.Color(0x152539) },
      bottomColor: { value: new THREE.Color(0x03050a) },
      uFlash: { value: 0 },
      uGlowDir: { value: new THREE.Vector3(-0.32, 0.42, -0.85).normalize() },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor; uniform vec3 horizonColor; uniform vec3 bottomColor;
      uniform float uFlash; uniform vec3 uGlowDir;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(horizonColor, topColor, smoothstep(0.0, 0.62, h));
        col = mix(col, bottomColor, smoothstep(0.0, -0.25, h));
        float glow = pow(max(dot(d, uGlowDir), 0.0), 14.0);
        col += vec3(0.12, 0.17, 0.25) * glow * 0.9;
        // ragged cloud bands
        float band = sin(d.x * 6.0 + d.z * 4.0) * sin(d.z * 9.0 - d.x * 2.0);
        col += vec3(0.025, 0.035, 0.05) * smoothstep(0.1, 0.95, h) * (band * 0.5 + 0.5);
        col += vec3(0.55, 0.65, 0.8) * uFlash * (0.25 + smoothstep(0.0, 0.7, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  })
  sky = new THREE.Mesh(new THREE.SphereGeometry(140, 28, 16), skyMat)
  sky.renderOrder = -10
  scene.add(sky)

  // Stars
  {
    const rng = mulberry32(9001)
    const count = tier === 'low' ? 180 : 420
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const az = rng() * Math.PI * 2
      const el = 0.12 + rng() * 1.25
      const r = 128
      pos[i * 3] = Math.cos(el) * Math.cos(az) * r
      pos[i * 3 + 1] = Math.sin(el) * r
      pos[i * 3 + 2] = Math.cos(el) * Math.sin(az) * r
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const m = new THREE.PointsMaterial({ color: 0xc5d6ef, size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0.65, depthWrite: false, fog: false })
    stars = new THREE.Points(g, m)
    scene.add(stars)
  }
  // Moon
  const moonSprite = addSprite(scene, T.moon, 0xffffff, 38, -40, 33, -78, { additive: true, opacity: 0.85 })
  moonSprite.material.depthTest = true

  // Rain
  {
    const rng = mulberry32(4242)
    const count = tier === 'low' ? 650 : tier === 'medium' ? 1050 : 1500
    const pos = new Float32Array(count * 3)
    const speed = new Float32Array(count)
    const len = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rng() - 0.5) * 32
      pos[i * 3 + 1] = rng() * 16
      pos[i * 3 + 2] = (rng() - 0.5) * 28 - 4
      speed[i] = 10 + rng() * 9
      len[i] = rng()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const m = new THREE.PointsMaterial({
      map: T.raindrop, color: 0xb9d2e8, size: 0.3, transparent: true, opacity: 0.5,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false,
    })
    rain = new THREE.Points(g, m)
    rain.frustumCulled = false
    rain.position.set(0, 0, 10)
    scene.add(rain)
    rain.userData = { speed, count }
  }

  // Boundary walls
  addBox(group, 0.4, 2.25, 20.6, mats.concreteDark, -32.8, 1.125, 16.5, { uv: 0.4, cast: true })
  addBox(group, 0.4, 2.25, 20.6, mats.concreteDark, 15.8, 1.125, 16.5, { uv: 0.4, cast: true })
  addBox(group, 49.0, 2.25, 0.4, mats.concreteDark, -8.5, 1.125, 26.9, { uv: 0.4, cast: true })
  addCollider(-33.2, -32.5, 6.0, 27.2, { tag: 'wall' })
  addCollider(15.5, 16.2, 6.0, 27.2, { tag: 'wall' })
  addCollider(-33.2, 16.2, 26.6, 27.2, { tag: 'wall' })
  // wall caps and dark ivy
  for (const bx of [-32.8, 15.8]) {
    addBox(group, 0.56, 0.12, 20.7, mats.facadeTrim, bx, 2.3, 16.5)
  }
  addBox(group, 49.1, 0.12, 0.56, mats.facadeTrim, -8.5, 2.3, 26.9)
  {
    const rng = mulberry32(5511)
    for (let i = 0; i < 16; i++) {
      const along = 7 + rng() * 19
      const onX = rng() > 0.5 ? -8.5 + (rng() - 0.5) * 46 : (rng() > 0.5 ? -32.55 : 15.55)
      const x = onX
      const z = onX === x && Math.abs(x - (-32.55)) < 0.2 || Math.abs(x - 15.55) < 0.2 ? along : 26.65
      addSphere(group, 0.45 + rng() * 0.5, mats.leaf, x, 0.8 + rng() * 1.3, z, { seg: 7, rings: 5, sx: 0.5, sy: 0.9 + rng(), sz: 1.4, ry: rng() * 3, cast: false })
    }
  }
  // Distant skyline silhouettes
  {
    const rng = mulberry32(6781)
    for (let i = 0; i < 16; i++) {
      const bx = -38 + i * 4.2 + rng() * 2
      const bh = 3 + rng() * 7
      addBox(group, 3.5 + rng() * 1.5, bh, 2.5, mats.black, bx, bh / 2, 33 + rng() * 5, { recv: false })
    }
  }

  // Vending machine, still humming in the rain
  {
    const vx = -11.3, vz = 6.82
    const vmMat = std({ color: 0x7a1514, roughness: 0.6, metalness: 0.2 })
    addBox(group, 1.02, 1.96, 0.74, vmMat, vx, 0.98, vz, { cast: true, collider: [vx - 0.55, vx + 0.55, 6.3, vz + 0.4] })
    addPlane(group, 0.94, 1.86, planeMat(T.vending), vx, 0.99, vz + 0.372, { recv: false })
    addBox(group, 0.08, 2.2, 0.8, mats.metalDark, vx - 0.55, 1.1, vz, { cast: false })
    addBox(group, 0.08, 2.2, 0.8, mats.metalDark, vx + 0.55, 1.1, vz, { cast: false })
    addBox(group, 1.2, 0.1, 0.86, mats.metalDark, vx, 2.05, vz, { cast: false })
    addPool(vx, 7.9, 6.4, 4.2, 0xff6b4e, 0.16)
    const glow = addSpotGlow(vx, 1.2, vz + 0.39, 3.6, 0xff8a66, 0.12)
    glow.rotation.z = 0
    addCyl(group, 0.08, 0.08, 0.06, mats.black, vx + 0.85, 0.03, vz + 0.65, { seg: 10, cast: false })
  }

  // Missing-person poster beside the entrance
  addPlane(group, 0.66, 0.88, planeMat(T.poster), ANCHORS.poster[0], ANCHORS.poster[1], 6.208, { rz: -0.025 })
  addPlane(group, 0.74, 0.95, planeMat(T.grime, { transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false }), ANCHORS.poster[0], ANCHORS.poster[1], 6.21, { rz: -0.025 })

  // Utility pole with a dying streetlamp
  {
    const px = -15.6, pz = 13.2
    addCyl(group, 0.1, 0.14, 6.4, mats.metalRust, px, 3.2, pz, { seg: 10 })
    addBox(group, 1.5, 0.09, 0.12, mats.metalRust, px + 0.55, 5.9, pz, { cast: true })
    addBox(group, 0.5, 0.13, 0.28, mats.metalDark, px + 1.25, 5.82, pz, { cast: true })
    addBox(group, 0.38, 0.04, 0.2, mats.lantern, px + 1.25, 5.74, pz, { recv: false })
    addSprite(group, T.glow, 0xffc37a, 2.4, px + 1.25, 5.7, pz, { additive: true, opacity: 0.5 })
    addPool(px + 1.3, pz, 8.5, 8.5, 0xffb56b, 0.1)
    // sagging cable to the building
    const cable = addCyl(group, 0.012, 0.012, 8.0, mats.black, px + 0.2, 5.95, pz - 3.5, { seg: 5, rx: Math.PI / 2 - 0.2, cast: false })
    cable.rotation.z = 0.1
    addCollider(px - 0.22, px + 0.22, pz - 0.22, pz + 0.22, { blocksSight: false, tag: 'prop' })
  }

  // A weathered bench facing the building
  {
    const bx = -17.4, bz = 13.1
    addBox(group, 1.9, 0.08, 0.48, mats.woodMid, bx, 0.46, bz, { uv: 0.9, cast: true })
    addBox(group, 1.9, 0.06, 0.08, mats.woodMid, bx, 0.42, bz - 0.2, { uv: 0.9 })
    addBox(group, 1.9, 0.4, 0.07, mats.woodMid, bx, 0.76, bz + 0.24, { uv: 0.9, cast: true, rx: -0.13 })
    for (const lx of [bx - 0.78, bx + 0.78]) {
      addBox(group, 0.07, 0.46, 0.42, mats.metalDark, lx, 0.23, bz, { cast: true })
    }
    addCollider(bx - 1.0, bx + 1.0, bz - 0.3, bz + 0.34, { blocksSight: false, tag: 'prop' })
  }

  // Puddles catching the moon
  {
    const puddleMat = new THREE.MeshStandardMaterial({ color: 0x17222c, roughness: 0.04, metalness: 0.72, transparent: true, opacity: 0.82 })
    const puddles = [
      [-23.4, 11.3, 1.9, 0.85, 0.2], [-20.6, 15.0, 1.15, 0.55, -0.3], [-27.4, 9.1, 1.35, 0.7, 0.5],
      [-10.9, 8.8, 1.7, 0.7, 0.1], [-18.2, 20.2, 2.1, 0.95, -0.2], [-24.5, 21.6, 1.15, 0.5, 0.4],
      [-12.8, 18.4, 1.3, 0.65, -0.5], [-29.2, 15.8, 1.5, 0.62, 0.15],
    ]
    for (const [x, z, sx, sz, rot] of puddles) {
      const g = new THREE.CircleGeometry(1, 22)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, puddleMat)
      m.position.set(x, 0.015, z)
      m.scale.set(sx, 1, sz)
      m.rotation.y = rot
      m.receiveShadow = false
      group.add(m)
      const gl = addSpotGlow(x, 0.018, z, sx * 2.2, 0x6f8db8, 0.05)
      gl.rotation.x = -Math.PI / 2
      gl.scale.y = sz / sx
    }
  }

  // Bare trees against the sky
  function buildTree(x, z, scale, seed) {
    const rng = mulberry32(seed)
    const root = new THREE.Group()
    root.position.set(x, 0, z)
    group.add(root)
    const branch = (parent, len, rad, depth) => {
      const pivot = new THREE.Group()
      parent.add(pivot)
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.62, rad, len, 6, 1), mats.bark)
      mesh.position.y = len / 2
      mesh.castShadow = true
      pivot.add(mesh)
      if (depth > 0) {
        const kids = depth >= 3 ? 3 : 2
        for (let i = 0; i < kids; i++) {
          const child = new THREE.Group()
          child.position.y = len * (0.72 + rng() * 0.2)
          child.rotation.y = rng() * Math.PI * 2
          child.rotation.x = 0.35 + rng() * 0.6
          pivot.add(child)
          branch(child, len * (0.58 + rng() * 0.16), rad * 0.62, depth - 1)
        }
      }
    }
    branch(root, 3.6 * scale, 0.26 * scale, 3)
    root.rotation.y = rng() * 6
    addCollider(x - 0.35, x + 0.35, z - 0.35, z + 0.35, { tag: 'prop' })
  }
  buildTree(-29.6, 22.6, 1.12, 711)
  buildTree(12.7, 21.2, 1.0, 733)
  buildTree(-1.0, 24.9, 0.8, 755)

  // Dead planters against the facade
  for (const [px, pz] of [[-26.3, 7.2], [-19.2, 7.1], [2.2, 7.2], [14.2, 7.2]]) {
    addBox(group, 0.9, 0.5, 0.55, mats.concreteDark, px, 0.25, pz, { uv: 0.8, cast: true, collider: [px - 0.48, px + 0.48, pz - 0.3, pz + 0.3] })
    addBox(group, 0.78, 0.06, 0.43, mats.mud, px, 0.51, pz, { uv: 1 })
    for (let i = 0; i < 4; i++) {
      addCyl(group, 0.012, 0.014, 0.5 + (i % 2) * 0.2, mats.leaf, px - 0.26 + i * 0.17, 0.74, pz + (i % 2 ? 0.08 : -0.06), { seg: 5, rz: (i - 1.5) * 0.22, cast: false })
    }
  }

  /* ------------------------------------------------------------------ */
  /* Lights                                                              */
  /* ------------------------------------------------------------------ */

  const hemi = new THREE.HemisphereLight(0x55708f, 0x090a0b, 0.48)
  scene.add(hemi)
  const moonLight = new THREE.DirectionalLight(0x99b6e4, 0.95)
  moonLight.position.set(-18, 28, 22)
  moonLight.target.position.set(-8, 0, 5)
  scene.add(moonLight, moonLight.target)

  const lobbyLight = new THREE.PointLight(0xd6ebe3, 15, 12, 2)
  lobbyLight.position.set(-23.9, 2.32, -0.1)
  scene.add(lobbyLight)
  const corridorLight = new THREE.PointLight(0xcfe6de, 7.5, 11, 2)
  corridorLight.position.set(-9.0, 2.3, 0.0)
  scene.add(corridorLight)
  const mikaLight = new THREE.PointLight(0xffae63, 4.2, 6.0, 2)
  mikaLight.position.set(-14.35, 0.62, -5.85)
  scene.add(mikaLight)
  const washLight = new THREE.PointLight(0xd5ebe5, 9.0, 7.5, 2)
  washLight.position.set(-2.0, 2.3, 3.35)
  scene.add(washLight)
  const ritualLight = new THREE.PointLight(0xff9f55, 1.0, 10.0, 2)
  ritualLight.position.set(25.0, 1.5, 0)
  scene.add(ritualLight)

  const lights = { hemi, moonLight, lobbyLight, corridorLight, mikaLight, washLight, ritualLight }
  scene.fog = new THREE.FogExp2(0x070c14, 0.0145)

  function buildTube(x, z, mat, ry = 0) {
    addBox(group, 1.5, 0.065, 0.26, mats.metalDark, x, H - 0.035, z, { ry, recv: false })
    addBox(group, 1.32, 0.055, 0.08, mat, x, H - 0.1, z, { ry, recv: false })
    addBox(group, 0.04, 0.08, 0.1, mats.metalDark, x - 0.66, H - 0.1, z, { ry, recv: false })
    addBox(group, 0.04, 0.08, 0.1, mats.metalDark, x + 0.66, H - 0.1, z, { ry, recv: false })
  }

  /* ------------------------------------------------------------------ */
  /* Corridor                                                            */
  /* ------------------------------------------------------------------ */

  function buildCorridor() {
    // Fluorescent fittings down the hall
    buildTube(-16.4, 0, mats.corridorTube1)
    buildTube(-9.0, 0, mats.corridorTube2)
    buildTube(-1.2, 0, mats.corridorTube3)
    buildTube(5.8, 0, mats.corridorTube3)
    buildTube(12.6, 0, mats.corridorTube4)
    addPool(-9.0, 0.0, 5.2, 4.2, 0xbfe2da, 0.12)
    addPool(12.6, 0.0, 6.0, 5.0, 0xffcf99, 0.085)
    addPool(-16.4, 0.0, 4.0, 3.4, 0xa9c8c2, 0.035)
    corridorLamps.push({ x: -9.0 }, { x: 12.6 })

    // Exposed ceiling conduits and a standpipe
    addCyl(group, 0.028, 0.028, 37.7, mats.metalRust, 0.1, 2.63, -0.86, { rz: Math.PI / 2, seg: 6, cast: false })
    addCyl(group, 0.022, 0.022, 37.7, mats.metalDark, 0.1, 2.64, 0.9, { rz: Math.PI / 2, seg: 6, cast: false })
    addBox(group, 0.16, 0.1, 0.12, mats.metalDark, -6.2, 2.56, -0.86, { recv: false })
    addBox(group, 0.16, 0.1, 0.12, mats.metalDark, 7.4, 2.56, -0.86, { recv: false })
    addCyl(group, 0.055, 0.055, H, mats.metalRust, 18.64, H / 2, 1.12, { seg: 8 })
    addCyl(group, 0.04, 0.04, H, mats.metalRust, 18.42, H / 2, 1.16, { seg: 8 })

    // Notices on the north wall
    addPlane(group, 0.66, 0.88, planeMat(T.poster), -11.25, 1.56, -1.264, { rz: 0.02 })
    addPlane(group, 0.64, 0.86, planeMat(T.poster), 5.15, 1.54, -1.264, { rz: -0.03 })
    addPlane(group, 0.5, 0.68, planeMat(T.paper, { color: 0xbcb096 }), -17.4, 1.6, -1.263, { rz: 0.04 })
    // Hand-written warning under the peeling plaster
    addPlane(group, 2.0, 0.5, planeMat(T.graffitiSmall, { transparent: true, depthWrite: false }), -5.9, 1.55, -1.262, { rz: 0.01 })
    // Big red writing on the south wall
    addPlane(group, 5.6, 1.4, planeMat(T.graffiti, { transparent: true, depthWrite: false, opacity: 0.86 }), 11.0, 1.58, 1.262, { ry: Math.PI, rz: -0.012 })
    // A fuse box and a dead wall telephone
    addBox(group, 0.62, 0.8, 0.15, mats.metalRust, -8.3, 1.45, 1.19, { uv: 0.8, cast: true })
    addBox(group, 0.5, 0.66, 0.025, mats.metalDark, -8.3, 1.45, 1.105, { uv: 0.8 })
    addSphere(group, 0.035, mats.brass, -8.11, 1.45, 1.08, { seg: 8, rings: 6 })
    addPlane(group, 0.16, 0.2, planeMat(T.paper), -8.42, 1.55, 1.09, { rz: -0.06 })
    addBox(group, 0.26, 0.42, 0.13, mats.black, -15.2, 1.42, 1.19, { cast: true })
    addCyl(group, 0.03, 0.03, 0.34, mats.black, -15.2, 1.42, 1.095, { rz: 0.04 })
    addCyl(group, 0.05, 0.05, 0.09, mats.black, -15.2, 1.6, 1.1, { rx: Math.PI / 2, seg: 8 })
    addCyl(group, 0.05, 0.05, 0.09, mats.black, -15.2, 1.24, 1.1, { rx: Math.PI / 2, seg: 8 })
    // Ofuda flanking the sealed door
    addPlane(group, 0.26, 0.78, planeMat(T.ofuda[1], { transparent: true, alphaTest: 0.05 }), 18.862, 1.82, -0.95, { ry: -Math.PI / 2, rz: 0.07 })
    addPlane(group, 0.26, 0.78, planeMat(T.ofuda[2], { transparent: true, alphaTest: 0.05 }), 18.862, 1.82, 0.96, { ry: -Math.PI / 2, rz: -0.06 })
    addPlane(group, 0.42, 0.3, planeMat(T.paper), 13.75, 1.62, -1.264, { rz: 0.03 })

    // Grime and water damage on the floor
    const stainMat = new THREE.MeshBasicMaterial({ map: T.grime, color: 0x050607, transparent: true, opacity: 0.42, depthWrite: false })
    for (const [sx, sz, sw, sd, rot] of [[-6.7, 0.35, 2.4, 1.3, 0.3], [3.4, -0.45, 2.0, 1.1, -0.2], [-14.5, 0.2, 1.8, 1.0, 0.5], [15.4, 0.3, 1.6, 1.2, 0.2], [-1.6, -0.5, 1.4, 0.9, 0.0]]) {
      const g = new THREE.PlaneGeometry(sw, sd)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, stainMat)
      m.position.set(sx, 0.011, sz)
      m.rotation.y = rot
      m.renderOrder = 1
      group.add(m)
    }
    // Scattered debris: a few old flyers and planks
    const rng = mulberry32(818)
    const leafMat = std({ color: 0xb0a48a, roughness: 0.96, side: THREE.DoubleSide })
    for (let i = 0; i < 10; i++) {
      const p = addPlane(group, 0.22 + rng() * 0.12, 0.3 + rng() * 0.1, leafMat, -17 + rng() * 35, 0.008 + i * 0.0004, (rng() - 0.5) * 2.1, { rx: -Math.PI / 2, rz: rng() * 6 })
      p.rotation.order = 'YXZ'
      p.rotation.y = rng() * 6
      p.rotation.x = -Math.PI / 2
      p.rotation.z = rng() * 6
    }
  }

  /* ------------------------------------------------------------------ */
  /* Lobby and caretaker's booth                                         */
  /* ------------------------------------------------------------------ */

  function buildLobby() {
    buildTube(-23.9, -0.4, mats.lobbyTube)
    addPool(-23.9, 0.5, 10.5, 9.0, 0xcfe8e0, 0.1)
    buildTube(-26.8, -1.8, mats.corridorTube3)
    // doormat
    const matMat = std({ color: 0x3d2b24, roughness: 1 })
    addPlane(group, 1.9, 0.92, matMat, -23.8, 0.012, 4.85, { rx: -Math.PI / 2, uv: 0.8 })
    addPlane(group, 1.62, 0.66, planeMat(T.grime, { color: 0x1c120e, transparent: true, opacity: 0.45, depthWrite: false, toneMapped: false }), -23.8, 0.014, 4.85, { rx: -Math.PI / 2 })

    // Caretaker's counter
    addBox(group, 3.62, 1.0, 0.62, mats.woodDark, -27.11, 0.5, -3.25, { uv: 0.7, cast: true })
    addBox(group, 3.78, 0.07, 0.8, mats.stoneTop, -27.11, 1.035, -3.26, { uv: 0.8, cast: true })
    addBox(group, 0.1, 1.04, 2.55, mats.woodDark, -25.3, 0.52, -4.25, { uv: 0.7, cast: true })
    // counter front ribs
    for (let i = 0; i < 10; i++) {
      addBox(group, 0.035, 0.82, 0.025, mats.woodMid, -28.75 + i * 0.36, 0.48, -2.93, { uv: 0.8 })
    }
    addBox(group, 3.3, 0.06, 0.03, mats.woodMid, -27.1, 0.92, -2.925, { uv: 0.8 })
    addCollider(-29.0, -25.18, -5.6, -2.88, { tag: 'prop', blocksSight: false })

    // Desk lamp on the counter
    addCyl(group, 0.13, 0.15, 0.035, mats.brass, -28.3, 1.085, -3.35, { seg: 16 })
    addCyl(group, 0.018, 0.018, 0.38, mats.brass, -28.3, 1.28, -3.38, { seg: 8 })
    const shade = addCyl(group, 0.1, 0.21, 0.2, mats.lampShade, -28.24, 1.49, -3.26, { seg: 16, open: true, rx: 0.3 })
    shade.material.side = THREE.DoubleSide
    addSprite(group, T.glow, 0xffb45e, 1.8, -28.24, 1.42, -3.22, { additive: true, opacity: 0.45 })
    // bell, radio, register book
    addCyl(group, 0.085, 0.1, 0.07, mats.brass, -27.35, 1.11, -3.12, { seg: 14 })
    addSphere(group, 0.025, mats.brass, -27.35, 1.16, -3.12, { seg: 8, rings: 6 })
    addBox(group, 0.38, 0.17, 0.18, mats.black, -26.45, 1.16, -3.3, { cast: true })
    addPlane(group, 0.14, 0.07, mats.screenTV, -26.45, 1.17, -3.208)
    addCyl(group, 0.028, 0.028, 0.015, mats.brass, -26.26, 1.18, -3.2, { rx: Math.PI / 2, seg: 10 })
    addBox(group, 0.34, 0.035, 0.25, mats.paper, -26.95, 1.09, -3.2, { ry: 0.18, cast: false })
    addBox(group, 0.33, 0.03, 0.24, mats.paper, -26.99, 1.12, -3.2, { ry: 0.05, cast: false })
    addCyl(group, 0.045, 0.04, 0.1, mats.porcelain, -27.85, 1.12, -3.2, { seg: 12 })

    // Key rack on the back wall
    addBox(group, 1.7, 0.78, 0.05, mats.woodMid, -27.25, 1.92, -5.44, { uv: 0.8 })
    for (let i = 0; i < 6; i++) {
      const kx = -28.0 + (i % 3) * 0.42 + (i === 1 ? 0.02 : 0)
      const ky = 2.12 - Math.floor(i / 3) * 0.32
      addCyl(group, 0.012, 0.012, 0.05, mats.brass, kx, ky, -5.39, { rx: Math.PI / 2, seg: 6 })
      addBox(group, 0.035, 0.16, 0.015, mats.brass, kx, ky - 0.09, -5.385)
    }
    addBox(group, 0.52, 0.14, 0.035, mats.paper, -26.1, 2.0, -5.44, { rz: 0.03 })

    // Clock, frozen at 3:33
    addPlane(group, 0.6, 0.6, planeMat(T.clock, { transparent: true, alphaTest: 0.05 }), -21.2, 2.12, -5.462)
    addTorus(group, 0.3, 0.028, mats.woodDark, -21.2, 2.12, -5.45, { cast: false })
    // Posters inside the lobby
    addPlane(group, 0.66, 0.88, planeMat(T.poster), -18.934, 1.6, 3.75, { ry: -Math.PI / 2, rz: 0.01 })
    addPlane(group, 0.66, 0.88, planeMat(T.poster, { color: 0xc9c0a8 }), -28.864, 1.56, 3.4, { ry: Math.PI / 2, rz: -0.03 })
    const lobbyNotice = addPlane(group, 0.62, 0.8, planeMat(T.paper, { color: 0xbcb199 }), -28.866, 1.58, -0.7, { ry: Math.PI / 2, rz: 0.02 })
    const noticeInk = addPlane(group, 0.48, 0.06, planeMat(T.grime, { color: 0x33291d, transparent: true, opacity: 0.7, depthWrite: false }), -28.864, 1.75, -0.7, { ry: Math.PI / 2, rz: 0.02 })
    noticeInk.visible = true

    // Wooden bench against the west wall
    addBox(group, 0.52, 0.075, 1.95, mats.woodMid, -28.5, 0.46, 1.25, { uv: 0.8, cast: true })
    addBox(group, 0.075, 0.55, 1.95, mats.woodMid, -28.75, 0.8, 1.25, { uv: 0.8, cast: true })
    for (const lz of [0.45, 2.05]) {
      addBox(group, 0.46, 0.44, 0.07, mats.metalRust, -28.5, 0.23, lz, { cast: true })
      addBox(group, 0.065, 0.62, 0.07, mats.metalRust, -28.75, 0.58, lz, { cast: true })
    }
    addCollider(-28.95, -28.2, 0.2, 2.3, { tag: 'prop', blocksSight: false })

    // Dead plant in the corner
    addCyl(group, 0.2, 0.15, 0.42, mats.metalRust, -28.35, 0.21, 4.95, { seg: 12, cast: true })
    addCyl(group, 0.19, 0.17, 0.05, mats.mud, -28.35, 0.43, 4.95, { seg: 12 })
    for (let i = 0; i < 6; i++) {
      addCyl(group, 0.01, 0.014, 0.8 + (i % 3) * 0.25, mats.bark, -28.35 + (i - 2.5) * 0.035, 0.86 + (i % 2) * 0.12, 4.95 + (i % 2 ? 0.04 : -0.03), { seg: 5, rz: (i - 2.5) * 0.16, rx: (i % 2 ? 0.1 : -0.08), cast: false })
    }
    addCollider(-28.65, -28.05, 4.65, 5.25, { tag: 'prop', blocksSight: false })

    // Caretaker Takeda
    const takeda = buildTakeda()
    takeda.position.set(-26.95, 0, -4.22)
    group.add(takeda)
    npcState.takeda = { group: takeda, head: takeda.userData.head, torso: takeda.userData.torso, arms: takeda.userData.arms, baseY: 0, phase: 0, turn: 0, look: 0 }

    // Grime
    const stainMat = new THREE.MeshBasicMaterial({ map: T.grime, color: 0x050607, transparent: true, opacity: 0.35, depthWrite: false })
    for (const [sx, sz, sw, sd, rot] of [[-21.2, 2.8, 3.2, 2.0, 0.3], [-26.4, 2.0, 2.4, 1.6, -0.4], [-20.6, -3.3, 2.8, 1.7, 0.2]]) {
      const g = new THREE.PlaneGeometry(sw, sd)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, stainMat)
      m.position.set(sx, 0.011, sz)
      m.rotation.y = rot
      group.add(m)
    }
  }

  /* ------------------------------------------------------------------ */
  /* Washroom — sinks, mirrors and something behind the glass            */
  /* ------------------------------------------------------------------ */

  let mirrorPlane = null
  let mirrorGhostPlane = null
  const washInfo = { mirrorGhost: 0, triggers: [] }
  const mirrorMat = new THREE.MeshStandardMaterial({
    map: T.mirrorBase, roughness: 0.16, metalness: 0.42, color: 0xb8c4c8,
    emissive: 0xffffff, emissiveMap: T.mirrorBase, emissiveIntensity: 0.1,
  })

  function buildWashroom() {
    buildTube(-2.0, 3.45, mats.washTube)
    buildTube(-2.0, 2.1, mats.washTube2)
    addPool(-2.0, 3.35, 6.0, 4.4, 0xcfe9e2, 0.11)

    // Sink counter along the east wall
    addBox(group, 0.64, 0.8, 2.9, mats.woodDark, 0.54, 0.4, 3.45, { uv: 0.8, cast: true, collider: [0.16, 0.875, 1.98, 4.94] })
    addBox(group, 0.7, 0.065, 2.98, mats.porcelain, 0.52, 0.835, 3.45, { uv: 0.8, cast: true })
    addBox(group, 0.03, 0.7, 2.86, mats.woodMid, 0.235, 0.38, 3.45, { uv: 0.8 })
    const sinkZ = [2.45, 3.45, 4.45]
    sinkZ.forEach((sz, i) => {
      addCyl(group, 0.19, 0.15, 0.05, mats.black, 0.53, 0.86, sz, { seg: 18, recv: false })
      addTorus(group, 0.185, 0.022, mats.porcelain, 0.53, 0.874, sz, { rx: Math.PI / 2, cast: false })
      addCyl(group, 0.017, 0.017, 0.16, mats.steel, 0.77, 0.94, sz, { seg: 8 })
      addCyl(group, 0.017, 0.017, 0.19, mats.steel, 0.69, 1.02, sz, { rz: Math.PI / 2, seg: 8 })
      addCyl(group, 0.024, 0.02, 0.05, mats.steel, 0.77, 0.88, sz, { seg: 8 })
      // framed mirror
      addPlane(group, 0.82, 1.16, mirrorMat, 0.862, 1.64, sz, { ry: -Math.PI / 2, recv: false })
      addBox(group, 0.045, 0.055, 0.9, mats.woodDark, 0.845, 2.245, sz, { uv: 0.8 })
      addBox(group, 0.045, 0.055, 0.9, mats.woodDark, 0.845, 1.035, sz, { uv: 0.8 })
      addBox(group, 0.045, 1.26, 0.05, mats.woodDark, 0.845, 1.64, sz - 0.435, { uv: 0.8 })
      addBox(group, 0.045, 1.26, 0.05, mats.woodDark, 0.845, 1.64, sz + 0.435, { uv: 0.8 })
    })
    // Soap dish and a cracked tumbler
    addBox(group, 0.12, 0.03, 0.16, mats.porcelain, 0.52, 0.88, 2.93, { cast: false })
    addCyl(group, 0.035, 0.04, 0.11, mats.glass, 0.58, 0.925, 3.0, { seg: 10, cast: false, recv: false })

    // Ghost overlay in the middle mirror (animated by the game)
    mirrorGhostPlane = addPlane(group, 0.82, 1.16, planeMat(T.mirrorGhost, { transparent: true, opacity: 0, depthWrite: false, color: 0xd5e2e2, fog: false }), 0.852, 1.64, 3.45, { ry: -Math.PI / 2, recv: false, order: 4 })
    mirrorGhostPlane.visible = false

    // Washing machines along the south wall
    for (const mx of [-4.45, -3.72]) {
      addBox(group, 0.67, 0.86, 0.62, mats.porcelain, mx, 0.43, 5.12, { cast: true, collider: [mx - 0.36, mx + 0.36, 4.79, 5.5] })
      addBox(group, 0.67, 0.09, 0.62, mats.steel, mx, 0.89, 5.12, { cast: true })
      addTorus(group, 0.17, 0.035, mats.steel, mx, 0.5, 4.805, { cast: false })
      addCyl(group, 0.15, 0.15, 0.02, mats.glassDark, mx, 0.5, 4.8, { rx: Math.PI / 2, seg: 20, cast: false, recv: false })
      addBox(group, 0.3, 0.055, 0.02, mats.metalDark, mx, 0.78, 4.803, { cast: false })
      addCyl(group, 0.035, 0.035, 0.025, mats.brass, mx + 0.22, 0.78, 4.79, { rx: Math.PI / 2, seg: 10 })
      addSphere(group, 0.022, mats.black, mx - 0.13, 0.59, 4.785, { seg: 8, rings: 6, cast: false })
    }

    // Bucket and mop
    addCyl(group, 0.17, 0.14, 0.3, mats.metalRust, -0.45, 0.15, 4.55, { seg: 14, cast: true })
    addCyl(group, 0.15, 0.15, 0.02, mats.glassDark, -0.45, 0.285, 4.55, { seg: 14, cast: false, recv: false })
    addTorus(group, 0.16, 0.012, mats.metalDark, -0.45, 0.3, 4.55, { rx: Math.PI / 2, arc: Math.PI, cast: false })
    addCyl(group, 0.018, 0.018, 1.45, mats.woodMid, -4.65, 0.74, 2.0, { rz: 0.16, rx: -0.12, seg: 8 })
    addBox(group, 0.34, 0.1, 0.09, mats.cloth, -4.53, 0.09, 2.11, { uv: 0.8, cast: true })
    // Caution sign
    addBox(group, 0.34, 0.56, 0.035, mats.toyYellow, -2.6, 0.29, 3.7, { rz: 0.06, ry: 0.4 })
    addBox(group, 0.34, 0.56, 0.035, mats.toyYellow, -2.55, 0.29, 3.94, { rz: -0.06, ry: 0.4 })
    // Floor puddles and rust
    const pw = new THREE.MeshStandardMaterial({ color: 0x1a272d, roughness: 0.05, metalness: 0.65, transparent: true, opacity: 0.78 })
    for (const [px, pz, sxx, szz] of [[-1.4, 3.2, 0.9, 0.5], [-3.0, 2.4, 0.6, 0.4], [0.2, 3.95, 0.5, 0.3]]) {
      const g = new THREE.CircleGeometry(1, 18)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, pw)
      m.position.set(px, 0.012, pz)
      m.scale.set(sxx, 1, szz)
      group.add(m)
    }
  }

  /* ------------------------------------------------------------------ */
  /* Apartment 203 — Mika's refuge                                       */
  /* ------------------------------------------------------------------ */

  function buildWindowNorth(x, y, z, w, h, tex, curtainColor = 0xb9b3a2, curtainOpen = true) {
    addPlane(group, w, h, planeMat(tex), x, y, z, { recv: false })
    // frame
    const c = mats.woodDark
    addBox(group, w + 0.14, 0.08, 0.08, c, x, y + h / 2 + 0.04, z + 0.02, { cast: false })
    addBox(group, w + 0.2, 0.07, 0.14, c, x, y - h / 2 - 0.035, z + 0.05, { cast: false })
    addBox(group, 0.075, h + 0.12, 0.08, c, x - w / 2 - 0.035, y, z + 0.02, { cast: false })
    addBox(group, 0.075, h + 0.12, 0.08, c, x + w / 2 + 0.035, y, z + 0.02, { cast: false })
    addBox(group, 0.04, h, 0.04, c, x, y, z + 0.03, { cast: false })
    addBox(group, w, 0.035, 0.04, c, x, y, z + 0.03, { cast: false })
    // curtain rod
    addCyl(group, 0.018, 0.018, w + 0.75, mats.metalRust, x, y + h / 2 + 0.2, z + 0.13, { rz: Math.PI / 2, seg: 8, cast: false })
    const curtainMat = new THREE.MeshStandardMaterial({ color: curtainColor, roughness: 1, transparent: true, opacity: 0.62, side: THREE.DoubleSide })
    const spread = curtainOpen ? 0.3 : 0.62
    for (const side of [-1, 1]) {
      const cw = spread * (w + 0.3)
      addPlane(group, cw, h + 0.32, curtainMat, x + side * (w / 2 + 0.15 - cw / 2), y + 0.06, z + 0.12, { sx: 3, recv: false })
    }
  }

  function buildApt203() {
    // Kitchen counter along the west wall
    addBox(group, 0.62, 0.9, 4.9, mats.woodMid, -16.72, 0.45, -4.75, { uv: 0.8, cast: true, collider: [-17.08, -16.36, -7.25, -2.25] })
    addBox(group, 0.7, 0.05, 5.0, mats.stoneTop, -16.7, 0.925, -4.75, { uv: 0.8, cast: true })
    for (let i = 0; i < 5; i++) {
      addBox(group, 0.025, 0.74, 0.83, mats.woodPanel, -16.4, 0.44, -6.82 + i * 0.94, { uv: 0.8 })
      addSphere(group, 0.025, mats.brass, -16.37, 0.58, -6.62 + i * 0.94, { seg: 8, rings: 6, cast: false })
    }
    // Upper cabinets and shelf
    addBox(group, 0.36, 0.68, 3.2, mats.woodPanel, -16.9, 1.92, -5.1, { uv: 0.8, cast: true })
    for (let i = 0; i < 4; i++) {
      addBox(group, 0.02, 0.6, 0.74, mats.woodMid, -16.71, 1.92, -6.3 + i * 0.8, { uv: 0.8 })
      addSphere(group, 0.02, mats.brass, -16.69, 1.78, -6.05 + i * 0.8, { seg: 6, rings: 5, cast: false })
    }
    // Sink
    addBox(group, 0.4, 0.03, 0.56, mats.black, -16.62, 0.955, -5.1, { cast: false })
    addCyl(group, 0.016, 0.016, 0.22, mats.steel, -16.82, 1.05, -5.1, { seg: 8 })
    addCyl(group, 0.016, 0.016, 0.22, mats.steel, -16.72, 1.15, -5.1, { rz: Math.PI / 2, seg: 8 })
    // Stove and pot
    addBox(group, 0.48, 0.025, 0.62, mats.black, -16.58, 0.96, -6.45, { cast: false })
    addTorus(group, 0.11, 0.018, mats.metalRust, -16.58, 0.977, -6.3, { rx: Math.PI / 2, cast: false })
    addTorus(group, 0.11, 0.018, mats.metalRust, -16.58, 0.977, -6.62, { rx: Math.PI / 2, cast: false })
    addCyl(group, 0.14, 0.13, 0.17, mats.metalDark, -16.58, 1.06, -6.3, { seg: 16 })
    addCyl(group, 0.15, 0.15, 0.025, mats.metalDark, -16.58, 1.155, -6.3, { seg: 16 })
    addSphere(group, 0.03, mats.black, -16.58, 1.185, -6.3, { seg: 8, rings: 6 })
    // Kettle, bowls, cutting board, jars
    addSphere(group, 0.1, mats.steel, -16.6, 1.04, -3.7, { seg: 14, rings: 10, sy: 0.8, cast: true })
    addCyl(group, 0.05, 0.07, 0.08, mats.steel, -16.46, 1.07, -3.7, { rz: Math.PI / 2, seg: 10 })
    addCyl(group, 0.055, 0.055, 0.035, mats.porcelain, -16.7, 0.99, -4.15, { seg: 14 })
    addCyl(group, 0.055, 0.04, 0.05, mats.porcelain, -16.7, 1.03, -4.15, { seg: 14 })
    addCyl(group, 0.055, 0.04, 0.05, mats.porcelain, -16.69, 1.08, -4.15, { seg: 14 })
    addBox(group, 0.28, 0.025, 0.4, mats.woodMid, -16.58, 0.965, -2.65, { ry: 0.08, cast: false })
    // Salt pouch resting place (mesh itself is added later as an item)
    addBox(group, 0.24, 0.025, 0.28, mats.woodDark, ANCHORS.salt[0], 0.957, ANCHORS.salt[2], { ry: 0.1, cast: false })
    // Jars on top of the upper cabinets
    for (let i = 0; i < 4; i++) {
      addCyl(group, 0.07, 0.075, 0.2 + (i % 2) * 0.05, i % 2 ? mats.toyYellow : mats.paper, -16.92, 2.37, -6.3 + i * 0.75, { seg: 10, cast: false })
      addCyl(group, 0.078, 0.078, 0.025, mats.brass, -16.92, 2.49 + (i % 2) * 0.025, -6.3 + i * 0.75, { seg: 10, cast: false })
    }

    // Window and futon on the north wall
    buildWindowNorth(-15.15, 1.62, -8.455, 1.75, 1.25, T.windowCool, 0xa9a391, true)
    addBox(group, 1.9, 0.12, 1.24, mats.futon, -15.1, 0.06, -7.78, { uv: 0.8, cast: true, collider: [-16.1, -14.1, -8.45, -7.1] })
    addBox(group, 1.78, 0.09, 0.95, mats.blanket, -15.1, 0.145, -7.66, { uv: 0.8, cast: false })
    addBox(group, 0.62, 0.11, 0.34, mats.pillow, -15.1, 0.175, -8.14, { cast: false })
    addBox(group, 0.85, 0.05, 0.5, mats.fabricBlue, -15.12, 0.21, -7.4, { uv: 0.8, cast: false })

    // Low table and floor cushions
    addBox(group, 1.26, 0.07, 0.82, mats.woodDark, -13.6, 0.35, -5.0, { uv: 0.7, cast: true })
    for (const [lx, lz] of [[-14.15, -5.34], [-13.05, -5.34], [-14.15, -4.66], [-13.05, -4.66]]) {
      addBox(group, 0.07, 0.32, 0.07, mats.woodDark, lx, 0.16, lz, { uv: 0.8, cast: true })
    }
    addCollider(-14.26, -12.94, -5.45, -4.55, { tag: 'prop', blocksSight: false })
    addBox(group, 0.56, 0.08, 0.56, mats.fabricRed, -13.6, 0.04, -4.28, { uv: 1.2, cast: false, collider: [-13.92, -13.28, -4.58, -4.0] })
    addBox(group, 0.56, 0.08, 0.56, mats.fabricOlive, -14.45, 0.04, -5.0, { uv: 1.2, ry: Math.PI / 2, cast: false })
    // Tea set on the table
    addCyl(group, 0.08, 0.09, 0.13, mats.porcelain, -13.78, 0.45, -5.02, { seg: 14, cast: false })
    addCyl(group, 0.028, 0.028, 0.14, mats.porcelain, -13.68, 0.47, -4.92, { rz: -0.9, seg: 8, cast: false })
    addTorus(group, 0.055, 0.012, mats.porcelain, -13.88, 0.46, -5.0, { rz: Math.PI / 2, cast: false })
    for (const [cx, cz] of [[-13.32, -5.17], [-13.56, -5.22], [-13.98, -4.75]]) {
      addCyl(group, 0.038, 0.03, 0.055, mats.porcelain, cx, 0.413, cz, { seg: 12, cast: false })
      addCyl(group, 0.026, 0.026, 0.005, mats.fabricOlive, cx, 0.442, cz, { seg: 12, cast: false, recv: false })
    }

    // Paper lantern beside Mika
    addCyl(group, 0.105, 0.11, 0.24, mats.lantern, -14.78, 0.2, -6.05, { seg: 16, cast: false, recv: false })
    addCyl(group, 0.115, 0.115, 0.025, mats.woodDark, -14.78, 0.33, -6.05, { seg: 16, cast: false })
    addCyl(group, 0.115, 0.115, 0.025, mats.woodDark, -14.78, 0.075, -6.05, { seg: 16, cast: false })
    addTorus(group, 0.08, 0.012, mats.metalRust, -14.78, 0.39, -6.05, { arc: Math.PI, cast: false })
    addSprite(group, T.glow, 0xffa45c, 1.8, -14.78, 0.22, -6.05, { additive: true, opacity: 0.4 })
    addSpotGlow(-14.65, 0.025, -5.9, 3.8, 0xff9d58, 0.13).rotation.x = -Math.PI / 2

    // TV cabinet on the east wall
    addBox(group, 0.54, 0.62, 1.85, mats.woodMid, -10.62, 0.31, -6.15, { uv: 0.8, cast: true, collider: [-10.92, -10.3, -7.1, -5.2] })
    addBox(group, 0.46, 0.08, 0.86, mats.black, -10.63, 0.67, -6.15, { cast: true })
    addBox(group, 0.13, 0.14, 0.2, mats.black, -10.63, 0.78, -6.15, { cast: true })
    addBox(group, 0.5, 0.48, 0.8, mats.black, -10.92, 0.94, -6.15, { cast: true })
    addPlane(group, 0.68, 0.37, mats.screenTV, -11.176, 0.95, -6.15, { ry: -Math.PI / 2, recv: false })
    addSphere(group, 0.014, mats.redThread, -11.18, 0.73, -5.86, { seg: 6, rings: 5, cast: false })
    addBox(group, 0.24, 0.07, 0.34, mats.fabricBlue, -10.66, 0.78, -5.45, { ry: 0.2, cast: false })
    addBox(group, 0.22, 0.05, 0.3, mats.paper, -10.67, 0.84, -5.44, { ry: -0.1, cast: false })

    // Clothesline across the room
    addCyl(group, 0.006, 0.006, 6.6, mats.cloth, -13.65, 2.17, -7.02, { rz: Math.PI / 2, seg: 4, cast: false })
    const clothMats = [mats.cloth, mats.fabricBlue, mats.pillow, mats.fabricOlive]
    for (let i = 0; i < 5; i++) {
      addBox(group, 0.42 + (i % 2) * 0.12, 0.52 + (i % 3) * 0.08, 0.018, clothMats[i % 4], -16.15 + i * 1.15, 1.86, -7.02, { ry: 0.05 * (i - 2), uv: 1.3, cast: false })
    }

    // A small shelf and some lived-in clutter by the door
    addBox(group, 0.7, 0.04, 0.24, mats.woodMid, -11.1, 1.45, -1.72, { uv: 0.8, cast: true })
    addBox(group, 0.22, 0.28, 0.18, mats.fabricRed, -11.25, 1.61, -1.72, { cast: false })
    addCyl(group, 0.05, 0.06, 0.16, mats.metalRust, -10.92, 1.55, -1.72, { seg: 10, cast: false })
    addPlane(group, 0.7, 0.5, planeMat(T.drawing), -16.92, 1.62, -2.4, { ry: Math.PI / 2, rz: 0.02 })
    addBox(group, 0.38, 0.025, 0.28, mats.paper, -11.7, 0.013, -3.2, { rx: Math.PI / 2, rz: 0.4 })

    // Mika
    const mika = buildMika()
    mika.position.set(-13.6, 0, -6.15)
    group.add(mika)
    npcState.mika = { group: mika, head: mika.userData.head, torso: mika.userData.torso, baseY: 0, phase: 1.7, turn: 0, look: 0 }
    addCollider(-14.05, -13.15, -6.55, -5.72, { tag: 'prop', blocksSight: false })

    const stainMat = new THREE.MeshBasicMaterial({ map: T.grime, color: 0x050607, transparent: true, opacity: 0.32, depthWrite: false })
    for (const [sx, sz, sw, sd, rot] of [[-12.0, -3.2, 2.4, 1.6, 0.2], [-15.6, -7.9, 2.4, 1.4, 0.6]]) {
      const g = new THREE.PlaneGeometry(sw, sd)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, stainMat)
      m.position.set(sx, 0.011, sz)
      m.rotation.y = rot
      group.add(m)
    }
  }

  /* ------------------------------------------------------------------ */
  /* Characters                                                          */
  /* ------------------------------------------------------------------ */

  function buildTakeda() {
    const g = new THREE.Group()
    const torso = new THREE.Group()
    g.add(torso)
    // legs and shoes
    for (const sx of [-0.1, 0.1]) {
      addCyl(torso, 0.075, 0.085, 0.8, mats.trousers, sx, 0.42, 0, { seg: 8 })
      addBox(torso, 0.13, 0.07, 0.25, mats.black, sx, 0.04, 0.04)
    }
    // cardigan torso
    addBox(torso, 0.46, 0.6, 0.26, mats.cardigan, 0, 1.12, 0, { uv: 0.9 })
    addBox(torso, 0.17, 0.5, 0.02, mats.shirt, 0, 1.14, 0.132, { uv: 1.2 })
    addBox(torso, 0.2, 0.03, 0.03, mats.black, 0, 1.0, 0.145)
    // arms resting on the counter
    const arms = []
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group()
      pivot.position.set(sx * 0.29, 1.36, 0.02)
      addBox(pivot, 0.13, 0.58, 0.15, mats.cardigan, 0, -0.27, 0, { uv: 0.9 })
      addSphere(pivot, 0.055, mats.skinOld, 0, -0.58, 0.01, { seg: 10, rings: 7 })
      pivot.rotation.x = -0.72
      pivot.rotation.z = sx * 0.1
      torso.add(pivot)
      arms.push(pivot)
    }
    // neck and head
    addCyl(torso, 0.055, 0.065, 0.1, mats.skinOld, 0, 1.45, 0, { seg: 10 })
    const head = new THREE.Group()
    head.position.set(0, 1.6, 0)
    torso.add(head)
    addSphere(head, 0.125, mats.skinOld, 0, 0, 0, { seg: 16, rings: 12, sy: 1.12 })
    // grey hair, cap and glasses
    addSphere(head, 0.128, mats.hairGrey, 0, 0.035, -0.02, { seg: 14, rings: 9, sy: 0.78, cast: false })
    const capCrown = addCyl(head, 0.15, 0.158, 0.09, mats.cap, 0, 0.135, 0.0, { seg: 16 })
    capCrown.scale.z = 1.05
    addBox(head, 0.25, 0.025, 0.15, mats.cap, 0, 0.095, 0.14, { rx: 0.08 })
    for (const sx of [-1, 1]) {
      addTorus(head, 0.034, 0.006, mats.black, sx * 0.048, 0.022, 0.118, { seg: 8, cast: false })
      addSphere(head, 0.012, mats.black, sx * 0.048, 0.022, 0.112, { seg: 8, rings: 6, cast: false })
    }
    addBox(head, 0.035, 0.008, 0.01, mats.black, 0, 0.024, 0.125, { cast: false })
    addSphere(head, 0.022, mats.skinOld, 0, -0.012, 0.128, { seg: 8, rings: 6, sy: 1.25, cast: false })
    addBox(head, 0.07, 0.018, 0.025, mats.hairGrey, 0, -0.052, 0.116)
    addBox(head, 0.07, 0.014, 0.02, mats.hairGrey, 0, -0.07, 0.118)
    g.userData = { head, torso, arms }
    return g
  }

  function buildMika() {
    const g = new THREE.Group()
    // floor cushion
    addBox(g, 0.62, 0.07, 0.62, mats.fabricRed, 0, 0.035, 0, { uv: 1.2 })
    const torso = new THREE.Group()
    g.add(torso)
    // folded legs in jeans
    addBox(torso, 0.46, 0.16, 0.5, mats.jeans, 0, 0.15, 0.1, { uv: 1.1 })
    addSphere(torso, 0.11, mats.jeans, -0.19, 0.16, 0.36, { seg: 10, rings: 7, sx: 0.8, sy: 0.7, sz: 1.2 })
    addSphere(torso, 0.11, mats.jeans, 0.19, 0.16, 0.36, { seg: 10, rings: 7, sx: 0.8, sy: 0.7, sz: 1.2 })
    // sweater torso
    addBox(torso, 0.4, 0.46, 0.24, mats.sweaterMika, 0, 0.5, 0, { uv: 0.9 })
    addBox(torso, 0.065, 0.38, 0.25, mats.shirt, -0.09, 0.52, 0.002, { uv: 1.2 })
    addBox(torso, 0.065, 0.38, 0.25, mats.shirt, 0.09, 0.52, 0.002, { uv: 1.2 })
    const arms = []
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group()
      pivot.position.set(sx * 0.25, 0.68, 0.01)
      addBox(pivot, 0.115, 0.5, 0.13, mats.sweaterMika, 0, -0.24, 0, { uv: 0.9 })
      addSphere(pivot, 0.045, mats.skinYoung, 0, -0.5, 0.02, { seg: 10, rings: 7, sx: 0.8, sy: 1.1, sz: 0.9 })
      pivot.rotation.x = -0.62
      pivot.rotation.z = -sx * 0.22
      torso.add(pivot)
      arms.push(pivot)
    }
    addCyl(torso, 0.05, 0.058, 0.1, mats.skinYoung, 0, 0.75, 0, { seg: 10 })
    const head = new THREE.Group()
    head.position.set(0, 0.9, 0)
    torso.add(head)
    addSphere(head, 0.118, mats.skinYoung, 0, 0, 0, { seg: 16, rings: 12, sy: 1.12 })
    // long dark hair: crown, back fall, side locks, fringe
    addSphere(head, 0.132, mats.hairBlack, 0, 0.028, -0.022, { seg: 14, rings: 10, sy: 0.96, cast: false })
    addBox(head, 0.29, 0.56, 0.12, mats.hairBlack, 0, -0.27, -0.075, { uv: 0.8 })
    for (const sx of [-1, 1]) {
      addCyl(head, 0.04, 0.035, 0.42, mats.hairBlack, sx * 0.122, -0.17, 0.025, { seg: 7, rz: sx * 0.04 })
      addSphere(head, 0.013, mats.black, sx * 0.043, 0.015, 0.112, { seg: 8, rings: 6, cast: false })
      addSphere(head, 0.017, mats.hairBlack, sx * 0.075, 0.062, 0.095, { seg: 7, rings: 5, cast: false, sx: 1.2, sy: 0.45 })
    }
    addSphere(head, 0.018, mats.skinYoung, 0, -0.012, 0.12, { seg: 8, rings: 6, sy: 1.2, cast: false })
    addSphere(head, 0.022, mats.fabricRed, 0, -0.058, 0.108, { seg: 10, rings: 6, sx: 1.3, sy: 0.45, sz: 0.4, cast: false })
    g.userData = { head, torso, arms }
    return g
  }

  function buildHiruko() {
    const g = new THREE.Group()
    const skin = std({ color: 0xd2d6ce, roughness: 0.86, emissive: 0x2a3432, emissiveIntensity: 0.32 })
    const dress = std({ color: 0xb7bbb2, roughness: 0.96, emissive: 0x1e2725, emissiveIntensity: 0.25, side: THREE.DoubleSide })
    const hair = std({ color: 0x050607, roughness: 0.55 })
    const eye = new THREE.MeshBasicMaterial({ color: 0x030405 })
    const body = new THREE.Group()
    g.add(body)
    // burial kimono skirt, flaring toward the hem
    addCyl(body, 0.17, 0.34, 0.86, dress, 0, 0.43, 0, { seg: 14, open: true })
    addCyl(body, 0.34, 0.36, 0.16, dress, 0, 0.08, 0, { seg: 14, open: true })
    // torso
    addBox(body, 0.36, 0.46, 0.21, dress, 0, 1.05, 0, { uv: 0.9 })
    // crossed collar in pale cloth
    addBox(body, 0.05, 0.36, 0.015, mats.paperBright, -0.055, 1.1, 0.108, { rz: -0.38, cast: false })
    addBox(body, 0.05, 0.36, 0.015, mats.paperBright, 0.055, 1.1, 0.109, { rz: 0.38, cast: false })
    // red burial cord at the waist
    addBox(body, 0.38, 0.045, 0.23, mats.fabricRed, 0, 0.86, 0, { cast: false })
    const arms = []
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group()
      pivot.position.set(sx * 0.2, 1.2, 0)
      addBox(pivot, 0.15, 0.6, 0.2, dress, 0, -0.3, 0.015, { uv: 1.1 })
      addSphere(pivot, 0.048, skin, 0, -0.62, 0.05, { seg: 10, rings: 7, sx: 0.85, sy: 1.35, sz: 0.85 })
      pivot.rotation.x = -0.22
      pivot.rotation.z = sx * 0.1
      body.add(pivot)
      arms.push(pivot)
    }
    addCyl(body, 0.042, 0.05, 0.1, skin, 0, 1.32, 0, { seg: 10 })
    const head = new THREE.Group()
    head.position.set(0, 1.47, 0)
    head.rotation.z = 0.12
    body.add(head)
    addSphere(head, 0.13, skin, 0, 0, 0, { seg: 18, rings: 14, sy: 1.15, sz: 0.94 })
    // hair: wet black cap, long back fall, hanging locks, ragged fringe
    addSphere(head, 0.146, hair, 0, 0.04, -0.03, { seg: 16, rings: 10, sy: 0.9, cast: false })
    addBox(head, 0.31, 0.86, 0.11, hair, 0, -0.42, -0.075, { uv: 0.8 })
    for (let i = 0; i < 7; i++) {
      const x = -0.15 + i * 0.05
      addCyl(head, 0.024, 0.012, 0.62 + (i % 3) * 0.16, hair, x, -0.3 - (i % 2) * 0.06, 0.06 + (i % 2) * 0.025, { seg: 5, rz: (i - 3) * 0.035, cast: false })
    }
    for (const sx of [-1, 1]) {
      addCyl(head, 0.042, 0.028, 0.62, hair, sx * 0.128, -0.27, 0.035, { seg: 7, rz: sx * 0.04, cast: false })
      // hollow eye sockets
      addSphere(head, 0.03, eye, sx * 0.048, 0.018, 0.105, { seg: 10, rings: 7, sx: 0.95, sy: 1.35, sz: 0.4, cast: false, recv: false })
      addSphere(head, 0.006, mats.paperBright, sx * 0.048, 0.024, 0.122, { seg: 6, rings: 4, cast: false, recv: false })
      addBox(head, 0.085, 0.12, 0.1, hair, sx * 0.075, 0.02, 0.085, { rz: sx * -0.28, cast: false })
    }
    addSphere(head, 0.032, eye, 0, -0.062, 0.117, { seg: 10, rings: 6, sx: 0.9, sy: 0.55, sz: 0.4, cast: false, recv: false })
    // dark tears / wet streaks
    for (const sx of [-1, 1]) {
      addBox(head, 0.014, 0.11, 0.01, mats.black, sx * 0.048, -0.05, 0.121, { cast: false, recv: false })
    }
    g.userData = { head, body, arms }
    return g
  }

  /* ------------------------------------------------------------------ */
  /* Apartment 304 — where Yui stayed                                    */
  /* ------------------------------------------------------------------ */

  function buildApt304() {
    // bare, buzzing ceiling bulb
    addCyl(group, 0.008, 0.008, 0.42, mats.black, -3.4, 2.49, -4.8, { seg: 5, cast: false })
    addCyl(group, 0.028, 0.02, 0.05, mats.metalDark, -3.4, 2.26, -4.8, { seg: 8, cast: false })
    const bulbMat = emat('bulb304', 0xf1e0b6, 0xf5d9a0, 2.2)
    addSphere(group, 0.05, bulbMat, -3.4, 2.19, -4.8, { seg: 10, rings: 8, cast: false, recv: false })
    addSprite(group, T.glow, 0xffd28a, 1.6, -3.4, 2.18, -4.8, { additive: true, opacity: 0.36 })

    // Desk along the back wall with drawers
    addBox(group, 2.0, 0.065, 0.64, mats.woodMid, -3.3, 0.82, -8.14, { uv: 0.8, cast: true })
    for (const [lx, lz] of [[-4.22, -7.88], [-4.22, -8.4], [-2.38, -7.88], [-2.38, -8.4]]) {
      addBox(group, 0.07, 0.79, 0.07, mats.woodDark, lx, 0.4, lz, { uv: 0.9, cast: true })
    }
    addBox(group, 0.5, 0.5, 0.54, mats.woodDark, -2.62, 0.53, -8.16, { uv: 0.8, cast: true })
    for (let i = 0; i < 2; i++) {
      addBox(group, 0.44, 0.19, 0.025, mats.woodMid, -2.62, 0.42 + i * 0.22, -7.885, { uv: 0.9 })
      addSphere(group, 0.018, mats.brass, -2.62, 0.42 + i * 0.22, -7.865, { seg: 8, rings: 6, cast: false })
    }
    addCollider(-4.32, -2.28, -8.48, -7.8, { tag: 'prop', blocksSight: false })
    // desk chair
    addBox(group, 0.44, 0.05, 0.44, mats.woodDark, -3.55, 0.46, -7.42, { uv: 0.9, cast: true, ry: 0.28 })
    addBox(group, 0.44, 0.5, 0.05, mats.woodDark, -3.6, 0.76, -7.2, { uv: 0.9, cast: true, ry: 0.28 })
    for (const [cx, cz] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) {
      addBox(group, 0.045, 0.45, 0.045, mats.woodDark, -3.55 + cx, 0.225, -7.42 + cz, { uv: 0.9, cast: true })
    }
    // desk lamp, dead
    addCyl(group, 0.08, 0.1, 0.025, mats.metalDark, -4.1, 0.865, -8.25, { seg: 12, cast: false })
    addCyl(group, 0.012, 0.012, 0.34, mats.metalDark, -4.05, 1.03, -8.22, { seg: 6, rz: -0.4, cast: false })
    addCyl(group, 0.05, 0.1, 0.12, mats.metalRust, -3.94, 1.16, -8.12, { seg: 12, open: true, rx: 0.5, cast: false })
    // a mug and scattered papers on the desk
    addCyl(group, 0.04, 0.035, 0.1, mats.porcelain, -4.0, 0.9, -7.98, { seg: 12, cast: false })
    addTorus(group, 0.028, 0.008, mats.porcelain, -3.955, 0.9, -7.98, { rz: Math.PI / 2, cast: false })
    addBox(group, 0.24, 0.008, 0.32, mats.paper, -3.78, 0.858, -7.98, { ry: 0.3, uv: 1.2, cast: false })
    addBox(group, 0.22, 0.008, 0.3, mats.paper, -3.74, 0.865, -8.02, { ry: -0.12, uv: 1.2, cast: false })
    // a low stool with Yui's journal
    addBox(group, 0.56, 0.06, 0.5, mats.woodDark, -5.05, 0.84, -7.72, { uv: 0.8, cast: true })
    for (const [sx, sz] of [[-0.22, -0.18], [0.22, -0.18], [-0.22, 0.18], [0.22, 0.18]]) {
      addBox(group, 0.055, 0.82, 0.055, mats.woodDark, -5.05 + sx, 0.41, -7.72 + sz, { uv: 0.9, cast: true })
    }
    addCollider(-5.4, -4.7, -8.02, -7.42, { tag: 'prop', blocksSight: false })
    // journal itself
    addBox(group, 0.24, 0.055, 0.31, mats.fabricRed, ANCHORS.journal[0], 0.9, ANCHORS.journal[2], { ry: 0.22, uv: 1 })
    addBox(group, 0.22, 0.04, 0.29, mats.paper, ANCHORS.journal[0] + 0.01, 0.905, ANCHORS.journal[2] + 0.005, { ry: 0.22, uv: 1 })

    // Investigation board pinned above the desk
    addBox(group, 1.56, 1.1, 0.045, mats.woodDark, ANCHORS.board[0], ANCHORS.board[1], -8.34, { uv: 0.8, cast: false })
    addPlane(group, 1.44, 0.98, planeMat(T.board), ANCHORS.board[0], ANCHORS.board[1], -8.31, { recv: false })
    // red threads running between pins and off the board
    for (const [x1, y1, x2, y2] of [[-4.25, 2.08, -3.9, 1.88], [-3.9, 1.88, -3.25, 1.98], [-3.25, 1.98, -4.1, 1.55], [-4.3, 1.6, -3.1, 1.5]]) {
      const len = Math.hypot(x2 - x1, y2 - y1)
      addBox(group, len, 0.008, 0.008, mats.redThread, (x1 + x2) / 2, (y1 + y2) / 2, -8.28, { rz: Math.atan2(y2 - y1, x2 - x1), cast: false })
    }

    // Window, curtains half-drawn
    buildWindowNorth(-1.9, 1.64, -8.455, 1.5, 1.2, T.windowDark, 0x6d6a60, false)
    // Cramped wardrobe against the west wall
    addBox(group, 0.56, 2.05, 1.5, mats.woodDoor, -6.72, 1.025, -4.15, { uv: 0.7, cast: true })
    addBox(group, 0.02, 1.86, 0.66, mats.woodMid, -6.43, 1.03, -4.53, { uv: 0.8 })
    addBox(group, 0.02, 1.86, 0.66, mats.woodMid, -6.43, 1.03, -3.77, { uv: 0.8 })
    addSphere(group, 0.025, mats.brass, -6.405, 1.05, -4.24, { seg: 8, rings: 6, cast: false })
    addSphere(group, 0.025, mats.brass, -6.405, 1.05, -4.06, { seg: 8, rings: 6, cast: false })
    addCollider(-7.02, -6.42, -4.92, -3.38, { tag: 'prop', blocksSight: false })
    // Old CRT on a low stand near the east wall
    addBox(group, 0.5, 0.48, 1.1, mats.woodDark, -0.52, 0.24, -5.4, { uv: 0.8, cast: true })
    addBox(group, 0.5, 0.44, 0.62, mats.black, -0.56, 0.72, -5.4, { cast: true })
    addPlane(group, 0.54, 0.36, mats.screenCRT, -0.815, 0.72, -5.4, { ry: -Math.PI / 2, recv: false })
    addCollider(-0.85, -0.25, -6.0, -4.8, { tag: 'prop', blocksSight: false })
    // Rolled futon, boxes and clutter
    addCyl(group, 0.2, 0.2, 1.5, mats.futon, -5.0, 0.2, -2.0, { seg: 12, rx: Math.PI / 2, ry: 0.15 })
    addBox(group, 0.6, 0.45, 0.55, mats.paper, -1.1, 0.225, -7.8, { ry: 0.2, uv: 0.8, cast: true })
    addBox(group, 0.48, 0.38, 0.46, mats.paper, -1.18, 0.62, -7.84, { ry: -0.12, uv: 0.8, cast: true })
    addBox(group, 0.5, 0.045, 0.04, mats.woodMid, -1.1, 0.44, -7.52, { ry: 0.2 })
    addBox(group, 0.36, 0.3, 0.46, mats.fabricOlive, -6.2, 0.15, -2.1, { ry: 0.3, uv: 1, cast: true })
    addCyl(group, 0.05, 0.06, 0.2, mats.metalRust, -2.0, 0.1, -6.55, { seg: 10 })
    addCyl(group, 0.04, 0.045, 0.17, mats.metalRust, -2.22, 0.085, -6.35, { seg: 10, rx: 0.2 })
    // Scattered pages
    const rng = mulberry32(3040)
    for (let i = 0; i < 8; i++) {
      addPlane(group, 0.22 + rng() * 0.1, 0.3, mats.paper, -6.0 + rng() * 5.2, 0.012 + i * 0.0005, -7.2 + rng() * 3.6, { rx: -Math.PI / 2, rz: rng() * 6, recv: true })
    }
    // The words on the wall above the futon
    addPlane(group, 1.5, 0.42, planeMat(T.graffiti, { transparent: true, depthWrite: false, opacity: 0.7 }), -5.3, 1.85, -1.535, { ry: Math.PI, rz: 0.015 })
    // Blood-brown handprints around the light switch
    const hp = new THREE.MeshBasicMaterial({ map: T.grime, color: 0x4c0f0b, transparent: true, opacity: 0.5, depthWrite: false })
    for (const [hx, hy] of [[-1.2, 1.35], [-1.05, 1.28], [-1.32, 1.22]]) {
      addPlane(group, 0.24, 0.3, hp, hx, hy, -1.535, { ry: Math.PI, rz: 0.3 })
    }
    // grime on the floor
    const stainMat = new THREE.MeshBasicMaterial({ map: T.grime, color: 0x050607, transparent: true, opacity: 0.4, depthWrite: false })
    for (const [sx, sz, sw, sd, rot] of [[-3.4, -5.2, 2.6, 1.7, 0.3], [-5.4, -6.8, 2.2, 1.4, -0.4], [-1.6, -3.0, 1.8, 1.2, 0.2]]) {
      const g = new THREE.PlaneGeometry(sw, sd)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, stainMat)
      m.position.set(sx, 0.011, sz)
      m.rotation.y = rot
      group.add(m)
    }
  }

  /* ------------------------------------------------------------------ */
  /* Apartment 403 — the child's room                                    */
  /* ------------------------------------------------------------------ */

  function buildApt403() {
    // Dresser against the back wall, where the doll sits
    addBox(group, 1.5, 0.9, 0.5, mats.woodDoor, 5.95, 0.45, -8.2, { uv: 0.75, cast: true })
    addBox(group, 1.58, 0.055, 0.56, mats.woodDark, 5.95, 0.925, -8.2, { uv: 0.8, cast: true })
    for (let i = 0; i < 3; i++) {
      addBox(group, 0.42, 0.22, 0.03, mats.woodMid, 5.45 + i * 0.5, 0.24 + (i % 2) * 0.3, -7.94, { uv: 0.9 })
      addSphere(group, 0.018, mats.brass, 5.45 + i * 0.5, 0.24 + (i % 2) * 0.3, -7.92, { seg: 8, rings: 6, cast: false })
    }
    addCollider(5.15, 6.75, -8.48, -7.9, { tag: 'prop', blocksSight: false })
    // jewellery box and a brush on the dresser
    addBox(group, 0.24, 0.13, 0.16, mats.redLacquer, 6.35, 1.015, -8.16, { ry: 0.2, cast: false })
    addSphere(group, 0.022, mats.gild, 6.35, 1.09, -8.16, { seg: 8, rings: 6, cast: false })

    // Child's bed along the west wall
    addBox(group, 0.95, 0.3, 1.9, mats.woodDark, 4.85, 0.22, -5.6, { uv: 0.8, cast: true })
    addBox(group, 0.86, 0.14, 1.78, mats.pillow, 4.86, 0.44, -5.6, { uv: 0.9, cast: false })
    addBox(group, 0.9, 0.06, 1.1, mats.childBlanket, 4.87, 0.54, -5.95, { uv: 1.1, cast: false })
    addBox(group, 0.62, 0.11, 0.3, mats.pillow, 4.86, 0.56, -6.32, { rot: 0, cast: false })
    addBox(group, 0.95, 0.62, 0.07, mats.woodDark, 4.85, 0.62, -6.58, { uv: 0.8, cast: true })
    addBox(group, 0.95, 0.45, 0.07, mats.woodDark, 4.85, 0.52, -4.64, { uv: 0.8, cast: true })
    addCollider(4.35, 5.35, -6.62, -4.6, { tag: 'prop', blocksSight: false })

    // Crib by the window
    const cx = 9.6, cz = -7.2
    addBox(group, 1.1, 0.07, 1.5, mats.woodMid, cx, 0.42, cz, { uv: 0.9, cast: true })
    addBox(group, 0.98, 0.12, 1.36, mats.futon, cx, 0.5, cz, { uv: 1.1, cast: false })
    for (const [bx, bz] of [[-0.52, -0.72], [0.52, -0.72], [-0.52, 0.72], [0.52, 0.72]]) {
      addBox(group, 0.065, 0.95, 0.065, mats.woodMid, cx + bx, 0.48, cz + bz, { uv: 0.9, cast: true })
    }
    for (let i = 0; i < 6; i++) {
      addCyl(group, 0.016, 0.016, 0.52, mats.woodMid, cx - 0.5 + i * 0.2, 0.7, cz - 0.72, { seg: 6, cast: false })
      addCyl(group, 0.016, 0.016, 0.52, mats.woodMid, cx - 0.5 + i * 0.2, 0.7, cz + 0.72, { seg: 6, cast: false })
    }
    addBox(group, 1.14, 0.055, 0.07, mats.woodMid, cx, 0.96, cz - 0.72, { uv: 0.8, cast: false })
    addBox(group, 1.14, 0.055, 0.07, mats.woodMid, cx, 0.96, cz + 0.72, { uv: 0.8, cast: false })
    addCollider(cx - 0.62, cx + 0.62, cz - 0.82, cz + 0.82, { tag: 'prop', blocksSight: false })

    // Hanging mobile above the crib
    addCyl(group, 0.008, 0.008, 0.72, mats.metalRust, cx, 2.34, cz, { seg: 5, cast: false })
    addTorus(group, 0.26, 0.012, mats.woodMid, cx, 1.98, cz, { rx: Math.PI / 2, cast: false })
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2
      const px = cx + Math.cos(a) * 0.24, pz = cz + Math.sin(a) * 0.24
      addCyl(group, 0.004, 0.004, 0.22 + (i % 2) * 0.08, mats.cloth, px, 1.84 - (i % 2) * 0.04, pz, { seg: 4, cast: false })
      addSphere(group, 0.05, [mats.paper, mats.toyRed, mats.toyBlue, mats.toyYellow, mats.paper][i], px, 1.7 - (i % 2) * 0.08, pz, { seg: 8, rings: 6, sx: 1, sy: 1.2, sz: 0.35, cast: false })
    }

    // Toy chest and shelves along the east side
    addBox(group, 0.6, 0.5, 1.05, mats.woodMid, 10.82, 0.25, -4.4, { uv: 0.8, cast: true })
    addBox(group, 0.66, 0.075, 1.12, mats.woodDark, 10.82, 0.535, -4.4, { uv: 0.8, cast: true })
    addBox(group, 0.02, 0.14, 0.16, mats.brass, 10.5, 0.4, -4.4, { cast: false })
    addCollider(10.45, 11.2, -4.98, -3.82, { tag: 'prop', blocksSight: false })
    for (let s = 0; s < 2; s++) {
      addBox(group, 0.3, 0.045, 1.7, mats.woodMid, 10.98, 1.2 + s * 0.5, -6.5, { uv: 0.8, cast: true })
    }
    // stuffed toys and dolls on the shelves
    const toys = [
      [10.92, 1.32, -5.85, mats.toyYellow, 0.11], [10.94, 1.32, -6.5, mats.paper, 0.1], [10.92, 1.32, -7.1, mats.toyRed, 0.09],
      [10.94, 1.84, -6.1, mats.toyBlue, 0.1], [10.9, 1.82, -6.75, mats.toyGreen, 0.085],
    ]
    for (const [tx, ty, tz, tm, tr] of toys) {
      addSphere(group, tr, tm, tx, ty, tz, { seg: 10, rings: 8, sx: 0.9, sy: 1, sz: 0.95 })
      addSphere(group, tr * 0.42, tm, tx - 0.02, ty + tr * 0.72, tz, { seg: 8, rings: 6, sx: 1, sy: 0.85, sz: 1 })
      addSphere(group, 0.012, mats.black, tx - 0.06, ty + tr * 0.78, tz - tr * 0.24, { seg: 6, rings: 4, cast: false })
      addSphere(group, 0.012, mats.black, tx - 0.06, ty + tr * 0.78, tz + tr * 0.24, { seg: 6, rings: 4, cast: false })
    }
    // scattered toys and building blocks
    const rng = mulberry32(4030)
    const blockMats = [mats.toyRed, mats.toyBlue, mats.toyYellow, mats.toyGreen]
    for (let i = 0; i < 16; i++) {
      const bs = 0.09 + rng() * 0.05
      addBox(group, bs, bs, bs, blockMats[i % 4], 5.4 + rng() * 4.6, bs / 2, -7.4 + rng() * 4.6, { ry: rng() * 3, uv: 1 })
    }
    addSphere(group, 0.14, mats.toyRed, 6.9, 0.14, -4.2, { seg: 12, rings: 9 })
    addSphere(group, 0.11, mats.paper, 7.4, 0.11, -3.6, { seg: 12, rings: 9 })
    addSphere(group, 0.09, mats.toyBlue, 6.4, 0.09, -3.2, { seg: 12, rings: 9 })

    // Window and crayon drawings taped to the walls
    buildWindowNorth(8.0, 1.64, -8.455, 1.6, 1.2, T.windowDark, 0x7b7668, false)
    addPlane(group, 0.72, 0.55, planeMat(T.drawing), 6.0, 1.66, -8.44, { rz: 0.03 })
    addPlane(group, 0.6, 0.46, planeMat(T.drawing, { color: 0xe6dcc6 }), 8.55, 1.6, -8.44, { rz: -0.04, ry: 0.02 })
    addPlane(group, 0.62, 0.48, planeMat(T.drawing, { color: 0xd9cfb9 }), 4.33, 1.6, -6.9, { ry: Math.PI / 2, rz: 0.04 })
    // red writing by the door
    addPlane(group, 1.45, 0.4, planeMat(T.graffiti404, { transparent: true, depthWrite: false, opacity: 0.8 }), 10.4, 1.78, -1.535, { ry: Math.PI })

    // Nightlight by the bed, still glowing a sickly red
    const nlMat = emat('nightlight', 0xa8452f, 0xff5a3c, 1.2)
    addBox(group, 0.11, 0.15, 0.06, nlMat, 4.36, 0.36, -4.22, { cast: false })
    addSprite(group, T.glow, 0xff6a4a, 1.15, 4.4, 0.36, -4.16, { additive: true, opacity: 0.24 })
    addSpotGlow(4.7, 0.022, -4.6, 2.6, 0xff5a3c, 0.08).rotation.x = -Math.PI / 2

    // Grime
    const stainMat = new THREE.MeshBasicMaterial({ map: T.grime, color: 0x050607, transparent: true, opacity: 0.38, depthWrite: false })
    for (const [sx, sz, sw, sd, rot] of [[7.2, -5.0, 2.6, 1.6, 0.25], [9.4, -3.2, 2.0, 1.3, -0.3]]) {
      const g = new THREE.PlaneGeometry(sw, sd)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, stainMat)
      m.position.set(sx, 0.011, sz)
      m.rotation.y = rot
      group.add(m)
    }
  }

  /* ------------------------------------------------------------------ */
  /* Room 404 — the sealed room                                          */
  /* ------------------------------------------------------------------ */

  const candleList = []
  let ritualCircleMat = null
  let saltRingMat = null
  let ritualGhost = null
  let ritualLight2 = null
  let ritualSealsGroup = null
  let sealBanner = null

  function buildRoom404() {
    // ritual circle chalked on the tatami
    ritualCircleMat = planeMat(T.ritualCircle, { transparent: true, opacity: 0.86, depthWrite: false, toneMapped: false })
    addPlane(group, 4.9, 4.9, ritualCircleMat, 24.2, 0.022, 0, { rx: -Math.PI / 2, recv: false, order: 1 })
    // salt ring
    saltRingMat = new THREE.MeshBasicMaterial({ color: 0xd8d4c4, transparent: true, opacity: 0.55, depthWrite: false })
    const ring = addTorus(group, 2.32, 0.028, saltRingMat, 24.2, 0.026, 0, { rx: Math.PI / 2, radial: 5, tubular: 64, cast: false })
    ring.renderOrder = 2
    // old stains under the circle
    const stainMat = new THREE.MeshBasicMaterial({ map: T.grime, color: 0x050607, transparent: true, opacity: 0.5, depthWrite: false })
    for (const [sx, sz, sw, sd, rot] of [[24.0, 0.4, 3.8, 2.8, 0.3], [22.4, -1.6, 2.2, 1.5, -0.4], [25.8, 1.9, 2.0, 1.6, 0.5]]) {
      const g = new THREE.PlaneGeometry(sw, sd)
      g.rotateX(-Math.PI / 2)
      const m = new THREE.Mesh(g, stainMat)
      m.position.set(sx, 0.012, sz)
      m.rotation.y = rot
      group.add(m)
    }

    // ring of candles
    const candleCount = 10
    for (let i = 0; i < candleCount; i++) {
      const a = (i / candleCount) * Math.PI * 2 + 0.18
      const r = 2.15 + (i % 2) * 0.16
      const x = 24.2 + Math.cos(a) * r, z = Math.sin(a) * r
      const h = 0.16 + (i % 3) * 0.09
      addCyl(group, 0.075, 0.11, 0.035, mats.brass, x, 0.018, z, { seg: 12, cast: false })
      addCyl(group, 0.035, 0.045, h, mats.candle, x, 0.036 + h / 2, z, { seg: 10, cast: false })
      // dribbles of wax
      addSphere(group, 0.02, mats.candleWax, x + 0.03, 0.036 + h * 0.7, z + 0.02, { seg: 6, rings: 5, sy: 1.6, cast: false })
      const flame = addSphere(group, 0.026, mats.candleFlame, x, 0.055 + h + 0.03, z, { seg: 8, rings: 6, sy: 1.9, cast: false, recv: false })
      const glow = addSprite(group, T.glow, 0xffa24e, 0.95, x, 0.06 + h + 0.03, z, { additive: true, opacity: 0.55, order: 3 })
      candleList.push({ flame, glow, base: 0.06 + h, phase: i * 1.7 })
    }
    // clusters of candle stubs around the altar
    for (const [x, z, n] of [[25.2, 1.5, 5], [25.2, -1.5, 5], [22.2, 2.1, 4], [22.2, -2.1, 4]]) {
      for (let i = 0; i < n; i++) {
        const ox = Math.cos(i * 2.1) * 0.2, oz = Math.sin(i * 2.1) * 0.2
        const h = 0.1 + (i % 3) * 0.06
        addCyl(group, 0.03, 0.038, h, mats.candle, x + ox, 0.02 + h / 2, z + oz, { seg: 8, cast: false })
        const flame = addSphere(group, 0.02, mats.candleFlame, x + ox, 0.04 + h + 0.02, z + oz, { seg: 7, rings: 5, sy: 1.8, cast: false, recv: false })
        const glow = addSprite(group, T.glow, 0xff9b48, 0.7, x + ox, 0.04 + h + 0.02, z + oz, { additive: true, opacity: 0.45, order: 3 })
        candleList.push({ flame, glow, base: 0.04 + h, phase: i * 2.3 + x })
      }
      addSpotGlow(x, 0.021, z, 2.2, 0xff9a4e, 0.12).rotation.x = -Math.PI / 2
    }

    // altar at the far end (east wall)
    const ax = 26.32
    addBox(group, 0.86, 0.12, 2.2, mats.redLacquer, ax, 0.86, 0, { uv: 0.7, cast: true })
    for (const lz of [-0.9, 0.9]) {
      addBox(group, 0.74, 0.8, 0.14, mats.redLacquer, ax, 0.4, lz, { uv: 0.8, cast: true })
    }
    addBox(group, 0.5, 0.5, 1.6, mats.redLacquer, ax, 0.25, 0, { uv: 0.8 })
    // gilded mirror shrine on the altar
    addBox(group, 0.09, 1.05, 0.8, mats.black, 26.62, 1.45, 0, { cast: false })
    addBox(group, 0.06, 0.95, 0.7, mats.gild, 26.56, 1.45, 0, { cast: false })
    addPlane(group, 0.58, 0.82, planeMat(T.mirrorBase), 26.52, 1.45, 0, { ry: -Math.PI / 2, recv: false })
    // ofuda on the mirror frame and pillars
    addPlane(group, 0.18, 0.55, planeMat(T.ofuda[0], { transparent: true, alphaTest: 0.05 }), 26.49, 1.45, -0.36, { ry: -Math.PI / 2 })
    addPlane(group, 0.18, 0.55, planeMat(T.ofuda[1], { transparent: true, alphaTest: 0.05 }), 26.49, 1.45, 0.36, { ry: -Math.PI / 2 })
    addPlane(group, 0.2, 0.6, planeMat(T.ofuda[3], { transparent: true, alphaTest: 0.05 }), 26.49, 1.45, 0, { ry: -Math.PI / 2 })
    // offerings: incense, bowls, small jizo statues, salt dishes
    addCyl(group, 0.17, 0.2, 0.09, mats.porcelain, 25.78, 0.965, 0, { seg: 16, cast: false })
    for (let i = 0; i < 3; i++) {
      addCyl(group, 0.007, 0.007, 0.26, mats.woodMid, 25.78 + (i - 1) * 0.06, 1.08, (i - 1) * 0.04, { seg: 5, rz: (i - 1) * 0.1, cast: false })
      addSphere(group, 0.012, mats.toyRed, 25.78 + (i - 1) * 0.072, 1.21, (i - 1) * 0.04, { seg: 6, rings: 4, cast: false })
    }
    for (const [jx, jz] of [[25.92, 0.72], [25.92, -0.72]]) {
      addCyl(group, 0.085, 0.11, 0.3, mats.stoneTop, jx, 1.07, jz, { seg: 12 })
      addSphere(group, 0.085, mats.stoneTop, jx, 1.27, jz, { seg: 12, rings: 9, sy: 1.05 })
      addBox(group, 0.16, 0.04, 0.13, mats.toyRed, jx, 1.2, jz, { cast: false })
    }
    for (const dz of [-0.42, 0.42]) {
      addCyl(group, 0.09, 0.065, 0.055, mats.porcelain, 26.02, 0.95, dz, { seg: 14, cast: false })
      addCyl(group, 0.07, 0.07, 0.035, mats.paperBright, 26.02, 0.972, dz, { seg: 12, cast: false })
    }
    // paper lanterns in the corners
    for (const [lx, lz] of [[19.7, -3.7], [19.7, 3.7], [26.3, -3.7], [26.3, 3.7]]) {
      addCyl(group, 0.008, 0.008, 0.5, mats.black, lx, 2.45, lz, { seg: 5, cast: false })
      addCyl(group, 0.16, 0.17, 0.36, mats.lantern, lx, 2.05, lz, { seg: 14, cast: false, recv: false })
      addCyl(group, 0.175, 0.175, 0.03, mats.woodDark, lx, 2.24, lz, { seg: 14, cast: false })
      addCyl(group, 0.175, 0.175, 0.03, mats.woodDark, lx, 1.86, lz, { seg: 14, cast: false })
      addSprite(group, T.glow, 0xffc070, 1.8, lx, 2.05, lz, { additive: true, opacity: 0.3 })
    }
    // red threads radiating across the ceiling from above the circle
    const hub = new THREE.Vector3(24.2, 2.55, 0)
    for (const [tx, tz] of [[19.2, -4.3], [19.2, 4.3], [26.8, -4.3], [26.8, 4.3], [22.5, -4.3], [22.5, 4.3], [19.2, 0], [26.8, 0]]) {
      const dx = tx - hub.x, dz = tz - hub.z
      const len = Math.hypot(dx, dz)
      const m = addCyl(group, 0.006, 0.006, len, mats.redThread, (hub.x + tx) / 2, 2.56, (hub.z + tz) / 2, { seg: 4, cast: false })
      m.rotation.z = Math.PI / 2
      m.rotation.y = -Math.atan2(dz, dx)
    }
    addCyl(group, 0.01, 0.01, 0.28, mats.redThread, 24.2, 2.42, 0, { seg: 5, cast: false })
    // omnipotent little salt lines across the doorway
    addBox(group, 0.3, 0.02, 0.16, mats.paperBright, 19.32, 0.012, 0, { cast: false })

    // ofuda plastered over the walls (some torn)
    const wallSeals = [
      [20.2, 1.7, -4.32, 0, 0.05], [22.4, 1.65, -4.32, 0, -0.04], [25.0, 1.7, -4.32, 0, 0.03],
      [20.2, 1.7, 4.32, Math.PI, -0.05], [22.6, 1.62, 4.32, Math.PI, 0.06], [25.1, 1.72, 4.32, Math.PI, -0.02],
      [25.6, 1.8, 4.32, Math.PI, 0.08], [21.2, 1.6, -4.315, 0, -0.07],
    ]
    wallSeals.forEach(([sx, sy, sz, ry, rz], i) => {
      addPlane(group, 0.24, 0.72, planeMat(T.ofuda[i % T.ofuda.length], { transparent: true, alphaTest: 0.05, opacity: 0.9 }), sx, sy, sz, { ry, rz })
    })
    // broken furniture and old offerings stacked by the door
    addBox(group, 0.55, 0.42, 0.42, mats.woodDark, 19.6, 0.21, -3.6, { ry: 0.3, uv: 0.8, cast: true, collider: [19.3, 19.92, -3.92, -3.28] })
    addBox(group, 0.5, 0.08, 0.36, mats.woodDark, 19.62, 0.46, -3.58, { ry: 0.18, uv: 0.8, cast: true })
    addCyl(group, 0.14, 0.17, 0.24, mats.metalRust, 26.2, 0.12, 3.6, { seg: 12, cast: true })
    // ritual ghost, hidden until the ritual begins
    ritualGhost = buildHiruko()
    ritualGhost.position.set(ANCHORS.ghostRitual[0], -1.6, ANCHORS.ghostRitual[2])
    ritualGhost.rotation.y = -Math.PI / 2
    ritualGhost.visible = false
    group.add(ritualGhost)
    // the seals that block the door (removed by the story)
    ritualSealsGroup = new THREE.Group()
    group.add(ritualSealsGroup)
    // extra candle light so the finale reads on any screen
    ritualLight2 = new THREE.PointLight(0xff9c52, 0, 14, 2)
    ritualLight2.position.set(24.2, 1.55, 0)
    scene.add(ritualLight2)
  }

  /* ------------------------------------------------------------------ */
  /* Collectible items                                                   */
  /* ------------------------------------------------------------------ */

  const items = {}
  let saltBag = null
  function buildItems() {
    // salt pouch
    saltBag = new THREE.Group()
    saltBag.position.set(ANCHORS.salt[0], ANCHORS.salt[1] + 0.09, ANCHORS.salt[2])
    saltBag.rotation.y = 0.35
    addBox(saltBag, 0.17, 0.2, 0.11, mats.paper, 0, 0, 0, { uv: 1.2 })
    addBox(saltBag, 0.17, 0.06, 0.02, mats.paper, 0, 0.005, 0.06, { uv: 1.2, cast: false })
    addPlane(saltBag, 0.15, 0.18, planeMat(T.saltLabel), 0, 0.0, 0.062, { recv: false })
    addCyl(saltBag, 0.04, 0.07, 0.07, mats.paper, 0, 0.13, 0, { seg: 8 })
    addTorus(saltBag, 0.036, 0.008, mats.redThread, 0, 0.115, 0, { rx: Math.PI / 2, cast: false })
    const saltGlow = addSprite(saltBag, T.glow, 0xffd48c, 0.8, 0, 0.03, 0, { additive: true, opacity: 0.26 })
    group.add(saltBag)
    items.salt = { group: saltBag, glow: saltGlow, pos: new THREE.Vector3(ANCHORS.salt[0], ANCHORS.salt[1] + 0.09, ANCHORS.salt[2]), taken: false }

    // cassette
    const cassette = new THREE.Group()
    cassette.position.set(ANCHORS.cassette[0], ANCHORS.cassette[1], ANCHORS.cassette[2])
    cassette.rotation.y = 0.42
    addBox(cassette, 0.19, 0.028, 0.12, mats.black, 0, 0, 0, { uv: 1 })
    addPlane(cassette, 0.175, 0.108, planeMat(T.cassetteLabel), 0, 0.0155, 0, { rx: -Math.PI / 2, recv: false })
    addBox(cassette, 0.1, 0.006, 0.03, mats.metalDark, 0, 0.017, -0.035, { cast: false })
    const tapeGlow = addSprite(cassette, T.glow, 0xffe0a6, 0.7, 0, 0, 0, { additive: true, opacity: 0.22 })
    group.add(cassette)
    items.cassette = { group: cassette, glow: tapeGlow, pos: new THREE.Vector3(ANCHORS.cassette[0], ANCHORS.cassette[1] + 0.04, ANCHORS.cassette[2]), taken: false }

    // doll
    const doll = new THREE.Group()
    doll.position.set(ANCHORS.doll[0], ANCHORS.doll[1] - 0.02, ANCHORS.doll[2])
    doll.rotation.y = 0.3
    // seated doll
    addSphere(doll, 0.062, mats.skinYoung, 0, 0.25, 0, { seg: 14, rings: 10, sy: 1.08, sz: 0.94 })
    addSphere(doll, 0.066, mats.hairBlack, 0, 0.275, -0.012, { seg: 12, rings: 8, sy: 0.82, cast: false })
    addBox(doll, 0.06, 0.16, 0.05, mats.hairBlack, 0, 0.15, -0.035, { cast: false })
    addSphere(doll, 0.05, mats.fabricRed, 0, 0.1, 0, { seg: 12, rings: 9, sy: 1.25, sz: 0.85 })
    for (const sx of [-1, 1]) {
      addSphere(doll, 0.011, mats.black, sx * 0.022, 0.258, 0.055, { seg: 6, rings: 4, cast: false })
      addCyl(doll, 0.017, 0.02, 0.13, mats.fabricRed, sx * 0.062, 0.1, 0.015, { seg: 7, rz: sx * 0.55, cast: false })
      addSphere(doll, 0.018, mats.skinYoung, sx * 0.1, 0.06, 0.035, { seg: 7, rings: 5, cast: false })
      addCyl(doll, 0.022, 0.026, 0.13, mats.fabricRed, sx * 0.04, 0.0, 0.06, { seg: 7, rx: 1.2, rz: sx * 0.2, cast: false })
    }
    addTorus(doll, 0.032, 0.007, mats.redThread, 0, 0.17, 0, { rx: Math.PI / 2, cast: false })
    const dollGlow = addSprite(doll, T.glow, 0xffb0a0, 0.85, 0, 0.12, 0, { additive: true, opacity: 0.22 })
    group.add(doll)
    items.doll = { group: doll, glow: dollGlow, pos: new THREE.Vector3(ANCHORS.doll[0], ANCHORS.doll[1] + 0.08, ANCHORS.doll[2]), taken: false }
  }

  // Room 203 drawing and other loose lore props
  addPlane(group, 0.66, 0.48, planeMat(T.drawing), ANCHORS.drawing[0], ANCHORS.drawing[1], -8.44, { rz: -0.03 })

  buildCorridor()
  buildLobby()
  buildWashroom()
  buildApt203()
  buildApt304()
  buildApt403()
  buildRoom404()
  buildItems()

  // The apparition that stalks the corridor
  const corrGhost = buildHiruko()
  corrGhost.visible = false
  corrGhost.position.set(15.4, 0, 0)
  corrGhost.rotation.y = -Math.PI / 2
  group.add(corrGhost)

  const chaseGhost = buildHiruko()
  chaseGhost.visible = false
  group.add(chaseGhost)

  /* ------------------------------------------------------------------ */
  /* Runtime state, doors, ghost AI, weather, events                      */
  /* ------------------------------------------------------------------ */

  const events = { thunder: 0, mirror: false }
  const zoneAt = (x, z) => {
    if (x > 19 && x < 27 && z > -4.5 && z < 4.5) return 'room404'
    if (x > -17.2 && x < -10.2 && z > -8.6 && z < -1.4) return 'apt203'
    if (x > -7.2 && x < -0.2 && z > -8.6 && z < -1.4) return 'apt304'
    if (x > 4.2 && x < 11.2 && z > -8.6 && z < -1.4) return 'apt403'
    if (x > -5 && x < 1 && z > 1.4 && z < 5.6) return 'wash'
    if (x > -18.8 && x < 19 && z >= -1.4 && z <= 1.4) return 'corridor'
    if (x > -29 && x < -18.8 && z < 6.2) return 'lobby'
    return 'outside'
  }

  const doorStatus = { mode: 'hidden', corrTimer: 0 }
  let chaseX = 0, chaseZ = 0, chasePhase = 0
  let chasePath = [], chasePathTimer = 0

  function setDoor(id, open) {
    const d = doors[id]
    if (!d) return
    d.open = !!open
    d.target = d.open ? 1 : 0
  }
  function setFrontDoor(open) {
    if (!frontDoor) return
    frontDoor.open = !!open
    frontDoor.target = frontDoor.open ? 1 : 0
  }
  function setGhost(mode, x, z, yaw = null) {
    doorStatus.mode = mode
    if (mode === 'corridor') {
      corrGhost.visible = true
      corrGhost.position.set(x ?? 15.4, 0, z ?? 0)
      corrGhost.rotation.y = yaw ?? -Math.PI / 2
    } else if (mode === 'chase') {
      chaseGhost.visible = true
      if (x !== undefined) { chaseX = x; chaseZ = z }
      chaseGhost.position.set(chaseX, 0, chaseZ)
      chasePhase = 0
      chasePath = []
      chasePathTimer = 0
      if (yaw !== null) chaseGhost.rotation.y = yaw
    } else if (mode === 'hidden') {
      corrGhost.visible = false
      chaseGhost.visible = false
    }
  }
  function resetChase(x, z, yaw = Math.PI / 2) {
    chaseX = x; chaseZ = z
    chaseGhost.position.set(x, 0, z)
    chaseGhost.rotation.y = yaw
    chasePath = []
    chasePathTimer = 0
    doorStatus.mode = 'chase'
    chaseGhost.visible = true
  }
  function setRitual(level) {
    ritualTarget = Math.max(0, Math.min(1, level))
  }
  function hideItem(name) {
    const it = items[name]
    if (!it) return
    it.taken = true
    it.group.visible = false
  }
  function unseal404() {
    const d = doors.door404
    if (d) {
      d.seals.forEach((s) => { s.visible = false })
      d.angle = 1.95
    }
    if (sealBanner) sealBanner.visible = false
  }

  // --- navigation helpers for the chasing ghost
  function nearestNavNode(x, z) {
    let best = null, bd = Infinity
    for (const k in NAV_NODES) {
      const n = NAV_NODES[k]
      const d = (n[0] - x) ** 2 + (n[1] - z) ** 2
      if (d < bd) { bd = d; best = k }
    }
    return best
  }
  function navAdjacency() {
    const adj = {}
    const add = (a, b) => { (adj[a] ||= []).push(b); (adj[b] ||= []).push(a) }
    for (const [a, b] of NAV_EDGES) add(a, b)
    for (const id in NAV_DOOR_EDGES) {
      if (doors[id] && (doors[id].open || doors[id].progress > 0.35)) add(NAV_DOOR_EDGES[id][0], NAV_DOOR_EDGES[id][1])
    }
    return adj
  }
  function findPath(from, to) {
    if (!from || !to) return []
    if (from === to) return []
    const adj = navAdjacency()
    const prev = { [from]: null }
    const q = [from]
    while (q.length) {
      const cur = q.shift()
      if (cur === to) break
      for (const nb of adj[cur] || []) {
        if (nb in prev) continue
        prev[nb] = cur
        q.push(nb)
      }
    }
    if (!(to in prev)) return []
    const path = []
    let cur = to
    while (cur !== from && cur) { path.unshift(cur); cur = prev[cur] }
    return path
  }
  function pursue(dt, tx, tz, speed = 3.0) {
    chasePathTimer -= dt
    if (chasePathTimer <= 0 || !chasePath.length) {
      chasePathTimer = 0.7
      const from = nearestNavNode(chaseX, chaseZ)
      const to = nearestNavNode(tx, tz)
      chasePath = findPath(from, to)
    }
    let wx = tx, wz = tz
    while (chasePath.length) {
      const n = NAV_NODES[chasePath[0]]
      if (Math.hypot(n[0] - chaseX, n[1] - chaseZ) < 0.5) { chasePath.shift(); continue }
      wx = n[0]; wz = n[1]
      break
    }
    let dx = wx - chaseX, dz = wz - chaseZ
    const dl = Math.hypot(dx, dz)
    if (dl > 0.001) {
      const step = Math.min(dl, speed * dt)
      chaseX += (dx / dl) * step
      chaseZ += (dz / dl) * step
      const targetYaw = Math.atan2(dx, dz)
      let diff = targetYaw - chaseGhost.rotation.y
      while (diff > Math.PI) diff -= Math.PI * 2
      while (diff < -Math.PI) diff += Math.PI * 2
      chaseGhost.rotation.y += diff * Math.min(1, dt * 6)
    }
    chasePhase += dt * speed * 2.3
    chaseGhost.position.set(chaseX, Math.abs(Math.sin(chasePhase * 0.9)) * 0.035, chaseZ)
    animateGhost(chaseGhost, chasePhase, 0.8)
    return { x: chaseX, z: chaseZ, dist: Math.hypot(tx - chaseX, tz - chaseZ) }
  }
  function animateGhost(g, phase, intensity = 1) {
    const u = g.userData
    if (!u) return
    g.userData.body.position.y = Math.sin(phase * 1.7) * 0.015
    g.userData.head.rotation.z = 0.12 + Math.sin(phase * 0.8) * 0.07 * intensity
    g.userData.head.rotation.x = Math.sin(phase * 0.6) * 0.05
    u.arms[0].rotation.x = -0.22 + Math.sin(phase * 1.3) * 0.1 * intensity
    u.arms[1].rotation.x = -0.22 - Math.sin(phase * 1.3) * 0.1 * intensity
  }

  const tmpDir = new THREE.Vector3()
  function update(dt, t, playerPos, camera) {
    events.mirror = false
    const zone = playerPos ? zoneAt(playerPos.x, playerPos.z) : 'outside'
    const isIndoor = zone !== 'outside'
    indoor = isIndoor

    // --- doors
    for (const id in doors) {
      const d = doors[id]
      if (d.progress !== d.target) {
        d.progress += Math.sign(d.target - d.progress) * Math.min(Math.abs(d.target - d.progress), dt * 1.9)
        d.group.rotation.y = d.progress * d.angle
        d.collider.enabled = d.progress < 0.42
      }
    }
    if (frontDoor && frontDoor.progress !== frontDoor.target) {
      frontDoor.progress += Math.sign(frontDoor.target - frontDoor.progress) * Math.min(Math.abs(frontDoor.target - frontDoor.progress), dt * 1.7)
      const p = frontDoor.progress
      frontDoor.panelL.position.x = -0.69 - p * 1.18
      frontDoor.panelR.position.x = 0.69 + p * 1.18
      frontDoor.collider.enabled = p < 0.5
    }

    // --- ambience flicker driven by the story's "burst" value
    burst = Math.max(0, burst - dt * 0.55)
    const flutter = 0.5 + 0.5 * Math.sin(t * 43.0) * Math.sin(t * 17.3)
    const dim = Math.max(0, 1 - burst * 1.15)
    corridorLight.intensity = 7.5 * dim * (0.82 + 0.18 * flutter)
    mats.corridorTube2.emissiveIntensity = 0.9 * dim + 0.02 * flutter
    mats.corridorTube1.emissiveIntensity = 0.12 * dim + 0.015
    mats.corridorTube3.emissiveIntensity = 0.04 * dim
    mats.corridorTube4.emissiveIntensity = 0.55 * (0.9 + 0.1 * Math.sin(t * 29 + 1.3))
    // lobby and washroom tubes get a nervous flicker during surges
    const lobbyDim = burst > 0.05 ? 1 - (0.35 + 0.35 * Math.abs(Math.sin(t * 31))) * Math.min(1, burst * 1.6) : 1
    lobbyLight.intensity = 15 * Math.max(0.15, lobbyDim)
    mats.lobbyTube.emissiveIntensity = 2.1 * Math.max(0.2, lobbyDim)
    const washFlick = (burst > 0.05 ? 0.55 + 0.45 * Math.sin(t * 47) * Math.sin(t * 13) : 0.94 + 0.06 * Math.sin(t * 5.3))
    washLight.intensity = Math.max(1.2, 9.0 * washFlick)
    mats.washTube.emissiveIntensity = 2.0 * Math.max(0.1, washFlick)
    mats.washTube2.emissiveIntensity = 0.4 + 0.25 * flushFlick(t)
    const bulb304 = emissive.bulb304
    if (bulb304) {
      const f304 = 0.72 + 0.28 * Math.sin(t * 39) * Math.sin(t * 7.7) - burst * 0.5
      bulb304.emissiveIntensity = Math.max(0.1, 2.2 * f304)
    }
    const nl = emissive.nightlight
    if (nl) nl.emissiveIntensity = 1.2 + 0.35 * Math.sin(t * 2.2) + 0.1 * Math.sin(t * 17)
    // flickering window on the facade
    if (flickerWin) flickerWin.material.color.setScalar(0.55 + 0.45 * Math.sin(t * 23) * Math.sin(t * 3.1))

    // --- lightning
    lightningTimer -= dt
    if (lightningTimer <= 0) {
      lightningTimer = 9 + random() * 13
      flash = 1
      events.thunder = 0.45 + random() * 0.45
    }
    flash *= Math.exp(-dt * 3.6)
    if (flash > 0.002) {
      skyMat.uniforms.uFlash.value = flash
      moonLight.intensity = 0.95 + flash * 2.6
      hemi.intensity = 0.48 + flash * 1.5
    } else {
      skyMat.uniforms.uFlash.value = 0
      moonLight.intensity = 0.95
      hemi.intensity = 0.48
    }

    // --- rain follows the player
    if (rain && playerPos) {
      const pos = rain.geometry.attributes.position
      const arr = pos.array
      const { speed, count } = rain.userData
      for (let i = 0; i < count; i++) {
        const k = i * 3
        arr[k + 1] -= speed[i] * dt
        arr[k] -= dt * 1.6
        if (arr[k + 1] < 0) {
          arr[k + 1] = 15 + random() * 2
          arr[k] = (random() - 0.5) * 32
          arr[k + 2] = (random() - 0.5) * 28 - 4
        }
      }
      pos.needsUpdate = true
      rain.position.set(playerPos.x, 0, playerPos.z - 4)
      sky.position.set(playerPos.x, 0, playerPos.z)
      stars.position.copy(sky.position)
    }

    // --- mirror apparition in the washroom
    mirrorGhostTarget = 0
    if (zone === 'wash' && playerPos && camera) {
      const dx = 0.86 - playerPos.x, dz = 3.45 - playerPos.z
      const dist = Math.hypot(dx, dz)
      camera.getWorldDirection(tmpDir)
      const facing = (tmpDir.x * dx + tmpDir.z * dz) / (dist || 1)
      if (dist < 3.6 && dist > 0.5 && facing > 0.62) mirrorGhostTarget = 1
    }
    mirrorGhost += (mirrorGhostTarget - mirrorGhost) * Math.min(1, dt * 1.4)
    if (mirrorGhost < 0.01) {
      if (mirrorGhostPlane.visible) mirrorGhostPlane.visible = false
    } else {
      mirrorGhostPlane.visible = true
      const shimmer = 0.82 + 0.18 * Math.sin(t * 9) * Math.sin(t * 2.3)
      mirrorGhostPlane.material.opacity = Math.min(1, mirrorGhost * 1.1) * shimmer
      if (mirrorGhost > 0.55 && !washInfo.mirrorPinged) {
        washInfo.mirrorPinged = true
        events.mirror = true
      }
    }
    if (mirrorGhost < 0.15) washInfo.mirrorPinged = false

    // --- NPC idle / look-at
    if (playerPos) animateNpcs(dt, t, playerPos)

    // --- corridor apparition
    if (corrGhost.visible) {
      doorStatus.corrTimer += dt
      animateGhost(corrGhost, t * 1.3, 0.7)
      corrGhost.position.y = Math.sin(t * 1.1) * 0.03
    }

    // --- ritual
    ritualLevel += Math.sign(ritualTarget - ritualLevel) * Math.min(Math.abs(ritualTarget - ritualLevel), dt * 0.55)
    const rl = ritualLevel
    ritualLight.intensity = 1.0 + rl * 16 + Math.sin(t * 9.3) * (0.3 + rl * 1.2)
    if (ritualLight2) ritualLight2.intensity = rl * 20 + Math.sin(t * 13.1 + 1) * rl * 1.5
    mats.candleFlame.emissiveIntensity = 5 + rl * 6 + Math.sin(t * 21) * 0.5
    if (ritualCircleMat) ritualCircleMat.opacity = 0.5 + rl * 0.48
    if (saltRingMat) saltRingMat.opacity = 0.35 + rl * 0.55
    for (const c of candleList) {
      const fl = 0.82 + 0.18 * Math.sin(t * 11 + c.phase) * Math.sin(t * 5.7 + c.phase * 2)
      c.flame.scale.setScalar(0.8 + fl * 0.35 + rl * 0.5)
      c.flame.position.y = c.base + Math.sin(t * 9 + c.phase) * 0.006
      c.glow.material.opacity = (0.35 + fl * 0.22) * (0.7 + rl * 0.8)
      c.glow.scale.setScalar(0.85 + fl * 0.25 + rl * 0.6)
    }
    if (ritualGhost) {
      if (rl > 0.015) {
        ritualGhost.visible = true
        const ease = rl * rl * (3 - 2 * rl)
        ritualGhost.position.y = -1.62 + ease * 1.62 + Math.sin(t * 1.4) * 0.03 * rl
        ritualGhost.position.x = ANCHORS.ghostRitual[0] + Math.sin(t * 0.7) * 0.02
        animateGhost(ritualGhost, t * 1.6, 1.1)
        ritualGhost.userData.arms[0].rotation.x = -0.22 - rl * 0.6
        ritualGhost.userData.arms[1].rotation.x = -0.22 - rl * 0.6
        ritualGhost.userData.head.rotation.x = -0.18 * rl + Math.sin(t * 3.1) * 0.03
      } else {
        ritualGhost.visible = false
      }
    }
    return zone
  }

  function flushFlick(t) {
    return 0.5 + 0.5 * Math.sin(t * 0.7)
  }

  function animateNpcs(dt, t, playerPos) {
    const tk = npcState.takeda
    if (tk) {
      const dx = playerPos.x - tk.group.position.x, dz = playerPos.z - tk.group.position.z
      const dist = Math.hypot(dx, dz)
      const targetYaw = Math.max(-0.8, Math.min(0.8, Math.atan2(dx, dz))) * (dist < 7 ? 1 : 0)
      tk.look += (targetYaw - tk.look) * Math.min(1, dt * 2.2)
      tk.head.rotation.y = tk.look * 0.75
      tk.head.rotation.x = dist < 7 ? Math.max(-0.2, Math.min(0.18, Math.atan2(1.6 - 1.65, dist) * 2)) : 0
      const br = Math.sin(t * 1.4) * 0.012
      tk.torso.position.y = br
      tk.arms[0].rotation.x = -0.72 + Math.sin(t * 0.9) * 0.025
      tk.arms[1].rotation.x = -0.72 + Math.sin(t * 0.9 + 1.4) * 0.025
      tk.head.rotation.z = Math.sin(t * 0.55) * 0.025
    }
    const mk = npcState.mika
    if (mk) {
      const dx = playerPos.x - mk.group.position.x, dz = playerPos.z - mk.group.position.z
      const dist = Math.hypot(dx, dz)
      const targetYaw = Math.max(-0.95, Math.min(0.95, Math.atan2(dx, dz))) * (dist < 6 ? 1 : 0)
      mk.look += (targetYaw - mk.look) * Math.min(1, dt * 2.4)
      mk.head.rotation.y = mk.look * 0.8
      const breathe = Math.sin(t * 1.7) * 0.008
      mk.torso.position.y = breathe
      mk.torso.rotation.z = Math.sin(t * 0.8) * 0.012
      mk.head.rotation.z = 0.05 + Math.sin(t * 0.6) * 0.03
      mk.arms[0].rotation.x = -0.62 + Math.sin(t * 1.1) * 0.03
      mk.arms[1].rotation.x = -0.62 + Math.sin(t * 1.1 + 1.2) * 0.03
    }
  }

  return {
    group, colliders, doors, frontDoor, lights, npcState, items, mats, emissive, hemi, moonLight,
    anchors: ANCHORS, events, zoneAt, update, setDoor, setFrontDoor, setGhost, resetChase, pursue,
    setRitual, setBurst: (v) => (burst = Math.max(burst, v)), hideItem, unseal404,
    washInfo,
    get ritualLevel() { return ritualLevel },
    get ghostMode() { return doorStatus.mode },
    get mirrorGhost() { return mirrorGhost },
    get isRitual() { return ritualTarget > 0.001 },
  }
}
