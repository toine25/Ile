// The eight places to discover. LANDMARKS lists them (id, name, position, discovery radius r);
// createLandmarks(hf) builds them on the carved terrain and returns {group, colliders, floor, update}.
import * as THREE from 'three';
import { LANDMARK_POS, POOLS, TERRACES, CASCADE, VOLCANO } from '../config.js';
import { sampleHeight } from './terrain.js';
import { U, createToonMaterial } from './shading.js';
import { lavaRadius, LAVA_FLOWS, FUMAROLES } from './volcanoShape.js';
import { createPoolWater, createFall, createLava, createRainbow, createPuffs } from './waterfx.js';
import {
  Kit, buildCascade, buildCrique, buildCratere, buildRuines, ruinFloor, buildBaobab, buildEpave, buildPointe, buildSources,
} from './places.js';

const DEF = [
  ['cascade', 'La Cascade', 40],
  ['crique', 'La Crique cachée', 45],
  ['cratere', 'Le Bord du cratère', 35],
  ['ruines', 'Les Ruines de la jungle', 35],
  ['baobabgeant', 'Le Baobab géant', 30],
  ['epave', 'L’Épave', 35],
  ['pointe', 'La Pointe aux oiseaux', 40],
  ['sources', 'Les Sources chaudes', 35],
];
export const LANDMARKS = DEF.map(([id, name, r]) => ({ id, name, r, x: LANDMARK_POS[id].x, z: LANDMARK_POS[id].z }));

export { lavaRadius };

// The hidden cove's glowing water: a disc offshore of the cove beach.
const CL = Math.hypot(LANDMARK_POS.crique.x, LANDMARK_POS.crique.z);
export const COVE = { x: LANDMARK_POS.crique.x * (1 + 34 / CL), z: LANDMARK_POS.crique.z * (1 + 34 / CL), r: 52 };

export const RUIN_YAW = 0.5;
const BAOBAB_TRUNK = 3.4;

export function createLandmarks(hf) {
  const H = (x, z) => sampleHeight(hf, x, z);
  const group = new THREE.Group();
  group.name = 'landmarks';
  const mats = { solid: createToonMaterial(), thin: createToonMaterial({ doubleSide: true }) };
  const colliders = [], puffs = [];
  const place = (id, seed, fn) => {
    const kit = new Kit(seed);
    const out = fn(kit);
    const g = kit.build(mats);
    g.name = id;
    group.add(g);
    colliders.push(...kit.colliders);
    puffs.push(...kit.puffs);
    return { g, out };
  };
  const P = LANDMARK_POS;
  const pool = (id) => POOLS.find((p) => p.id === id);

  // La Cascade: stream, fall, pool, mist and a rainbow by day.
  const casc = pool('cascade');
  const { g: cg, out: fall } = place('cascade', 11, (k) => buildCascade(k, H, casc, CASCADE));
  cg.add(createFall(fall.path));
  cg.add(createPoolWater(casc, [0.36, 0.72, 0.62], [0.05, 0.32, 0.38], fall.impact));
  const bow = createRainbow(fall.impact.x, casc.level - 0.8, fall.impact.z, Math.atan2(-fall.dir[0], -fall.dir[1]));
  cg.add(bow);

  // La Crique cachée: rocks, driftwood; the plankton glow lives in the ocean shader.
  place('crique', 12, (k) => buildCrique(k, H, P.crique));
  U.uCove.value.set(COVE.x, COVE.z, COVE.r, 1);

  // Le Bord du cratère: cairn, lava lake, smoke.
  const lr = lavaRadius();
  const { g: vg, out: crags } = place('cratere', 13, (k) => buildCratere(k, H, P.cratere, VOLCANO, VOLCANO.lavaLevel, lr, { flows: LAVA_FLOWS, fumaroles: FUMAROLES }));
  vg.add(createLava(VOLCANO.x, VOLCANO.lavaLevel, VOLCANO.z, lr + 3));
  U.uLava.value.set(VOLCANO.x, VOLCANO.lavaLevel, VOLCANO.z, lr);

  const terrace = TERRACES.find((t) => t.id === 'ruines');
  place('ruines', 14, (k) => buildRuines(k, H, terrace, RUIN_YAW));
  place('baobabgeant', 15, (k) => buildBaobab(k, H, P.baobabgeant, BAOBAB_TRUNK));
  place('epave', 16, (k) => buildEpave(k, H, P.epave));
  place('pointe', 17, (k) => buildPointe(k, H, P.pointe));

  const springs = POOLS.filter((p) => p.id.startsWith('source'));
  const { g: sg } = place('sources', 18, (k) => buildSources(k, H, springs));
  for (const s of springs) sg.add(createPoolWater(s, [0.62, 0.9, 0.86], [0.18, 0.62, 0.72]));

  const puffMesh = createPuffs(puffs);
  group.add(puffMesh);

  // Fresh water one can drink from: the pool under the falls, the stream above it, the springs.
  const water = [
    { x: casc.x, z: casc.z, r: casc.r + 1.4, name: 'le bassin' },
    ...fall.path.filter((p) => !p.fall).filter((_, i) => i % 2 === 0).map((p) => ({ x: p.x, z: p.z, r: p.w / 2 + 1.3, name: 'le ruisseau' })),
    ...springs.map((p) => ({ x: p.x, z: p.z, r: p.r + 1.4, name: 'la source' })),
  ];
  return {
    group,
    colliders,
    crags,
    water,
    /** Walkable surfaces raised above the terrain (the ruins platform), or -Infinity. */
    floor: (x, z) => ruinFloor(terrace, RUIN_YAW, x, z),
    /** How visible the waterfall's rainbow is right now (0–1). */
    get rainbow() { return bow.userData.uniforms.uVis.value; },
    update(t, tod) {
      // The rainbow shows in the morning and afternoon light, never at noon or night.
      const day = Math.min(1, Math.max(0, 1 - U.uNight.value * 3));
      const lowSun = 1 - Math.min(1, Math.max(0, (U.uSunDir.value.y - 0.55) / 0.3));
      bow.userData.uniforms.uVis.value = day * (0.35 + 0.65 * lowSun);
    },
  };
}
