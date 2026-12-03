// Plant species: which landscapes they grow in (relative weights), size range, LOD distances.

export const FLORA = {
  cocotier:  { name: 'Cocotier',            biomes: { plage: 1.0, savane: 0.03, jungle: 0.05 }, coastal: true, scale: [0.85, 1.25], collide: 0.32, hi: 120, cull: 900 },
  hibiscus:  { name: 'Hibiscus',            biomes: { plage: 0.22, jungle: 0.06, savane: 0.04 }, scale: [0.8, 1.3], collide: 0.6, hi: 70, cull: 170 },
  acacia:    { name: 'Acacia parasol',      biomes: { savane: 1.0 }, scale: [0.8, 1.3], collide: 0.3, hi: 120, cull: 900 },
  baobab:    { name: 'Baobab',              biomes: { savane: 0.06 }, scale: [0.8, 1.1], collide: 1.45, hi: 160, cull: 900 },
  herbes:    { name: 'Herbes dorées',       biomes: { savane: 1.7, falaises: 0.7, foret: 0.1 }, scale: [0.8, 1.4], hi: 90, cull: 90 },
  fromager:  { name: 'Fromager géant',      biomes: { jungle: 0.6 }, scale: [0.9, 1.3], collide: 1.15, hi: 140, cull: 900 },
  bananier:  { name: 'Bananier',            biomes: { jungle: 0.12 }, scale: [0.8, 1.2], collide: 0.3, hi: 80, cull: 330 },
  fougere:   { name: 'Fougère arborescente', biomes: { jungle: 0.1, foret: 0.35 }, scale: [0.8, 1.25], collide: 0.22, hi: 80, cull: 260 },
  heliconia: { name: 'Héliconia',           biomes: { jungle: 0.05 }, scale: [0.8, 1.3], hi: 70, cull: 150 },
  pin:       { name: 'Pin des pentes',      biomes: { foret: 0.9, falaises: 0.15, volcan: 0.05 }, scale: [0.8, 1.3], collide: 0.32, hi: 120, cull: 900 },
  feuillu:   { name: 'Laurier des nuages',  biomes: { foret: 1.0, jungle: 0.7 }, scale: [0.9, 1.4], collide: 0.38, hi: 120, cull: 900 },
  arbremort: { name: 'Arbre mort',          biomes: { volcan: 0.25, savane: 0.02 }, scale: [0.8, 1.3], collide: 0.28, hi: 100, cull: 700 },
  rocher:    { name: 'Rocher',              biomes: { volcan: 0.6, falaises: 0.5, savane: 0.16, foret: 0.1, jungle: 0.04, plage: 0.04 }, scale: [0.6, 2.2], collide: 1.05, hi: 100, cull: 500 },
};

/** Chance that a 7.5 m cell holds a plant, by landscape. */
export const DENSITY = { jungle: 0.9, foret: 0.75, savane: 0.3, plage: 0.16, volcan: 0.1, falaises: 0.22 };
