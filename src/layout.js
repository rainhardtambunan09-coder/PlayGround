// Shared world layout so rendering, collisions, audio surfaces and
// gameplay interactions all agree on where things live.
export const LAYOUT = {
  START: { x: 0.8, z: 10.4, yaw: 0 },
  BOUNDARY_RADIUS: 32.5,
  FIELD: {
    xs: [-9.3, -6.2, -3.1],
    zs: [1.2, 4.25, 7.3],
    bedSize: 2.3,
    frameSize: 2.62,
  },
  POND: { x: 13.5, z: -1.2, r: 4.35 },
  HOUSE: { x: 5.5, z: -9.3, frontZ: -7.2 },
  STAND: { x: 5.4, z: 1.7, frontZ: 2.55 },
  WELL: { x: 1.2, z: -2.8 },
  BARN: { x: -10.6, z: -11.2 },
  WINDMILL: { x: 15.5, z: -18.5 },
  GARDEN: { minX: 1.2, maxX: 4.0, minZ: -6.65, maxZ: -4.25 },
  PATHS: [
    { name: 'lane', width: 2.3, surface: 'gravel', pts: [[0.95, 16.2], [0.8, 11.4], [1.25, 7.7], [2.3, 4.7], [3.6, 2.4], [4.75, 1.45]] },
    { name: 'cottage', width: 1.9, surface: 'dirt', pts: [[3.55, 2.45], [4.45, 0.1], [5.25, -2.6], [5.55, -4.75]] },
    { name: 'field', width: 1.55, surface: 'dirt', pts: [[2.0, 5.0], [0.4, 5.05], [-1.3, 4.9], [-2.2, 4.3]] },
    { name: 'pond', width: 1.5, surface: 'gravel', pts: [[4.75, 1.45], [6.2, 0.85], [8.0, 0.25], [8.95, -0.45]] },
  ],
  STATIONS: [
    { id: 'home', name: 'Rosewood Cottage', x: 5.5, z: -4.55, radius: 2.35 },
    { id: 'stand', name: 'Farm Stand', x: 5.4, z: 2.95, radius: 2.55 },
    { id: 'well', name: 'Old Stone Well', x: 1.2, z: -2.8, radius: 2.2 },
    { id: 'pond', name: 'Willow Pond', x: 13.5, z: -1.2, radius: 6.6 },
  ],
};

export const CROPS = {
  wheat: { name: 'Wheat', seedCost: 4, sell: 12, growTime: 26, seedPack: 3, color: '#e9b554', xp: 8 },
  carrot: { name: 'Carrot', seedCost: 6, sell: 20, growTime: 34, seedPack: 3, color: '#ef8c3c', xp: 12 },
  pumpkin: { name: 'Pumpkin', seedCost: 11, sell: 44, growTime: 48, seedPack: 2, color: '#ea8738', xp: 20 },
};

// Animal goods that go in the harvest crate alongside crops.
export const GOODS = {
  egg: { name: 'Fresh Egg', sell: 10, icon: 'egg', tone: 'egg' },
  wool: { name: 'Fluffy Wool', sell: 28, icon: 'wool', tone: 'wool' },
  feather: { name: 'Soft Feather', sell: 7, icon: 'feather', tone: 'feather' },
};

// Farm friends. Zones are gentle wandering areas (world units) that keep
// each animal near its home and away from buildings.
export const ANIMALS = [
  { id: 'clucky', type: 'chicken', kind: 'Hen', name: 'Clucky', product: 'egg', color: 0xf4e7cf, accent: 0xd9834a, zone: { x: 9.3, z: 6.9, r: 1.85 } },
  { id: 'nugget', type: 'chicken', kind: 'Hen', name: 'Nugget', product: 'egg', color: 0xe7b55b, accent: 0xb96b3f, zone: { x: 9.2, z: 6.8, r: 1.9 } },
  { id: 'pip', type: 'chicken', kind: 'Hen', name: 'Pip', product: 'egg', color: 0xcd7b50, accent: 0x9a4f34, zone: { x: 9.4, z: 7.0, r: 1.8 } },
  { id: 'clover', type: 'sheep', kind: 'Ewe', name: 'Clover', product: 'wool', color: 0xf3ead8, accent: 0x4b4038, zone: { x: -6.1, z: 11.7, r: 2.0 } },
  { id: 'biscuit', type: 'sheep', kind: 'Ram', name: 'Biscuit', product: 'wool', color: 0xefe3cd, accent: 0x51433a, zone: { x: -4.3, z: 13.2, r: 1.75 } },
  { id: 'puddles', type: 'duck', kind: 'Duck', name: 'Puddles', product: 'feather', color: 0xf7f1e2, accent: 0xe5813a, zone: { x: 11.0, z: -0.8, r: 0.85 } },
  { id: 'daisy', type: 'duck', kind: 'Duck', name: 'Daisy', product: 'feather', color: 0xf2e6c8, accent: 0xdd7534, zone: { x: 11.3, z: -1.7, r: 0.8 } },
];

export const TOOLS = ['hoe', 'water', 'wheat', 'carrot', 'pumpkin'];
