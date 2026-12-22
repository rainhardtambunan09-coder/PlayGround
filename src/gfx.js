import * as THREE from 'three';

export const TEXTURE_IDS = [
  'sparse_grass', 'brown_mud_leaves_01', 'rocky_trail_02', 'stone_pathway_02', 'stone_tiles_02',
  'gravel_floor_02', 'weathered_planks', 'grey_roof_tiles_02', 'thatch_roof_angled',
  'white_plaster_02', 'cliff_side', 'bark_willow_02', 'rock_wall_06'
];

const ALIASES = {
  grass: 'sparse_grass', mudLeaf: 'brown_mud_leaves_01', mud: 'rocky_trail_02', stone: 'stone_pathway_02',
  tiles: 'stone_tiles_02', gravel: 'gravel_floor_02', wood: 'weathered_planks', tile: 'grey_roof_tiles_02',
  thatch: 'thatch_roof_angled', plaster: 'white_plaster_02', cliff: 'cliff_side', bark: 'bark_willow_02', rock: 'rock_wall_06'
};

export async function loadTextures(renderer, onProgress) {
  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const textures = {};
  const jobs = [];
  let done = 0;
  const total = TEXTURE_IDS.length * 3;
  for (const id of TEXTURE_IDS) {
    textures[id] = {};
    for (const kind of ['diff', 'nor', 'arm']) {
      const ext = kind === 'nor' ? 'nor_gl' : kind;
      const url = `./assets/textures/${id}_${ext}.jpg`;
      jobs.push(
        loader.loadAsync(url).then((t) => {
          t.colorSpace = kind === 'diff' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.anisotropy = maxAniso;
          t.needsUpdate = true;
          textures[id][kind] = t;
          done++;
          onProgress?.(done / total);
        }).catch((err) => {
          console.warn('Texture failed', url, err);
          done++;
          onProgress?.(done / total);
        })
      );
    }
  }
  await Promise.all(jobs);
  for (const id of TEXTURE_IDS) {
    if (!textures[id].diff) textures[id].diff = new THREE.Texture();
    if (!textures[id].nor) textures[id].nor = new THREE.Texture();
    if (!textures[id].arm) textures[id].arm = new THREE.Texture();
  }
  return textures;
}

export function createGfx(textures) {
  const rep = (t, rx, ry) => {
    if (rx === 1 && ry === 1) return t;
    const c = t.clone();
    c.repeat.set(rx, ry);
    c.needsUpdate = true;
    return c;
  };

  /**
   * PBR material factory. An ARM texture drives roughness (G) and metalness (B).
   */
  const mat = (name, opts = {}) => {
    const id = ALIASES[name] || name;
    const set = textures[id];
    const {
      repeat = [1, 1], color = 0xffffff, roughness = 1, metalness = 0,
      normalScale = 1.25, envMapIntensity = 0.9, emissiveFromMap = false,
      emissive = 0x000000, emissiveIntensity = 1, map: mapOverride, ...rest
    } = opts;
    const [rx, ry] = repeat;
    const map = mapOverride || rep(set.diff, rx, ry);
    const params = {
      map, normalMap: rep(set.nor, rx, ry),
      roughnessMap: rep(set.arm, rx, ry), metalnessMap: rep(set.arm, rx, ry),
      color, roughness, metalness, envMapIntensity,
      emissive, emissiveIntensity, ...rest
    };
    if (emissiveFromMap) params.emissiveMap = map;
    const m = new THREE.MeshStandardMaterial(params);
    m.normalScale.set(normalScale, normalScale);
    return m;
  };

  const flat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...opts });

  const cloneTex = (id, kind, rx = 1, ry = 1) => rep(textures[id][kind], rx, ry);

  return { mat, flat, rep, cloneTex, textures };
}

export function addBox(parent, w, h, d, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true, receive = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

export function addCylinder(parent, rt, rb, h, material, x = 0, y = 0, z = 0, seg = 12, rx = 0, ry = 0, rz = 0, cast = true, receive = true, open = false) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

/** Soft round glow sprite. */
export function makeGlowSprite(glowTex, color = 0xffb060, size = 2, opacity = 0.5) {
  const m = new THREE.SpriteMaterial({
    map: glowTex, color, transparent: true, opacity, depthWrite: false,
    blending: THREE.AdditiveBlending, fog: false
  });
  const s = new THREE.Sprite(m);
  s.scale.set(size, size, 1);
  return s;
}

/** Vertical light shaft above an ofuda. */
export function makeBeam(glowTex, color = 0xffd58a, height = 7, width = 0.6) {
  const geo = new THREE.CylinderGeometry(width * 0.25, width, height, 12, 1, true);
  const mat = new THREE.MeshBasicMaterial({
    map: glowTex, color, transparent: true, opacity: 0.33, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false
  });
  const m = new THREE.Mesh(geo, mat);
  m.renderOrder = 5;
  return m;
}

/** A zig-zag paper shide for shimenawa ropes. */
export function makeShideMaterial(color = 0xe7e2d2, emissive = 0x000000, intensity = 0) {
  return new THREE.MeshStandardMaterial({
    color, roughness: 0.9, side: THREE.DoubleSide, emissive, emissiveIntensity: intensity
  });
}

export function makeShideGeometry(scale = 1) {
  const s = scale;
  const shape = new THREE.Shape();
  shape.moveTo(-0.08 * s, 0);
  shape.lineTo(0.08 * s, 0);
  shape.lineTo(0.08 * s, -0.18 * s);
  shape.lineTo(0.19 * s, -0.24 * s);
  shape.lineTo(0.19 * s, -0.42 * s);
  shape.lineTo(0.08 * s, -0.36 * s);
  shape.lineTo(0.08 * s, -0.55 * s);
  shape.lineTo(0.21 * s, -0.62 * s);
  shape.lineTo(0.21 * s, -0.82 * s);
  shape.lineTo(-0.04 * s, -0.74 * s);
  shape.lineTo(-0.04 * s, -0.4 * s);
  shape.lineTo(-0.08 * s, -0.22 * s);
  shape.closePath();
  return new THREE.ShapeGeometry(shape);
}

export function setShadow(obj, cast = true, receive = true) {
  obj.traverse((o) => {
    if (o.isMesh) { o.castShadow = cast; o.receiveShadow = receive; }
  });
  return obj;
}
