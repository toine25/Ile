// The volcano's shape beyond its cone: cooled lava flows down the flanks, the lava lake's size and
// the fumaroles on the crater's inner wall. Pure functions, shared by the terrain, its painting,
// the plants and the eruption effects.
import { VOLCANO } from '../config.js';

const TAU = Math.PI * 2;
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Cooled lava flows: dark basalt rivers from the crater rim down the flanks, each a meandering
 * ribbon that widens downhill and ends in a rounded lobe. a: heading at the rim (radians, atan2(z, x)
 * from the volcano), len: metres below the rim, w0/w1: half-widths at the top and the end, ph: meander.
 */
export const LAVA_FLOWS = [
  { a: -2.55, len: 205, w0: 6, w1: 17, ph: 0.3 },
  { a: -1.45, len: 145, w0: 5, w1: 14, ph: 1.9 },
  { a: 0.25, len: 190, w0: 6.5, w1: 18, ph: 3.1 },
  { a: 1.02, len: 150, w0: 5, w1: 13, ph: 4.4 },
  { a: 2.95, len: 150, w0: 6, w1: 19, ph: 5.2 },
];
const REACH = VOLCANO.craterRadius + 245;

/** The heading of a flow's centre line at distance dv from the volcano's axis. */
export function flowHeading(f, dv) {
  const s = dv - VOLCANO.craterRadius;
  return f.a + (0.12 * Math.sin(s / 38 + f.ph) + 0.06 * Math.sin(s / 17 + f.ph * 2)) * Math.min(1, s / 40);
}

/**
 * The flows at (x, z): {m: 0 off a flow … 1 in its middle, u: 0 at the rim … 1 at the flow's end}.
 */
export function lavaFlowAt(x, z) {
  const dx = x - VOLCANO.x, dz = z - VOLCANO.z, dv = Math.hypot(dx, dz);
  const out = { m: 0, u: 1 };
  if (dv < VOLCANO.craterRadius || dv > REACH) return out;
  const ang = Math.atan2(dz, dx);
  for (const f of LAVA_FLOWS) {
    const u = (dv - VOLCANO.craterRadius) / f.len;
    if (u > 1.15) continue;
    const s = dv - VOLCANO.craterRadius;
    // Wider and narrower stretches, and a broad lobe at the end.
    const w = (f.w0 + (f.w1 - f.w0) * Math.min(1, u)) * (1 + 0.35 * smooth(0.75, 1, u)) * (1 + 0.22 * Math.sin(s / 21 + f.ph * 3) + 0.1 * Math.sin(s / 7.3 + f.ph));
    const lat = Math.abs(angDiff(ang, flowHeading(f, dv))) * dv;
    const tip = Math.max(0, u - 1) * f.len;
    const d = Math.hypot(lat, tip);
    const m = 1 - smooth(w * 0.7, w, d);
    if (m > out.m) { out.m = m; out.u = Math.min(1, u); }
  }
  return out;
}

/** Height the flows add to the ground: a low ridge with raised levees along its edges (m). */
export function flowRidge(x, z) {
  const { m } = lavaFlowAt(x, z);
  if (m <= 0) return 0;
  return 0.9 * m + 0.6 * Math.sin(Math.PI * m) ** 2;
}

/** Radius of the lava lake where the crater bowl meets lava level (the bowl profile of terrain.js). */
export function lavaRadius() {
  let u = 0;
  while (u < 1 && VOLCANO.height - 42 * (1 - u * u) * (1 - u * u * 0.3) < VOLCANO.lavaLevel) u += 0.002;
  return u * VOLCANO.craterRadius;
}

/** Fumaroles on the crater's inner wall: [{x, z}], with yellow sulphur crusts around them. */
export const FUMAROLES = (() => {
  const lr = lavaRadius(), out = [];
  for (let k = 0; k < 6; k++) {
    const a = 0.7 + k * 1.1, rr = lr + 7 + (k % 3) * 2.5;
    out.push({ x: VOLCANO.x + Math.cos(a) * rr, z: VOLCANO.z + Math.sin(a) * rr });
  }
  return out;
})();
