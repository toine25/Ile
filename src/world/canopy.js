// Shade under the trees: how closed the leaf roof is over each spot of ground (0 open sky … 1 closed
// jungle canopy), painted once from the plants' crowns and read by the shaders, which dim the light
// under the leaves and let flecks of sun drift over the ground, the plants and the explorer.
import * as THREE from 'three';

export const CANOPY_EXT = 768;   // the map covers [-768, 768]² (shaders: xz / 1536 + 0.5)
/** Crown radius (m, times the plant's scale) of the plants that cast shade. */
export const CROWN = {
  fromager: 7, figuier: 6.2, feuillu: 3.3, palmier: 3.2, bambou: 2.6, acacia: 3.3, baobab: 2.4,
  cocotier: 3.8, pin: 2.6, fougere: 2.4, bananier: 2.1, buisson: 1.3,
};

/** {tex, at(x, z)} for the plants `items`, `res` texels across. */
export function createCanopyMap(items, res = 384, ext = CANOPY_EXT) {
  const step = (2 * ext) / res;
  const open = new Float32Array(res * res).fill(1); // share of sky light that reaches the ground
  for (const it of items) {
    const R = (CROWN[it.type] || 0) * it.s;
    if (!R) continue;
    const ci = (it.x + ext) / step - 0.5, cj = (it.z + ext) / step - 0.5, rr = R / step + 0.5;
    for (let j = Math.max(0, Math.floor(cj - rr)); j <= Math.min(res - 1, Math.ceil(cj + rr)); j++) {
      for (let i = Math.max(0, Math.floor(ci - rr)); i <= Math.min(res - 1, Math.ceil(ci + rr)); i++) {
        const d = Math.hypot(i - ci, j - cj) / rr;
        if (d < 1) open[j * res + i] *= 1 - 0.62 * (1 - d * d);
      }
    }
  }
  // A soft blur so the shade has no hard edges, then cover = 1 − open.
  const cover = new Float32Array(res * res);
  for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
    let sum = 0, w = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ii = i + di, jj = j + dj;
      if (ii < 0 || jj < 0 || ii >= res || jj >= res) continue;
      const k = di || dj ? (di && dj ? 0.5 : 1) : 2;
      sum += open[jj * res + ii] * k; w += k;
    }
    cover[j * res + i] = 1 - sum / w;
  }
  const data = new Uint8Array(res * res * 4);
  for (let k = 0; k < res * res; k++) { data[k * 4] = Math.round(cover[k] * 255); data[k * 4 + 3] = 255; }
  const tex = new THREE.DataTexture(data, res, res, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return {
    tex,
    /** Canopy cover at a point (bilinear, like the shaders). */
    at(x, z) {
      const fx = (x + ext) / step - 0.5, fz = (z + ext) / step - 0.5;
      const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
      const g = (a, b) => (a < 0 || b < 0 || a >= res || b >= res ? 0 : cover[b * res + a]);
      return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v;
    },
  };
}
