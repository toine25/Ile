import { describe, it, expect } from 'vitest';
import { buildPlantGeometries, BLADE_TYPES, BLADE, CARD, CARD_TYPES, HINGED, tubeSides } from '../src/world/plants.js';
import { CARD_CELLS } from '../src/world/leafTextures.js';

const geos = buildPlantGeometries();
const tris = (g) => g.attributes.position.count / 3;
const leafTris = (g) => { let n = 0; const l = g.attributes.aLeaf.array; for (let i = 0; i < l.length; i += 3) if (l[i] > 0.5) n++; return n; };
const uvKinds = (g) => {
  const u = g.attributes.aUV.array, kinds = new Set();
  for (let i = 0; i < u.length; i += 2) kinds.add(u[i] >= 0 ? Math.floor(u[i] / 2) * 2 : u[i]);
  return kinds;
};

const smoothAtSharedVertices = (g) => {
  const p = g.attributes.position.array, n = g.attributes.normal.array, seen = new Map();
  for (let i = 0; i < p.length; i += 3) {
    const k = `${p[i].toFixed(4)},${p[i + 1].toFixed(4)},${p[i + 2].toFixed(4)}`;
    if (!seen.has(k)) { seen.set(k, i); continue; }
    const j = seen.get(k);
    if (Math.hypot(n[i] - n[j], n[i + 1] - n[j + 1], n[i + 2] - n[j + 2]) > 1e-3) return false;
  }
  return true;
};

describe('smooth surfaces', () => {
  it('rocks are one smooth surface with no facets', () => {
    expect(smoothAtSharedVertices(geos.rocher.hi)).toBe(true);
    expect(smoothAtSharedVertices(geos.rocher.lo)).toBe(true);
    expect(tris(geos.rocher.hi)).toBeGreaterThanOrEqual(600);
  });
  it('gives thick trunks more sides up close', () => {
    expect(tubeSides(0.3, 7, true)).toBe(14);
    expect(tubeSides(0.22, 7, true)).toBe(11);
    expect(tubeSides(0.05, 4, true)).toBe(4);
    expect(tubeSides(0.3, 4, false)).toBe(4);
  });
});

describe('plant geometry', () => {
  it('gives every vertex a blade/bark coordinate', () => {
    for (const [type, { hi, lo }] of Object.entries(geos)) for (const g of [hi, lo]) {
      if (!g) continue;
      expect(g.attributes.aUV, type).toBeTruthy();
      expect(g.attributes.aUV.count, type).toBe(g.attributes.position.count);
    }
  });

  it('stays within the iPhone triangle budget', () => {
    for (const [type, { hi, lo }] of Object.entries(geos)) {
      expect(tris(hi), `${type} hi`).toBeLessThanOrEqual(2600);
      if (lo) expect(tris(lo), `${type} lo`).toBeLessThanOrEqual(280);
    }
  });

  it('builds the big canopies from leaves around a shaded leafy heart, the far ones from many clumps', () => {
    expect(leafTris(geos.baobab.hi)).toBeGreaterThanOrEqual(650);
    for (const type of ['feuillu', 'fromager', 'acacia', 'figuier']) {
      expect(leafTris(geos[type].hi), `${type} heart`).toBeGreaterThanOrEqual(80);
      expect(leafTris(geos[type].lo), `${type} far`).toBeGreaterThanOrEqual(100);
    }
  });

  it('grows the big crowns on branches carrying many leaf clusters', () => {
    for (const type of ['feuillu', 'fromager', 'figuier', 'acacia']) expect(geos[type].cards.attributes.position.count / 6, type).toBeGreaterThanOrEqual(130);
  });

  it('lets leaves, not leafy balls, draw the outline of a crown, on branches that reach out to them', () => {
    const p95 = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * 0.95)] || 0; };
    for (const type of ['feuillu', 'fromager', 'figuier', 'acacia']) {
      const { hi, cards } = geos[type];
      const r = (g, keep) => { const p = g.attributes.position.array, u = g.attributes.aUV.array, l = g.attributes.aLeaf.array, out = [];
        for (let i = 0; i < l.length; i++) if (keep(u[i * 2], l[i])) out.push(Math.hypot(p[i * 3], p[i * 3 + 2])); return out; };
      const leaves = p95(r(cards, () => true));
      const balls = p95(r(hi, (u, l) => l > 0.5 && u === -1));
      const wood = p95(r(hi, (u, l) => l < 0.5 && u <= -4 && u >= -5));
      expect(balls, `${type} balls`).toBeLessThan(leaves * 0.8);
      expect(wood, `${type} branches`).toBeGreaterThan(leaves * 0.5);
    }
  });

  it('cuts palm, banana and fern leaves into their own shapes, and only those use cut-out blades', () => {
    expect(uvKinds(geos.cocotier.hi)).toContain(BLADE.palm);
    expect(uvKinds(geos.bananier.hi)).toContain(BLADE.banana);
    expect(uvKinds(geos.fougere.hi)).toContain(BLADE.fern);
    expect(uvKinds(geos.palmier.hi)).toContain(BLADE.palm);
    const CUT = [BLADE.palm, BLADE.banana, BLADE.fern];
    for (const [type, { hi, lo }] of Object.entries(geos)) {
      const cut = [...uvKinds(hi), ...(lo ? uvKinds(lo) : [])].some((k) => CUT.includes(k));
      expect(cut, type).toBe(BLADE_TYPES.has(type));
    }
  });

  it('dresses the leafy crowns with painted leaf sprays, from the right part of the atlas', () => {
    const want = { feuillu: CARD_CELLS.broad, hibiscus: CARD_CELLS.broad, acacia: CARD_CELLS.fine, baobab: CARD_CELLS.fine, pin: CARD_CELLS.needle, fromager: CARD_CELLS.tropical, figuier: CARD_CELLS.tropical, buisson: CARD_CELLS.broad };
    expect(Object.fromEntries(CARD_TYPES)).toEqual(want);
    for (const [type, { cards }] of Object.entries(geos)) {
      if (!(type in want)) { expect(cards, type).toBeNull(); continue; }
      expect(tris(cards), type).toBeGreaterThanOrEqual(24);
      expect(tris(cards), type).toBeLessThanOrEqual(480);
      const u = cards.attributes.aUV.array, l = cards.attributes.aLeaf.array;
      for (let i = 0; i < l.length; i++) {
        const cell = Math.floor((u[i * 2] - CARD) / 2 + 1e-4);
        expect(cell, `${type} cell`).toBe(want[type]);
        expect(u[i * 2 + 1], `${type} v`).toBeGreaterThanOrEqual(0);
        expect(u[i * 2 + 1], `${type} v`).toBeLessThanOrEqual(1);
        expect(l[i], type).toBe(1);
      }
    }
  });

  it('wraps bark around the trunks, but keeps palm and banana stems smooth', () => {
    const bark = (g) => { const u = g.attributes.aUV.array; let n = 0; for (let i = 0; i < u.length; i += 2) if (u[i] <= BLADE.bark && u[i] >= BLADE.bark - 1) n++; return n; };
    for (const type of ['feuillu', 'fromager', 'acacia', 'pin', 'arbremort', 'baobab']) expect(bark(geos[type].hi), type).toBeGreaterThan(0);
    for (const type of ['cocotier', 'bananier']) {
      expect(bark(geos[type].hi), type).toBe(0);
      expect(uvKinds(geos[type].hi), type).toContain(BLADE.smooth);
    }
  });

  it('hangs lianas from the jungle giant', () => {
    const g = geos.fromager.hi, p = g.attributes.position.array, l = g.attributes.aLeaf.array;
    let hanging = 0;
    for (let i = 0; i < l.length; i++) if (l[i] < 0.5 && Math.hypot(p[i * 3], p[i * 3 + 2]) > 3 && p[i * 3 + 1] > 1 && p[i * 3 + 1] < 11) hanging++;
    expect(hanging).toBeGreaterThan(40);
  });

  it('marks rocks as stone so they get no bark', () => {
    expect([...uvKinds(geos.rocher.hi)]).toEqual([BLADE.stone]);
  });

  it('lights the mushroom caps from within, and nothing else', () => {
    for (const [type, { hi, lo }] of Object.entries(geos)) {
      const glow = [...uvKinds(hi), ...(lo ? uvKinds(lo) : [])].includes(BLADE.glow);
      expect(glow, type).toBe(type === 'champignons');
    }
  });

  it('gives the flytrap hinged lobes that close toward each other, and only the flytrap', () => {
    expect([...HINGED]).toEqual(['dionee']);
    const g = geos.dionee.hi, ax = g.attributes.aAxis, pv = g.attributes.aPivot;
    expect(ax && pv).toBeTruthy();
    let hinged = 0, plus = 0, minus = 0;
    for (let i = 0; i < ax.count; i++) {
      const w = ax.getW(i);
      if (w === 0) continue;
      hinged++;
      if (w > 0) plus++; else minus++;
      expect(Math.abs(w)).toBeLessThan(Math.PI / 2);
      expect(Math.hypot(ax.getX(i), ax.getY(i), ax.getZ(i))).toBeCloseTo(1, 4);
    }
    expect(hinged).toBeGreaterThan(200);
    expect(Math.abs(plus - minus)).toBeLessThan(hinged * 0.1);   // two lobes per trap, turning opposite ways
    for (const [type, { hi }] of Object.entries(geos)) if (type !== 'dionee') expect(hi.attributes.aAxis, type).toBeUndefined();
  });

  it('builds pitchers for the pitcher plants: hollow cups taller than wide', () => {
    for (const type of ['nepenthes', 'sarracenie']) {
      const g = geos[type].hi;
      expect(uvKinds(g), type).toContain(BLADE.smooth);
      g.computeBoundingBox();
      expect(g.boundingBox.max.y, type).toBeGreaterThan(0.3);
    }
  });

  it('wraps bark around the new trees and their roots', () => {
    const bark = (g) => { const u = g.attributes.aUV.array; let n = 0; for (let i = 0; i < u.length; i += 2) if (u[i] <= BLADE.bark && u[i] >= BLADE.bark - 1) n++; return n; };
    for (const type of ['figuier', 'tronc']) expect(bark(geos[type].hi), type).toBeGreaterThan(100);
    for (const type of ['palmier', 'bambou']) expect(bark(geos[type].hi), type).toBe(0);
  });
});
