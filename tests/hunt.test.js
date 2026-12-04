import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { WEAPONS, GAME, GRAVITY, CONE, chooseWeapon, hitChance, pickTarget, solveShot } from '../src/game/hunt.js';
import { createHunting } from '../src/game/hunting.js';
import { ITEMS, TOOLS, COOK, isFood } from '../src/game/items.js';
import { createInventory } from '../src/game/inventory.js';
import { findAction, rawCount } from '../src/game/play.js';
import { ACTIONS } from '../src/player/anim.js';
import { createFauna } from '../src/fauna/index.js';
import { buildHeightfield, sampleHeight } from '../src/world/terrain.js';
import { waveHeightAt } from '../src/world/ocean.js';

describe('weapons and aim', () => {
  it('picks the spear close by and for fish, the bow far away', () => {
    const both = { arc: true, lance: true };
    expect(chooseWeapon('gazelle', 5, both)).toBe('lance');
    expect(chooseWeapon('gazelle', 20, both)).toBe('arc');
    expect(chooseWeapon('gazelle', 20, { arc: false, lance: true })).toBe(null);
    expect(chooseWeapon('gazelle', 12, { arc: false, lance: true })).toBe('lance');
    expect(chooseWeapon('gazelle', WEAPONS.arc.range + 1, both)).toBe(null);
    expect(chooseWeapon('poissons', 6, { arc: true, lance: false })).toBe(null);
    expect(chooseWeapon('poissons', 6, both)).toBe('lance');
  });

  it('hits more often up close and on a still animal', () => {
    expect(hitChance('arc', 5)).toBeGreaterThan(hitChance('arc', 30));
    expect(hitChance('arc', 15, 0)).toBeGreaterThan(hitChance('arc', 15, 11));
    for (const d of [0, 10, 40]) for (const v of [0, 20]) {
      const p = hitChance('lance', d, v);
      expect(p).toBeGreaterThanOrEqual(0.25);
      expect(p).toBeLessThanOrEqual(0.96);
    }
  });

  it('aims at the nearest game in the view, not behind, not hidden', () => {
    const prey = [
      { id: 'gazelle', x: 0, y: 1, z: 20, vx: 0, vz: 0 },
      { id: 'gazelle', x: 0, y: 1, z: 12, vx: 0, vz: 0 },
      { id: 'gazelle', x: 0, y: 1, z: -5, vx: 0, vz: 0 }, // behind
      { id: 'gazelle', x: 10, y: 1, z: 10, vx: 0, vz: 0 }, // 45° off: out of the cone
    ];
    const c = { x: 0, y: 1.5, z: 0, fx: 0, fz: 1, prey, has: { arc: true, lance: false } };
    expect(pickTarget(c).prey).toBe(prey[1]);
    expect(pickTarget({ ...c, clear: (p) => p !== prey[1] }).prey).toBe(prey[0]);
    expect(pickTarget({ ...c, fz: -1 })).toMatchObject({ prey: prey[2], weapon: 'arc' }); // turning round
    expect(pickTarget({ ...c, fz: -1, has: { arc: true, lance: true } })).toMatchObject({ prey: prey[2], weapon: 'lance' });
    expect(pickTarget({ ...c, has: { arc: false, lance: false } })).toBe(null);
    expect(CONE).toBeLessThan(Math.PI / 4);
  });

  it('leads a running animal so the shot meets it', () => {
    const from = [0, 1.5, 0], to = [0, 0.9, 20], v = [6, 0];
    const s = solveShot(from, to, v, WEAPONS.arc.speed);
    const T = s.T;
    const x = from[0] + s.vel[0] * T, y = from[1] + s.vel[1] * T - 0.5 * GRAVITY * T * T, z = from[2] + s.vel[2] * T;
    expect(x).toBeCloseTo(to[0] + v[0] * T, 3);
    expect(z).toBeCloseTo(to[2], 3);
    expect(y).toBeCloseTo(to[1], 3);
    expect(T).toBeGreaterThan(0.4);
    expect(T).toBeLessThan(0.7);
  });
});

describe('weapons, game and cooking in the bag', () => {
  it('makes the bow and arrows only with a knife, arrows five at a time', () => {
    expect(TOOLS.arc.needs).toBe('couteau');
    expect(TOOLS.fleche.needs).toBe('couteau');
    expect(TOOLS.fleche.gives).toBe(5);
    expect(TOOLS.couteau.needs).toBeUndefined();
    expect(TOOLS.lance.needs).toBeUndefined();
    for (const id of ['couteau', 'lance', 'arc', 'fleche']) expect(ITEMS[id].name).toBeTruthy();
  });

  it('grills every raw meat into a better meal', () => {
    for (const [raw, done] of Object.entries(COOK)) {
      expect(ITEMS[raw].raw).toBe(true);
      expect(isFood(done)).toBe(true);
      expect(ITEMS[done].food.faim).toBeGreaterThan(ITEMS[raw].food.faim * 3);
    }
    for (const g of Object.values(GAME)) for (const id of Object.keys(g.meat)) expect(COOK[id]).toBeTruthy();
    const inv = createInventory({ viande: 2, poisson: 1, banane: 4 });
    expect(rawCount(inv)).toBe(3);
  });

  const base = { x: 0, z: 0, yaw: 0, tod: 0.5, now: 0, hand: null, pickups: [], plants: [], plantR: () => 0.4, fruit: () => false, cut: () => false, water: [], structures: [] };
  it('butchers a gazelle with the knife in hand, picks up a crab with free hands', () => {
    const g = { id: 'gazelle', x: 0, z: 1.2 };
    expect(findAction({ ...base, carcasses: [g], hand: 'couteau' })).toMatchObject({ kind: 'skin', label: 'Dépecer la gazelle' });
    expect(findAction({ ...base, carcasses: [g] })).toBe(null);
    expect(findAction({ ...base, carcasses: [{ id: 'crabe', x: 0.5, z: 0.5 }] })).toMatchObject({ kind: 'collect' });
    expect(findAction({ ...base, carcasses: [{ id: 'crabe', x: 0.5, z: 0.5 }], hand: 'arc' })).toBe(null);
    expect(findAction({ ...base, carcasses: [{ id: 'gazelle', x: 0, z: 6 }], hand: 'couteau' })).toBe(null);
  });

  it('grills at a lit campfire whatever is in hand, before sitting', () => {
    const fire = { type: 'feu', x: 0, z: 2, rot: 0, done: true };
    expect(findAction({ ...base, structures: [fire], raw: 2, hand: 'lance' })).toMatchObject({ kind: 'cook', label: 'Faire griller (2)' });
    expect(findAction({ ...base, structures: [fire], raw: 0 }).kind).toBe('sit');
    expect(findAction({ ...base, structures: [{ ...fire, done: false }], raw: 2 }).kind).toBe('build');
  });

  it('gives each hunting gesture one impact, inside its length', () => {
    for (const n of ['shoot', 'throw', 'skin', 'cook']) {
      const a = ACTIONS[n];
      expect(a.hits(0)).toBe(0);
      expect(a.hits(a.dur)).toBe(1);
    }
  });
});

const hf = buildHeightfield();
const env = { height: (x, z) => sampleHeight(hf, x, z), wave: (x, z, t) => waveHeightAt(x, z, t, Math.max(0, -sampleHeight(hf, x, z))), t: 0 };
function run(fauna, clock, secs, p) {
  for (let i = 0; i < Math.round(secs * 20); i++) { clock.t += 0.05; env.t = clock.t; fauna.update(0.05, clock.t, p, 0.5); }
}
function farFrom(x, z) { // a standing place far away on land
  for (let r = 200; r < 700; r += 30) for (let a = 0; a < 12; a++) {
    const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
    if (env.height(px, pz) > 1) return [px, env.height(px, pz), pz];
  }
  return [0, 0, 0];
}

describe('game animals', () => {
  it('a gazelle shot down lies there, the herd bolts, and a new one comes back later', () => {
    const fauna = createFauna(new THREE.Scene(), env);
    const clock = { t: 0 };
    run(fauna, clock, 1, [0, 0, 0]);
    const all = fauna.prey(0, 0, 2000).filter((e) => e.id === 'gazelle');
    expect(all.length).toBe(18);
    const e = all[0];
    const mates = all.filter((m) => m.o.herd === e.o.herd && m !== e);
    const near = [e.x + 20, env.height(e.x + 20, e.z), e.z];
    run(fauna, clock, 0.2, near);
    fauna.track(e);
    expect(fauna.kill(e, near[0], near[2])).toBe(true);
    expect(fauna.kill(e, near[0], near[2])).toBe(false);
    const before = mates.map((m) => [m.o.x, m.o.z]);
    run(fauna, clock, 2, near);
    const moved = mates.filter((m, i) => Math.hypot(m.o.x - before[i][0], m.o.z - before[i][1]) > 5).length;
    expect(moved).toBeGreaterThanOrEqual(4);
    const c = fauna.carcasses().find((k) => k.o === e.o);
    expect(c).toBeTruthy();
    expect(Math.hypot(c.x - e.x, c.z - e.z)).toBeLessThan(0.01);
    expect(fauna.targets().filter((t) => t.id === 'gazelle').length).toBe(17);
    fauna.remove(c);
    expect(fauna.carcasses().find((k) => k.o === e.o)).toBeFalsy();
    // Far away for a while: it comes back.
    run(fauna, clock, 250, farFrom(e.x, e.z));
    expect(fauna.prey(0, 0, 2000).filter((m) => m.id === 'gazelle').length).toBe(18);
  });

  it('crabs fall on their backs; fish are caught one at a time', () => {
    const fauna = createFauna(new THREE.Scene(), env);
    const clock = { t: 0 };
    run(fauna, clock, 1, [0, 0, 0]);
    const crab = fauna.prey(0, 0, 2000).find((e) => e.id === 'crabe');
    expect(fauna.kill(crab, crab.x + 8, crab.z)).toBe(true);
    expect(fauna.carcasses().some((k) => k.id === 'crabe' && k.o === crab.o)).toBe(true);
    const school = fauna.prey(0, 0, 2000).find((e) => e.id === 'poissons');
    const n0 = school.o.fish.length - school.o.caught;
    expect(fauna.kill(school, school.x + 8, school.z)).toBe(true);
    expect(school.o.fish.length - school.o.caught).toBe(n0 - 1);
    expect(fauna.carcasses().some((k) => k.id === 'poissons')).toBe(false);
  });
});

describe('arrows and the spear in flight', () => {
  // A flat meadow with one gazelle standing 15 m ahead.
  function world(rand) {
    const g = { x: 0, z: 15, alive: true };
    const fauna = {
      prey: () => [{ id: 'gazelle', o: g, src: null, x: g.x, y: 0.9, z: g.z, vx: 0, vz: 0, alive: g.alive }].filter((e) => e.alive),
      track: (e) => { e.x = g.x; e.z = g.z; e.y = g.alive ? 0.9 : 0.25; e.alive = g.alive; e.gone = false; return e; },
      kill: () => { if (!g.alive) return false; g.alive = false; return true; },
      scare() {}, splash() {}, carcasses: () => [], remove() {},
    };
    const inv = createInventory({ arc: 1, fleche: 3, lance: 1 });
    const player = { pos: [0, 0, 0], yaw: 0 };
    const said = [];
    const held = { id: 'arc' };
    const hunt = createHunting({
      scene: new THREE.Scene(), fauna, player, inv, ground: () => 0, audio: { sfx() {} },
      gains: (t) => said.push(t), toast: (m, i, n) => said.push(`${m} ${n}`), look: () => [0, 1], rand: () => rand, hand: () => held.id,
    });
    return { g, inv, player, hunt, said, held };
  }
  const step = (h, secs, can = true) => { for (let i = 0; i < Math.round(secs * 30); i++) h.update(1 / 30, can); };

  it('aims, shoots and brings the gazelle down', () => {
    const { g, inv, hunt, said } = world(0);
    step(hunt, 0.2);
    expect(hunt.aim.weapon).toBe('arc');
    hunt.lock();
    const s = hunt.release([0, 1.45, 0.6]);
    expect(s.hit).toBe(true);
    expect(inv.count('fleche')).toBe(2);
    step(hunt, 1);
    expect(g.alive).toBe(false);
    expect(s.state).toBe('carcass');
    expect(said.join(' ')).toMatch(/Touché/);
  });

  it('a missed arrow sticks in the ground and is picked up again', () => {
    const { g, inv, player, hunt } = world(0.99);
    step(hunt, 0.2);
    hunt.lock();
    const s = hunt.release([0, 1.45, 0.6]);
    expect(s.hit).toBe(false);
    step(hunt, 2);
    expect(g.alive).toBe(true);
    expect(s.state).toBe('stuck');
    expect(inv.count('fleche')).toBe(2);
    player.pos = [s.pos.x + 0.5, 0, s.pos.z];
    step(hunt, 0.1);
    expect(inv.count('fleche')).toBe(3);
    expect(hunt.shots.length).toBe(0);
  });

  it('only the weapon in hand aims', () => {
    const { hunt, held } = world(0);
    held.id = null;
    step(hunt, 0.2);
    expect(hunt.aim).toBe(null);
    held.id = 'torche';
    step(hunt, 0.2);
    expect(hunt.aim).toBe(null);
    held.id = 'lance';
    step(hunt, 0.2);
    expect(hunt.aim.weapon).toBe('lance'); // 15 m: just within the spear's reach
    held.id = 'arc';
    step(hunt, 0.2);
    expect(hunt.aim.weapon).toBe('arc');
  });

  it('the thrown spear must be fetched before the next throw', () => {
    const { inv, player, hunt, held } = world(0.99);
    held.id = 'lance';
    player.pos = [0, 0, 4]; // 11 m away: spear range
    step(hunt, 0.2);
    expect(hunt.aim.weapon).toBe('lance');
    hunt.lock();
    const s = hunt.release([0, 1.7, 4.5]);
    expect(hunt.spearOut).toBe(true);
    step(hunt, 2);
    expect(hunt.aim).toBe(null); // no spear in hand, no bow: nothing to aim with
    player.pos = [s.pos.x, 0, s.pos.z - 1];
    step(hunt, 0.2);
    expect(hunt.spearOut).toBe(false);
    expect(inv.count('lance')).toBe(1);
  });
});

describe('shots on a slow phone', () => {
  it('lands on the animal and in the ground even with long frames', () => {
    for (const r of [0, 0.99]) {
      const g = { x: 3, z: 25, alive: true };
      const fauna = {
        prey: () => (g.alive ? [{ id: 'gazelle', o: g, x: g.x, y: 0.9, z: g.z, vx: 0, vz: 0, alive: true }] : []),
        track: (e) => { e.x = g.x; e.z = g.z; e.y = g.alive ? 0.9 : 0.25; e.alive = g.alive; return e; },
        kill: () => { g.alive = false; return true; }, scare() {}, splash() {}, carcasses: () => [], remove() {},
      };
      const hunt = createHunting({
        scene: new THREE.Scene(), fauna, player: { pos: [0, 0, 0] }, inv: createInventory({ arc: 1, fleche: 2 }), ground: () => 0,
        audio: { sfx() {} }, gains() {}, toast() {}, look: () => [0, 1], rand: () => r, hand: () => 'arc',
      });
      hunt.update(0.1, true);
      hunt.lock();
      const s = hunt.release([0, 1.45, 0.6]);
      for (let i = 0; i < 30; i++) hunt.update(0.1, false);
      if (r === 0) {
        expect(s.state).toBe('carcass');
        expect(Math.hypot(s.pos.x - g.x, s.pos.z - g.z)).toBeLessThan(0.35);
      } else {
        expect(s.state).toBe('stuck');
        expect(s.pos.y).toBeGreaterThan(-0.2);
        expect(s.pos.y).toBeLessThan(0.05);
      }
    }
  });
});
