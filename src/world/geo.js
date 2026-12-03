// Geometry helpers: vertex colours, merging (position/normal/color + optional extra attributes).
import * as THREE from 'three';

export const hex = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];

/** Give a geometry a flat vertex colour (and optional per-vertex extra attribute values). */
export function paint(geo, color, extra = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const n = g.attributes.position.count;
  const c = new Float32Array(n * 3);
  const rgb = typeof color === 'number' ? hex(color) : color;
  for (let i = 0; i < n; i++) { c[i * 3] = rgb[0]; c[i * 3 + 1] = rgb[1]; c[i * 3 + 2] = rgb[2]; }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  for (const [name, fn] of Object.entries(extra)) {
    const a = new Float32Array(n);
    const p = g.attributes.position;
    for (let i = 0; i < n; i++) a[i] = fn(p.getX(i), p.getY(i), p.getZ(i));
    g.setAttribute(name, new THREE.BufferAttribute(a, 1));
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  return g;
}

/** Merge painted non-indexed geometries that share the same attribute set. */
export function merge(geos) {
  const names = Object.keys(geos[0].attributes);
  let n = 0;
  for (const g of geos) n += g.attributes.position.count;
  const out = new THREE.BufferGeometry();
  for (const name of names) {
    const size = geos[0].attributes[name].itemSize;
    const arr = new Float32Array(n * size);
    let o = 0;
    for (const g of geos) { arr.set(g.attributes[name].array, o); o += g.attributes[name].array.length; }
    out.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  out.computeBoundingSphere();
  return out;
}

/** Jitter vertex colours slightly so surfaces feel hand-painted. */
export function tintNoise(geo, amount = 0.06, seed = 1) {
  const c = geo.attributes.color;
  let s = seed;
  for (let i = 0; i < c.count; i += 3) {
    s = (s * 16807) % 2147483647;
    const k = 1 + ((s / 2147483647) - 0.5) * 2 * amount;
    for (let j = i; j < Math.min(i + 3, c.count); j++) c.setXYZ(j, c.getX(j) * k, c.getY(j) * k, c.getZ(j) * k);
  }
  return geo;
}
