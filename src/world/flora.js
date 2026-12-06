// Plant species: which landscapes they grow in (relative weights), size range, LOD distances.
//   collide: trunk radius (m, times the plant's scale) the explorer walks around; log: half-length of
//   a fallen trunk lying along its local x axis (it collides along its whole length);
//   top: height (m, times the scale) of the model above its base (plantBase), measured on the model:
//        a jump clears it and one can stand on it (none: too tall, a tree);
//   soft: a jump clears it but one cannot stand on it (bushes);
//   hi: distance of the detailed model; cull: last distance drawn (far model);
//   thin: distance from which the far model thins out (fewer, slightly larger plants);
//   wet: grows mostly near water; coastal: mostly by the sea.

export const FLORA = {
  cocotier:  { name: 'Cocotier',            biomes: { plage: 1.0, savane: 0.03, jungle: 0.04 }, coastal: true, scale: [0.85, 1.25], collide: 0.32, hi: 120, cull: 900, thin: 260 },
  hibiscus:  { name: 'Hibiscus',            biomes: { plage: 0.22, jungle: 0.04, savane: 0.04 }, scale: [0.8, 1.3], collide: 0.6, top: 0.8, soft: true, hi: 70, cull: 170 },
  acacia:    { name: 'Acacia parasol',      biomes: { savane: 1.0 }, scale: [0.8, 1.3], collide: 0.3, hi: 120, cull: 900, thin: 260 },
  baobab:    { name: 'Baobab',              biomes: { savane: 0.06 }, scale: [0.8, 1.1], collide: 1.45, hi: 160, cull: 900, thin: 400 },
  herbes:    { name: 'Herbes dorées',       biomes: { savane: 1.7, falaises: 0.7, foret: 0.06 }, scale: [0.8, 1.4], hi: 90, cull: 90 },
  fromager:  { name: 'Fromager géant',      biomes: { jungle: 0.42 }, scale: [0.9, 1.3], collide: 1.15, hi: 72, cull: 900, thin: 160 },
  bananier:  { name: 'Bananier',            biomes: { jungle: 0.12 }, scale: [0.8, 1.2], collide: 0.3, hi: 48, cull: 220 },
  fougere:   { name: 'Fougère arborescente', biomes: { jungle: 0.14, foret: 0.35 }, scale: [0.8, 1.25], collide: 0.22, hi: 48, cull: 200 },
  heliconia: { name: 'Héliconia',           biomes: { jungle: 0.03 }, scale: [0.8, 1.3], hi: 60, cull: 60 },
  pin:       { name: 'Pin des pentes',      biomes: { foret: 0.9, falaises: 0.15, volcan: 0.05 }, scale: [0.8, 1.3], collide: 0.32, hi: 110, cull: 900, thin: 230 },
  feuillu:   { name: 'Laurier des nuages',  biomes: { foret: 1.0, jungle: 0.6 }, scale: [0.9, 1.4], collide: 0.38, hi: 75, cull: 900, thin: 170 },
  arbremort: { name: 'Arbre mort',          biomes: { volcan: 0.25, savane: 0.02 }, scale: [0.8, 1.3], collide: 0.28, hi: 100, cull: 700 },
  rocher:    { name: 'Rocher',              biomes: { volcan: 0.6, falaises: 0.5, savane: 0.16, foret: 0.1, jungle: 0.04, plage: 0.04 }, scale: [0.6, 2.2], collide: 1.05, top: 0.85, hi: 70, cull: 500 },
  // The wild jungle: more trees, a labyrinth of trunks, bushes, roots and carnivorous plants.
  palmier:   { name: 'Palmier aréquier',    biomes: { jungle: 0.5, plage: 0.03 }, scale: [0.8, 1.25], collide: 0.24, hi: 62, cull: 900, thin: 150 },
  figuier:   { name: 'Figuier étrangleur',  biomes: { jungle: 0.3, foret: 0.06 }, scale: [0.85, 1.2], collide: 1.25, hi: 72, cull: 900, thin: 160 },
  bambou:    { name: 'Bambou géant',        biomes: { jungle: 0.12, foret: 0.1 }, wet: true, scale: [0.85, 1.2], collide: 1.0, hi: 55, cull: 600, thin: 140 },
  buisson:   { name: 'Buisson sauvage',     biomes: { jungle: 0.2, foret: 0.22, savane: 0.03 }, scale: [0.8, 1.4], collide: 0.75, top: 0.9, soft: true, hi: 45, cull: 200 },
  alocasia:  { name: 'Oreille d’éléphant',  biomes: { jungle: 0.05, foret: 0.02 }, wet: true, scale: [0.8, 1.35], hi: 55, cull: 55 },
  tronc:     { name: 'Tronc moussu',        biomes: { jungle: 0.05, foret: 0.08 }, scale: [0.85, 1.2], collide: 0.5, log: 3.0, top: 0.93, hi: 65, cull: 200 },
  champignons: { name: 'Champignons lumineux', biomes: { jungle: 0.02, foret: 0.03 }, scale: [0.8, 1.5], hi: 45, cull: 45 },
  nepenthes: { name: 'Népenthès',           biomes: { jungle: 0.03 }, scale: [0.9, 1.4], hi: 50, cull: 50 },
  dionee:    { name: 'Dionée géante',       biomes: { jungle: 0.02, foret: 0.01 }, scale: [1.0, 1.6], hi: 50, cull: 50 },
  sarracenie: { name: 'Sarracénie',         biomes: { jungle: 0.015, foret: 0.03, savane: 0.01 }, wet: true, scale: [0.9, 1.4], hi: 50, cull: 50 },
};

/**
 * Chance that a 7.5 m cell (56 m²) holds a plant, by landscape. The wild jungle and the forests grow
 * three times denser than they used to (MULT), the open landscapes a little.
 */
export const DENSITY = { jungle: 0.9, foret: 0.75, savane: 0.3, plage: 0.16, volcan: 0.1, falaises: 0.22 };
export const MULT = { jungle: 4.7, foret: 4.4, savane: 2.2, plage: 1.8, volcan: 1.7, falaises: 2.1 };

/** The layer under the trees: tries per 3.6 m cell, chance of each, and the plants (weights). */
export const UNDERSTORY = {
  jungle: { tries: 2, p: 0.4, types: { fougere: 1.5, heliconia: 1, alocasia: 1.3, buisson: 0.8, bananier: 0.45, nepenthes: 0.55, dionee: 0.35, champignons: 0.45, sarracenie: 0.2, hibiscus: 0.25 } },
  foret: { tries: 2, p: 0.32, types: { fougere: 1.4, buisson: 0.7, rocher: 0.25, champignons: 0.5, alocasia: 0.25, sarracenie: 0.25, dionee: 0.08 } },
};

/** Plants that stand tall enough to wall the jungle's paths (no tree may grow on a path). */
export const TALL = new Set(['cocotier', 'acacia', 'baobab', 'fromager', 'bananier', 'fougere', 'pin', 'feuillu', 'arbremort', 'palmier', 'figuier', 'bambou', 'buisson', 'tronc', 'hibiscus', 'rocher']);
