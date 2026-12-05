// Leaf, needle and bark textures painted in code, so the game stays a single file with no images.
// Each painter returns { size, data } (RGBA bytes, row 0 = v 0) for a THREE.DataTexture.
//   Cards (2×2 atlas of leaf sprays, see CARD_CELLS): R brightness, G leaf (1) or twig (0), B per-leaf
//     hue variation, A coverage. Each spray grows from the bottom middle of its cell (v = 0).
//   Carpet (seamless): R brightness, G light reaching in (dark in the gaps under the leaves), B hue.
//   Bark (seamless): R brightness, G plate (0 in the fissures), B lichen.
import { mulberry32 } from './noise.js';

export const CARD_CELLS = { broad: 0, fine: 1, needle: 2, tropical: 3 };

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const fract = (x) => x - Math.floor(x);

/** Float RGBA canvas with clipping and optional wrap-around (for seamless tiles). */
class Canvas {
  constructor(size, wrap, bg) {
    this.size = size; this.wrap = wrap;
    const n = size * size;
    this.r = new Float32Array(n).fill(bg[0]); this.g = new Float32Array(n).fill(bg[1]);
    this.b = new Float32Array(n).fill(bg[2]); this.a = new Float32Array(n).fill(bg[3] ?? 1);
    this.clip = [0, 0, size - 1, size - 1];
  }
  /** Calls fn(index, dx, dy) for each pixel within rad of (cx, cy); dx, dy relative to the centre. */
  each(cx, cy, rad, fn) {
    const S = this.size, offs = this.wrap ? [-S, 0, S] : [0];
    const [cx0, cy0, cx1, cy1] = this.clip;
    for (const ox of offs) for (const oy of offs) {
      const x0 = Math.max(cx0, Math.floor(cx + ox - rad)), x1 = Math.min(cx1, Math.ceil(cx + ox + rad));
      const y0 = Math.max(cy0, Math.floor(cy + oy - rad)), y1 = Math.min(cy1, Math.ceil(cy + oy + rad));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) fn(y * S + x, x + 0.5 - (cx + ox), y + 0.5 - (cy + oy));
    }
  }
  put(i, cov, r, g, b) {
    const k = 1 - cov;
    this.r[i] = r * cov + this.r[i] * k; this.g[i] = g * cov + this.g[i] * k; this.b[i] = b * cov + this.b[i] * k;
    this.a[i] = cov + this.a[i] * k;
  }
  rgba() {
    const n = this.size * this.size, out = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      out[i * 4] = Math.round(clamp01(this.r[i]) * 255); out[i * 4 + 1] = Math.round(clamp01(this.g[i]) * 255);
      out[i * 4 + 2] = Math.round(clamp01(this.b[i]) * 255); out[i * 4 + 3] = Math.round(clamp01(this.a[i]) * 255);
    }
    return { size: this.size, data: out };
  }
}

// Leaf outline: pointed tip, rounded base, widest a little below the middle (table of 256 steps).
const SHAPE = Float32Array.from({ length: 257 }, (_, i) => Math.pow(Math.sin(Math.PI * Math.pow(i / 256, 0.75)), 0.8));

/**
 * One leaf from its base (x, y) along angle ang, length L, half-width W (pixels).
 * o.shadow: darken what is below instead of painting (soft by o.soft px); o.needle: straight sides.
 */
function leaf(cv, x, y, ang, L, W, lum, hue, o = {}) {
  const ca = Math.cos(ang), sa = Math.sin(ang), soft = o.soft || 0.5;
  cv.each(x + ca * L / 2, y + sa * L / 2, L / 2 + W + soft + 1, (i, lx, ly) => {
    const dx = lx + ca * L / 2, dy = ly + sa * L / 2;
    const t = -dx * sa + dy * ca, at = Math.abs(t);
    if (at > W + soft) return;
    const s = (dx * ca + dy * sa) / L;
    if (s < -0.03 || s > 1.03) return;
    const sc = s < 0 ? 0 : s > 1 ? 1 : s;
    const w = W * (o.needle ? (sc < 0.8 ? 1 : (1 - sc) / 0.2) : SHAPE[(sc * 256) | 0]);
    const cov = clamp01((w - at + soft) / (2 * soft));
    if (cov <= 0) return;
    if (o.shadow) {
      const k = 1 - cov * o.shadow;
      cv.r[i] *= k; cv.g[i] *= k;
      return;
    }
    const q = at / Math.max(w, 0.6);
    // Brighter toward the tip, one half of the folded leaf a little lighter, a darker rim,
    // a pale midrib and faint side veins.
    let l = lum * (0.8 + 0.32 * Math.min(1, sc * 1.4)) * (t > 0 ? 1.06 : 0.93);
    l *= 1 - 0.22 * q * q * q * q;
    if (!o.needle) {
      if (at < 0.6 + W * 0.06) l *= 1.16;
      else if (Math.abs(fract(sc * (o.veins || 7) - q * 0.8) - 0.5) > 0.42 && q < 0.85) l *= 0.92;
    }
    cv.put(i, cov, l, 1, hue);
  });
}

/** Twig: a tapered line through pts (r0 → r1 pixels). */
function twig(cv, pts, r0, r1, lum) {
  for (let k = 0; k < pts.length - 1; k++) {
    const [ax, ay] = pts[k], [bx, by] = pts[k + 1];
    const ra = r0 + (r1 - r0) * (k / (pts.length - 1)), rb = r0 + (r1 - r0) * ((k + 1) / (pts.length - 1));
    const ex = bx - ax, ey = by - ay, len2 = ex * ex + ey * ey;
    cv.each((ax + bx) / 2, (ay + by) / 2, Math.sqrt(len2) / 2 + Math.max(ra, rb) + 1, (i, lx, ly) => {
      const dx = lx + (bx - ax) / 2, dy = ly + (by - ay) / 2;
      const h = clamp01((dx * ex + dy * ey) / len2);
      const dist = Math.hypot(dx - ex * h, dy - ey * h), r = ra + (rb - ra) * h;
      const cov = clamp01(r - dist + 0.5);
      if (cov > 0) cv.put(i, cov, lum * (dist < r * 0.45 ? 1.2 : 0.9), 0, 0.5);
    });
  }
}

const path = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

/**
 * Leaf sprays for the canopy cards, 2×2 cells of 512 px. Each spray is drawn in units of 1/256 of
 * its cell (S pixels each), so the shapes stay put if the atlas size changes.
 */
export function paintCards() {
  const S = 2, CELL = 256 * S;
  const cv = new Canvas(2 * CELL, false, [0.62, 1, 0.5, 0]);
  // Drawing helpers in cell units: positions are already mapped by P, sizes are scaled here.
  const lf = (x, y, ang, L, W, lum, hue, o) => leaf(cv, x, y, ang, L * S, W * S, lum, hue, o && { ...o, soft: (o.soft || 0.5) * S });
  const tw = (pts, r0, r1, lum) => twig(cv, pts, r0 * S, r1 * S, lum);
  const cell = (c, fn) => {
    const x0 = (c % 2) * CELL, y0 = Math.floor(c / 2) * CELL;
    cv.clip = [x0 + 1, y0, x0 + CELL - 2, y0 + CELL - 2];
    fn((x, y) => [x0 + x * S, y0 + y * S]);
  };

  // A rounded bunch of broad leaves at the end of a twig: they fan out every way, overlap and
  // differ in size, tint and lightness, so a card reads as a clump of real leaves, not a frond.
  cell(CARD_CELLS.broad, (P) => {
    const rand = mulberry32(31), R = (lo, hi) => lo + (hi - lo) * rand();
    const cx = 128, cy = 100;
    const stem = (x0, y0, x1, y1, w) => tw(path(4, (t) => P(x0 + (x1 - x0) * t + Math.sin(t * Math.PI) * R(-6, 6), y0 + (y1 - y0) * t)), w, w * 0.5, 0.5);
    stem(128, 2, cx, cy, 3.4);
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 2 + (i - 2.5) * 0.62 + R(-0.15, 0.15), r = R(45, 75);
      stem(cx, cy - R(0, 25), cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.5);
    }
    const leaves = [];
    for (let i = 0; i < 46; i++) {
      const th = Math.PI / 2 + R(-2.4, 2.4), rb = R(8, 70);
      const x = cx + Math.cos(th) * rb, y = cy + Math.sin(th) * rb * 0.9;
      const dir = th + R(-0.45, 0.45), dx = Math.cos(dir), dy = Math.sin(dir);
      // The longest leaf that still ends inside the cell.
      const room = Math.min(dx > 0 ? (248 - x) / dx : dx < 0 ? (x - 8) / -dx : 1e3, dy > 0 ? (248 - y) / dy : dy < 0 ? (y - 8) / -dy : 1e3);
      const len = Math.min(R(52, 82), room);
      if (len < 24) continue;
      leaves.push([x, y, dir, len, len * R(0.3, 0.42), R(0.7, 1.15), rand()]);
    }
    leaves.sort((u, v) => u[5] - v[5]);  // the lighter ones on top
    for (const [x, y, dir, len, w, lum, hue] of leaves) { const [px, py] = P(x, y); lf(px, py, dir, len, w, lum, hue, { veins: 8 }); }
  });

  // Fine leaflets in pairs along side stalks (acacia, baobab).
  cell(CARD_CELLS.fine, (P) => {
    const rand = mulberry32(32);
    const ra = (t) => P(128 + 8 * Math.sin(t * 3), 3 + 225 * t);
    tw(path(8, ra), 2.4, 0.9, 0.5);
    const pinna = (x, y, ang, len, pairs) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      tw([[x, y], [x + ca * len * S, y + sa * len * S]], 1.4, 0.6, 0.5);
      for (let j = 0; j < pairs; j++) {
        const s = 0.1 + (0.88 * j) / pairs, px = x + ca * len * S * s, py = y + sa * len * S * s;
        const L = 27 * (1 - 0.3 * s);
        for (const side of [-1, 1]) lf(px, py, ang + side * (1.25 + (rand() - 0.5) * 0.25), L, L * 0.21, 0.82 + rand() * 0.25, rand(), { veins: 3 });
      }
    };
    [0.1, 0.24, 0.38, 0.52, 0.66].forEach((t, k) => {
      const [x, y] = ra(t);
      pinna(x, y, Math.PI / 2 + (k % 2 ? 1 : -1) * (0.95 - 0.2 * t), 108 - 45 * t, 9);
    });
    const [x, y] = ra(0.7);
    pinna(x, y, Math.PI / 2 + 0.04, 62, 8);
  });

  // Pine needles in bundles along three twigs.
  cell(CARD_CELLS.needle, (P) => {
    const rand = mulberry32(33);
    const twigs = [[P(128, 3), P(134, 190)], [P(128, 50), P(62, 175)], [P(128, 80), P(196, 190)]];
    for (const [[ax, ay], [bx, by]] of twigs) {
      tw([[ax, ay], [bx, by]], 2.6, 1.2, 0.45);
      const ang = Math.atan2(by - ay, bx - ax);
      for (let k = 0; k < 44; k++) {
        const s = 0.06 + 0.94 * (k / 44), side = k % 2 ? 1 : -1;
        const L = (54 + 18 * rand()) * (1 - 0.45 * s);
        lf(ax + (bx - ax) * s, ay + (by - ay) * s, ang + side * (0.5 + 0.45 * rand()), L, 1.4, 0.75 + rand() * 0.3, rand(), { needle: true });
      }
    }
  });

  // Large glossy leaves in a fan (jungle giants, epiphytes).
  cell(CARD_CELLS.tropical, (P) => {
    const rand = mulberry32(34);
    const [x, y] = P(128, 5);
    const fan = [[-0.95, 120], [-0.4, 190], [-0.13, 218], [0.15, 208], [0.42, 186], [0.95, 118]];
    for (const [a, L] of fan) {
      tw([[x, y], [x + Math.cos(Math.PI / 2 + a) * 14 * S, y + Math.sin(Math.PI / 2 + a) * 14 * S]], 2.6, 2, 0.55);
      lf(x, y, Math.PI / 2 + a + (rand() - 0.5) * 0.06, L, L * 0.22, 0.85 + rand() * 0.2, rand(), { veins: 11 });
    }
  });
  return cv.rgba();
}

/** Seamless dense leaf cover for the inside of the canopies. */
export function paintCarpet() {
  const cv = new Canvas(256, true, [0.26, 0.32, 0.5, 1]);
  const rand = mulberry32(41);
  for (let k = 0; k < 330; k++) {
    const x = rand() * 256, y = rand() * 256, ang = rand() * Math.PI * 2;
    const L = 30 + 14 * rand(), W = L * (0.3 + 0.06 * rand()), lum = 0.72 + 0.3 * rand(), hue = rand();
    // Each leaf casts a soft shadow on those below it, then is painted over them.
    leaf(cv, x + 2.5, y - 3, ang, L * 1.08, W * 1.15, 0, 0, { shadow: 0.42, soft: 3 });
    leaf(cv, x, y, ang, L, W, lum, hue);
  }
  return cv.rgba();
}

function hash2(ix, iy, seed) {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1274126177)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
/** Value noise that repeats every px × py lattice cells. */
function pnoise(x, y, px, py, seed) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const m = (a, p) => ((a % p) + p) % p;
  const a = hash2(m(ix, px), m(iy, py), seed), b = hash2(m(ix + 1, px), m(iy, py), seed);
  const c = hash2(m(ix, px), m(iy + 1, py), seed), d = hash2(m(ix + 1, px), m(iy + 1, py), seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

/** Seamless bark: long ridges that split and merge around dark furrows, fibres, lichen. */
export function paintBark() {
  const S = 256, out = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = (x + 0.5) / S, v = (y + 0.5) / S;
    const U = u + (pnoise(u * 3, v * 3, 3, 3, 1) - 0.5) * 0.12 + (pnoise(u * 6, v * 2, 6, 2, 2) - 0.5) * 0.05;
    const h = pnoise(U * 16, v * 2, 16, 2, 3) * 0.55 + pnoise(U * 32, v * 4, 32, 4, 4) * 0.3 + pnoise(U * 64, v * 8, 64, 8, 5) * 0.15;
    const plate = smooth(0.3, 0.4, h);
    const fib = pnoise(U * 64, v * 6, 64, 6, 6);
    let lum = 0.18 + plate * (0.42 + 0.2 * fib + 0.22 * smooth(0.42, 0.7, h));
    lum *= 0.88 + 0.24 * pnoise(u * 3, v * 3, 3, 3, 7);
    const lichen = smooth(0.68, 0.78, pnoise(u * 6, v * 5, 6, 5, 8)) * plate;
    const i = (y * S + x) * 4;
    out[i] = Math.round(clamp01(lum) * 255); out[i + 1] = Math.round(plate * 255); out[i + 2] = Math.round(lichen * 255); out[i + 3] = 255;
  }
  return { size: S, data: out };
}
