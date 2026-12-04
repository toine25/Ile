// The save, kept in the browser when it allows it. Nothing here ever throws: in a private tab or a
// sandboxed frame storage may be missing or refuse every call, and the island then simply starts fresh.
export const SAVE_KEY = 'ile-deserte-v1';

function defaultStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

/**
 * {found: string[], explored: string, pos: [x, z] | null, tod: number | null, day: number, settings: {},
 *  bag: {}, needs: {}, builds: [], land: {taken, picked, cut}, hands: {gourd, shelter}} or null.
 * Each part is only checked for its shape here; the module that owns it checks the details.
 */
export function loadSave(storage = defaultStorage()) {
  try {
    if (!storage) return null;
    const raw = storage.getItem(SAVE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || !Array.isArray(d.found)) return null;
    const pos = Array.isArray(d.pos) && d.pos.length === 2 && d.pos.every(Number.isFinite) ? d.pos : null;
    return {
      found: d.found.filter((id) => typeof id === 'string'),
      explored: typeof d.explored === 'string' ? d.explored : '',
      pos,
      tod: Number.isFinite(d.tod) && d.tod >= 0 && d.tod < 1 ? d.tod : null,
      settings: d.settings && typeof d.settings === 'object' ? d.settings : {},
      day: Number.isInteger(d.day) && d.day >= 0 ? d.day : 0,
      bag: obj(d.bag),
      needs: obj(d.needs),
      builds: Array.isArray(d.builds) ? d.builds.filter((b) => b && typeof b === 'object') : [],
      land: { taken: obj(obj(d.land).taken), picked: obj(obj(d.land).picked), cut: obj(obj(d.land).cut) },
      hands: obj(d.hands),
    };
  } catch {
    return null;
  }
}

/** Write the save; true when the browser kept it. */
export function writeSave(data, storage = defaultStorage()) {
  try {
    if (!storage) return false;
    storage.setItem(SAVE_KEY, JSON.stringify({ v: 1, ...data }));
    return true;
  } catch {
    return false;
  }
}

/** Forget everything (menu: reset the carnet). */
export function clearSave(storage = defaultStorage()) {
  try { if (storage) storage.removeItem(SAVE_KEY); return true; } catch { return false; }
}

/** A 0/1 grid as base64 bits. */
export function packGrid(grid) {
  const bytes = new Uint8Array(Math.ceil(grid.length / 8));
  for (let i = 0; i < grid.length; i++) if (grid[i]) bytes[i >> 3] |= 1 << (i & 7);
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
}

export function unpackGrid(str, n) {
  const out = new Uint8Array(n);
  try {
    const s = atob(str);
    if (s.length !== Math.ceil(n / 8)) return out;
    for (let i = 0; i < n; i++) out[i] = (s.charCodeAt(i >> 3) >> (i & 7)) & 1;
  } catch { /* unreadable: start with nothing explored */ }
  return out;
}
