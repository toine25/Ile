// Hunting with the bow and the spear, aimed for the player: look somewhere, the nearest game in
// view and in range is chosen, one tap shoots. Pure helpers (tested): which animal, which weapon,
// how likely the hit, and the flight that leads a moving target.

/** range (m), speed of the shot (m/s), what it uses up. */
export const WEAPONS = {
  arc: { range: 34, speed: 40, ammo: 'fleche', label: 'Tirer à l’arc', icon: '🏹' },
  lance: { range: 15, speed: 22, label: 'Lancer la lance', icon: '🔱' },
};
/** What each game animal gives, how big it is to hit (r, m) and where its body is (hy above its feet). */
export const GAME = {
  gazelle: { name: 'la gazelle', r: 0.55, meat: { viande: 3 }, skin: true },
  crabe: { name: 'le crabe', r: 0.32, meat: { crabe: 1 } },
  poissons: { name: 'un poisson', r: 1.4, meat: { poisson: 1 }, water: true },
};
export const GRAVITY = 9.8;
/** Half-angle of the cone (radians) in which the aim looks for game. */
export const CONE = 0.42;

/** The weapon for an animal d metres away, from those at hand ({arc, lance}); null when none fits. */
export function chooseWeapon(id, d, has) {
  if (GAME[id] && GAME[id].water) return has.lance && d <= WEAPONS.lance.range ? 'lance' : null;
  if (has.lance && d <= 7) return 'lance';
  if (has.arc && d <= WEAPONS.arc.range) return 'arc';
  if (has.lance && d <= WEAPONS.lance.range) return 'lance';
  return null;
}

/** Odds of a hit: high up close, lower far away and on a running animal. */
export function hitChance(weapon, d, speed = 0) {
  const R = WEAPONS[weapon].range;
  const p = 0.96 - 0.5 * Math.pow(Math.min(1, d / R), 1.5) - Math.min(0.32, speed * 0.03);
  return Math.max(0.25, Math.min(0.96, p));
}

/**
 * The animal to aim at. c: {x, y, z (eyes), fx, fz (where the view looks, unit), prey: [{id, x, y, z,
 * vx, vz}], has: {arc, lance}, clear(prey) → line of sight}. Returns {prey, weapon, d, chance} or null.
 */
export function pickTarget(c) {
  let best = null, bs = Infinity;
  for (const p of c.prey) {
    const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz);
    if (d < 1.2) continue;
    const ang = Math.acos(Math.max(-1, Math.min(1, (dx * c.fx + dz * c.fz) / d)));
    if (ang > CONE) continue;
    const weapon = chooseWeapon(p.id, d, c.has);
    if (!weapon) continue;
    const score = ang * 30 + d;
    if (score >= bs || (c.clear && !c.clear(p))) continue;
    bs = score;
    best = { prey: p, weapon, d, chance: hitChance(weapon, d, Math.hypot(p.vx || 0, p.vz || 0)) };
  }
  return best;
}

/**
 * A shot from `from` at a target at `to` moving with velocity v ([vx, vz]): where to aim to meet
 * it (lead), the flight time T and the launch velocity under gravity.
 */
export function solveShot(from, to, v, speed, g = GRAVITY) {
  let ax = to[0], az = to[2], T = 0;
  for (let k = 0; k < 3; k++) {
    T = Math.max(0.05, Math.hypot(ax - from[0], to[1] - from[1], az - from[2]) / speed);
    ax = to[0] + v[0] * T; az = to[2] + v[1] * T;
  }
  return {
    T, aim: [ax, to[1], az],
    vel: [(ax - from[0]) / T, (to[1] - from[1]) / T + 0.5 * g * T, (az - from[2]) / T],
  };
}
