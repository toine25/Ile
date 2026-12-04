// Sea life: fish schools in the lagoon, turtles between beach and lagoon, a dolphin pod that
// jumps offshore every ~20 s near the explorer, and a rare whale far out at sea.
import * as THREE from 'three';
import { regionAt } from '../world/terrain.js';
import { Parts, G, merge, pose, joint, findSpots, around, angDiff, clamp, lerp, smooth, TAU } from './common.js';

const INK = 0x262a30;

function fishGeo() {
  return {
    fish: merge([
      G.sph(0.12, 0xffffff, 0, 0, 0, 0.42, 0.78, 1.5), G.box(0.02, 0.15, 0.11, 0xb8b8b8, 0, 0, -0.21),
      G.box(0.015, 0.06, 0.12, 0xd0d0d0, 0, 0.1, -0.02), G.sph(0.018, INK, 0.04, 0.025, 0.11), G.sph(0.018, INK, -0.04, 0.025, 0.11),
    ]),
  };
}
function turtleGeo() {
  const SKIN = 0x8a9a5b;
  return {
    shell: merge([
      G.sph(0.42, 0x5f7a3a, 0, 0.05, 0, 1, 0.42, 1.25), G.sph(0.34, 0x4a6230, 0, 0.1, -0.02, 0.85, 0.36, 1.05),
      G.sph(0.4, 0xd8c79a, 0, -0.02, 0, 0.95, 0.2, 1.2), G.sph(0.12, SKIN, 0, 0.05, 0.56, 1, 0.85, 1.25),
      G.sph(0.022, INK, 0.07, 0.1, 0.64), G.sph(0.022, INK, -0.07, 0.1, 0.64), G.cone(0.06, 0.16, SKIN, 0, 0.0, -0.56, -Math.PI / 2),
    ]),
    flipper: G.box(0.42, 0.03, 0.16, SKIN, 0.21, 0, 0),
  };
}
function dolphinGeo() {
  const BODY = 0x7d93a8, BELLY = 0xdbe3ea;
  return {
    dolphin: merge([
      G.sph(0.3, BODY, 0, 0, 0, 0.85, 0.8, 3.1), G.sph(0.26, BELLY, 0, -0.08, 0.1, 0.8, 0.62, 2.7),
      G.cone(0.08, 0.3, 0x93a7ba, 0, -0.04, 1.05), G.cone(0.1, 0.36, BODY, 0, 0.3, -0.1, -0.5),
      G.box(0.72, 0.04, 0.22, BODY, 0, 0, -1.02), G.box(0.3, 0.03, 0.12, BODY, 0.25, -0.12, 0.35), G.box(0.3, 0.03, 0.12, BODY, -0.25, -0.12, 0.35),
      G.sph(0.03, INK, 0.17, 0.06, 0.72), G.sph(0.03, INK, -0.17, 0.06, 0.72),
    ]),
  };
}
function whaleGeo() {
  const BODY = 0x3d4f66, BELLY = 0xa9b8c6;
  return {
    whale: merge([
      G.sph(1.6, BODY, 0, 0, 0, 1.25, 1, 4.6), G.sph(1.45, BELLY, 0, -0.5, 0.6, 1.15, 0.6, 3.9),
      G.sph(0.5, BODY, 0, 1.25, -2.6, 0.5, 0.6, 1.4),
      G.box(3.6, 0.2, 0.9, 0xdfe6ec, 2.4, -0.7, 2.2), G.box(3.6, 0.2, 0.9, 0xdfe6ec, -2.4, -0.7, 2.2),
      G.sph(0.12, INK, 1.4, 0.1, 4.9), G.sph(0.12, INK, -1.4, 0.1, 4.9),
    ]),
    // Tail stock + flukes, pivot at the joint, extending toward -z.
    fluke: merge([G.sph(0.7, BODY, 0, 0, -1.0, 0.8, 0.6, 1.8), G.box(4.6, 0.22, 1.5, BODY, 0, 0, -2.5), G.box(4.2, 0.08, 1.2, 0xdfe6ec, 0, -0.14, -2.45)]),
  };
}

const M = new THREE.Matrix4(), L = new THREE.Matrix4();
const COLORS = [[1, 0.85, 0.2], [1, 0.52, 0.18], [0.35, 0.65, 1], [0.95, 0.35, 0.45], [0.4, 0.95, 0.75], [1, 0.95, 0.85], [0.75, 0.5, 1]];

export function createSea(group, mats, ctx) {
  const { env, rand, spawn } = ctx;
  const fishP = new Parts(group, mats.solid, fishGeo(), 90, true);
  const turtleP = new Parts(group, { shell: mats.solid, flipper: mats.thin }, turtleGeo(), 40);
  const dolP = new Parts(group, mats.solid, dolphinGeo(), 3);
  const whaleP = new Parts(group, mats.solid, whaleGeo(), 1);
  const dS = (x, z) => Math.hypot(x - spawn.x, z - spawn.z);
  const near = (x, z, D) => (x - ctx.px) ** 2 + (z - ctx.pz) ** 2 < D * D;

  // ---- Fish schools: bright colours visible through the shallow lagoon.
  const water = (x, z) => around(env, x, z, 2.6, (g) => g < -0.95);
  const lagoon = (x, z, h) => z > 0 && h < -1.4 && h > -3.6 && water(x, z);
  const schools = [
    ...findSpots(env, rand, 1, (x, z, h) => lagoon(x, z, h) && dS(x, z) > 15 && dS(x, z) < 70, 700, 300000),
    ...findSpots(env, rand, 2, (x, z, h) => lagoon(x, z, h) && dS(x, z) >= 70 && dS(x, z) < 170, 700, 100000),
    ...findSpots(env, rand, 4, (x, z, h) => lagoon(x, z, h) && dS(x, z) >= 170, 700, 60000),
  ].map((s, i) => ({
    x: s.x, z: s.z, tx: s.x, tz: s.z, vx: 0, vz: 1, dart: 0, col: COLORS[i % COLORS.length], ph: rand() * TAU, caught: 0, regrow: 0,
    fish: Array.from({ length: 11 }, () => ({ r: 0.4 + rand() * 2.0, a: rand() * TAU, dy: (rand() - 0.5) * 0.4, ph: rand() * TAU })),
  }));
  function newFishTarget(s, away) {
    for (let k = 0; k < 14; k++) {
      const a = away !== undefined ? away + (rand() - 0.5) * 1.2 : rand() * TAU, r = (away !== undefined ? 8 : 6) + rand() * 18;
      const x = s.x + Math.sin(a) * r, z = s.z + Math.cos(a) * r;
      if (water(x, z) && water((x + s.x) / 2, (z + s.z) / 2)) { s.tx = x; s.tz = z; return; }
    }
    s.tx = s.x; s.tz = s.z;
  }

  // ---- Turtles: rest on the beach, crawl down, swim in the lagoon, come back.
  const turtles = [];
  const beach = (x, z, h, b) => b === 'plage' && h > 0.4 && h < 1.6 && z / Math.hypot(x, z) > 0.4;
  const beachSpots = [
    ...findSpots(env, rand, 2, (x, z, h, b) => beach(x, z, h, b) && dS(x, z) > 22 && dS(x, z) < 90, 700, 200000),
    ...findSpots(env, rand, 2, (x, z, h, b) => beach(x, z, h, b) && dS(x, z) >= 90 && dS(x, z) < 300, 700, 60000),
    ...findSpots(env, rand, 3, (x, z, h, b) => beach(x, z, h, b) && dS(x, z) >= 300, 700, 60000),
  ];
  for (const b of beachSpots) {
    const r = Math.hypot(b.x, b.z), ux = b.x / r, uz = b.z / r;
    let sea = null;
    for (let d = 4; d < 90; d += 2) {
      const x = b.x + ux * d, z = b.z + uz * d;
      if (env.height(x, z) < -1.3) { sea = { x, z }; break; }
    }
    if (!sea) continue;
    const st = ['rest', 'swim', 'swim'][Math.floor(rand() * 3)];
    const at = st === 'rest' ? b : sea;
    turtles.push({ beach: b, sea, x: at.x, z: at.z, y: 0, tx: at.x, tz: at.z, yaw: rand() * TAU, state: st, timer: 5 + rand() * 25, ph: rand() * TAU });
  }
  function swimTarget(tu) {
    for (let k = 0; k < 12; k++) {
      const a = rand() * TAU, r = rand() * 18, x = tu.sea.x + Math.sin(a) * r, z = tu.sea.z + Math.cos(a) * r, g = env.height(x, z);
      if (g < -0.9 && g > -4.5) { tu.tx = x; tu.tz = z; return; }
    }
    tu.tx = tu.sea.x; tu.tz = tu.sea.z;
  }

  // ---- Dolphins: a pod jumps 180–380 m offshore near the explorer every ~20 s.
  const pod = { next: 6 + rand() * 6, ev: null };
  const JUMP = 1.15, CYCLE = 1.85, N_JUMPS = 3;
  const dolphins = [0, 1, 2].map((i) => ({ i, air: false, x: 0, y: -5, z: 0, active: false }));
  function offshore(theta, d0, d1, depth) {
    const R = regionAt(Math.cos(theta) * 500, Math.sin(theta) * 500).R;
    for (let dc = d0; dc <= d1; dc += 20) {
      const x = Math.cos(theta) * (R + dc), z = Math.sin(theta) * (R + dc);
      if (env.height(x, z) < depth) return { x, z };
    }
    return null;
  }

  // ---- Whale: surfaces rarely, far out (≥ 480 m off the coast), blows, then shows its tail and dives.
  const whale = { next: 50 + rand() * 30, ev: null, x: 0, y: -10, z: 0, active: false };

  function updateFish(dt, t) {
    fishP.begin();
    for (const s of schools) {
      // Fish caught with the spear: the school fills up again little by little.
      if (s.caught > 0 && (s.regrow += dt) > 60) { s.caught--; s.regrow = 0; }
      const dp = Math.hypot(s.x - ctx.px, s.z - ctx.pz);
      if (dp < 4 && s.dart <= 0) { s.dart = 1.6; newFishTarget(s, Math.atan2(s.x - ctx.px, s.z - ctx.pz)); }
      s.dart -= dt;
      const dx = s.tx - s.x, dz = s.tz - s.z, d = Math.hypot(dx, dz);
      if (d < 1) newFishTarget(s);
      else {
        const sp = s.dart > 0 ? 4 : 1.0;
        const nx = s.x + (dx / d) * sp * dt, nz = s.z + (dz / d) * sp * dt;
        if (water(nx, nz)) { s.x = nx; s.z = nz; s.vx = lerp(s.vx, dx / d, 1 - Math.exp(-3 * dt)); s.vz = lerp(s.vz, dz / d, 1 - Math.exp(-3 * dt)); }
        else newFishTarget(s);
      }
      if (!near(s.x, s.z, 150)) continue;
      const swirl = t * 0.35 + s.ph, head = Math.atan2(s.vx, s.vz);
      for (let i = s.caught; i < s.fish.length; i++) {
        const f = s.fish[i];
        const a = f.a + swirl;
        const x = s.x + Math.cos(a) * f.r, z = s.z + Math.sin(a) * f.r;
        const g = env.height(x, z);
        const y = Math.min(-0.42, Math.max(g + 0.35, g * 0.45)) + f.dy + 0.08 * Math.sin(t * 2 + f.ph);
        const tang = Math.atan2(-Math.sin(a), Math.cos(a));
        const yaw = head + angDiff(head, tang) * 0.25 + 0.22 * Math.sin(t * 12 + f.ph);
        pose(M, x, y, z, yaw, 0, 0, 1.6);
        fishP.put('fish', M, null, s.col);
      }
    }
    fishP.end();
  }

  function updateTurtles(dt, t) {
    turtleP.begin();
    for (const tu of turtles) {
      tu.timer -= dt;
      const g = env.height(tu.x, tu.z);
      let speed = 0;
      if (tu.state === 'rest') { if (tu.timer <= 0) { tu.state = 'down'; tu.tx = tu.sea.x; tu.tz = tu.sea.z; } }
      else if (tu.state === 'swim') {
        speed = 0.9;
        if (tu.timer <= 0) { tu.state = 'shore'; tu.tx = tu.beach.x; tu.tz = tu.beach.z; }
        else if (Math.hypot(tu.tx - tu.x, tu.tz - tu.z) < 1) swimTarget(tu);
      } else if (tu.state === 'shore') { speed = 0.8; if (g > -0.35) tu.state = 'up'; }
      else if (tu.state === 'up') {
        speed = 0.25;
        if (Math.hypot(tu.beach.x - tu.x, tu.beach.z - tu.z) < 0.5) { tu.state = 'rest'; tu.timer = 15 + rand() * 20; }
      } else if (tu.state === 'down') {
        speed = 0.25;
        if (g < -0.7) { tu.state = 'swim'; tu.timer = 25 + rand() * 30; swimTarget(tu); }
      }
      if (speed > 0) {
        const dx = tu.tx - tu.x, dz = tu.tz - tu.z, d = Math.hypot(dx, dz);
        if (d > 0.05) {
          const k = Math.min(1, (speed * dt) / d);
          tu.x += dx * k; tu.z += dz * k;
          tu.yaw += angDiff(tu.yaw, Math.atan2(dx, dz)) * (1 - Math.exp(-2 * dt));
        }
      }
      const gn = env.height(tu.x, tu.z);
      const swimming = tu.state === 'swim' || tu.state === 'shore';
      tu.y = swimming ? Math.max(gn + 0.25, env.wave(tu.x, tu.z, t) - 0.45) : gn + 0.12;
      if (!near(tu.x, tu.z, 250)) continue;
      pose(M, tu.x, tu.y, tu.z, tu.yaw, swimming ? 0 : clamp((env.height(tu.x + Math.sin(tu.yaw), tu.z + Math.cos(tu.yaw)) - gn) * 0.8, -0.3, 0.3), 0, 1);
      turtleP.put('shell', M);
      const crawl = !swimming && speed > 0, still = !swimming && speed === 0;
      const fa = swimming ? 0.55 * Math.sin(t * 2.2 + tu.ph) : 0;
      const fy = crawl ? 0.5 * Math.sin(t * 3 + tu.ph) : still ? 0.1 * Math.sin(t * 0.5 + tu.ph) : 0;
      for (const [sx, z, s, ph] of [[1, 0.3, 1, 0], [-1, 0.3, 1, 0], [1, -0.38, 0.6, 1.2], [-1, -0.38, 0.6, 1.2]]) {
        const zr = sx * (fa * (ph ? 0.4 : 1) - 0.12), yr = sx * fy * (ph ? -1 : 1) + sx * (ph ? 0.9 : 0.35);
        turtleP.put('flipper', M, joint(L, sx * 0.3, -0.02, z, 0, yr, zr, sx * s, 1, s));
      }
    }
    turtleP.end();
  }

  function updateDolphins(dt, t) {
    dolP.begin();
    if (!pod.ev && t >= pod.next) {
      const th = Math.atan2(ctx.pz, ctx.px) + (rand() - 0.5) * 0.5;
      const at = offshore(th, 180, 380, -12);
      if (at) {
        const r = Math.hypot(at.x, at.z);
        let dir = rand() < 0.5 ? 1 : -1;
        const end = (d) => ({ x: at.x + (-at.z / r) * d * 36, z: at.z + (at.x / r) * d * 36 });
        if (env.height(end(dir).x, end(dir).z) > -6) dir = -dir;
        pod.ev = { x0: at.x, z0: at.z, dx: (-at.z / r) * dir, dz: (at.x / r) * dir, t0: t };
      }
      pod.next = t + 16 + rand() * 8;
    }
    const ev = pod.ev;
    let any = false;
    for (const d of dolphins) {
      d.active = false;
      if (!ev) continue;
      const tau = t - ev.t0 - d.i * 0.35;
      if (tau < -0.5 || tau > N_JUMPS * CYCLE + 0.5) continue;
      any = true;
      d.active = true;
      const s = Math.max(0, tau) * 6, lat = (d.i - 1) * 3;
      d.x = ev.x0 + ev.dx * s - ev.dz * lat; d.z = ev.z0 + ev.dz * s + ev.dx * lat;
      const k = Math.floor(tau / CYCLE), u = (tau - k * CYCLE) / JUMP;
      const air = tau >= 0 && k < N_JUMPS && u <= 1;
      if (air !== d.air) ctx.spray.splash(d.x, 0, d.z, 0.7, rand);
      d.air = air;
      d.y = air ? -0.6 + 3.0 * Math.sin(Math.PI * u) : -1.5;
      if (air && near(d.x, d.z, 900)) {
        const pitch = Math.atan2((3.0 * Math.PI * Math.cos(Math.PI * u)) / JUMP, 6);
        pose(M, d.x, d.y, d.z, Math.atan2(ev.dx, ev.dz), pitch, 0, 1.15);
        dolP.put('dolphin', M);
      }
    }
    if (ev && !any && t - ev.t0 > 1) pod.ev = null;
    dolP.end();
  }

  function updateWhale(dt, t) {
    whaleP.begin();
    whale.active = false;
    if (!whale.ev && t >= whale.next) {
      const th = Math.atan2(ctx.pz, ctx.px) + (rand() - 0.5) * 0.6;
      const at = offshore(th, 480, 560, -20);
      if (at) {
        const r = Math.hypot(at.x, at.z), dir = rand() < 0.5 ? 1 : -1;
        whale.ev = { x0: at.x, z0: at.z, dx: (-at.z / r) * dir, dz: (at.x / r) * dir, t0: t, blows: 0 };
      }
      whale.next = t + 170 + rand() * 90;
    }
    const ev = whale.ev;
    if (ev) {
      const tau = t - ev.t0;
      if (tau > 18) whale.ev = null;
      else {
        whale.active = true;
        const s = tau * 1.6;
        whale.x = ev.x0 + ev.dx * s; whale.z = ev.z0 + ev.dz * s;
        let y, pitch = 0, lift = 0;
        if (tau < 2) y = lerp(-6, -1.1, smooth(tau / 2));
        else if (tau < 14) y = -1.1 + 0.25 * Math.sin(tau * 0.8);
        else { const k = (tau - 14) / 4; y = -1.1 - k * 6; pitch = -0.45 * smooth(k * 1.6); lift = 1.1 * Math.sin(Math.PI * Math.min(1, k * 1.2)); }
        whale.y = y;
        const blowAt = [2.2, 7, 11.8];
        if (ev.blows < 3 && tau >= blowAt[ev.blows]) {
          ctx.spray.spout(whale.x + ev.dx * 6, 0.6, whale.z + ev.dz * 6, rand);
          ev.blows++;
        }
        pose(M, whale.x, y, whale.z, Math.atan2(ev.dx, ev.dz), pitch, 0, 1.2);
        whaleP.put('whale', M);
        whaleP.put('fluke', M, joint(L, 0, 0, -6.8, lift, 0, 0));
      }
    }
    whaleP.end();
  }

  const api = {
    /** Test helper: bring the next dolphin jumps or whale surfacing forward to now. */
    force(id) { if (id === 'dauphin') { pod.ev = null; pod.next = ctx.t; } else if (id === 'baleine') { whale.ev = null; whale.next = ctx.t; } },
    update(dt) {
      const t = ctx.t;
      updateFish(dt, t);
      updateTurtles(dt, t);
      updateDolphins(dt, t);
      updateWhale(dt, t);
    },
    targets(out) {
      for (const s of schools) out.push({ id: 'poissons', x: s.x, y: -0.6, z: s.z, r: 12 });
      for (const tu of turtles) out.push({ id: 'tortue', x: tu.x, y: tu.y, z: tu.z, r: 10 });
      for (const d of dolphins) if (d.active) out.push({ id: 'dauphin', x: d.x, y: d.y, z: d.z, r: 350 });
      if (whale.active) out.push({ id: 'baleine', x: whale.x, y: whale.y, z: whale.z, r: 900 });
    },
    /** Fish schools (spear fishing) within d metres of (x, z), while they still have fish to give. */
    prey(out, x, z, d) {
      for (const s of schools) if (s.fish.length - s.caught > 3 && Math.abs(s.x - x) < d && Math.abs(s.z - z) < d) out.push(api.track({ id: 'poissons', o: s, src: api }));
    },
    track(e) {
      const s = e.o, sp = s.dart > 0 ? 4 : 1;
      e.x = s.x; e.z = s.z; e.y = Math.min(-0.45, env.height(s.x, s.z) * 0.45);
      e.vx = s.vx * sp; e.vz = s.vz * sp;
      e.alive = s.fish.length - s.caught > 3;
      return e;
    },
    /** A fish speared: one less in the school, the rest dart away. */
    kill(s, fx, fz) {
      if (s.fish.length - s.caught <= 3) return false;
      s.caught++; s.regrow = 0;
      s.dart = 1.6; newFishTarget(s, Math.atan2(s.x - fx, s.z - fz));
      return true;
    },
    carcasses() {},
    remove() {},
    scare(x, z, r) {
      for (const s of schools) if (s.dart <= 0 && Math.hypot(s.x - x, s.z - z) < r) { s.dart = 1.6; newFishTarget(s, Math.atan2(s.x - x, s.z - z)); }
    },
  };
  return api;
}
