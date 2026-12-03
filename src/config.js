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
export const SOURCES = { x: 165, z: -150 };

export const QUALITY = {
  bas:   { pixelRatio: 1,   grassRadius: 22, grassCount: 6000,  densityMul: 0.5, oceanRes: 128 },
  moyen: { pixelRatio: 1.5, grassRadius: 35, grassCount: 14000, densityMul: 0.8, oceanRes: 192 },
  haut:  { pixelRatio: 2,   grassRadius: 50, grassCount: 26000, densityMul: 1,   oceanRes: 256 },
};
export const QUALITY_ORDER = ['bas', 'moyen', 'haut'];
