// Shared fauna tools: instanced body parts, poses, habitat search and a spray/splash pool.
import * as THREE from 'three';
import { biomeAt } from '../world/terrain.js';

export const isDay = (tod) => tod >= 0.22 && tod <= 0.8;
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export function angDiff(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= TAU;
  while (d < -Math.PI) d += TAU;
  return d;
}

/** Random habitat points in the square [-area, area]² that satisfy pred(x, z, h, biome). */
export function findSpots(env, rand, n, pred, area = 680, tries = 8000) {
  const out = [];
  for (let k = 0; k < tries && out.length < n; k++) {
    const x = (rand() * 2 - 1) * area, z = (rand() * 2 - 1) * area;
    const h = env.height(x, z);
    if (pred(x, z, h, biomeAt(x, z, h))) out.push({ x, z, h });
  }
  return out;
}

/** True when ok(h) holds at the centre and at 8 points on a circle of radius r. */
export function around(env, x, z, r, ok) {
  if (!ok(env.height(x, z))) return false;
  for (let a = 0; a < 8; a++) if (!ok(env.height(x + Math.cos(a * TAU / 8) * r, z + Math.sin(a * TAU / 8) * r))) return false;
  return true;
}

// ---- Poses ------------------------------------------------------------------------------
// Models face +z with +y up; yaw turns +z toward +x (heading = (sin yaw, cos yaw)).
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();

/** World pose: position, heading, nose-up angle, roll about the body axis, uniform scale. */
export function pose(out, x, y, z, yaw, up = 0, roll = 0, s = 1) {
  _e.set(-up, yaw, roll, 'YXZ');
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.setScalar(s);
  return out.compose(_p, _q, _s);
}

/** Local joint: offset, rotation (x, y, z order) and per-axis scale. */
export function joint(out, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.set(sx, sy, sz);
  return out.compose(_p, _q, _s);
}

/** One InstancedMesh per body part; fill with put() between begin() and end() each frame. */
export class Parts {
  constructor(group, mat, geos, max, colors = false) {
    this.m = {};
    this.tmp = new THREE.Matrix4();
    for (const [name, geo] of Object.entries(geos)) {
      const mesh = new THREE.InstancedMesh(geo, mat.isMaterial ? mat : mat[name] || mat.default, max);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      if (colors) {
        mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3).fill(1), 3);
        mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      }
      mesh.frustumCulled = false;
      mesh.count = 0;
      group.add(mesh);
      this.m[name] = mesh;
    }
  }
  begin() { for (const k in this.m) this.m[k].count = 0; }
  /** Add an instance of a part: world matrix, or world × local when local is given. */
  put(name, world, local, color) {
    const mesh = this.m[name];
    const i = mesh.count;
    if (i >= mesh.instanceMatrix.count) return;
    if (local) { this.tmp.multiplyMatrices(world, local); mesh.setMatrixAt(i, this.tmp); } else mesh.setMatrixAt(i, world);
    if (color && mesh.instanceColor) mesh.instanceColor.setXYZ(i, color[0], color[1], color[2]);
    mesh.count = i + 1;
  }
  end() {
    for (const k in this.m) {
      const mesh = this.m[k];
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
}

// ---- Spray: splashes, whale spouts --------------------------------------------------------
export function createSpray(group, mat, max = 220) {
  const geo = new THREE.IcosahedronGeometry(1, 1);
  const c = new Float32Array(geo.attributes.position.count * 3).fill(1);
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const parts = new Parts(group, mat, { drop: geo }, max);
  const P = [];
  const M = new THREE.Matrix4();
  function emit(x, y, z, vx, vy, vz, size, life, grav) {
    if (P.length >= max) P.shift();
    P.push({ x, y, z, vx, vy, vz, size, life, age: 0, grav });
  }
  return {
    /** A ring of droplets where something meets the water. */
    splash(x, y, z, power = 1, rand = Math.random) {
      const n = Math.round(6 + 8 * power);
      for (let i = 0; i < n; i++) {
        const a = rand() * TAU, s = (0.6 + rand() * 1.6) * power;
        emit(x, y, z, Math.cos(a) * s, (2.5 + rand() * 3) * power, Math.sin(a) * s, (0.12 + rand() * 0.16) * (0.6 + power * 0.5), 0.7 + rand() * 0.4, 12);
      }
    },
    /** A tall misty column (whale blow). */
    spout(x, y, z, rand = Math.random) {
      for (let i = 0; i < 28; i++) {
        const a = rand() * TAU, s = 0.4 + rand() * 1.8, up = 5 + rand() * 7;
        emit(x, y, z, Math.cos(a) * s, up, Math.sin(a) * s, 0.45 + rand() * 0.6, 1.8 + rand() * 1.0, 2.6);
      }
    },
    update(dt) {
      parts.begin();
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        p.age += dt;
        if (p.age >= p.life) { P.splice(i, 1); continue; }
        p.vy -= p.grav * dt;
        p.vx *= 1 - 0.8 * dt; p.vz *= 1 - 0.8 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        const k = p.age / p.life;
        const s = p.size * (0.6 + k * (p.grav < 5 ? 2.6 : 1.2)) * (1 - k * k);
        M.makeScale(s, s, s).setPosition(p.x, p.y, p.z);
        parts.put('drop', M);
      }
      parts.end();
    },
    get count() { return P.length; },
  };
}

// ---- Shape kit (painted primitives, merged per body part) --------------------------------
import { paint, merge } from '../world/geo.js';
export { merge };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const G = {
  sph: (r, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 10) =>
    paint(new THREE.SphereGeometry(r, seg, Math.max(6, Math.round(seg * 0.7))).scale(sx, sy, sz).translate(x, y, z), c),
  box: (w, h, d, c, x = 0, y = 0, z = 0) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c),
  /** Cone pointing +z (or rotated by rx about x). */
  cone: (r, h, c, x = 0, y = 0, z = 0, rx = Math.PI / 2, seg = 8) =>
    paint(new THREE.ConeGeometry(r, h, seg).rotateX(rx).translate(x, y, z), c),
  /** Vertical cylinder hanging down from y = 0 to y = -h (a leg with its hip at the origin). */
  leg: (r1, r2, h, c, seg = 6) => paint(new THREE.CylinderGeometry(r1, r2, h, seg).translate(0, -h / 2, 0), c),
  tube: (pts, r, c, seg = 12) => paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), seg, r, 6), c),
  /** A wing along +x from the shoulder: [length, chord, colour] bands from root to tip. */
  wing: (bands, thick = 0.025) => {
    const out = [];
    let x = 0;
    for (const [len, chord, c] of bands) {
      out.push(paint(new THREE.BoxGeometry(len, thick, chord).translate(x + len / 2, 0, -chord * 0.15), c));
      x += len;
    }
    return merge(out);
  },
};
