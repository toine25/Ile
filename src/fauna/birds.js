// Birds: gulls soaring along the coast, boobies diving at the Point, macaws crossing the jungle,
// flamingos wading in the shallows (they fly off if you rush them).
import * as THREE from 'three';
import { regionAt } from '../world/terrain.js';
import { LANDMARK_POS } from '../config.js';
import { Parts, G, merge, pose, joint, findSpots, around, angDiff, smooth, lerp, clamp, TAU } from './common.js';

const WHITE = 0xf4f4f0, GREY = 0xaeb8c2, INK = 0x262a30, YEL = 0xf2b636;

function gullGeo() {
  return {
    body: merge([
      G.sph(0.16, WHITE, 0, 0, 0, 0.85, 0.8, 2.3), G.sph(0.105, WHITE, 0, 0.07, 0.36),
      G.cone(0.026, 0.13, YEL, 0, 0.05, 0.5), G.sph(0.018, INK, 0.055, 0.1, 0.42), G.sph(0.018, INK, -0.055, 0.1, 0.42),
      G.box(0.17, 0.03, 0.2, GREY, 0, 0.02, -0.43),
    ]),
    wing: G.wing([[0.46, 0.26, GREY], [0.3, 0.2, GREY], [0.2, 0.15, INK]]),
  };
}
function fouGeo() {
  const BROWN = 0x6e5646;
  return {
    body: merge([
      G.sph(0.16, WHITE, 0, -0.02, 0, 0.85, 0.75, 2.2), G.sph(0.15, BROWN, 0, 0.04, -0.05, 0.75, 0.55, 2.0),
      G.sph(0.1, 0xe9e2d6, 0, 0.07, 0.34), G.cone(0.03, 0.2, 0x7d93a8, 0, 0.05, 0.52),
      G.sph(0.016, INK, 0.05, 0.1, 0.4), G.sph(0.016, INK, -0.05, 0.1, 0.4),
      G.box(0.15, 0.03, 0.2, BROWN, 0, 0.02, -0.42),
      G.sph(0.05, 0x3fb5e8, 0.05, -0.1, -0.3, 1, 0.5, 1.6), G.sph(0.05, 0x3fb5e8, -0.05, -0.1, -0.3, 1, 0.5, 1.6),
    ]),
    wing: G.wing([[0.45, 0.24, BROWN], [0.3, 0.19, BROWN], [0.18, 0.13, 0x3a2d24]]),
  };
}
function macawGeo() {
  const RED = 0xd8322a;
  return {
    body: merge([
      G.sph(0.13, RED, 0, 0, 0, 0.9, 0.9, 2.0), G.sph(0.1, RED, 0, 0.06, 0.26), G.sph(0.06, 0xf6efe6, 0, 0.06, 0.33, 1.3, 0.9, 0.8),
      G.cone(0.04, 0.09, 0xe8dcc8, 0, 0.02, 0.38, Math.PI / 2 + 0.5), G.sph(0.015, INK, 0.06, 0.09, 0.32), G.sph(0.015, INK, -0.06, 0.09, 0.32),
      G.box(0.08, 0.02, 0.36, RED, 0, -0.01, -0.42), G.box(0.06, 0.018, 0.2, 0x2a62c9, 0, -0.01, -0.68),
    ]),
    wing: G.wing([[0.2, 0.2, RED], [0.16, 0.17, 0xf2c230], [0.2, 0.14, 0x2a62c9]]),
  };
}
function flamingoGeo() {
  const PINK = 0xf28fa8, PINK2 = 0xe8768f;
  return {
    stand: merge([
      G.sph(0.2, PINK, 0, 1.05, 0, 0.9, 0.82, 1.55), G.sph(0.14, PINK2, 0, 1.08, -0.18, 1.1, 0.7, 1.1),
      G.tube([[0, 1.12, 0.22], [0, 1.38, 0.3], [0, 1.6, 0.17], [0, 1.78, 0.21], [0, 1.86, 0.32]], 0.04, PINK),
      G.sph(0.07, PINK, 0, 1.87, 0.35), G.cone(0.03, 0.12, 0xf3ece2, 0, 1.83, 0.44, Math.PI / 2 + 0.7),
      G.cone(0.02, 0.06, INK, 0, 1.77, 0.48, Math.PI / 2 + 1.3), G.sph(0.014, INK, 0.05, 1.9, 0.38), G.sph(0.014, INK, -0.05, 1.9, 0.38),
    ]),
    leg: merge([G.leg(0.02, 0.016, 1.0, 0xe48aa0), G.box(0.06, 0.02, 0.12, 0xd9798f, 0, -1.0, 0.03)]),
    fly: merge([
      G.sph(0.2, PINK, 0, 0, 0, 0.9, 0.8, 1.55),
      G.tube([[0, 0.02, 0.25], [0, 0.06, 0.6], [0, 0.07, 0.95]], 0.035, PINK, 6),
      G.sph(0.07, PINK, 0, 0.08, 1.0), G.cone(0.03, 0.14, 0xf3ece2, 0, 0.04, 1.1, Math.PI / 2 + 0.4),
      G.tube([[0.05, -0.05, -0.2], [0.05, -0.06, -0.7], [0.05, -0.07, -1.2]], 0.018, 0xe48aa0, 4),
      G.tube([[-0.05, -0.05, -0.2], [-0.05, -0.06, -0.7], [-0.05, -0.07, -1.2]], 0.018, 0xe48aa0, 4),
    ]),
    fwing: G.wing([[0.32, 0.3, PINK], [0.26, 0.24, PINK2], [0.25, 0.18, INK]]),
  };
}

const M = new THREE.Matrix4(), L = new THREE.Matrix4(), L2 = new THREE.Matrix4();

/** Draw a flying bird: body + mirrored wings at the shoulder. fold < 1 tucks the wings in. */
function drawBird(parts, x, y, z, yaw, up, roll, s, flap, fold = 1, body = 'body', wing = 'wing', sh = 0.07) {
  pose(M, x, y, z, yaw, up, roll, s);
  parts.put(body, M);
  parts.put(wing, M, joint(L, sh, 0.04, 0.04, 0, 0, flap, fold, 1, 1));
  parts.put(wing, M, joint(L, -sh, 0.04, 0.04, 0, 0, -flap, -fold, 1, 1));
}

/** Yaw from a velocity, and a bank angle from how fast that yaw turns. */
function steer(b, vx, vz, dt) {
  const yaw = Math.atan2(vx, vz);
  const rate = dt > 0 && b.yaw !== undefined ? angDiff(b.yaw, yaw) / dt : 0;
  b.yaw = yaw;
  b.roll = lerp(b.roll || 0, clamp(-rate * 0.9, -0.7, 0.7), 1 - Math.exp(-4 * dt));
}

export function createBirds(group, mats, ctx) {
  const { env, rand, spawn } = ctx;
  const solid = { body: mats.solid, wing: mats.thin, stand: mats.solid, leg: mats.solid, fly: mats.solid, fwing: mats.thin };
  const gullP = new Parts(group, solid, gullGeo(), 40);
  const fouP = new Parts(group, solid, fouGeo(), 24);
  const macawP = new Parts(group, solid, macawGeo(), 14);
  const flamP = new Parts(group, solid, flamingoGeo(), 30);

  // Gulls: soaring circles just off the coast, one group above the starting beach.
  const gulls = [];
  const s0 = Math.atan2(spawn.z, spawn.x);
  for (let k = 0; k < 8; k++) {
    const th = s0 + k * TAU / 8 + (rand() - 0.5) * 0.3;
    const R = regionAt(Math.cos(th) * 500, Math.sin(th) * 500).R;
    const cx = Math.cos(th) * (R + 15), cz = Math.sin(th) * (R + 15);
    const n = k === 0 ? 4 : 3;
    for (let i = 0; i < n; i++) {
      gulls.push({ cx, cz, k, rad: 14 + rand() * 16, ph: rand() * TAU, dir: rand() < 0.5 ? -1 : 1, alt: Math.max(0, env.height(cx, cz)) + 14 + rand() * 16,
        v: 6 + rand() * 2, flapT: rand() * 8, x: cx, y: 20, z: cz });
    }
  }

  // Boobies at the Point: a circling, diving flock over the sea, and a few perched on the rocks.
  const P = LANDMARK_POS.pointe, pl = Math.hypot(P.x, P.z);
  const C = { x: P.x + (P.x / pl) * 40, z: P.z + (P.z / pl) * 40 };
  const fous = [];
  for (let i = 0; i < 10; i++) {
    fous.push({ rad: 16 + rand() * 26, ph: rand() * TAU, dir: rand() < 0.5 ? -1 : 1, alt: 16 + rand() * 22, v: 7 + rand() * 2,
      state: 'circle', timer: 4 + rand() * 14, x: C.x, y: 20, z: C.z });
  }
  const perched = [];
  for (let k = 0; k < 400 && perched.length < 6; k++) {
    const x = P.x + (rand() * 2 - 1) * 26, z = P.z + (rand() * 2 - 1) * 26, h = env.height(x, z);
    if (h > 0.6 && h < 30 && around(env, x, z, 0.8, (g) => Math.abs(g - h) < 0.6)) perched.push({ x, z, y: h, yaw: Math.atan2(P.x, P.z) + (rand() - 0.5) * 2, t: rand() * 10 });
  }

  // Macaws: pairs flying between jungle clearings at canopy height.
  const jungle = findSpots(env, rand, 60, (x, z, h, b) => b === 'jungle' && h > 4);
  const landPath = (a, b) => [0.25, 0.5, 0.75].every((u) => env.height(lerp(a.x, b.x, u), lerp(a.z, b.z, u)) > 0.5);
  function nextSpot(a) {
    for (let k = 0; k < 40; k++) {
      const b = jungle[Math.floor(rand() * jungle.length)];
      const d = Math.hypot(b.x - a.x, b.z - a.z);
      if (d > 40 && d < 170 && landPath(a, b)) return b;
    }
    return jungle[Math.floor(rand() * jungle.length)];
  }
  const pairs = [];
  for (let i = 0; i < 6 && jungle.length > 2; i++) {
    const a = jungle[i % jungle.length];
    pairs.push({ a, b: nextSpot(a), u: rand(), ph: rand() * TAU, birds: [{}, {}] });
  }

  // Flamingos: a flock in the shallows near the first beach; it moves along the coast when disturbed.
  const shallow = (h) => h > -0.6 && h < -0.05;
  const isShallowSpot = (x, z, h) => h > -0.5 && h < -0.12 && around(env, x, z, 6, shallow);
  const dS = (x, z) => Math.hypot(x - spawn.x, z - spawn.z);
  let flamSpots = findSpots(env, rand, 1, (x, z, h) => z > 0 && isShallowSpot(x, z, h) && dS(x, z) > 80 && dS(x, z) < 200, 700, 120000);
  if (!flamSpots.length) flamSpots = findSpots(env, rand, 1, (x, z, h) => isShallowSpot(x, z, h), 700, 30000);
  const home = flamSpots[0] || { x: spawn.x, z: spawn.z + 20 };
  const alt = findSpots(env, rand, 4, (x, z, h) => isShallowSpot(x, z, h) && Math.hypot(x - home.x, z - home.z) > 60 && Math.hypot(x - home.x, z - home.z) < 180, 700, 40000);
  flamSpots = [home, ...alt];
  const flock = { cx: home.x, cz: home.z, flying: false, cool: 0 };
  function wadePoint(cx, cz, r) {
    for (let k = 0; k < 30; k++) {
      const x = cx + (rand() * 2 - 1) * r, z = cz + (rand() * 2 - 1) * r;
      if (shallow(env.height(x, z))) return { x, z };
    }
    return { x: cx, z: cz };
  }
  const flams = [];
  for (let i = 0; i < 10; i++) {
    const p = wadePoint(home.x, home.z, 7);
    flams.push({ x: p.x, z: p.z, y: env.height(p.x, p.z), tx: p.x, tz: p.z, yaw: rand() * TAU, state: 'rest', timer: rand() * 8, oneLeg: rand() < 0.5, ph: rand() * TAU });
  }

  const near = (x, z, D) => (x - ctx.px) ** 2 + (z - ctx.pz) ** 2 < D * D;

  function updateGulls(dt, t) {
    gullP.begin();
    for (const b of gulls) {
      b.ph += (b.dir * b.v / b.rad) * dt;
      const cx = b.cx + 8 * Math.sin(t * 0.03 + b.k), cz = b.cz + 8 * Math.cos(t * 0.027 + b.k);
      b.x = cx + Math.cos(b.ph) * b.rad; b.z = cz + Math.sin(b.ph) * b.rad;
      b.y = b.alt + 2.5 * Math.sin(t * 0.25 + b.ph);
      steer(b, -Math.sin(b.ph) * b.dir, Math.cos(b.ph) * b.dir, dt);
      b.flapT -= dt;
      if (b.flapT < -1.4) b.flapT = 5 + rand() * 6;
      const flap = b.flapT < 0 ? 0.15 + 0.7 * Math.sin(t * 9 + b.ph) : 0.12 + 0.05 * Math.sin(t * 1.7 + b.ph);
      if (near(b.x, b.z, 700)) drawBird(gullP, b.x, b.y, b.z, b.yaw, 0, b.roll, 1.6, flap);
    }
    gullP.end();
  }

  function updateFous(dt, t) {
    fouP.begin();
    for (const b of fous) {
      b.ph += (b.dir * b.v / b.rad) * dt;
      const ox = C.x + Math.cos(b.ph) * b.rad, oz = C.z + Math.sin(b.ph) * b.rad, oy = b.alt + 2 * Math.sin(t * 0.3 + b.ph);
      b.timer -= dt;
      if (b.state === 'circle') {
        b.x = ox; b.y = oy; b.z = oz;
        steer(b, -Math.sin(b.ph) * b.dir, Math.cos(b.ph) * b.dir, dt);
        if (b.timer <= 0 && env.height(ox, oz) < -2) { b.state = 'dive'; b.s = { x: ox, y: oy, z: oz, yaw: b.yaw }; b.timer = oy / 16; b.T = b.timer; }
        if (near(b.x, b.z, 700)) drawBird(fouP, b.x, b.y, b.z, b.yaw, 0, b.roll, 1.6, 0.12 + 0.6 * Math.max(0, Math.sin(t * 7 + b.ph)) * (Math.sin(t * 0.4 + b.ph) > 0.6 ? 1 : 0));
      } else if (b.state === 'dive') {
        const u = 1 - Math.max(0, b.timer) / b.T;
        b.x = b.s.x + Math.sin(b.s.yaw) * 10 * u; b.z = b.s.z + Math.cos(b.s.yaw) * 10 * u;
        b.y = lerp(b.s.y, -0.2, u * u);
        if (near(b.x, b.z, 700)) drawBird(fouP, b.x, b.y, b.z, b.s.yaw, -1.25, 0, 1.6, -0.25, 0.35);
        if (b.timer <= 0) { b.state = 'under'; b.timer = 1.4; ctx.spray.splash(b.x, 0, b.z, 0.8, rand); b.q = { x: b.x, z: b.z }; }
      } else if (b.state === 'under') {
        if (b.timer <= 0) { b.state = 'rise'; b.timer = 3; ctx.spray.splash(b.q.x, 0, b.q.z, 0.4, rand); }
      } else {
        const k = smooth(1 - b.timer / 3);
        const px = b.x, pz = b.z;
        b.x = lerp(b.q.x, ox, k); b.z = lerp(b.q.z, oz, k); b.y = lerp(0.2, oy, k);
        steer(b, b.x - px + 1e-4, b.z - pz, dt);
        if (near(b.x, b.z, 700)) drawBird(fouP, b.x, b.y, b.z, b.yaw, 0.35 * (1 - k), b.roll, 1.6, 0.2 + 0.8 * Math.sin(t * 11 + b.ph));
        if (b.timer <= 0) { b.state = 'circle'; b.timer = 6 + rand() * 14; }
      }
    }
    for (const b of perched) {
      b.t += dt;
      const alarm = near(b.x, b.z, 6);
      const stretch = alarm || (b.t % 11) < 1.2;
      if (!near(b.x, b.z, 400)) continue;
      pose(M, b.x, b.y + 0.14, b.z, b.yaw, 0.25, 0, 1.6);
      fouP.put('body', M);
      const f = stretch ? 0.4 + 0.6 * Math.abs(Math.sin(t * (alarm ? 9 : 4))) : -0.15;
      const fold = stretch ? 1 : 0.38;
      fouP.put('wing', M, joint(L, 0.07, 0.04, 0.04, 0, 0, f, fold, 1, 1));
      fouP.put('wing', M, joint(L, -0.07, 0.04, 0.04, 0, 0, -f, -fold, 1, 1));
    }
    fouP.end();
  }

  function updateMacaws(dt, t) {
    macawP.begin();
    for (const p of pairs) {
      const L2 = Math.hypot(p.b.x - p.a.x, p.b.z - p.a.z) || 1;
      p.u += (10 / L2) * dt;
      if (p.u >= 1) { p.a = p.b; p.b = nextSpot(p.a); p.u = 0; }
      const dx = (p.b.x - p.a.x) / L2, dz = (p.b.z - p.a.z) / L2;
      p.birds.forEach((b, i) => {
        const u = clamp(p.u - i * 0.012, 0, 1), side = (i ? -1 : 1) * (0.8 + 0.3 * Math.sin(t * 1.3 + p.ph + i));
        const x = lerp(p.a.x, p.b.x, u) - dz * side, z = lerp(p.a.z, p.b.z, u) + dx * side;
        const base = lerp(p.a.h, p.b.h, u) + 24 + 5 * Math.sin(Math.PI * u);
        const y = Math.max(base, env.height(x, z) + 20) + 0.4 * Math.sin(t * 2.1 + p.ph + i * 2);
        b.x = x; b.y = y; b.z = z;
        steer(b, dx, dz, dt);
        if (near(x, z, 500)) drawBird(macawP, x, y, z, b.yaw, 0.05, b.roll, 2.1, 0.1 + 0.8 * Math.sin(t * 11 + p.ph + i * 1.3), 1, 'body', 'wing', 0.06);
      });
    }
    macawP.end();
  }

  function updateFlamingos(dt, t) {
    flamP.begin();
    flock.cool -= dt;
    if (!flock.flying && flock.cool <= 0) {
      const scared = flams.some((b) => { const d = Math.hypot(b.x - ctx.px, b.z - ctx.pz); return d < 9 || (ctx.speed > 6 && d < 18); });
      if (scared) {
        const options = flamSpots.filter((s) => Math.hypot(s.x - ctx.px, s.z - ctx.pz) > 50 && Math.hypot(s.x - flock.cx, s.z - flock.cz) > 40);
        const dest = options.length ? options[Math.floor(rand() * options.length)] : flamSpots[0];
        flock.flying = true; flock.cx = dest.x; flock.cz = dest.z;
        for (const b of flams) {
          const land = wadePoint(dest.x, dest.z, 7);
          b.f = { x0: b.x, z0: b.z, y0: b.y, x1: land.x, z1: land.z, T: Math.hypot(land.x - b.x, land.z - b.z) / 9 + 3 + rand() * 0.8, e: -rand() * 0.6 };
          b.state = 'fly';
        }
      }
    }
    let flying = 0;
    for (const b of flams) {
      if (b.state === 'fly') {
        flying++;
        b.f.e += dt;
        const u = clamp(b.f.e / b.f.T, 0, 1);
        const px = b.x, pz = b.z;
        const k = smooth(u);
        b.x = lerp(b.f.x0, b.f.x1, k); b.z = lerp(b.f.z0, b.f.z1, k);
        const g1 = env.height(b.x, b.z);
        b.y = lerp(b.f.y0, g1, u) + 11 * Math.sin(Math.PI * u);
        if (u > 0.02) steer(b, b.x - px + 1e-5, b.z - pz, dt);
        if (u >= 1) { b.state = 'rest'; b.timer = 2 + rand() * 6; b.y = env.height(b.x, b.z); b.tx = b.x; b.tz = b.z; }
        else if (near(b.x, b.z, 500)) {
          drawBird(flamP, b.x, b.y + 1.0, b.z, b.yaw, 0.1, b.roll * 0.6, 1, 0.15 + 0.75 * Math.sin(t * 6 + b.ph), 1, 'fly', 'fwing', 0.09);
        }
        continue;
      }
      b.timer -= dt;
      if (b.state === 'rest' && b.timer <= 0) {
        const p = wadePoint(flock.cx, flock.cz, 8);
        b.tx = p.x; b.tz = p.z; b.state = 'wade';
      }
      if (b.state === 'wade') {
        const dx = b.tx - b.x, dz = b.tz - b.z, d = Math.hypot(dx, dz);
        if (d < 0.2) { b.state = 'rest'; b.timer = 4 + rand() * 9; b.oneLeg = rand() < 0.45; }
        else {
          const nx = b.x + (dx / d) * 0.3 * dt, nz = b.z + (dz / d) * 0.3 * dt;
          if (shallow(env.height(nx, nz))) { b.x = nx; b.z = nz; } else { b.state = 'rest'; b.timer = 1; }
          b.yaw += angDiff(b.yaw, Math.atan2(dx, dz)) * (1 - Math.exp(-3 * dt));
        }
      }
      b.y = env.height(b.x, b.z);
      if (!near(b.x, b.z, 500)) continue;
      const walking = b.state === 'wade';
      const feed = !walking && !b.oneLeg ? 0.5 * Math.max(0, Math.sin(t * 0.7 + b.ph)) : 0;
      pose(M, b.x, b.y, b.z, b.yaw);
      flamP.put('stand', M, joint(L, 0, 1.0, 0, feed, 0, 0).multiply(joint(L2, 0, -1.0, 0)));
      const sw = walking ? 0.35 * Math.sin(t * 3.4 + b.ph) : 0;
      flamP.put('leg', M, joint(L, 0.06, 1.0, -0.02, sw, 0, 0));
      if (b.oneLeg && !walking) flamP.put('leg', M, joint(L, -0.06, 1.0, -0.02, -2.5, 0, 0, 1, 0.55, 1));
      else flamP.put('leg', M, joint(L, -0.06, 1.0, -0.02, -sw, 0, 0));
    }
    if (flock.flying && flying === 0) { flock.flying = false; flock.cool = 4; }
    flamP.end();
  }

  return {
    update(dt) {
      const t = ctx.t;
      updateGulls(dt, t);
      updateFous(dt, t);
      updateMacaws(dt, t);
      updateFlamingos(dt, t);
    },
    targets(out) {
      for (const b of gulls) out.push({ id: 'mouette', x: b.x, y: b.y, z: b.z, r: 40 });
      for (const b of fous) if (b.state !== 'under') out.push({ id: 'fou', x: b.x, y: b.y, z: b.z, r: 45 });
      for (const b of perched) out.push({ id: 'fou', x: b.x, y: b.y, z: b.z, r: 30 });
      for (const p of pairs) for (const b of p.birds) if (b.x !== undefined) out.push({ id: 'perroquet', x: b.x, y: b.y, z: b.z, r: 35 });
      for (const b of flams) out.push({ id: 'flamant', x: b.x, y: b.y, z: b.z, r: 30 });
    },
  };
}
