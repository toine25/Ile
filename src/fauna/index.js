// The island's animals. createFauna(scene, env) → {update(dt, t, playerPos, tod), targets()}.
// targets() lists the animals that can be seen right now, each with a discovery radius r.
import * as THREE from 'three';
import { SEED } from '../config.js';
import { mulberry32 } from '../world/noise.js';
import { findSpawn } from '../world/terrain.js';
import { createToonMaterial } from '../world/shading.js';
import { createSpray, isDay } from './common.js';
import { createBirds } from './birds.js';
import { createSea } from './sea.js';
import { createGround } from './ground.js';
import { createInsects } from './insects.js';

export const FAUNA_IDS = ['mouette', 'fou', 'perroquet', 'tortue', 'crabe', 'poissons', 'gazelle', 'flamant', 'papillon', 'luciole', 'dauphin', 'baleine'];

/** Where each animal lives: land (never in water deeper than 0.3 m), sea (never on land), shore, shallow water, or air. */
export const FAUNA_KIND = {
  mouette: 'air', fou: 'air', perroquet: 'air', tortue: 'shore', crabe: 'land', poissons: 'sea',
  gazelle: 'land', flamant: 'shallow', papillon: 'land', luciole: 'land', dauphin: 'sea', baleine: 'sea',
};

export function createFauna(scene, env) {
  const group = new THREE.Group();
  group.name = 'fauna';
  scene.add(group);
  const mats = { solid: createToonMaterial(), thin: createToonMaterial({ doubleSide: true }), bright: createToonMaterial({ emissive: 0.45 }) };
  const ctx = {
    env, rand: mulberry32(SEED ^ 0x5eed), spawn: findSpawn(env.height), spray: null,
    t: 0, tod: 0.5, day: true, px: 0, py: 0, pz: 0, speed: 0,
  };
  ctx.spray = createSpray(group, mats.bright);
  const birds = createBirds(group, mats, ctx);
  const sea = createSea(group, mats, ctx);
  const ground = createGround(group, mats, ctx);
  const insects = createInsects(group, mats, ctx);
  const parts = [birds, sea, ground, insects];
  let last = null;

  return {
    group,
    /** Test helper: make the dolphins or the whale show up now. */
    force(id) { sea.force(id); },
    /** Fireflies size: call with the drawing-buffer height in pixels and the vertical FOV in degrees. */
    resize(pixelHeight, fovDeg) { insects.setScale(pixelHeight / (2 * Math.tan((fovDeg * Math.PI) / 360))); },
    update(dt, t, p, tod) {
      // Explorer speed from successive positions (a teleport counts as standing still).
      if (last && dt > 0) {
        const v = Math.hypot(p[0] - last[0], p[2] - last[2]) / dt;
        ctx.speed += ((v > 30 ? 0 : v) - ctx.speed) * (1 - Math.exp(-10 * dt));
      }
      last = [p[0], p[1], p[2]];
      ctx.px = p[0]; ctx.py = p[1]; ctx.pz = p[2];
      ctx.t = t; ctx.tod = tod; ctx.day = isDay(tod);
      for (const g of parts) g.update(dt);
      ctx.spray.update(dt);
    },
    targets() {
      const out = [];
      for (const g of parts) g.targets(out);
      return out;
    },
    // ---- Hunting (see game/hunt.js) ----
    /** Game within d metres of (x, z): [{id, x, y, z, vx, vz, alive, o, src}]. */
    prey(x, z, d) {
      const out = [];
      ground.prey(out, x, z, d);
      sea.prey(out, x, z, d);
      return out;
    },
    /** Refresh a prey entry to where the animal is now. */
    track: (e) => e.src.track(e),
    /** The shot hits: the animal falls (or a fish is caught); false if it was already down. */
    kill: (e, fromX, fromZ) => e.src.kill(e.o, fromX, fromZ),
    carcasses() {
      const out = [];
      ground.carcasses(out);
      return out;
    },
    /** A carcass butchered or picked up. */
    remove: (c) => c.src.remove(c.o),
    /** Droplets where something meets the water. */
    splash(x, y, z, power = 0.5) { ctx.spray.splash(x, y, z, power); },
    /** Something landed loudly at (x, z): animals within r flee. */
    scare(x, z, r = 14) { ground.scare(x, z, r); sea.scare(x, z, r); },
  };
}
