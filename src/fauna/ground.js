// Ground animals: crabs that scuttle sideways away from you, gazelle herds that graze
// and bound away if you run at them (walk calmly and they let you come close).
// Both can be hunted: a hit animal falls (a carcass to butcher or pick up), the herd bolts, and
// after a while a new one comes back out of sight.
import * as THREE from 'three';
import { PLAYER_RADIUS } from '../player/movement.js';
import { Parts, G, merge, pose, joint, findSpots, around, angDiff, clamp, lerp, smooth, TAU } from './common.js';

const INK = 0x262a30;

function crabGeo() {
  const SHELL = 0xe0552f, LEG = 0xc8482a;
  const legs = [];
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
    legs.push(G.box(0.16, 0.022, 0.022, LEG, sx * 0.17, -0.03, -0.05 + i * 0.06));
    legs.push(G.box(0.022, 0.08, 0.022, LEG, sx * 0.25, -0.07, -0.05 + i * 0.06));
  }
  return {
    body: merge([
      G.sph(0.12, SHELL, 0, 0, 0, 1.35, 0.55, 1), ...legs,
      G.sph(0.045, 0xf06a3c, 0.13, 0.0, 0.13, 1.2, 0.8, 1), G.sph(0.045, 0xf06a3c, -0.13, 0.0, 0.13, 1.2, 0.8, 1),
      G.box(0.015, 0.06, 0.015, SHELL, 0.04, 0.07, 0.09), G.box(0.015, 0.06, 0.015, SHELL, -0.04, 0.07, 0.09),
      G.sph(0.02, INK, 0.04, 0.1, 0.09), G.sph(0.02, INK, -0.04, 0.1, 0.09),
    ]),
  };
}

function gazelleGeo() {
  const TAN = 0xc98d4f, BELLY = 0xf2e6d2, DARK = 0x5a3a24;
  return {
    body: merge([
      G.sph(0.25, TAN, 0, 0.88, 0, 0.8, 0.8, 1.75), G.sph(0.21, BELLY, 0, 0.8, 0, 0.78, 0.6, 1.55),
      G.box(0.03, 0.08, 0.36, DARK, 0.19, 0.86, 0), G.box(0.03, 0.08, 0.36, DARK, -0.19, 0.86, 0),
      G.cone(0.05, 0.18, TAN, 0, 0.96, -0.46, -Math.PI / 2 - 0.6), G.sph(0.08, BELLY, 0, 0.88, -0.4, 0.9, 1, 0.5),
    ]),
    // Neck + head pivot at the shoulders (origin), leaning forward and up.
    head: merge([
      G.tube([[0, 0, 0], [0, 0.22, 0.1], [0, 0.4, 0.15]], 0.07, TAN, 6),
      G.sph(0.09, TAN, 0, 0.44, 0.2, 0.8, 0.85, 1.4), G.cone(0.05, 0.12, BELLY, 0, 0.41, 0.33, Math.PI / 2 + 0.2),
      G.sph(0.017, INK, 0.06, 0.47, 0.25), G.sph(0.017, INK, -0.06, 0.47, 0.25),
      G.cone(0.03, 0.12, TAN, 0.07, 0.53, 0.15, -0.6), G.cone(0.03, 0.12, TAN, -0.07, 0.53, 0.15, -0.6),
      G.tube([[0.03, 0.5, 0.18], [0.04, 0.68, 0.12], [0.05, 0.78, 0.0]], 0.014, DARK, 5),
      G.tube([[-0.03, 0.5, 0.18], [-0.04, 0.68, 0.12], [-0.05, 0.78, 0.0]], 0.014, DARK, 5),
    ]),
    leg: merge([G.leg(0.035, 0.02, 0.74, TAN), G.box(0.04, 0.04, 0.05, DARK, 0, -0.74, 0.01)]),
  };
}

const M = new THREE.Matrix4(), L = new THREE.Matrix4();

export function createGround(group, mats, ctx) {
  const { env, rand, spawn } = ctx;
  const crabP = new Parts(group, mats.solid, crabGeo(), 40);
  const gazP = new Parts(group, mats.solid, gazelleGeo(), 80);

  // Crabs: most on the first beach, the rest along other beaches.
  const isBeach = (x, z, h, b) => b === 'plage' && h > 0.15 && h < 2.2;
  const dS = (x, z) => Math.hypot(x - spawn.x, z - spawn.z);
  const crabs = [
    ...findSpots(env, rand, 6, (x, z, h, b) => isBeach(x, z, h, b) && dS(x, z) > 8 && dS(x, z) < 40, 700, 200000),
    ...findSpots(env, rand, 12, (x, z, h, b) => isBeach(x, z, h, b) && dS(x, z) >= 40 && dS(x, z) < 220, 700, 60000),
    ...findSpots(env, rand, 12, (x, z, h, b) => isBeach(x, z, h, b) && dS(x, z) >= 220, 700, 40000),
  ].map((s) => ({ x: s.x, z: s.z, hx: s.x, hz: s.z, y: s.h, yaw: rand() * TAU, vx: 0, vz: 0, move: 0, wait: rand() * 3, ph: rand() * TAU, state: 'alive', deadT: 0 }));

  // Gazelles: herds in the savanna.
  const savanna = (x, z, h, b) => b === 'savane' && h > 2 && around(env, x, z, 12, (g) => g > 1.2);
  const herdSpots = findSpots(env, rand, 3, savanna, 650, 40000);
  const herds = herdSpots.map((s) => ({ cx: s.x, cz: s.z, tx: s.x, tz: s.z, flee: 0, fx: 0, fz: 0, members: [] }));
  const gaz = [];
  for (const h of herds) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU + rand() * 0.6, r = 2.5 + rand() * 6;
      const g = { herd: h, ox: Math.cos(a) * r, oz: Math.sin(a) * r, x: h.cx + Math.cos(a) * r, z: h.cz + Math.sin(a) * r, yaw: rand() * TAU,
        speed: 0, head: 0, graze: rand() * 6, ph: rand() * TAU, stride: rand() * TAU, s: 0.9 + rand() * 0.2,
        vx: 0, vz: 0, state: 'alive', deadT: 0, side: 1 };
      h.members.push(g); gaz.push(g);
    }
  }

  const near = (x, z, D) => (x - ctx.px) ** 2 + (z - ctx.pz) ** 2 < D * D;
  const okCrab = (x, z) => env.height(x, z) > -0.15;
  const okGaz = (x, z) => env.height(x, z) > 0.8;

  // ---- Hunting ----------------------------------------------------------------------------------
  const DECAY = 300;      // s a carcass stays before it is gone
  const GAZ_BACK = 240;   // s before a new gazelle joins the herd (out of sight)
  const CRAB_BACK = 150;
  /** The whole herd bounds away from (x, z). */
  function bolt(h, x, z) {
    h.flee = 4.5 + rand() * 1.5;
    const l = Math.hypot(h.cx - x, h.cz - z) || 1;
    h.fx = (h.cx - x) / l; h.fz = (h.cz - z) / l;
  }
  /** A gazelle shot down: it falls on its side and stays there; gone, it comes back later. */
  function drawFallen(g, dt) {
    g.deadT += dt;
    if (g.state === 'dead' && g.deadT > DECAY) { g.state = 'gone'; g.deadT = 0; }
    if (g.state === 'gone') {
      const h = g.herd;
      if (g.deadT > GAZ_BACK && !near(h.cx, h.cz, 80) && h.flee <= 0) {
        g.state = 'alive'; g.x = h.cx + g.ox; g.z = h.cz + g.oz; g.speed = 0; g.head = 0;
        if (!okGaz(g.x, g.z)) { g.x = h.cx; g.z = h.cz; }
      }
      return;
    }
    if (!near(g.x, g.z, 300)) return;
    const k = smooth(g.deadT / 0.55), roll = g.side * (Math.PI / 2) * k, sr = Math.sin(roll) * 0.88 * g.s;
    const y = env.height(g.x, g.z);
    pose(M, g.x + sr * Math.cos(g.yaw), y + 0.2 * g.s * k, g.z - sr * Math.sin(g.yaw), g.yaw, 0, roll, g.s);
    gazP.put('body', M);
    gazP.put('head', M, joint(L, 0, 0.98, 0.36, lerp(g.head, 0.9, k), 0, 0));
    for (const [lx, lz, a] of [[0.12, 0.34, 0.25], [-0.12, 0.34, 0.05], [0.12, -0.34, -0.2], [-0.12, -0.34, 0.1]]) gazP.put('leg', M, joint(L, lx, 0.78, lz, a * k, 0, 0));
  }

  function updateCrabs(dt, t) {
    crabP.begin();
    for (const c of crabs) {
      if (c.state !== 'alive') {
        c.deadT += dt;
        if (c.state === 'dead' && c.deadT > DECAY) { c.state = 'gone'; c.deadT = 0; }
        if (c.state === 'gone') {
          if (c.deadT > CRAB_BACK && !near(c.hx, c.hz, 30)) { c.state = 'alive'; c.x = c.hx; c.z = c.hz; c.move = 0; c.vx = c.vz = 0; }
          continue;
        }
        // On its back, legs up.
        const k = smooth(c.deadT / 0.4);
        pose(M, c.x, Math.max(c.y, -0.1) + 0.09 + 0.1 * Math.sin(k * Math.PI), c.z, c.yaw, 0, Math.PI * k, 1.7);
        crabP.put('body', M);
        continue;
      }
      const dpx = c.x - ctx.px, dpz = c.z - ctx.pz, dp = Math.hypot(dpx, dpz);
      if (dp < 4 && c.move <= 0.3) {
        // Scuttle away; if the sea is that way, try other directions.
        const base = Math.atan2(dpx, dpz);
        for (const off of [0, 0.7, -0.7, 1.4, -1.4, 2.1, -2.1]) {
          const a = base + off, nx = c.x + Math.sin(a) * 3, nz = c.z + Math.cos(a) * 3;
          if (okCrab(nx, nz)) { c.vx = Math.sin(a) * 3.4; c.vz = Math.cos(a) * 3.4; c.move = 1.5; c.yaw = a + Math.PI / 2; break; }
        }
      } else if (c.move <= 0) {
        c.wait -= dt;
        if (c.wait <= 0) {
          const back = Math.hypot(c.hx - c.x, c.hz - c.z) > 3;
          const a = back ? Math.atan2(c.hx - c.x, c.hz - c.z) : rand() * TAU;
          c.vx = Math.sin(a) * 1.1; c.vz = Math.cos(a) * 1.1; c.move = 0.5 + rand() * 0.6; c.wait = 1.5 + rand() * 3.5;
          c.yaw = a + Math.PI / 2;
        }
      }
      if (c.move <= 0) { c.vx *= 0.8; c.vz *= 0.8; }
      if (c.move > 0) {
        c.move -= dt;
        const nx = c.x + c.vx * dt, nz = c.z + c.vz * dt;
        if (okCrab(nx, nz)) { c.x = nx; c.z = nz; } else c.move = 0;
        if (dp < 8) { c.hx = c.x; c.hz = c.z; }
      }
      c.y = env.height(c.x, c.z);
      if (!near(c.x, c.z, 140)) continue;
      const scuttle = c.move > 0 ? 0.025 * Math.abs(Math.sin(t * 30 + c.ph)) : 0;
      pose(M, c.x, Math.max(c.y, -0.1) + 0.09 + scuttle, c.z, c.yaw, 0, c.move > 0 ? 0.08 * Math.sin(t * 30 + c.ph) : 0, 1.7);
      crabP.put('body', M);
    }
    crabP.end();
  }

  function updateGazelles(dt, t) {
    for (const h of herds) {
      // A run toward the herd (or getting very close) sends the whole herd bounding away.
      if (h.flee <= 0) {
        for (const g of h.members) {
          if (g.state !== 'alive') continue;
          const d = Math.hypot(g.x - ctx.px, g.z - ctx.pz);
          if (d < 6 || (d < 25 && ctx.speed > 6)) { bolt(h, ctx.px, ctx.pz); break; }
        }
      }
      if (h.flee > 0) {
        h.flee -= dt;
        if (h.flee <= 0) {
          let sx = 0, sz = 0, n = 0;
          for (const g of h.members) if (g.state === 'alive') { sx += g.x; sz += g.z; n++; }
          if (n) { h.cx = sx / n; h.cz = sz / n; }
          h.tx = h.cx; h.tz = h.cz;
          for (const g of h.members) if (g.state === 'alive') { g.ox = g.x - h.cx; g.oz = g.z - h.cz; }
        }
      } else {
        // The herd drifts slowly while grazing.
        const dx = h.tx - h.cx, dz = h.tz - h.cz, d = Math.hypot(dx, dz);
        if (d < 1) {
          for (let k = 0; k < 10; k++) {
            const a = rand() * TAU, r = 10 + rand() * 25, x = h.cx + Math.sin(a) * r, z = h.cz + Math.cos(a) * r;
            if (okGaz(x, z) && okGaz((x + h.cx) / 2, (z + h.cz) / 2)) { h.tx = x; h.tz = z; break; }
          }
        } else { h.cx += (dx / d) * 0.3 * dt; h.cz += (dz / d) * 0.3 * dt; }
      }
    }

    gazP.begin();
    for (const g of gaz) {
      const h = g.herd;
      if (g.state !== 'alive') { drawFallen(g, dt); continue; }
      let vx = 0, vz = 0, want = 0;
      if (h.flee > 0) {
        // Bound away, swerving around water and steep ground.
        let a = Math.atan2(h.fx, h.fz) + 0.25 * Math.sin(g.ph);
        for (let k = 0; k < 8; k++) {
          const px = g.x + Math.sin(a) * 6, pz = g.z + Math.cos(a) * 6;
          if (okGaz(px, pz) && Math.abs(env.height(px, pz) - env.height(g.x, g.z)) < 4) break;
          a += (k % 2 ? -1 : 1) * 0.5 * (k + 1);
        }
        want = 11; vx = Math.sin(a); vz = Math.cos(a);
      } else {
        const tx = h.cx + g.ox, tz = h.cz + g.oz, dx = tx - g.x, dz = tz - g.z, d = Math.hypot(dx, dz);
        if (d > 0.6) { want = Math.min(1.2, d * 0.6); vx = dx / d; vz = dz / d; }
      }
      g.speed = lerp(g.speed, want, 1 - Math.exp(-(want > g.speed ? 5 : 3) * dt));
      g.vx = vx * g.speed; g.vz = vz * g.speed;
      if (g.speed > 0.05) {
        const nx = g.x + vx * g.speed * dt, nz = g.z + vz * g.speed * dt;
        if (okGaz(nx, nz)) { g.x = nx; g.z = nz; }
        if (vx || vz) g.yaw += angDiff(g.yaw, Math.atan2(vx, vz)) * (1 - Math.exp(-6 * dt));
      }
      // Trunks and rocks are solid for gazelles too.
      if (env.colliders) {
        for (const c of env.colliders(g.x, g.z)) {
          const ox = g.x - c.x, oz = g.z - c.z, min = c.r + PLAYER_RADIUS, d2 = ox * ox + oz * oz;
          if (d2 < min * min && d2 > 1e-6) { const d = Math.sqrt(d2); g.x = c.x + (ox / d) * min; g.z = c.z + (oz / d) * min; }
        }
      }
      // Head: graze (down), look up at a nearby explorer, up while running.
      const dpl = Math.hypot(g.x - ctx.px, g.z - ctx.pz);
      g.graze -= dt;
      if (g.graze < -4) g.graze = 3 + rand() * 6;
      const alert = dpl < 25 && h.flee <= 0;
      const headTarget = g.speed > 0.6 || alert ? 0 : g.graze > 0 ? 1.9 : 0.15;
      g.head = lerp(g.head, headTarget, 1 - Math.exp(-4 * dt));
      if (alert) g.yaw += angDiff(g.yaw, Math.atan2(ctx.px - g.x, ctx.pz - g.z)) * (1 - Math.exp(-1.5 * dt)) * 0.5;

      if (!near(g.x, g.z, 300)) continue;
      const run = g.speed > 4;
      g.stride += dt * (run ? 10 : g.speed * 4.5);
      const bound = run ? 0.35 * Math.abs(Math.sin(g.stride)) : 0;
      const y = env.height(g.x, g.z);
      pose(M, g.x, y + bound, g.z, g.yaw, run ? 0.12 * Math.cos(g.stride) : -0.05 * g.head, 0, g.s);
      gazP.put('body', M);
      gazP.put('head', M, joint(L, 0, 0.98, 0.36, g.head, 0, 0));
      const amp = run ? 0.9 : Math.min(0.5, g.speed * 0.45);
      const swing = Math.sin(g.stride) * amp;
      const legs = run
        ? [[0.12, 0.34, swing], [-0.12, 0.34, swing * 0.9], [0.12, -0.34, -swing], [-0.12, -0.34, -swing * 0.9]]
        : [[0.12, 0.34, swing], [-0.12, 0.34, -swing], [0.12, -0.34, -swing], [-0.12, -0.34, swing]];
      for (const [lx, lz, a] of legs) gazP.put('leg', M, joint(L, lx, 0.78, lz, a, 0, 0));
    }
    gazP.end();
  }

  const api = {
    update(dt) {
      updateCrabs(dt, ctx.t);
      updateGazelles(dt, ctx.t);
    },
    targets(out) {
      for (const c of crabs) if (c.state === 'alive') out.push({ id: 'crabe', x: c.x, y: c.y, z: c.z, r: 6 });
      for (const g of gaz) if (g.state === 'alive') out.push({ id: 'gazelle', x: g.x, y: env.height(g.x, g.z), z: g.z, r: 40 });
    },
    /** Game within d metres of (x, z): {id, x, y (body), z, vx, vz, o, src}. */
    prey(out, x, z, d) {
      for (const c of crabs) if (c.state === 'alive' && Math.abs(c.x - x) < d && Math.abs(c.z - z) < d) out.push(api.track({ id: 'crabe', o: c, src: api }));
      for (const g of gaz) if (g.state === 'alive' && Math.abs(g.x - x) < d && Math.abs(g.z - z) < d) out.push(api.track({ id: 'gazelle', o: g, src: api }));
    },
    /** Refresh where an animal is now (and whether it still stands). */
    track(e) {
      const o = e.o;
      if (e.id === 'crabe') {
        e.x = o.x; e.z = o.z; e.y = Math.max(o.y, -0.1) + 0.12;
        e.vx = o.move > 0 ? o.vx : 0; e.vz = o.move > 0 ? o.vz : 0;
      } else {
        e.x = o.x; e.z = o.z; e.y = env.height(o.x, o.z) + (o.state === 'alive' ? 0.86 * o.s : 0.25);
        e.vx = o.state === 'alive' ? o.vx : 0; e.vz = o.state === 'alive' ? o.vz : 0;
      }
      e.alive = o.state === 'alive';
      e.gone = o.state === 'gone';
      return e;
    },
    /** A hit: the animal falls where it stands; a gazelle's herd bolts away from (fx, fz). */
    kill(o, fx, fz) {
      if (o.state !== 'alive') return false;
      o.state = 'dead'; o.deadT = 0;
      if (o.herd) { o.side = rand() < 0.5 ? -1 : 1; o.speed = 0; bolt(o.herd, fx, fz); }
      else { o.move = 0; }
      return true;
    },
    /** Carcasses lying around: {id, x, y, z, o, src}. */
    carcasses(out) {
      for (const c of crabs) if (c.state === 'dead') out.push({ id: 'crabe', x: c.x, y: c.y, z: c.z, o: c, src: api });
      for (const g of gaz) if (g.state === 'dead' && g.deadT > 0.4) out.push({ id: 'gazelle', x: g.x, y: env.height(g.x, g.z), z: g.z, o: g, src: api });
    },
    /** A carcass butchered or picked up. */
    remove(o) { if (o.state === 'dead') { o.state = 'gone'; o.deadT = 0; } },
    /** A noise at (x, z) (an arrow landing, a fall): the herds within r bolt. */
    scare(x, z, r) {
      for (const h of herds) {
        if (h.flee > 0) continue;
        if (h.members.some((g) => g.state === 'alive' && Math.hypot(g.x - x, g.z - z) < r)) bolt(h, x, z);
      }
    },
  };
  return api;
}
