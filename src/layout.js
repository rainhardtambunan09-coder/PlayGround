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

export const TOOLS = ['hoe', 'water', 'wheat', 'carrot', 'pumpkin'];
