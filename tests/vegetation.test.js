import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { scatter, plantBase, isPath, pathAt, visibleChunks } from '../src/world/vegetation.js';
import { FLORA } from '../src/world/flora.js';
import { buildColliders } from '../src/world/colliders.js';
import { heightAt, biomeAt } from '../src/world/terrain.js';
import { LANDMARK_POS } from '../src/config.js';
import { lavaFlowAt } from '../src/world/volcanoShape.js';

const items = scatter(7, 0.8);

describe('vegetation scatter', () => {
  it('is deterministic for a seed', () => {
    const again = scatter(7, 0.8);
    expect(again.length).toBe(items.length);
    expect(again.slice(0, 50)).toEqual(items.slice(0, 50));
  });

  it('grows nothing on the old lava flows', () => {
    for (const it of items) expect(lavaFlowAt(it.x, it.z).m, it.type).toBeLessThanOrEqual(0.25);
  });

  it('fits the Moyen budget', () => {
    expect(items.length).toBeGreaterThan(20000);
    expect(items.length).toBeLessThanOrEqual(45000);
  });

  it('puts every plant in a biome that allows it, above water', () => {
    for (const it of items) {
      if (it.giant) continue;
      const h = heightAt(it.x, it.z);
      expect(h).toBeGreaterThanOrEqual(0.3);
      expect(FLORA[it.type].biomes[biomeAt(it.x, it.z, h)] || 0, `${it.type} in ${biomeAt(it.x, it.z, h)}`).toBeGreaterThan(0);
    }
  });

  it('keeps plants off steep slopes (rocks excepted)', () => {
    for (const it of items) {
      if (it.type === 'rocher' || it.giant) continue;
      const e = 2;
      const gx = (heightAt(it.x + e, it.z) - heightAt(it.x - e, it.z)) / (2 * e);
      const gz = (heightAt(it.x, it.z + e) - heightAt(it.x, it.z - e)) / (2 * e);
      expect(Math.atan(Math.hypot(gx, gz)) * 180 / Math.PI).toBeLessThan(42);
    }
  });

  it('has the signature plants of each landscape', () => {
    const inBiome = (type, biome) => items.some((it) => it.type === type && biomeAt(it.x, it.z) === biome);
    expect(inBiome('acacia', 'savane')).toBe(true);
    expect(inBiome('fromager', 'jungle')).toBe(true);
    expect(inBiome('cocotier', 'plage')).toBe(true);
    expect(inBiome('pin', 'foret')).toBe(true);
  });

  it('leaves landmarks clear, except the giant baobab at its place', () => {
    for (const it of items) {
      for (const [id, l] of Object.entries(LANDMARK_POS)) {
        if (it.giant && id === 'baobabgeant') continue;
        expect(Math.hypot(it.x - l.x, it.z - l.z), `${it.type} near ${id}`).toBeGreaterThan(l.clear);
      }
    }
    const giant = items.filter((it) => it.giant);
    expect(giant.length).toBe(1);
    expect(giant[0].type).toBe('baobab');
  });

  it('stands the giant baobab on gentle ground', () => {
    const b = LANDMARK_POS.baobabgeant;
    let mn = Infinity, mx = -Infinity;
    for (let a = 0; a < 16; a++) for (const r of [0, 6, 12]) {
      const h = heightAt(b.x + Math.cos(a * 0.39) * r, b.z + Math.sin(a * 0.39) * r);
      mn = Math.min(mn, h); mx = Math.max(mx, h);
    }
    expect(mx - mn).toBeLessThan(1.5);
  });

  it('never leaves a trunk floating above a slope', () => {
    const ground = { sample: (x, z) => heightAt(x, z) };
    for (const it of items.filter((_, i) => i % 7 === 0)) {
      const r = (FLORA[it.type].collide || 0.2) * it.s * 0.8;
      const y = plantBase((x, z) => ground.sample(x, z), it);
      for (let a = 0; a < 4; a++) {
        expect(y).toBeLessThanOrEqual(heightAt(it.x + Math.cos(a * 1.57) * r, it.z + Math.sin(a * 1.57) * r) + 0.01);
      }
    }
  });

  // Trees per hectare before the wild jungle (same seed and quality): jungle 156, forest 78.
  const TREES = new Set(['cocotier', 'acacia', 'baobab', 'fromager', 'bananier', 'fougere', 'pin', 'feuillu', 'arbremort', 'palmier', 'figuier', 'bambou']);
  const area = {};
  for (let z = -700; z <= 700; z += 10) for (let x = -700; x <= 700; x += 10) {
    const h = heightAt(x, z);
    if (h > 0.3) { const b = biomeAt(x, z, h); area[b] = (area[b] || 0) + 0.01; }
  }
  const perHa = (biome) => items.filter((it) => TREES.has(it.type) && biomeAt(it.x, it.z) === biome).length / area[biome];

  it('grows the jungle and the forests three times denser than before', () => {
    expect(perHa('jungle')).toBeGreaterThanOrEqual(3 * 156);
    expect(perHa('foret')).toBeGreaterThanOrEqual(3 * 78);
  });

  it('grows every species, the carnivorous plants in the jungle', () => {
    const types = new Set(items.map((it) => it.type));
    for (const t of Object.keys(FLORA)) expect(types.has(t), t).toBe(true);
    for (const t of ['nepenthes', 'dionee', 'sarracenie', 'champignons', 'alocasia']) {
      expect(items.filter((it) => it.type === t && biomeAt(it.x, it.z) === 'jungle').length, t).toBeGreaterThan(80);
    }
  });

  it('leaves winding paths through the jungle, free of plants', () => {
    let onPath = 0, wild = 0;
    for (let z = -700; z <= 700; z += 6) for (let x = -700; x <= 700; x += 6) {
      const h = heightAt(x, z);
      if (h < 0.3 || biomeAt(x, z, h) !== 'jungle') continue;
      wild++;
      if (isPath(x, z)) onPath++;
    }
    expect(onPath / wild).toBeGreaterThan(0.04);
    expect(onPath / wild).toBeLessThan(0.15);
    for (const it of items) if (biomeAt(it.x, it.z) === 'jungle' || biomeAt(it.x, it.z) === 'foret') expect(pathAt(it.x, it.z), it.type).toBeGreaterThanOrEqual(0.04);
  });

  it('keeps the jungle walkable: its free ground is one connected labyrinth', () => {
    const col = buildColliders(items);
    const free = (x, z) => {
      if (heightAt(x, z) < 0.3) return false;
      for (const c of col.query(x, z)) if ((x - c.x) ** 2 + (z - c.z) ** 2 < (c.r + 0.35) ** 2) return false;
      return true;
    };
    const N = 120, g = new Uint8Array(N * N), seen = new Uint8Array(N * N);
    let nfree = 0, best = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (free(212 - 60 + i, 108 - 60 + j)) { g[j * N + i] = 1; nfree++; }
    for (let s0 = 0; s0 < N * N; s0++) {
      if (!g[s0] || seen[s0]) continue;
      let n = 0;
      const st = [s0];
      seen[s0] = 1;
      while (st.length) {
        const c = st.pop(), ci = c % N, cj = (c / N) | 0;
        n++;
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ni = ci + di, nj = cj + dj, k = nj * N + ni;
          if (ni >= 0 && nj >= 0 && ni < N && nj < N && g[k] && !seen[k]) { seen[k] = 1; st.push(k); }
        }
      }
      best = Math.max(best, n);
    }
    expect(nfree / (N * N)).toBeGreaterThan(0.6);   // dense, yet mostly open at the explorer's feet
    expect(best / nfree).toBeGreaterThan(0.97);
  });

  it('makes a fallen trunk solid along its whole length', () => {
    const col = buildColliders([{ type: 'tronc', x: 0, z: 0, s: 1, r: 0 }, { type: 'tronc', x: 0, z: 100, s: 1, r: Math.PI / 2 }]);
    const hit = (x, z) => col.query(x, z).some((c) => Math.hypot(x - c.x, z - c.z) < c.r);
    expect(hit(2.6, 0)).toBe(true);
    expect(hit(-2.6, 0)).toBe(true);
    expect(hit(0, 1.5)).toBe(false);
    expect(hit(0, 100 - 2.6)).toBe(true);   // turned a quarter: along −z
    expect(hit(2.6, 100)).toBe(false);
  });
});

describe('vegetation culling', () => {
  const chunks = [];
  for (let z = -6; z <= 6; z++) for (let x = -6; x <= 6; x++) chunks.push({ x: x * 48 + 24, z: z * 48 + 24, y: 10, h: 20 });
  const cam = new THREE.PerspectiveCamera(60, 2.16, 0.3, 5000);
  cam.position.set(24, 12, 24);
  cam.lookAt(24, 12, -100);   // looking north (−z)
  cam.updateMatrixWorld();
  const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));

  it('keeps the chunks in front of the camera and those around it, nearest first', () => {
    const vis = visibleChunks(chunks, 24, 12, 24, fr, 900);
    const at = (x, z) => vis.some((v) => chunks[v.i].x === x * 48 + 24 && chunks[v.i].z === z * 48 + 24);
    expect(at(0, -5)).toBe(true);        // far ahead
    expect(at(0, 1)).toBe(true);         // just behind: always kept
    expect(at(0, 5)).toBe(false);        // far behind
    expect(at(5, 5)).toBe(false);
    for (let i = 1; i < vis.length; i++) expect(vis[i].d).toBeGreaterThanOrEqual(vis[i - 1].d);
    expect(vis.length).toBeLessThan(chunks.length * 0.6);
  });

  it('draws everything within reach without a frustum, nothing beyond it', () => {
    expect(visibleChunks(chunks, 24, 12, 24, null, 2000).length).toBe(chunks.length);
    expect(visibleChunks(chunks, 24, 12, 24, null, 60).length).toBeLessThanOrEqual(9);
  });
});
