// Solid circles (tree trunks, rocks, bushes, landmark pieces) in an 8 m spatial hash.
import { FLORA } from './flora.js';

const CELL = 8;
const key = (i, j) => i * 73856093 ^ j * 19349663;

export function buildColliders(items) {
  const grid = new Map();
  const add = (c) => {
    const i0 = Math.floor((c.x - c.r) / CELL), i1 = Math.floor((c.x + c.r) / CELL);
    const j0 = Math.floor((c.z - c.r) / CELL), j1 = Math.floor((c.z + c.r) / CELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = key(i, j);
      let list = grid.get(k);
      if (!list) grid.set(k, (list = []));
      list.push(c);
    }
  };
  for (const it of items) {
    const r = FLORA[it.type] && FLORA[it.type].collide;
    if (r) add({ x: it.x, z: it.z, r: r * it.s });
  }
  const EMPTY = [];
  return {
    add,
    query(x, z) {
      return grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) || EMPTY;
    },
  };
}
