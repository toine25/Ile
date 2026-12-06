// Solid circles (tree trunks, rocks, bushes, landmark pieces, buildings) in an 8 m spatial hash.
// A circle may have h (its top above its base: a jump clears it, one can stand on it), base (where
// the model sits, given the ground: a plant's lowest ground, sunk a little; else the ground under the
// circle) and soft (cleared by a jump, not stood on); without h it is too tall to jump.
// A fallen trunk is a row of circles along its length. A cut tree's circles come out, and go back
// when it has grown again.
import { FLORA } from './flora.js';
import { plantBase } from './vegetation.js';

const CELL = 8;
const key = (i, j) => i * 73856093 ^ j * 19349663;

/** height(x, z): the ground, so that a plant's top stands where its model does. */
export function buildColliders(items, height = null) {
  const grid = new Map();
  const byItem = new Map(); // plant → its circles
  const cells = (c, fn) => {
    const i0 = Math.floor((c.x - c.r) / CELL), i1 = Math.floor((c.x + c.r) / CELL);
    const j0 = Math.floor((c.z - c.r) / CELL), j1 = Math.floor((c.z + c.r) / CELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) fn(key(i, j));
  };
  const remove = (c) => cells(c, (k) => {
    const list = grid.get(k);
    const at = list ? list.indexOf(c) : -1;
    if (at >= 0) list.splice(at, 1);
  });
  const add = (c) => cells(c, (k) => {
    let list = grid.get(k);
    if (!list) grid.set(k, (list = []));
    list.push(c);
  });
  const circlesOf = (it) => {
    const f = FLORA[it.type], r = f && f.collide, out = [];
    if (!r) return out;
    // What a jump clears: the top's height above the ground, and whether one can stand on it.
    const top = f.top ? { h: f.top * it.s, ...(height ? { base: plantBase(height, it) } : {}), ...(f.soft ? { soft: true } : {}) } : {};
    if (f.log) {
      // The log lies along its local x axis, turned by r around the vertical (as the model is).
      const L = f.log * it.s, n = Math.max(2, Math.round(L / (r * it.s)) + 1), cx = Math.cos(it.r), cz = -Math.sin(it.r);
      for (let k = 0; k < n; k++) {
        const u = -L + (2 * L * k) / (n - 1);
        out.push({ x: it.x + cx * u, z: it.z + cz * u, r: r * it.s, ...top });
      }
    } else out.push({ x: it.x, z: it.z, r: r * it.s, ...top });
    return out;
  };
  for (const it of items) {
    const cs = circlesOf(it);
    if (!cs.length) continue;
    byItem.set(it, cs);
    for (const c of cs) add(c);
  }
  const EMPTY = [];
  return {
    add,
    remove,
    /** Take a plant's circles out (a tree cut down), or put them back. */
    setPlant(it, solid) {
      const cs = byItem.get(it);
      if (!cs) return;
      for (const c of cs) { remove(c); if (solid) add(c); }
    },
    /** A plant's solid circles (empty for soft plants). */
    circlesOf: (it) => byItem.get(it) || EMPTY,
    query(x, z) {
      return grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) || EMPTY;
    },
  };
}
