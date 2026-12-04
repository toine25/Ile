import { describe, it, expect } from 'vitest';
import { ITEMS, TOOLS, GOURD, isFood } from '../src/game/items.js';
import { createInventory, STACK } from '../src/game/inventory.js';
import { createSurvival, RATES, FAINT_AFTER, LOW } from '../src/game/survival.js';
import { BUILDINGS, BUILD_ORDER, PIER, lockReason, canPlace, footprint } from '../src/game/build.js';
import { findAction, suggestHand, placementFor, distToBuilding, REACH } from '../src/game/play.js';
import { pickupsInCell, FRUIT, CHOP, TOO_BIG, PICKUP_CELL, bearsFruit, plantKey } from '../src/world/resources.js';
import { partsOf, localFloor, toWorld, toLocal, createStructures } from '../src/world/structures.js';
import { createDayCycle } from '../src/game/daycycle.js';
import { ACTIONS } from '../src/player/anim.js';
import { DAY_LENGTH } from '../src/config.js';

const flat = (h = 2) => ({ height: () => h, colliders: { query: () => [] }, structures: [], blocked: () => false });

describe('bag', () => {
  it('adds, removes and pays whole costs only', () => {
    const inv = createInventory();
    expect(inv.add('branche', 3)).toBe(3);
    inv.add('pierre', 1);
    expect(inv.has({ branche: 2, pierre: 1 })).toBe(true);
    expect(inv.missing({ branche: 5, fibre: 1 })).toEqual({ branche: 2, fibre: 1 });
    expect(inv.pay({ branche: 2, fibre: 1 })).toBe(false);
    expect(inv.count('branche')).toBe(3);
    expect(inv.pay({ branche: 2, pierre: 1 })).toBe(true);
    expect(inv.toJSON()).toEqual({ branche: 1 });
    expect(inv.remove('branche', 2)).toBe(false);
    expect(inv.remove('branche')).toBe(true);
    expect(inv.list()).toEqual([]);
  });

  it('caps each stack and ignores unknown things', () => {
    const inv = createInventory({ buche: 98, licorne: 3, pierre: -2 });
    expect(inv.add('buche', 5)).toBe(1);
    expect(inv.count('buche')).toBe(STACK);
    expect(inv.add('licorne')).toBe(0);
    expect(inv.toJSON()).toEqual({ buche: STACK });
  });

  it('tells the listeners when it changes', () => {
    const inv = createInventory();
    let n = 0;
    inv.onChange(() => n++);
    inv.add('fibre');
    inv.pay({ fibre: 1 });
    expect(n).toBe(2);
  });
});

describe('gentle survival', () => {
  it('thirst empties in about a day of calm play, hunger in about two', () => {
    const s = createSurvival();
    for (let t = 0; t < DAY_LENGTH; t += 1) s.step(1, {});
    expect(s.soif).toBeLessThan(0.02);
    expect(s.faim).toBeGreaterThan(0.45);
    expect(s.faim).toBeLessThan(0.55);
    expect(RATES.soif).toBeGreaterThan(RATES.faim);
  });

  it('slows down when a gauge is low, faints after a while with one empty, and wakes up safe', () => {
    const s = createSurvival({ soif: 0.1 });
    expect(s.speedMul()).toBeLessThan(1);
    s.set('soif', 0);
    expect(s.speedMul()).toBeLessThan(0.7);
    expect(s.canRun()).toBe(false);
    let ev = null, t = 0;
    while (!ev && t < 100) { ev = s.step(0.5, {}); t += 0.5; }
    expect(ev).toBe('faint');
    expect(t).toBeCloseTo(FAINT_AFTER, 0);
    s.wake();
    expect(s.soif).toBeGreaterThan(LOW);
    expect(s.speedMul()).toBe(1);
  });

  it('rests by the fire, sleeps the night, eats and drinks', () => {
    const s = createSurvival({ energie: 0.3, faim: 0.5, soif: 0.5 });
    s.step(30, { resting: true });
    expect(s.energie).toBeGreaterThan(0.6);
    s.sleep();
    expect(s.energie).toBe(1);
    expect(s.eat('banane')).toBe(true);
    expect(s.eat('pierre')).toBe(false);
    const before = s.soif;
    s.eat('coco');
    expect(s.soif).toBeGreaterThan(before);
    s.drink(1);
    expect(s.soif).toBe(1);
  });

  it('stops entirely in « mode balade »', () => {
    const s = createSurvival({ enabled: false, soif: 0 });
    expect(s.step(5000, { running: true })).toBe(null);
    expect(s.soif).toBe(0);
    expect(s.speedMul()).toBe(1);
    expect(s.canRun()).toBe(true);
    expect(s.toJSON().enabled).toBe(false);
  });
});

describe('recipes', () => {
  it('everything can be made from what the island gives', () => {
    const lying = ['branche', 'pierre', 'fibre', 'palme', 'coco'];
    const gives = new Set([...lying, ...Object.values(FRUIT).map((f) => f.item), ...Object.values(CHOP).flatMap((c) => Object.keys(c.give)), 'patate']);
    for (const [id, t] of Object.entries(TOOLS)) for (const k of Object.keys(t.cost)) expect(gives.has(k), `${id} needs ${k}`).toBe(true);
    for (const [id, b] of Object.entries(BUILDINGS)) for (const k of Object.keys(b.cost)) expect(gives.has(k), `${id} needs ${k}`).toBe(true);
    for (const id of gives) expect(ITEMS[id], id).toBeTruthy();
  });

  it('the first fire needs nothing but what lies on the ground', () => {
    const lying = new Set(['branche', 'pierre', 'fibre', 'palme', 'coco']);
    for (const id of ['feu', 'torche']) {
      expect(BUILDINGS[id].tool).toBe(null);
      for (const k of Object.keys(BUILDINGS[id].cost)) expect(lying.has(k)).toBe(true);
    }
    for (const id of ['hache', 'marteau']) for (const k of Object.keys(TOOLS[id].cost)) expect(lying.has(k)).toBe(true);
  });

  it('names the tools and food in French and knows what is food', () => {
    for (const [id, t] of Object.entries(TOOLS)) expect(ITEMS[id].kind).toBe(t.gives ? 'ammo' : 'tool');
    expect(isFood('banane')).toBe(true);
    expect(isFood('hache')).toBe(false);
    expect(GOURD.sips).toBeGreaterThan(1);
  });

  it('locks the big buildings until there is a workbench and a hammer', () => {
    const inv = createInventory({ buche: 99, palme: 99, fibre: 99, pierre: 99, branche: 99 });
    expect(lockReason('cabane', inv, [])).toMatch(/établi/);
    expect(lockReason('abri', inv, [])).toMatch(/marteau/);
    inv.add('marteau');
    expect(lockReason('abri', inv, [])).toBe(null);
    expect(lockReason('cabane', inv, [{ type: 'etabli', done: false }])).toMatch(/établi/);
    expect(lockReason('cabane', inv, [{ type: 'etabli', done: true }])).toBe(null);
    expect(lockReason('feu', createInventory({ branche: 1 }), [])).toMatch(/ressources/);
    expect(BUILD_ORDER.length).toBe(12);
  });
});

describe('placing a building', () => {
  it('fits on flat dry ground and stands at its height', () => {
    const r = canPlace('cabane', 10, 10, 0, flat(3));
    expect(r.ok).toBe(true);
    expect(r.base).toBe(3);
  });

  it('refuses water, steep slopes, trunks, landmarks and other buildings', () => {
    expect(canPlace('abri', 0, 0, 0, flat(0.1)).reason).toMatch(/eau/);
    const steep = { ...flat(), height: (x) => x * 0.8 };
    expect(canPlace('cabane', 10, 0, 0, steep).ok).toBe(false);
    const tree = { ...flat(), colliders: { query: () => [{ x: 0.5, z: 0, r: 0.4 }] } };
    expect(canPlace('cabane', 0, 0, 0, tree).reason).toMatch(/arbre/);
    expect(canPlace('feu', 0, 0, 0, { ...flat(), blocked: () => true }).ok).toBe(false);
    const near = { ...flat(), structures: [{ type: 'cabane', x: 4, z: 0, rot: 0 }] };
    expect(canPlace('abri', 0, 0, 0, near).reason).toMatch(/construction/);
    expect(canPlace('abri', 12, 0, 0, near).ok).toBe(true);
  });

  it('lets stilts stand on a slope the cabin cannot', () => {
    const slope = { ...flat(), height: (x) => 5 + x * 0.3 };
    expect(canPlace('cabane', 0, 0, 0, slope).ok).toBe(false);
    const r = canPlace('maison', 0, 0, 0, slope);
    expect(r.ok).toBe(true);
    expect(r.base).toBeCloseTo(5 + 4 * 0.3, 1);
  });

  it('starts a pier at the water’s edge and sends it out over the sea', () => {
    const shore = { ...flat(), height: (x, z) => 0.5 - z * 0.3 }; // the sea lies toward +z
    const r = canPlace('ponton', 0, 0, 0, shore);
    expect(r.ok).toBe(true);
    expect(r.base).toBe(0);
    expect(canPlace('ponton', 0, 0, Math.PI, shore).ok).toBe(false); // pointing inland
    expect(canPlace('ponton', 0, -10, 0, shore).ok).toBe(false); // too far from the water
    expect(footprint('ponton', 0, 0, 0).some(([, z]) => z > PIER.length - 1)).toBe(true);
  });

  it('turns a new building to face the explorer', () => {
    for (const yaw of [0, 1, -2.5]) {
      const p = placementFor('cabane', 0, 0, yaw, 0);
      const front = toWorld(p, 0, 5); // 5 m out of its door
      expect(Math.hypot(front.x, front.z)).toBeLessThan(Math.hypot(p.x, p.z));
      const pier = placementFor('ponton', 0, 0, yaw, 0);
      const end = toWorld(pier, 0, PIER.length);
      expect(end.x * Math.sin(yaw) + end.z * Math.cos(yaw)).toBeGreaterThan(PIER.length);
    }
  });
});

describe('what lies on the ground', () => {
  const height = (x, z) => (Math.hypot(x, z) < 300 ? 5 : -3);
  const biome = (x) => (x < 0 ? 'jungle' : 'plage');

  it('is the same every time and never in the sea', () => {
    const a = pickupsInCell(3, -2, height, biome), b = pickupsInCell(3, -2, height, biome);
    expect(a).toEqual(b);
    let n = 0;
    for (let i = -40; i < 40; i++) for (let j = -40; j < 40; j++) {
      for (const p of pickupsInCell(i, j, height, biome)) {
        n++;
        expect(height(p.x, p.z)).toBeGreaterThan(0);
        expect(Math.floor(p.x / PICKUP_CELL)).toBe(i);
      }
    }
    expect(n).toBeGreaterThan(500);
  });

  it('gives coconuts and palm leaves on the beach, never in the jungle', () => {
    const items = (sx) => {
      const out = new Set();
      for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) for (const p of pickupsInCell(sx * i, j, height, biome)) out.add(p.item);
      return out;
    };
    expect(items(1).has('coco')).toBe(true);
    expect(items(-1).has('coco')).toBe(false);
    expect(items(-1).has('branche')).toBe(true);
  });

  it('only some fruit trees bear fruit, the giants never fall to the axe', () => {
    const trees = Array.from({ length: 400 }, (_, k) => ({ type: 'cocotier', x: k * 3.1, z: k * 1.7 }));
    const share = trees.filter(bearsFruit).length / trees.length;
    expect(share).toBeGreaterThan(0.6);
    expect(share).toBeLessThan(0.9);
    expect(bearsFruit({ type: 'cocotier', x: 1, z: 2, giant: true })).toBe(false);
    for (const t of TOO_BIG) expect(CHOP[t]).toBeUndefined();
    expect(plantKey({ type: 'pin', x: 3.14159, z: -2 })).toBe('pin@31,-20');
  });
});

describe('the action button', () => {
  const base = {
    x: 0, z: 0, yaw: 0, tod: 0.5, now: 2, pickups: [], plants: [], plantR: () => 0.4,
    fruit: () => false, cut: () => false, hand: null, water: [], structures: [], thirsty: true, tired: false, gourdLow: false,
  };

  it('offers nothing when nothing is near', () => {
    expect(findAction(base)).toBe(null);
  });

  it('picks up what lies within reach, the closest first, with free hands only', () => {
    const pickups = [{ id: 'a', item: 'pierre', x: 1.5, z: 0 }, { id: 'b', item: 'branche', x: 0, z: 0.8 }, { id: 'c', item: 'fibre', x: 5, z: 0 }];
    const a = findAction({ ...base, pickups });
    expect(a.kind).toBe('pickup');
    expect(a.target.id).toBe('b');
    expect(a.label).toMatch(/branche/);
    for (const hand of ['hache', 'arc', 'lance', 'torche']) expect(findAction({ ...base, pickups, hand })).toBe(null);
  });

  it('gathers fruit with free hands, cuts only with the axe in hand', () => {
    const palm = { type: 'cocotier', x: 0, z: 1.5, s: 1 };
    expect(findAction({ ...base, plants: [palm] })).toBe(null);
    expect(findAction({ ...base, plants: [palm], hand: 'hache' }).kind).toBe('chop');
    expect(findAction({ ...base, plants: [palm], fruit: () => true }).kind).toBe('fruit');
    expect(findAction({ ...base, plants: [palm], hand: 'hache', fruit: () => true }).kind).toBe('chop');
    expect(findAction({ ...base, plants: [palm], hand: 'marteau' })).toBe(null);
    expect(findAction({ ...base, plants: [{ ...palm, giant: true }], hand: 'hache' })).toBe(null);
    expect(findAction({ ...base, plants: [palm], hand: 'hache', cut: () => true })).toBe(null);
  });

  it('drinks at fresh water with free hands, fills the gourd when it is in hand', () => {
    const water = [{ x: 0, z: 3, r: 2.6 }];
    expect(findAction({ ...base, water }).kind).toBe('drink');
    expect(findAction({ ...base, water, thirsty: false })).toBe(null);
    expect(findAction({ ...base, water, thirsty: false, gourdLow: true })).toBe(null);
    expect(findAction({ ...base, water, thirsty: false, gourdLow: true, hand: 'gourde' }).label).toBe('Remplir la gourde');
    expect(findAction({ ...base, water, hand: 'arc' })).toBe(null);
  });

  it('builds with the hammer (or bare hands when no tool is needed), sleeps, sits by the fire whatever is in hand', () => {
    const site = { type: 'abri', x: 0, z: 3, rot: 0, done: false };
    expect(findAction({ ...base, structures: [site], hand: 'marteau' }).kind).toBe('build');
    expect(findAction({ ...base, structures: [{ ...site, type: 'feu', z: 2.4 }] }).kind).toBe('build');
    expect(findAction({ ...base, structures: [{ ...site, type: 'cabane' }] })).toBe(null);
    expect(findAction({ ...base, structures: [site], hand: 'arc' })).toBe(null);
    expect(findAction({ ...base, structures: [{ ...site, done: true }], tod: 0.9, hand: 'arc' }).kind).toBe('sleep');
    const abri = { ...site, done: true };
    expect(findAction({ ...base, structures: [abri] })).toBe(null);
    expect(findAction({ ...base, structures: [abri], tod: 0.9 }).kind).toBe('sleep');
    expect(findAction({ ...base, structures: [abri], tired: true }).label).toMatch(/sieste/);
    const fire = { type: 'feu', x: 0, z: 2, rot: 0, done: true };
    expect(findAction({ ...base, structures: [fire] }).kind).toBe('sit');
    const garden = { type: 'potager', x: 0, z: 3, rot: 0, done: true, harvest: 0.5 };
    expect(findAction({ ...base, structures: [garden] }).kind).toBe('harvest');
    expect(findAction({ ...base, structures: [{ ...garden, harvest: 1.5 }] })).toBe(null);
  });

  it('points at the slot that would do something when the hand does nothing here', () => {
    const owned = ['hache', 'marteau', 'couteau', 'arc'];
    const pickups = [{ id: 'b', item: 'branche', x: 0, z: 0.8 }];
    expect(suggestHand({ ...base, pickups, hand: 'arc' }, owned)).toBe(null);
    expect(suggestHand({ ...base, pickups }, owned)).toBe(undefined); // free hands already pick it up
    const site = { type: 'cabane', x: 0, z: 3, rot: 0, done: false };
    expect(suggestHand({ ...base, structures: [site] }, owned)).toBe('marteau');
    expect(suggestHand({ ...base, structures: [site] }, ['hache'])).toBe(undefined); // no hammer yet
    const carcasses = [{ id: 'gazelle', x: 0, z: 1 }];
    expect(suggestHand({ ...base, carcasses, hand: 'arc' }, owned)).toBe('couteau');
    // The axe at work by a tree: no glow, whatever lies around.
    const plants = [{ type: 'palmier', x: 0, z: 1.2 }];
    expect(suggestHand({ ...base, plants, pickups, hand: 'hache' }, owned)).toBe(undefined);
    // Sleeping, sitting and the like come whatever is in hand: they point at nothing.
    const fire = { type: 'feu', x: 0, z: 2, rot: 0, done: true };
    expect(suggestHand({ ...base, structures: [fire], hand: 'arc' }, owned)).toBe(undefined);
    expect(suggestHand({ ...base, structures: [fire], pickups, hand: 'arc' }, owned)).toBe(null);
  });

  it('measures the distance to a pier along its deck', () => {
    const pier = { type: 'ponton', x: 0, z: 0, rot: 0 };
    expect(distToBuilding(pier, 0, 8)).toBeLessThan(0);
    expect(distToBuilding(pier, 3, 8)).toBeCloseTo(3 - PIER.width / 2, 5);
    expect(REACH).toBeGreaterThan(1);
  });
});

describe('buildings', () => {
  it('every kind has stages, pieces and solid circles where it should', () => {
    for (const type of BUILD_ORDER) {
      const P = partsOf(type);
      expect(P.stages, type).toBeGreaterThan(BUILDINGS[type].work > 1 ? 1 : 0);
      expect(P.meshes.length, type).toBeGreaterThan(0);
      if (type !== 'ponton' && type !== 'potager') expect(P.colliders.length, type).toBeGreaterThan(0);
    }
    expect(partsOf('feu').fires.length).toBe(1);
    expect(partsOf('torche').fires.length).toBe(1);
  });

  it('a house has a door one can walk through and a floor inside', () => {
    for (const type of ['cabane', 'maison']) {
      const P = partsOf(type), S = type === 'cabane' ? 2.2 : 2.5;
      const clear = (x, z) => P.colliders.every((c) => Math.hypot(c.x - x, c.z - z) > c.r + 0.35);
      expect(clear(0, S), `${type} door`).toBe(true);
      expect(clear(0, 0), `${type} inside`).toBe(true);
      expect(clear(-S, 0), `${type} wall`).toBe(false);
      expect(localFloor(P.floors, 0, 0)).toBeGreaterThan(0.1);
    }
    expect(localFloor(partsOf('maison').floors, 0, 0)).toBeCloseTo(1.88, 2);
  });

  it('stairs climb to the stilt house and the watchtower; the pier deck stands above the sea', () => {
    const m = partsOf('maison').floors;
    const z0 = 2.5 + 1.5 + 0.15;
    expect(localFloor(m, 0, z0 + 3)).toBeCloseTo(0, 1);
    expect(localFloor(m, 0, z0 + 1.5)).toBeCloseTo(0.94, 1);
    const t = partsOf('tour').floors;
    expect(localFloor(t, 0, 0)).toBeCloseTo(5.58, 2);
    expect(localFloor(partsOf('ponton').floors, 0, 6)).toBeCloseTo(PIER.deck + 0.05, 2);
  });

  it('go up blow by blow, light their fires, and are saved', () => {
    const added = [];
    const cols = { add: (c) => added.push(c) };
    const S = createStructures(cols);
    const s = S.add('feu', 10, 5, 0.5, 2, 0);
    expect(added.length).toBeGreaterThan(0);
    expect(added.every((c) => c.structure)).toBe(true);
    expect(S.flames()).toEqual([]);
    let done = false, n = 0;
    while (!done && n < 50) { done = S.hammer(s); n++; }
    expect(n).toBe(BUILDINGS.feu.work);
    expect(S.flames().length).toBe(1);
    expect(S.hammer(s)).toBe(false);
    const c = S.add('cabane', 30, 30, 1.2, 4, 0);
    expect(S.floor(30, 30)).toBe(-Infinity); // nothing to walk on before the floor is laid
    while (!S.hammer(c));
    expect(S.floor(30, 30)).toBeCloseTo(4.25, 2);
    expect(S.inside(30, 30)).toBe(c);
    expect(S.inside(40, 30)).toBe(null);
    const again = createStructures({ add() {} }, JSON.parse(JSON.stringify(S.toJSON())));
    expect(again.list.map((b) => [b.type, b.done])).toEqual([['feu', true], ['cabane', true]]);
    const l = toLocal(c, ...Object.values(toWorld(c, 1, 2)));
    expect(l.x).toBeCloseTo(1, 6);
    expect(l.z).toBeCloseTo(2, 6);
  });
});

describe('the island clock and the gestures', () => {
  it('counts the days and sleeps until morning', () => {
    const d = createDayCycle(0.9);
    d.update(DAY_LENGTH * 0.2);
    expect(d.n).toBe(1);
    expect(d.now()).toBeCloseTo(1.1, 5);
    d.tod = 0.85;
    d.skipTo(0.27);
    expect(d.n).toBe(2);
    expect(d.tod).toBe(0.27);
  });

  it('lands the blows at fixed times, whatever the frame rate', () => {
    expect(ACTIONS.chop.hits(ACTIONS.chop.dur)).toBe(3);
    expect(ACTIONS.build.hits(ACTIONS.build.dur)).toBe(3);
    expect(ACTIONS.pick.hits(ACTIONS.pick.dur)).toBe(1);
    expect(ACTIONS.pick.hits(0.1)).toBe(0);
    expect(ACTIONS.shake.hits(ACTIONS.shake.dur)).toBeGreaterThan(3);
    for (const k of ['drink', 'eat', 'reach']) expect(ACTIONS[k].hits(ACTIONS[k].dur)).toBe(1);
  });
});

describe('trees, fruit and what was picked up', async () => {
  const THREE = await import('three');
  const { createResources } = await import('../src/world/resources.js');
  const { buildColliders } = await import('../src/world/colliders.js');
  const items = [
    { type: 'cocotier', x: 3, z: 0, s: 1, r: 0, tint: 0 },
    { type: 'pin', x: -4, z: 2, s: 1, r: 0, tint: 0 },
  ];
  const hidden = new Set();
  const vegetation = {
    setHidden: (it, on) => (on ? hidden.add(it) : hidden.delete(it)),
    crown: () => ({ x: 0, z: 0, top: 6 }),
    single: () => ({ group: new THREE.Group(), base: new THREE.Matrix4(), set() {} }),
  };
  const make = (saved) => {
    const colliders = buildColliders(items);
    return { colliders, res: createResources({ items, vegetation, colliders, height: () => 3, biomeOf: () => 'plage' }, saved) };
  };

  it('a felled tree leaves the forest, gives wood, and grows back days later out of sight', () => {
    const { colliders, res } = make();
    const pin = items[1];
    expect(colliders.circlesOf(pin).length).toBe(1);
    const give = res.fell(pin, 0, 0, 0);
    expect(give.buche).toBeGreaterThan(0);
    expect(res.isCut(pin)).toBe(true);
    expect(hidden.has(pin)).toBe(true);
    expect(colliders.query(pin.x, pin.z).some((c) => Math.hypot(c.x - pin.x, c.z - pin.z) < 0.01)).toBe(false);
    expect(res.fell(pin, 0, 0, 0)).toBe(null);
    res.update(3, 0, 0, 1); // a day later, standing close: still cut
    expect(res.isCut(pin)).toBe(true);
    res.update(3, 200, 200, 2.5); // later, far away: it has grown back
    expect(res.isCut(pin)).toBe(false);
    expect(hidden.has(pin)).toBe(false);
  });

  it('fruit comes back the next day, and the save remembers it all', () => {
    const { res } = make();
    const palm = items[0];
    expect(res.hasFruit(palm, 0)).toBe(true); // this palm bears fruit
    const got = res.pickFruit(palm, 0, () => 0);
    expect(got).toEqual({ item: 'coco', n: FRUIT.cocotier.n[0] });
    expect(res.hasFruit(palm, 0.5)).toBe(false);
    expect(res.hasFruit(palm, 1.2)).toBe(true);
    res.fell(items[1], 0.3, 0, 0);
    const again = make(JSON.parse(JSON.stringify(res.toJSON()))).res;
    expect(again.hasFruit(palm, 0.5)).toBe(false);
    expect(again.isCut(items[1])).toBe(true);
  });
});
