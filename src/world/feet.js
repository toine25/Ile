// Shade at the plants' feet: the ground darkens where a trunk, a rock or a log meets it, in a fine
// map around the explorer (the canopy map's 4 m texels are too coarse for it).
import * as THREE from 'three';
import { FLORA } from './flora.js';
import { U } from './shading.js';

/**
 * res² bytes (255 = full shade) over [cx − ext, cx + ext] × [cz − ext, cz + ext]; texel (i, j) is the
 * shade at x = cx − ext + i · 2ext/res. Each plant adds (1 − d / R)² with R = 2.2 × its trunk radius.
 */
export function paintFeet(items, cx, cz, res = 128, ext = 32) {
  const acc = new Float32Array(res * res);
  const step = (2 * ext) / res, x0 = cx - ext, z0 = cz - ext;
  for (const it of items) {
    const f = FLORA[it.type];
    if (!f) continue;
    const R = 2.2 * (f.log || f.collide || 0.2) * it.s;
    if (it.x < x0 - R || it.x > cx + ext + R || it.z < z0 - R || it.z > cz + ext + R) continue;
    const i0 = Math.max(0, Math.ceil((it.x - R - x0) / step)), i1 = Math.min(res - 1, Math.floor((it.x + R - x0) / step));
    const j0 = Math.max(0, Math.ceil((it.z - R - z0) / step)), j1 = Math.min(res - 1, Math.floor((it.z + R - z0) / step));
    for (let j = j0; j <= j1; j++) {
      const dz = z0 + j * step - it.z;
      for (let i = i0; i <= i1; i++) {
        const dx = x0 + i * step - it.x, d = Math.hypot(dx, dz);
        if (d < R) { const k = 1 - d / R; acc[j * res + i] += k * k; }
      }
    }
  }
  const out = new Uint8Array(res * res);
  for (let i = 0; i < out.length; i++) out[i] = Math.round(Math.min(1, acc[i]) * 255);
  return out;
}

/** How far the explorer walks before the map is repainted (m). */
const REPAINT = 8;

/**
 * The foot-shade map: uniforms uFoot / uFootBox, repainted once the explorer has moved REPAINT m.
 * The shade fades out before ext − REPAINT − one texel, a circle that always lies inside the painted box.
 */
export function createFootMap(items, res = 128, ext = 32) {
  const tex = new THREE.DataTexture(new Uint8Array(res * res), res, res, THREE.RedFormat, THREE.UnsignedByteType);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  U.uFoot.value = tex;
  let lx = 1e9, lz = 1e9;
  return {
    tex,
    update(x, z) {
      const step = (2 * ext) / res;
      // One texel of margin for the half-texel shift of the box below.
      U.uFootFocus.value.set(x, z, ext - REPAINT - step - 6, ext - REPAINT - step);
      if (Math.hypot(x - lx, z - lz) < REPAINT) return;
      // Snap the centre to the texel grid so the shade does not slide when the map is repainted.
      lx = Math.round(x / step) * step;
      lz = Math.round(z / step) * step;
      tex.image.data.set(paintFeet(items, lx, lz, res, ext));
      tex.needsUpdate = true;
      // Texel i is centred on x = cx − ext + i · step: shift the box by half a texel for the GPU.
      U.uFootBox.value.set(lx - step / 2, lz - step / 2, ext);
    },
  };
}
