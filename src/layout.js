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
  POND: { x: 13.5, z: -1.2, r: 4.35, depth: 2.65 },
  HOUSE: { x: 5.5, z: -9.3, frontZ: -7.2 },
  // The cottage interior is a separate, fully built room far from the farm
  // set. Entering fades through the blue door and moves the player here.
  INTERIOR: {
    x: 0, z: 72, floorY: 0.17,
    minX: -4.45, maxX: 4.45, minZ: 68.55, maxZ: 75.28,
    entry: { x: 0, z: 73.7, yaw: 0 },
    exit: { x: 5.5, z: -4.95, yaw: Math.PI },
    colliders: [
      { minX: -3.95, maxX: -1.62, minZ: 68.5, maxZ: 71.02 },   // bed + nightstand
      { minX: 3.38, maxX: 4.6, minZ: 68.5, maxZ: 72.32 },       // kitchen counter
      { minX: -4.6, maxX: -3.98, minZ: 71.32, maxZ: 73.65 },    // fireplace + hearth
      { minX: -3.55, maxX: -2.05, minZ: 72.32, maxZ: 73.5 },    // armchair
      { minX: 0.0, maxX: 1.82, minZ: 70.38, maxZ: 72.95 },      // dining table + chairs
      { minX: 3.9, maxX: 4.6, minZ: 72.82, maxZ: 74.28 },       // bookshelf
      { minX: -4.5, maxX: -3.58, minZ: 74.15, maxZ: 75.1 },     // radio table
    ],
    spots: [
      { id: 'bed', name: 'Patchwork Bed', x: -2.0, z: 70.95, radius: 1.02, pos: [-3.0, 1.02, 69.85] },
      { id: 'fire', name: 'Stone Hearth', x: -2.4, z: 72.25, radius: 0.95, pos: [-4.0, 1.28, 72.5] },
      { id: 'radio', name: 'Little Radio', x: -3.2, z: 74.32, radius: 0.95, pos: [-3.92, 1.3, 74.52] },
      { id: 'door', name: 'Cottage Door', x: 0.0, z: 75.08, radius: 1.02, pos: [0, 1.62, 75.46] },
      { id: 'kettle', name: 'Kitchen Kettle', x: 2.92, z: 70.35, radius: 1.06, pos: [3.9, 1.62, 69.5] },
      { id: 'shelf', name: 'Farm Bookshelf', x: 3.38, z: 73.52, radius: 1.06, pos: [4.0, 1.7, 73.55] },
    ],
  },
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

// Pond fish, listed in the order they appear in the catch book. `weight`
// is the base share of the bite roll (the five weights sum to 100), so the
// base odds are 46% / 27% / 15% / 9% / 3%. The Carved Lucky Lure doubles the
// weight of Rare and Legendary fish.
export const FISH = [
  {
    id: 'bluegill', name: 'Bluegill', rarity: 'Common', weight: 46, sell: 16, xp: 4, size: 'Palm-sized',
    color: '#6fa7b8', desc: 'A sunny little panfish that nibbles all afternoon.',
  },
  {
    id: 'carp', name: 'Pond Carp', rarity: 'Common', weight: 27, sell: 26, xp: 6, size: 'Hearty',
    color: '#b98a56', desc: 'A golden-brown pond regular with a stubborn pull.',
  },
  {
    id: 'perch', name: 'Sunny Perch', rarity: 'Uncommon', weight: 15, sell: 44, xp: 9, size: 'Bright',
    color: '#e3ad4f', desc: 'Striped in gold and quick as a wink.',
  },
  {
    id: 'koi', name: 'Moon Koi', rarity: 'Rare', weight: 9, sell: 82, xp: 14, size: 'Graceful',
    color: '#f2d7c4', desc: 'A luminous koi said to bring luck to the garden.',
  },
  {
    id: 'whiskers', name: 'Old Whiskers', rarity: 'Legendary', weight: 3, sell: 190, xp: 30, size: 'Whiskered',
    color: '#7b6a5b', desc: 'The pond’s legendary old catfish. Few ever see him.',
  },
];

export const TOOLS = ['hoe', 'water', 'wheat', 'carrot', 'pumpkin', 'fishing', 'lantern', 'hand'];

// Weather presets. `rain`, `cloud`, `cover`, `mist`, `storm` and `wind` are
// blended by the world renderer; the labels and icons drive the HUD, toasts
// and ambience layers so every system tells the same weather story.
export const WEATHERS = {
  sunny: {
    label: 'Sunny', icon: 'sun', arrive: 'Clear skies open over ReFarm', tone: 'gold',
    desc: 'Clear skies and warm, bright light.',
    rain: 0, wind: 0.8, cloud: 0.34, cover: 0, mist: 0, storm: 0,
  },
  partly: {
    label: 'Partly Cloudy', icon: 'cloud-sun', arrive: 'Soft clouds drift across the sky', tone: 'cool',
    desc: 'Fluffy clouds ride a light breeze.',
    rain: 0, wind: 1.15, cloud: 0.86, cover: 0.22, mist: 0, storm: 0,
  },
  cloudy: {
    label: 'Overcast', icon: 'cloud', arrive: 'A soft grey quilt covers the sky', tone: 'cool',
    desc: 'A mild grey day with soft, even shadows.',
    rain: 0, wind: 1.0, cloud: 1.0, cover: 0.58, mist: 0.06, storm: 0,
  },
  mist: {
    label: 'Misty', icon: 'mist', arrive: 'A cool mist settles over the farm', tone: 'cool',
    desc: 'Cool fog curls around the fences and Willow Pond.',
    rain: 0, wind: 0.42, cloud: 0.66, cover: 0.4, mist: 1.0, storm: 0,
  },
  rain: {
    label: 'Gentle Rain', icon: 'rain', arrive: 'Gentle rain begins to fall', tone: 'cool',
    desc: 'Soft showers feed the fields and dimple the pond.',
    rain: 0.62, wind: 1.25, cloud: 1.0, cover: 0.8, mist: 0.16, storm: 0,
  },
  storm: {
    label: 'Thunderstorm', icon: 'storm', arrive: 'Thunder rolls in with the storm', tone: 'cool',
    desc: 'Heavy rain, gusty wind and flashes of lightning.',
    rain: 1.0, wind: 2.1, cloud: 1.0, cover: 0.93, mist: 0.2, storm: 1,
  },
};
