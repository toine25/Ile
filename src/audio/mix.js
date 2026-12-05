// What the island sounds like where the explorer stands: pure functions from the surroundings to
// the level of each ambient layer, and the surface under a foot.

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/**
 * env: {shoreDist (m to the nearest sea), altitude (m), biome, night 0..1, tod 0..1, volcanoDist,
 *       craterDist, cascadeDist, springsDist, swimming, wading, gust (the wind where they stand, 0…~1)}
 * Returns levels 0..1 for each layer and event rates per second for the creatures.
 */
export function ambienceLevels(env) {
  const b = env.biome;
  const day = 1 - env.night;
  const forest = b === 'jungle' ? 1 : b === 'foret' ? 0.85 : b === 'savane' ? 0.3 : b === 'plage' ? 0.25 : 0.1;
  const open = b === 'savane' || b === 'falaises' || b === 'volcan' || b === 'plage' ? 1 : 0.4;
  // Dawn chorus around 0.25 of the day, a second peak at dusk.
  const chorus = 1 + 1.2 * Math.exp(-(((env.tod - 0.26) / 0.04) ** 2)) + 0.5 * Math.exp(-(((env.tod - 0.74) / 0.04) ** 2));
  // Gusts make the wind and the leaves swell (no gust given: an average breeze).
  const gust = env.gust == null ? 0.6 : env.gust;
  const surf = env.swimming ? 0.55 : smooth(110, 6, env.shoreDist) * (b === 'falaises' ? 1.15 : 1);
  return {
    surf: clamp01(surf),
    wind: clamp01((0.18 + 0.5 * open * smooth(5, 120, env.altitude) + 0.35 * smooth(100, 180, env.altitude)) * (0.7 + 0.5 * gust)),
    leaves: clamp01(forest * (1 - smooth(110, 150, env.altitude)) * (env.swimming ? 0 : 1) * (0.4 + gust)),
    volcano: clamp01(smooth(520, 90, env.volcanoDist)),
    lava: clamp01(smooth(130, 40, env.craterDist)),
    waterfall: clamp01(smooth(160, 12, env.cascadeDist)),
    springs: clamp01(smooth(45, 6, env.springsDist)),
    swim: env.swimming ? 1 : clamp01(env.wading * 0.6),
    // Creatures: calls per second.
    birds: day * chorus * (b === 'jungle' ? 0.55 : b === 'foret' ? 0.42 : b === 'savane' ? 0.2 : b === 'plage' ? 0.12 : b === 'falaises' ? 0.1 : b === 'volcan' ? 0.03 : 0.05) * (env.swimming ? 0.4 : 1),
    gulls: day * (smooth(140, 20, env.shoreDist) * 0.08 + (b === 'falaises' ? 0.12 : 0)),
    parrots: day * (b === 'jungle' ? 0.05 : 0),
    cicadas: day * smooth(0.32, 0.45, env.tod) * smooth(0.72, 0.6, env.tod) * (b === 'savane' ? 0.06 : b === 'jungle' ? 0.035 : 0),
    crickets: clamp01(smooth(0.35, 0.8, env.night) * (b === 'volcan' ? 0.15 : b === 'plage' ? 0.55 : 1) * (env.swimming ? 0.35 : 1)),
    frogs: env.night > 0.5 ? (b === 'jungle' ? 0.35 : b === 'foret' ? 0.15 : 0) + smooth(80, 15, env.cascadeDist) * 0.4 : 0,
    owls: env.night > 0.6 && (b === 'foret' || b === 'jungle') ? 0.025 : 0,
  };
}

/** The surface a foot lands on: 'sand' | 'grass' | 'leaves' | 'rock' | 'wood' | 'stone' | 'water'. */
export function surfaceAt({ biome, wading, onFloor }) {
  if (wading > 0.12) return 'water';
  if (onFloor) return onFloor;
  if (biome === 'plage' || biome === 'lagon') return 'sand';
  if (biome === 'jungle' || biome === 'foret') return 'leaves';
  if (biome === 'volcan' || biome === 'falaises') return 'rock';
  return 'grass';
}

/** Stereo position (-1 left … 1 right) of a point for a camera looking along yaw (forward −sin, −cos). */
export function panFor(camYaw, dx, dz) {
  const d = Math.hypot(dx, dz);
  if (d < 1e-6) return 0;
  return Math.max(-1, Math.min(1, (dx * Math.cos(camYaw) - dz * Math.sin(camYaw)) / d));
}
