// The buildings the explorer puts up. Each is built from painted pieces in its own space (front =
// +z, floor at y = 0), sorted into stages that appear one after another while the explorer
// hammers; until then the missing stages show as a pale outline of what is coming. Each building
// also gives its solid circles, its floors (cabin floor, stilt house, stairs, pier, tower) and its
// flames. Inside a house the roof and the top of the walls fade away so the camera can follow.
import * as THREE from 'three';
import { paint, merge, tintNoise } from './geo.js';
import { mulberry32 } from './noise.js';
import { U, COMMON_GLSL, createToonMaterial } from './shading.js';
import { BUILDINGS, PIER } from '../game/build.js';

const TAU = Math.PI * 2;
const WOOD = 0xb08250, WOOD_D = 0x8a5f3a, BARK = 0x7a5634, BARK_D = 0x5f4128, STONE = 0x8d8a84, STONE_D = 0x6f6c66;
const THATCH = [0x9cab52, 0xb3a95a, 0x8c9a45], ROPE = 0xc9b07a;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);

function lump(seed) {
  const g = new THREE.IcosahedronGeometry(1, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.2 * Math.sin(x * 4.3 + seed) * Math.cos(z * 3.7 - seed);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals();
  return g;
}

/** Collects the pieces of one building in its own space. */
class Parts {
  constructor(seed) { this.list = []; this.colliders = []; this.floors = []; this.fires = []; this.rand = mulberry32(seed); }
  /** stage: when it appears; layer: 'low' (always seen), 'high' or 'roof' (hidden from inside). */
  add(geo, color, x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx, stage = 0, layer = 'low') {
    _e.set(rx, ry, rz, 'YXZ');
    _q.setFromEuler(_e);
    _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
    this.list.push({ geo: paint(geo, color).applyMatrix4(_m), stage, layer });
  }
  /** A round pole from a to b. */
  pole(a, b, r, color, stage = 0, layer = 'low', seg = 6) {
    _a.set(...a); _b.set(...b);
    const d = _b.clone().sub(_a), len = d.length();
    const g = new THREE.CylinderGeometry(r * 0.9, r, len, seg);
    _q.setFromUnitVectors(_up, d.normalize());
    _m.compose(_p.copy(_a).add(_b).multiplyScalar(0.5), _q, _s.set(1, 1, 1));
    this.list.push({ geo: paint(g, color).applyMatrix4(_m), stage, layer });
  }
  block(x, z, r) { this.colliders.push({ x, z, r }); }
  /** Solid circles along a wall from (x0, z0) to (x1, z1). */
  wall(x0, z0, x1, z1, r = 0.3, step = 0.5) {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / step));
    for (let k = 0; k <= n; k++) this.block(x0 + ((x1 - x0) * k) / n, z0 + ((z1 - z0) * k) / n, r);
  }
  /** A flat floor over a rectangle, or a ramp rising from y0 at z0 to y1 at z1. */
  floor(x0, x1, z0, z1, y0, y1 = y0) { this.floors.push({ x0, x1, z0, z1, y0, y1 }); }
  /** Thatch: a sloping panel of overlapping rows of palm leaves, from the eave (a) up to the ridge (b). */
  thatch(a, b, width, stage, rows = 5) {
    const ax = a[0], ay = a[1], az = a[2], bx = b[0], by = b[1], bz = b[2];
    const len = Math.hypot(bx - ax, by - ay, bz - az);
    const pitch = Math.atan2(by - ay, Math.hypot(bx - ax, bz - az)), yaw = Math.atan2(bx - ax, bz - az);
    for (let k = 0; k < rows; k++) {
      const u = (k + 0.5) / rows, x = ax + (bx - ax) * u, y = ay + (by - ay) * u, z = az + (bz - az) * u;
      this.add(new THREE.BoxGeometry(width, 0.09, (len / rows) * 1.35), THATCH[k % 3], x, y + 0.03 * (k % 2), z, yaw, -pitch, 0, 1, 1, 1, stage, 'roof');
    }
  }
}

// ---- The buildings ----------------------------------------------------------------------------
const BUILD = {
  feu(P) {
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * TAU;
      P.add(lump(k), k % 2 ? STONE : STONE_D, Math.cos(a) * 0.62, 0.06, Math.sin(a) * 0.62, a, 0, 0, 0.2, 0.15, 0.17, 0);
    }
    P.add(new THREE.CylinderGeometry(0.5, 0.55, 0.05, 10), 0x3a3029, 0, 0.02, 0, 0, 0, 0, 1, 1, 1, 0);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * TAU + 0.3;
      P.pole([Math.cos(a) * 0.42, 0.02, Math.sin(a) * 0.42], [Math.cos(a) * 0.05, 0.62, Math.sin(a) * 0.05], 0.05, k % 2 ? BARK : BARK_D, 1);
    }
    P.block(0, 0, 0.75);
    P.fires.push({ x: 0, y: 0.32, z: 0, s: 1.25 });
  },
  torche(P) {
    P.pole([0, -0.3, 0], [0, 1.55, 0], 0.045, BARK, 0);
    P.add(new THREE.CylinderGeometry(0.09, 0.06, 0.2, 7), 0x4a3524, 0, 1.6, 0, 0, 0, 0, 1, 1, 1, 0);
    P.add(new THREE.TorusGeometry(0.075, 0.02, 4, 8), ROPE, 0, 1.52, 0, 0, Math.PI / 2, 0, 1, 1, 1, 0);
    P.block(0, 0, 0.15);
    P.fires.push({ x: 0, y: 1.78, z: 0, s: 0.5 });
  },
  abri(P) {
    // An A-frame: open at the front and back, the palm roof down to the ground on both sides.
    const L = 1.7, W = 1.35, H = 2.05;
    for (const z of [-L, L]) {
      for (const sg of [-1, 1]) P.pole([sg * W * 1.05, -0.2, z], [sg * 0.1, H + 0.15, z], 0.06, BARK, 0);
    }
    P.pole([0, H, -L - 0.25], [0, H, L + 0.25], 0.06, BARK_D, 0);
    for (const sg of [-1, 1]) {
      P.pole([sg * W, 0.25, -L], [sg * W, 0.25, L], 0.045, BARK, 1);
      P.pole([sg * W * 0.5, H * 0.6, -L], [sg * W * 0.5, H * 0.6, L], 0.04, BARK, 1);
      P.thatch([sg * (W + 0.1), 0.05, 0], [sg * 0.05, H + 0.12, 0], 2 * L + 0.6, 2, 5);
    }
    P.add(new THREE.BoxGeometry(1.4, 0.12, 2.6), 0x8a9a48, 0, 0.06, -0.2, 0, 0, 0, 1, 1, 1, 2); // a bed of leaves
    P.wall(-W - 0.05, -L, -W - 0.05, L, 0.28, 0.55);
    P.wall(W + 0.05, -L, W + 0.05, L, 0.28, 0.55);
  },
  etabli(P) {
    for (const x of [-0.85, 0.85]) for (const z of [-0.3, 0.3]) P.add(new THREE.BoxGeometry(0.1, 0.85, 0.1), WOOD_D, x, 0.42, z, 0, 0, 0, 1, 1, 1, 0);
    P.add(new THREE.BoxGeometry(1.95, 0.08, 0.06), WOOD_D, 0, 0.25, 0.3, 0, 0, 0, 1, 1, 1, 0);
    P.add(new THREE.BoxGeometry(2.1, 0.1, 0.8), WOOD, 0, 0.9, 0, 0, 0, 0, 1, 1, 1, 1);
    P.add(new THREE.BoxGeometry(1.8, 0.05, 0.6), WOOD_D, 0, 0.3, 0, 0, 0, 0, 1, 1, 1, 1);
    P.add(new THREE.CylinderGeometry(0.12, 0.12, 0.6, 7), BARK, -0.5, 1.07, 0.05, 0, 0, Math.PI / 2, 1, 1, 1, 2);
    P.add(new THREE.BoxGeometry(0.05, 0.05, 0.3), 0x7d7368, 0.4, 1.0, 0.1, 0.4, 0, 0, 1, 1, 1, 2);
    P.add(new THREE.CylinderGeometry(0.018, 0.018, 0.35, 5), WOOD_D, 0.42, 0.99, -0.05, 0.4, 0, Math.PI / 2, 1, 1, 1, 2);
    for (let k = 0; k < 3; k++) P.add(lump(k + 4), STONE, 0.75 - k * 0.12, 0.38, 0.1 * k - 0.1, 0, 0, 0, 0.08, 0.06, 0.07, 2);
    P.wall(-0.8, 0, 0.8, 0, 0.42, 0.8);
  },
  banc(P) {
    for (const x of [-0.65, 0.65]) P.add(new THREE.BoxGeometry(0.16, 0.42, 0.42), BARK, x, 0.21, 0, 0, 0, 0, 1, 1, 1, 0);
    P.add(new THREE.BoxGeometry(1.7, 0.09, 0.44), WOOD, 0, 0.47, 0, 0, 0, 0, 1, 1, 1, 1);
    P.add(new THREE.BoxGeometry(1.7, 0.3, 0.06), WOOD_D, 0, 0.8, -0.2, 0, -0.15, 0, 1, 1, 1, 1);
    for (const x of [-0.65, 0.65]) P.add(new THREE.BoxGeometry(0.07, 0.42, 0.07), WOOD_D, x, 0.66, -0.2, 0, -0.15, 0, 1, 1, 1, 1);
    P.wall(-0.6, 0, 0.6, 0, 0.26, 0.6);
  },
  cloture(P) {
    for (const x of [-2, 0, 2]) P.pole([x, -0.3, 0], [x, 1.05, 0], 0.06, BARK, 0);
    for (const y of [0.45, 0.85]) P.pole([-2.05, y, 0], [2.05, y + 0.03, 0], 0.035, BARK_D, 1);
    P.wall(-2, 0, 2, 0, 0.16, 0.45);
  },
  potager(P) {
    const X = 1.6, Z = 1.1;
    for (const sg of [-1, 1]) {
      P.pole([-X, 0.12, sg * Z], [X, 0.12, sg * Z], 0.12, BARK, 0);
      P.pole([sg * X, 0.12, -Z], [sg * X, 0.12, Z], 0.12, BARK_D, 0);
    }
    P.add(new THREE.BoxGeometry(2 * X - 0.2, 0.22, 2 * Z - 0.2), 0x5a3f28, 0, 0.1, 0, 0, 0, 0, 1, 1, 1, 0);
    for (let row = 0; row < 3; row++) for (let k = 0; k < 6; k++) {
      const x = -X + 0.45 + k * 0.5, z = -0.6 + row * 0.6;
      P.add(new THREE.ConeGeometry(0.16, 0.32, 5), k % 2 ? 0x4f8f3a : 0x5fa041, x, 0.36, z, k, 0.15, 0, 1, 1, 1, 1);
    }
    P.floor(-X, X, -Z, Z, 0.22);
  },
  puits(P) {
    for (let ring = 0; ring < 2; ring++) for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU + ring * 0.26;
      P.add(lump(k + ring * 12), (k + ring) % 2 ? STONE : STONE_D, Math.cos(a) * 0.95, 0.18 + ring * 0.34, Math.sin(a) * 0.95, a, 0, 0, 0.3, 0.2, 0.24, ring);
    }
    P.add(new THREE.CylinderGeometry(0.8, 0.8, 0.04, 16), 0x2f6f86, 0, 0.42, 0, 0, 0, 0, 1, 1, 1, 1);
    for (const sg of [-1, 1]) P.pole([sg * 1.05, 0, 0], [sg * 1.05, 1.9, 0], 0.07, BARK, 2);
    P.pole([-1.2, 1.75, 0], [1.2, 1.75, 0], 0.06, BARK_D, 2);
    P.thatch([0, 1.85, 0.75], [0, 2.35, 0], 2.7, 2, 2);
    P.thatch([0, 1.85, -0.75], [0, 2.35, 0], 2.7, 2, 2);
    P.pole([0, 1.75, 0], [0, 1.05, 0], 0.012, ROPE, 2);
    P.add(new THREE.CylinderGeometry(0.15, 0.12, 0.25, 8), WOOD_D, 0, 0.95, 0, 0, 0, 0, 1, 1, 1, 2);
    P.block(0, 0, 1.15);
  },
  cabane(P) {
    const S = 2.2, H = 2.2, door = 0.7;
    for (const x of [-S, 0, S]) for (const z of [-S, 0, S]) P.add(new THREE.CylinderGeometry(0.16, 0.18, 0.7, 6), BARK_D, x, -0.2, z, 0, 0, 0, 1, 1, 1, 0);
    P.add(new THREE.BoxGeometry(2 * S + 0.3, 0.14, 2 * S + 0.3), WOOD, 0, 0.18, 0, 0, 0, 0, 1, 1, 1, 0);
    P.add(new THREE.BoxGeometry(1.4, 0.1, 0.8), WOOD_D, 0, 0.08, S + 0.55, 0, 0, 0, 1, 1, 1, 0);
    // Log walls, stacked: the lower half, then the upper half; a door in the front, windows on the sides.
    const logs = 8, lh = H / logs;
    for (let k = 0; k < logs; k++) {
      const y = 0.3 + (k + 0.5) * lh, stage = k < logs / 2 ? 1 : 2, layer = k < 3 ? 'low' : 'high', c = k % 2 ? BARK : BARK_D;
      P.pole([-S - 0.15, y, -S], [S + 0.15, y, -S], lh * 0.55, c, stage, layer);
      const win = k >= 3 && k <= 5;
      for (const sx of [-S, S]) {
        if (win) {
          P.pole([sx, y, -S - 0.15], [sx, y, -0.45], lh * 0.55, c, stage, layer);
          P.pole([sx, y, 0.45], [sx, y, S + 0.15], lh * 0.55, c, stage, layer);
        } else P.pole([sx, y, -S - 0.15], [sx, y, S + 0.15], lh * 0.55, c, stage, layer);
      }
      if (k < 6) {
        P.pole([-S - 0.15, y, S], [-door, y, S], lh * 0.55, c, stage, layer);
        P.pole([door, y, S], [S + 0.15, y, S], lh * 0.55, c, stage, layer);
      } else P.pole([-S - 0.15, y, S], [S + 0.15, y, S], lh * 0.55, c, stage, layer);
    }
    // Gable roof of palm thatch, ridge along x.
    const R = H + 0.3;
    for (const sg of [-1, 1]) P.thatch([0, R - 0.05, sg * (S + 0.55)], [0, R + 1.35, 0], 2 * S + 1.0, 3, 6);
    for (const sx of [-S - 0.1, S + 0.1]) {
      P.add(gable(S), WOOD_D, sx, R, 0, 0, 0, 0, 1, 1, 1, 3, 'roof');
    }
    P.pole([-S - 0.6, R + 1.3, 0], [S + 0.6, R + 1.3, 0], 0.09, BARK_D, 3, 'roof');
    P.add(new THREE.BoxGeometry(1.0, 0.16, 2.0), 0x8a9a48, -S + 0.7, 0.33, -S + 1.2, 0, 0, 0, 1, 1, 1, 3); // bed of leaves
    P.wall(-S, -S, S, -S); P.wall(-S, -S, -S, S); P.wall(S, -S, S, S);
    P.wall(-S, S, -door - 0.3, S); P.wall(door + 0.3, S, S, S);
    P.floor(-S - 0.15, S + 0.15, -S - 0.15, S + 0.15, 0.25);
    P.floor(-0.7, 0.7, S + 0.15, S + 0.95, 0.13);
  },
  ponton(P) {
    // Along +z from the shore, deck at PIER.deck above the sea (this building stands at y = 0).
    const L = PIER.length, W = PIER.width / 2, D = PIER.deck;
    for (let z = 0; z <= L + 0.01; z += L / 4) for (const sx of [-W + 0.1, W - 0.1]) P.pole([sx, -4, z], [sx, D + (z > L - 0.1 || z < 0.1 ? 0.75 : 0), z], 0.11, BARK_D, 0);
    for (let k = 0; k < 24; k++) {
      const z = (k + 0.5) * (L / 24);
      P.add(new THREE.BoxGeometry(2 * W, 0.08, L / 24 - 0.04), k % 3 ? WOOD : 0xa4794a, 0, D, z, 0, 0, 0, 1, 1, 1, 1);
    }
    for (const sx of [-W + 0.1, W - 0.1]) P.pole([sx, D + 0.5, 0], [sx, D + 0.5, L], 0.02, ROPE, 2);
    P.floor(-W, W, -0.4, L + 0.05, D + 0.05);
  },
  maison(P) {
    // A raised house: stilts, floor and terrace at 1.8 m, stairs down the front, log walls, a hipped roof.
    const S = 2.5, F = 1.8, H = 2.3, T = 1.5, door = 0.65;
    for (const x of [-S, 0, S]) for (const z of [-S, 0, S, S + T]) P.pole([x, -1.2, z], [x, F, z], 0.14, BARK_D, 0);
    P.add(new THREE.BoxGeometry(2 * S + 0.3, 0.16, 2 * S + T + 0.3), WOOD, 0, F, T / 2, 0, 0, 0, 1, 1, 1, 1);
    // Stairs down the front.
    const st = 7, run = 3.0, z0 = S + T + 0.15;
    for (let k = 0; k < st; k++) {
      const u = (k + 0.5) / st;
      P.add(new THREE.BoxGeometry(1.3, 0.08, run / st + 0.05), WOOD_D, 0, F - F * u, z0 + run * u, 0, 0, 0, 1, 1, 1, 1);
    }
    for (const sx of [-0.7, 0.7]) {
      P.pole([sx, F + 0.9, z0], [sx, 0.9, z0 + run], 0.035, BARK, 1);
      P.pole([sx, 0, z0 + run], [sx, 1.0, z0 + run], 0.05, BARK, 1);
    }
    // Railing around the terrace.
    for (const sx of [-S - 0.1, S + 0.1]) P.pole([sx, F + 0.85, S], [sx, F + 0.85, S + T + 0.1], 0.035, BARK, 1);
    P.pole([-S - 0.1, F + 0.85, S + T + 0.1], [-0.75, F + 0.85, S + T + 0.1], 0.035, BARK, 1);
    P.pole([0.75, F + 0.85, S + T + 0.1], [S + 0.1, F + 0.85, S + T + 0.1], 0.035, BARK, 1);
    for (const [x, z] of [[-S - 0.1, S + T + 0.1], [S + 0.1, S + T + 0.1], [-0.75, S + T + 0.1], [0.75, S + T + 0.1]]) P.pole([x, F, z], [x, F + 0.9, z], 0.04, BARK, 1);
    const logs = 9, lh = H / logs;
    for (let k = 0; k < logs; k++) {
      const y = F + 0.1 + (k + 0.5) * lh, stage = 2, layer = k < 3 ? 'low' : 'high', c = k % 2 ? BARK : BARK_D, win = k >= 3 && k <= 5;
      P.pole([-S - 0.15, y, -S], [S + 0.15, y, -S], lh * 0.55, c, stage, layer);
      for (const sx of [-S, S]) {
        if (win) {
          P.pole([sx, y, -S - 0.15], [sx, y, -0.55], lh * 0.55, c, stage, layer);
          P.pole([sx, y, 0.55], [sx, y, S + 0.15], lh * 0.55, c, stage, layer);
        } else P.pole([sx, y, -S - 0.15], [sx, y, S + 0.15], lh * 0.55, c, stage, layer);
      }
      if (k < 7) {
        P.pole([-S - 0.15, y, S], [-door, y, S], lh * 0.55, c, stage, layer);
        P.pole([door, y, S], [S + 0.15, y, S], lh * 0.55, c, stage, layer);
      } else P.pole([-S - 0.15, y, S], [S + 0.15, y, S], lh * 0.55, c, stage, layer);
    }
    // Hipped roof: four thatch panels up to a short ridge, the front one over the terrace too.
    const R = F + H + 0.15, top = R + 1.7;
    P.thatch([0, R - 0.1, -S - 0.7], [0, top, -0.5], 2 * S + 1.4, 3, 6);
    P.thatch([0, R - 0.25, S + T + 0.2], [0, top, 0.5], 2 * S + 1.4, 3, 7);
    for (const sg of [-1, 1]) P.thatch([sg * (S + 0.7), R - 0.1, T / 4], [sg * 0.4, top, T / 4], 2 * S + T + 0.6, 3, 6);
    for (const sx of [-S, S]) P.pole([sx, F, S + T], [sx, R, S + T], 0.07, BARK, 3, 'high');
    P.add(new THREE.BoxGeometry(1.2, 0.16, 2.0), 0x8a9a48, -S + 0.8, F + 0.16, -S + 1.2, 0, 0, 0, 1, 1, 1, 3);
    // Solid: the walls (door in front), the terrace railing and the stair sides.
    P.wall(-S, -S, S, -S); P.wall(-S, -S, -S, S); P.wall(S, -S, S, S);
    P.wall(-S, S, -door - 0.3, S); P.wall(door + 0.3, S, S, S);
    P.wall(-S, S, -S, S + T + 0.1, 0.25); P.wall(S, S, S, S + T + 0.1, 0.25);
    P.wall(-S, S + T + 0.1, -0.95, S + T + 0.1, 0.25); P.wall(0.95, S + T + 0.1, S, S + T + 0.1, 0.25);
    P.wall(-0.95, z0, -0.95, z0 + run - 0.6, 0.25); P.wall(0.95, z0, 0.95, z0 + run - 0.6, 0.25);
    P.floor(-S - 0.15, S + 0.15, -S - 0.15, S + T + 0.15, F + 0.08);
    P.floor(-0.65, 0.65, z0 + run, z0 - 0.05, 0, F + 0.08);
  },
  tour(P) {
    // A lookout: four tall posts, braces, a platform at 5.5 m with its railing and roof, stairs up the front.
    const S = 1.35, F = 5.5, run = 7.6;
    for (const x of [-S, S]) for (const z of [-S, S]) P.pole([x, -0.8, z], [x, F + 2.2, z], 0.13, BARK_D, 0);
    for (const y of [1.6, 3.6]) {
      for (const sg of [-1, 1]) {
        P.pole([-S, y, sg * S], [S, y + 1.6, sg * S], 0.06, BARK, 1);
        P.pole([sg * S, y, -S], [sg * S, y + 1.6, S], 0.06, BARK, 1);
      }
    }
    P.add(new THREE.BoxGeometry(2 * S + 0.6, 0.16, 2 * S + 0.6), WOOD, 0, F, 0, 0, 0, 0, 1, 1, 1, 2);
    for (const sg of [-1, 1]) {
      P.pole([-S - 0.3, F + 0.9, sg * (S + 0.3)], [S + 0.3, F + 0.9, sg * (S + 0.3)], 0.04, BARK, 2);
      P.pole([sg * (S + 0.3), F + 0.9, -S - 0.3], [sg * (S + 0.3), F + 0.9, S + 0.3], 0.04, BARK, 2);
    }
    const st = 14;
    for (let k = 0; k < st; k++) {
      const u = (k + 0.5) / st;
      P.add(new THREE.BoxGeometry(1.1, 0.07, run / st + 0.05), WOOD_D, 0, F - F * u, S + 0.3 + run * u, 0, 0, 0, 1, 1, 1, 2);
    }
    for (const sx of [-0.6, 0.6]) {
      P.pole([sx, F, S + 0.3], [sx, 0, S + 0.3 + run], 0.06, BARK, 2);
      P.pole([sx, F + 0.9, S + 0.3], [sx, 0.9, S + 0.3 + run], 0.03, BARK, 2);
    }
    for (const sg of [-1, 1]) P.thatch([sg * (S + 0.6), F + 2.0, 0], [0, F + 3.1, 0], 2 * S + 1.0, 3, 3);
    for (const x of [-S, S]) for (const z of [-S, S]) P.block(x, z, 0.3);
    P.wall(-S - 0.3, -S - 0.3, S + 0.3, -S - 0.3, 0.22); P.wall(-S - 0.3, -S - 0.3, -S - 0.3, S + 0.3, 0.22); P.wall(S + 0.3, -S - 0.3, S + 0.3, S + 0.3, 0.22);
    P.wall(-S - 0.3, S + 0.3, -0.85, S + 0.3, 0.22); P.wall(0.85, S + 0.3, S + 0.3, S + 0.3, 0.22);
    P.wall(-0.85, S + 0.3, -0.85, S + run - 0.8, 0.22); P.wall(0.85, S + 0.3, 0.85, S + run - 0.8, 0.22);
    P.floor(-S - 0.3, S + 0.3, -S - 0.3, S + 0.3, F + 0.08);
    P.floor(-0.55, 0.55, S + 0.3 + run, S + 0.25, 0, F + 0.08);
  },
};

/** A triangle filling a gable end (width 2S, height 1.3), facing ±x. */
function gable(S) {
  const g = new THREE.BufferGeometry();
  const v = [0, 0, -S, 0, 0, S, 0, 1.3, 0, 0, 0, S, 0, 0, -S, 0, 1.3, 0];
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(12).fill(0), 2));
  g.computeVertexNormals();
  return g;
}

const cache = {};
/** The pieces of a building type (built once, shared by every copy). */
export function partsOf(type) {
  if (cache[type]) return cache[type];
  const P = new Parts(type.length * 7);
  BUILD[type](P);
  const stages = 1 + Math.max(...P.list.map((p) => p.stage));
  const meshes = [];
  for (let st = 0; st < stages; st++) for (const layer of ['low', 'high', 'roof']) {
    const geos = P.list.filter((p) => p.stage === st && p.layer === layer).map((p) => p.geo);
    if (geos.length) meshes.push({ stage: st, layer, geo: tintNoise(merge(geos), 0.06, st * 3 + 1) });
  }
  return (cache[type] = { stages, meshes, colliders: P.colliders, floors: P.floors, fires: P.fires });
}

/** Floor height of a building's surfaces at its local point (lx, lz), or -Infinity. */
// Low buildings a jump clears (height of their top, m) and stands on; the camp fire only to jump over.
// The others (shelter, cabin, houses, tower) are too tall.
export const LOW = { cloture: 1.1, banc: 0.55, etabli: 0.95, puits: 1.0, potager: 0.4, feu: 0.6, torche: 1.3 };
const SOFT = new Set(['feu', 'torche']);

export function localFloor(floors, lx, lz) {
  let y = -Infinity;
  for (const f of floors) {
    const zl = Math.min(f.z0, f.z1), zh = Math.max(f.z0, f.z1);
    if (lx < f.x0 || lx > f.x1 || lz < zl || lz > zh) continue;
    const u = f.z1 === f.z0 ? 0 : (lz - f.z0) / (f.z1 - f.z0);
    y = Math.max(y, f.y0 + (f.y1 - f.y0) * u);
  }
  return y;
}

const GHOST_VS = /* glsl */ `
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const GHOST_FS = /* glsl */ `
${COMMON_GLSL}
uniform vec3 uColor;
uniform float uAlpha;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - abs(dot(normalize(vN), V)), 2.0);
  float stripes = 0.75 + 0.25 * step(0.5, fract((vWorld.y + uTime * 0.4) * 2.5));
  gl_FragColor = vec4(uColor * (0.7 + 0.6 * rim), uAlpha * (0.35 + 0.65 * rim) * stripes);
}`;
export function ghostMaterial(color, alpha) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uColor: { value: new THREE.Color(color) }, uAlpha: { value: alpha } },
    vertexShader: GHOST_VS, fragmentShader: GHOST_FS, transparent: true, depthWrite: false,
  });
}

/** A see-through preview of a building while choosing its place: green where it fits, red where not. */
export function createGhost(type) {
  const P = partsOf(type), b = BUILDINGS[type], group = new THREE.Group(), mat = ghostMaterial(0x7dffb0, 0.8);
  for (const m of P.meshes) {
    const mesh = new THREE.Mesh(m.geo, mat);
    mesh.renderOrder = 7;
    mesh.frustumCulled = false;
    group.add(mesh);
  }
  // Its footprint drawn on the ground: a ring (a long frame for the pier, a line for the fence).
  const shape = b.pier ? new THREE.PlaneGeometry(PIER.width + 0.3, PIER.length + 0.3).rotateX(-Math.PI / 2).translate(0, 0, PIER.length / 2)
    : b.fence ? new THREE.PlaneGeometry(4.4, 0.5).rotateX(-Math.PI / 2)
      : new THREE.RingGeometry(b.r * 0.9, b.r + 0.12, 40).rotateX(-Math.PI / 2);
  const footMat = new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: b.pier || b.fence ? 0.28 : 0.55, depthWrite: false });
  const foot = new THREE.Mesh(shape, footMat);
  foot.position.y = b.pier ? PIER.deck + 0.08 : 0.08;
  foot.renderOrder = 7;
  group.add(foot);
  return {
    group,
    setOk(ok) { const c = ok ? 0x7dffb0 : 0xff6b5a; mat.uniforms.uColor.value.set(c); footMat.color.set(c); },
    dispose() { mat.dispose(); footMat.dispose(); shape.dispose(); },
  };
}

/** Turn a local point of a building into the world: {x, z}. */
export function toWorld(s, lx, lz) {
  const c = Math.cos(s.rot), n = Math.sin(s.rot);
  return { x: s.x + lx * c + lz * n, z: s.z - lx * n + lz * c };
}
export function toLocal(s, x, z) {
  const dx = x - s.x, dz = z - s.z, c = Math.cos(s.rot), n = Math.sin(s.rot);
  return { x: dx * c - dz * n, z: dx * n + dz * c };
}

/**
 * All the buildings on the island. colliders: the island's solid circles (buildings add theirs).
 * Each building: {type, x, z, rot, base, progress, done, harvest?} (the save keeps them as they are).
 */
export function createStructures(colliders, saved = []) {
  const group = new THREE.Group();
  group.name = 'structures';
  const solid = createToonMaterial();
  const outline = ghostMaterial(0xfff4d6, 0.32);
  const list = [];

  function place(s) {
    const P = partsOf(s.type), g = new THREE.Group();
    g.position.set(s.x, s.base, s.z);
    g.rotation.y = s.rot;
    s.meshes = P.meshes.map((m) => {
      const mesh = new THREE.Mesh(m.geo, solid);
      mesh.userData = { stage: m.stage, layer: m.layer };
      g.add(mesh);
      return mesh;
    });
    s.group = g;
    const h = LOW[s.type];
    s.circles = P.colliders.map((c) => ({ ...toWorld(s, c.x, c.z), r: c.r, structure: true, ...(h ? { h, ...(SOFT.has(s.type) ? { soft: true } : {}) } : {}) }));
    for (const c of s.circles) colliders.add(c);
    s.pop = 0;
    group.add(g);
    list.push(s);
    refresh(s);
    return s;
  }
  function refresh(s) {
    const P = partsOf(s.type), work = BUILDINGS[s.type].work;
    s.done = s.progress >= work;
    // Stage k stands once the hammering has done its share; the next ones show as an outline.
    const built = s.done ? P.stages : Math.min(P.stages - 1, Math.floor((s.progress / work) * P.stages));
    for (const m of s.meshes) m.material = m.userData.stage <= built ? solid : outline;
    s.built = built;
  }

  for (const d of saved) {
    if (!d || !BUILDINGS[d.type] || ![d.x, d.z, d.rot, d.base, d.progress].every(Number.isFinite)) continue;
    place({ type: d.type, x: d.x, z: d.z, rot: d.rot, base: d.base, progress: d.progress, harvest: Number.isFinite(d.harvest) ? d.harvest : undefined });
  }

  return {
    group,
    list,
    /** Start a new building (resources already paid). */
    add(type, x, z, rot, base, now) {
      const s = place({ type, x, z, rot, base, progress: 0, harvest: BUILDINGS[type].garden ? now : undefined });
      return s;
    },
    /** One hammer blow on a building site; true when this blow finished it. */
    hammer(s) {
      if (s.done) return false;
      const before = s.built;
      s.progress = Math.min(BUILDINGS[s.type].work, s.progress + 1);
      refresh(s);
      if (s.built !== before) s.pop = 0.35;
      return s.done;
    },
    /** Raised walking surfaces (cabin floors, stilt houses, stairs, piers, the tower), or -Infinity. */
    floor(x, z) {
      let y = -Infinity;
      for (const s of list) {
        if (s.built < 1 && !s.done) continue;
        const r = BUILDINGS[s.type].r + 12;
        if (Math.abs(x - s.x) > r || Math.abs(z - s.z) > r) continue;
        const l = toLocal(s, x, z), f = localFloor(partsOf(s.type).floors, l.x, l.z);
        if (f > -Infinity) y = Math.max(y, s.base + f);
      }
      return y;
    },
    /** The house the point is inside of, or null. */
    inside(x, z) {
      for (const s of list) {
        if (!BUILDINGS[s.type].house && s.type !== 'abri') continue;
        const l = toLocal(s, x, z), S = s.type === 'maison' ? 2.5 : s.type === 'cabane' ? 2.2 : 1.4, L = s.type === 'abri' ? 1.8 : S;
        if (Math.abs(l.x) < S && Math.abs(l.z) < L) return s;
      }
      return null;
    },
    /** Flames of finished fires and torches in the world: [{x, y, z, s}]. */
    flames() {
      const out = [];
      for (const s of list) {
        if (!s.done) continue;
        for (const f of partsOf(s.type).fires) out.push({ ...toWorld(s, f.x, f.z), y: s.base + f.y, s: f.s, owner: s });
      }
      return out;
    },
    update(dt, playerPos) {
      const home = playerPos ? this.inside(playerPos[0], playerPos[2]) : null;
      for (const s of list) {
        // Seen from inside a house, its roof and upper walls step aside.
        for (const m of s.meshes) m.visible = !(s === home && (m.userData.layer === 'roof' || m.userData.layer === 'high'));
        if (s.pop > 0) {
          s.pop = Math.max(0, s.pop - dt);
          const k = 1 + Math.sin((s.pop / 0.35) * Math.PI) * 0.04;
          s.group.scale.set(k, 2 - k, k);
        }
      }
      return home;
    },
    toJSON() {
      return list.map((s) => ({ type: s.type, x: +s.x.toFixed(2), z: +s.z.toFixed(2), rot: +s.rot.toFixed(3), base: +s.base.toFixed(2), progress: s.progress, harvest: s.harvest }));
    },
  };
}
