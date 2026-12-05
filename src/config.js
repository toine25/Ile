// All world constants. Metres; x = east, -z = north, y = up; sea level y = 0.

export const SEED = 1337;
export const ISLAND_RADIUS = 600;
export const WORLD_LIMIT = 850;
export const TERRAIN_SIZE = 2048; // heightfield covers [-1024, 1024]
export const VOLCANO = { x: 230, z: -210, height: 180, craterRadius: 45, lavaLevel: 150 };
export const DAY_LENGTH = 960; // seconds for a full day

// Terrain shaping anchors (also used by landmarks).
export const CRIQUE = { angle: -2.75 }; // hidden cove on the west-north-west coast (radians, atan2(z, x))
export const CASCADE = { x: 128, z: -88, poolX: 116, poolZ: -70 };
export const SOURCES = { x: 300, z: -300 };

// The eight places to discover: position and the radius kept clear of vegetation.
export const LANDMARK_POS = {
  cascade: { x: 122, z: -80, clear: 22 },
  crique: { x: -490, z: -203, clear: 26 },
  cratere: { x: 230, z: -165, clear: 30 },
  ruines: { x: 300, z: 60, clear: 20 },
  baobabgeant: { x: -214, z: 90, clear: 16 },
  epave: { x: -248, z: 341, clear: 18 },
  pointe: { x: -124, z: -532, clear: 18 },
  sources: { x: 300, z: -300, clear: 18 },
};

// Water carved into the slopes: terrain.js digs each basin and its rim, landmarks.js fills it.
// The hot springs step down the volcano flank along the contour, 1 m lower each.
export const POOLS = [
  { id: 'cascade', x: 116, z: -70, r: 9, level: 49.5, depth: 1.3 },
  { id: 'source1', x: 300, z: -300, r: 4, level: 107.2, depth: 0.9 },
  { id: 'source2', x: 311.3, z: -292.6, r: 4, level: 106.2, depth: 0.9 },
  { id: 'source3', x: 324.7, z: -290.7, r: 4, level: 105.2, depth: 0.9 },
];
// Level ground for built places.
export const TERRACES = [{ id: 'ruines', x: 300, z: 60, r: 13, level: 18.5 }];

export const QUALITY = {
  bas:   { pixelRatio: 1,   grassRadius: 24, grassCount: 12000, densityMul: 0.5, oceanRes: 128, lodMul: 0.6, shadow: null, leafFx: 0, lodFade: false },
  moyen: { pixelRatio: 1.5, grassRadius: 36, grassCount: 30000, densityMul: 0.8, oceanRes: 192, lodMul: 1, shadow: { size: 1024, radius: 40 }, leafFx: 1 },
  haut:  { pixelRatio: 2,   grassRadius: 50, grassCount: 60000, densityMul: 1,   oceanRes: 256, lodMul: 1.4, shadow: { size: 2048, radius: 60 }, leafFx: 1 },
};
export const QUALITY_ORDER = ['bas', 'moyen', 'haut'];
