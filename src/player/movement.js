// Player physics: walking, running, wading, swimming, jumping. Deterministic for tests.
import { VOLCANO, WORLD_LIMIT } from '../config.js';

// A jump rises 1.67 m (jump² / 2·gravity) and lasts 0.67 s: enough to clear a fallen trunk or a low wall.
export const MOVE = { walk: 4.5, run: 9, swim: 3, swimFast: 4.5, gravity: 30, jump: 10, accel: 14 };
export const SWIM_DEPTH = 1.1;   // ground deeper than this → swimming
export const SWIM_OFFSET = 1.2;  // feet below the water surface while swimming
export const LAVA_RADIUS = VOLCANO.craterRadius * 0.6;
export const PLAYER_RADIUS = 0.35;
export const STEP_UP = 0.3;      // what the feet step onto without a jump (m)

// The top of a solid circle that has one (rocks, trunks, low walls): h above its base, which is where
// the model sits (a rock sunk into a slope), or else the ground under the circle.
const topOf = (c, env) => (c.base ?? env.height(c.x, c.z)) + c.h;

/** The highest solid top under (x, z) that feet at height y can stand on, or -Infinity. */
export function obstacleTop(env, x, z, y) {
  let best = -Infinity;
  if (!env.colliders) return best;
  for (const c of env.colliders(x, z)) {
    if (!(c.h > 0) || c.soft) continue;
    const dx = x - c.x, dz = z - c.z;
    if (dx * dx + dz * dz > c.r * c.r) continue;
    const t = topOf(c, env);
    if (t <= y + STEP_UP && t > best) best = t;
  }
  return best;
}
/** Where feet at height y rest at (x, z): the ground, or the top of a rock or trunk they are on. */
export function surfaceAt(env, x, z, y) {
  const g = env.height(x, z), t = obstacleTop(env, x, z, y);
  return t > g ? t : g;
}

function lerpAngle(a, b, t) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export function createPlayerState(x, z, env) {
  const g = env.height(x, z);
  const s = { pos: [x, g, z], vel: [0, 0, 0], yaw: 0, mode: 'walk', speed: 0, wading: 0 };
  if (g < -SWIM_DEPTH) {
    s.mode = 'swim';
    s.pos[1] = env.wave(x, z, env.t || 0) - SWIM_OFFSET;
  }
  return s;
}

/**
 * Advance the player. input: {mx, mz, run, jump} with mz = forward; camYaw 0 looks north (-z).
 * env: {height(x, z), wave(x, z, t), t}. Mutates and returns s.
 */
export function stepPlayer(s, input, camYaw, dt, env) {
  dt = Math.min(Math.max(dt, 0), 0.1);
  const t = env.t || 0;
  const mag = Math.min(1, Math.hypot(input.mx, input.mz));
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
  const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  let dx = rx * input.mx + fx * input.mz, dz = rz * input.mx + fz * input.mz;
  const dl = Math.hypot(dx, dz);
  if (dl > 1e-6) { dx /= dl; dz /= dl; }

  const x = s.pos[0], z = s.pos[2];
  const ground = env.height(x, z);
  let maxSpeed = s.mode === 'swim' ? (input.run ? MOVE.swimFast : MOVE.swim) : (input.run ? MOVE.run : MOVE.walk);
  if (input.speedMul != null) maxSpeed *= input.speedMul; // hunger, thirst or tiredness slow the explorer down
  s.wading = s.mode === 'walk' ? Math.min(1, Math.max(0, -ground / SWIM_DEPTH)) : 0;
  if (s.mode === 'walk' && -ground > 0.25) maxSpeed *= 1 - 0.35 * s.wading;
  if (s.mode === 'walk' && dl > 1e-6) {
    const rise = env.height(x + dx, z + dz) - ground; // metres per metre ahead
    if (rise > 0.6) maxSpeed *= Math.max(0.35, 1 - (rise - 0.6) * 0.9);
  }

  const target = mag * maxSpeed;
  const k = 1 - Math.exp(-MOVE.accel * dt);
  s.vel[0] += (dx * target - s.vel[0]) * k;
  s.vel[2] += (dz * target - s.vel[2]) * k;

  // Gentle forces: the sea current far out, and the lava lake pushing outward.
  let ex = 0, ez = 0;
  const r = Math.hypot(x, z);
  if (r > WORLD_LIMIT) {
    const c = 3 + (r - WORLD_LIMIT) * 0.04;
    ex -= (x / r) * c; ez -= (z / r) * c;
  }
  const vx = x - VOLCANO.x, vz = z - VOLCANO.z, dv = Math.hypot(vx, vz);
  if (dv < LAVA_RADIUS) {
    const push = 9;
    if (dv > 1e-3) { ex += (vx / dv) * push; ez += (vz / dv) * push; } else ex += push;
  }

  let nx = x + (s.vel[0] + ex) * dt, nz = z + (s.vel[2] + ez) * dt;
  // Solid trunks and rocks: push out along the contact normal so the player slides around them.
  if (env.colliders) {
    for (let pass = 0; pass < 2; pass++) {
      for (const c of env.colliders(nx, nz)) {
        if (s.mode === 'swim' && !c.sea) continue;
        const ox = nx - c.x, oz = nz - c.z, min = c.r + PLAYER_RADIUS;
        const d2 = ox * ox + oz * oz;
        if (d2 >= min * min) continue;
        // High enough to pass over it, or to step onto it.
        if (c.h > 0 && s.pos[1] >= topOf(c, env) - STEP_UP) continue;
        const d = Math.sqrt(d2);
        if (d < 1e-4) { nx = c.x + min; continue; }
        nx = c.x + (ox / d) * min; nz = c.z + (oz / d) * min;
        // Remove the velocity component pointing into the obstacle.
        const vn = (s.vel[0] * ox + s.vel[2] * oz) / d;
        if (vn < 0) { s.vel[0] -= (vn * ox) / d; s.vel[2] -= (vn * oz) / d; }
      }
    }
  }
  s.speed = Math.hypot(s.vel[0], s.vel[2]);
  if (s.speed > 0.3) s.yaw = lerpAngle(s.yaw, Math.atan2(s.vel[0], s.vel[2]), 1 - Math.exp(-10 * dt));

  // Under the feet: the ground, or the top of a rock, a trunk or a low wall they are over.
  const terrain = env.height(nx, nz);
  const top = obstacleTop(env, nx, nz, s.pos[1]);
  const ng = top > terrain ? top : terrain;
  const surface = env.wave(nx, nz, t);
  const deep = terrain < -SWIM_DEPTH && top === -Infinity;
  if (s.mode === 'air') {
    const v0 = s.vel[1];
    s.vel[1] -= MOVE.gravity * dt;
    let ny = s.pos[1] + (v0 + s.vel[1]) * 0.5 * dt; // exact under constant gravity
    if (deep && ny <= surface - SWIM_OFFSET) { s.mode = 'swim'; ny = surface - SWIM_OFFSET; s.vel[1] = 0; }
    else if (ny <= terrain) { ny = terrain; s.mode = 'walk'; s.vel[1] = 0; }
    else if (s.vel[1] <= 0 && ny <= top) { ny = top; s.mode = 'walk'; s.vel[1] = 0; } // lands on top
    s.pos[1] = ny;
  } else if (deep) {
    s.mode = 'swim';
    s.vel[1] = 0;
    s.pos[1] += (surface - SWIM_OFFSET - s.pos[1]) * (1 - Math.exp(-10 * dt));
  } else {
    if (s.mode === 'swim') s.mode = 'walk';
    if (input.jump) {
      s.mode = 'air';
      s.vel[1] = MOVE.jump;
      s.pos[1] = Math.max(s.pos[1], ng);
    } else if (s.pos[1] - ng > (s.onTop ? 0.25 : 0.9)) {
      s.mode = 'air'; // walked off a ledge or a rock: fall (never hurts)
      s.vel[1] = 0;
    } else {
      s.pos[1] = ng;
    }
  }
  s.onTop = s.mode === 'walk' && top > terrain && s.pos[1] === top;
  s.pos[0] = nx;
  s.pos[2] = nz;
  return s;
}
