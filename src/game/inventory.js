// The bag: how many of each thing the explorer carries. Pure; the save keeps toJSON().
import { ITEMS } from './items.js';

export const STACK = 99; // at most this many of one thing

export function createInventory(saved = {}) {
  const n = {};
  for (const [id, v] of Object.entries(saved || {})) if (ITEMS[id] && Number.isFinite(v) && v > 0) n[id] = Math.min(STACK, Math.floor(v));
  const listeners = [];
  const changed = () => { for (const f of listeners) f(); };
  return {
    count: (id) => n[id] || 0,
    /** Add k of id; returns how many fitted. */
    add(id, k = 1) {
      if (!ITEMS[id] || k <= 0) return 0;
      const fit = Math.min(k, STACK - (n[id] || 0));
      if (fit > 0) { n[id] = (n[id] || 0) + fit; changed(); }
      return fit;
    },
    /** Take k of id if there are enough; true when taken. */
    remove(id, k = 1) {
      if ((n[id] || 0) < k) return false;
      n[id] -= k;
      if (!n[id]) delete n[id];
      changed();
      return true;
    },
    /** True when every {id: k} of cost is in the bag. */
    has(cost) { return Object.entries(cost).every(([id, k]) => (n[id] || 0) >= k); },
    /** What is still missing for cost: {id: k}. */
    missing(cost) {
      const out = {};
      for (const [id, k] of Object.entries(cost)) if ((n[id] || 0) < k) out[id] = k - (n[id] || 0);
      return out;
    },
    /** Take a whole cost at once, or nothing. */
    pay(cost) {
      if (!this.has(cost)) return false;
      for (const [id, k] of Object.entries(cost)) { n[id] -= k; if (!n[id]) delete n[id]; }
      changed();
      return true;
    },
    /** [[id, count]] in catalog order. */
    list() { return Object.keys(ITEMS).filter((id) => n[id]).map((id) => [id, n[id]]); },
    onChange(f) { listeners.push(f); },
    toJSON() { return { ...n }; },
  };
}
