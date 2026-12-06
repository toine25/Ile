import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { BONES, FINGERS, createBones, bindPositions } from '../src/player/skeleton.js';
import { solveTwoBone, aimQuat } from '../src/player/ik.js';
import { createPlayerModel } from '../src/player/model.js';
import { createPlayerState, stepPlayer } from '../src/player/movement.js';

const v = () => new THREE.Vector3();

describe('skeleton', () => {
  it('has a head with eyes, lids and jaw, five two-segment fingers per hand and toes', () => {
    const names = BONES.map((b) => b[0]);
    expect(new Set(names).size).toBe(names.length);
    expect(names.length).toBeGreaterThanOrEqual(45);
    expect(names.length).toBeLessThanOrEqual(56);
    for (const s of ['L', 'R']) {
      for (const f of FINGERS) for (const k of [1, 2]) expect(names).toContain(f + k + s);
      for (const b of ['clav', 'upperArm', 'foreArm', 'hand', 'thigh', 'shin', 'foot', 'toes', 'eye', 'lid']) expect(names).toContain(b + s);
    }
    for (const b of ['jaw', 'neck', 'head', 'hairA', 'hairB']) expect(names).toContain(b);
    // Parents come first.
    const seen = new Set();
    for (const [n, p] of BONES) { if (p) expect(seen.has(p), n).toBe(true); seen.add(n); }
  });

  it('stands about 1.75 m tall with the ankles just above the ground', () => {
    const p = bindPositions();
    expect(p.footL[1]).toBeCloseTo(0.09, 2);
    expect(p.head[1]).toBeGreaterThan(1.45);
    expect(p.head[1]).toBeLessThan(1.65);
    expect(p.handL[0]).toBeGreaterThan(0.15); // left is +x
    expect(p.toesL[2]).toBeGreaterThan(p.footL[2]); // facing +z
  });
});

describe('two-bone IK', () => {
  it('reaches a reachable target and bends toward the pole', () => {
    const S = new THREE.Vector3(0, 1, 0), T = new THREE.Vector3(0.1, 0.3, 0.2), P = new THREE.Vector3(0, 0, 1);
    const r = solveTwoBone(S, T, 0.43, 0.43, P);
    expect(r.end.distanceTo(T)).toBeLessThan(1e-3);
    expect(r.mid.distanceTo(S)).toBeCloseTo(0.43, 4);
    expect(r.mid.distanceTo(T)).toBeCloseTo(0.43, 4);
    expect(r.mid.z).toBeGreaterThan(0.15);
  });

  it('stretches straight toward an unreachable target', () => {
    const r = solveTwoBone(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -2, 0), 0.43, 0.43, new THREE.Vector3(0, 0, 1));
    expect(r.end.y).toBeCloseTo(1 - 0.86, 2);
    expect(Math.abs(r.mid.z)).toBeLessThan(0.02);
  });

  it('aims a bone axis onto a direction', () => {
    const q = aimQuat(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0));
    const a = new THREE.Vector3(0, -1, 0).applyQuaternion(q), b = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    expect(a.x).toBeCloseTo(1, 4);
    expect(b.y).toBeCloseTo(1, 4);
  });
});

describe('explorer body', () => {
  const model = createPlayerModel();
  const g = model.mesh.geometry, nb = model.rig.list.length;
  it('is one skinned mesh with valid weights within the triangle budget', () => {
    expect(model.mesh.isSkinnedMesh).toBe(true);
    const si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    expect(si.count).toBe(g.attributes.position.count);
    for (let i = 0; i < si.count; i++) {
      const s = sw.getX(i) + sw.getY(i) + sw.getZ(i) + sw.getW(i);
      expect(Math.abs(s - 1)).toBeLessThan(1e-3);
      for (const k of [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)]) expect(k).toBeLessThan(nb);
    }
    const tris = (g.index ? g.index.count : g.attributes.position.count) / 3;
    expect(tris).toBeLessThan(14000);
    expect(tris).toBeGreaterThan(3000);
  });
  it('gives every finger segment, the toes, the eyes, lids and jaw their own skin', () => {
    const owned = new Set();
    const si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    for (let i = 0; i < si.count; i++) if (sw.getX(i) > 0.5) owned.add(si.getX(i));
    for (const s of ['L', 'R']) for (const n of [...FINGERS.flatMap((f) => [f + '1' + s, f + '2' + s]), 'toes' + s, 'eye' + s, 'lid' + s]) {
      expect(owned.has(model.rig.index[n]), n).toBe(true);
    }
    expect(owned.has(model.rig.index.jaw)).toBe(true);
    expect(owned.has(model.rig.index.hairB)).toBe(true);
  });
});

// ---- Motion ------------------------------------------------------------------------------

function run(ground, { secs = 3, input = { mx: 0, mz: 1, run: false, jump: false }, camYaw = Math.PI, start = [0, 0], water = () => -10, onFrame } = {}) {
  const model = createPlayerModel();
  const env = { height: ground, wave: () => 0, t: 0 };
  const st = createPlayerState(start[0], start[1], env);
  const dt = 1 / 60;
  for (let i = 0; i < secs * 60; i++) {
    env.t += dt;
    stepPlayer(st, typeof input === 'function' ? input(env.t) : input, camYaw, dt, env);
    model.animate(st, dt, { ground, water: (x, z) => water(x, z), t: env.t, look: null });
    if (onFrame) onFrame(model, st, env.t);
  }
  return { model, st };
}
const wp = (model, name) => model.rig.byName[name].getWorldPosition(v());

describe('walking', () => {
  function stanceCheck(ground, label) {
    const drift = [], height = [];
    const start = [null, null];
    run(ground, {
      secs: 4,
      onFrame(model, st, t) {
        if (t < 1) return;
        model.anim.feet.forEach((f, i) => {
          const p = wp(model, i ? 'footR' : 'footL');
          if (f.stance && f.s > 0.15 && f.s < 0.6) {
            if (!start[i]) start[i] = p.clone();
            drift.push(Math.hypot(p.x - start[i].x, p.z - start[i].z));
            height.push(p.y - ground(p.x, p.z));
          } else start[i] = null;
        });
      },
    });
    expect(drift.length, label).toBeGreaterThan(30);
    expect(Math.max(...drift), `${label} foot slides`).toBeLessThan(0.05);
    for (const h of height) expect(Math.abs(h - 0.09), `${label} ankle height`).toBeLessThan(0.045);
  }
  it('keeps the standing foot planted on flat ground', () => stanceCheck(() => 0.5, 'flat'));
  it('plants the feet on a slope', () => stanceCheck((x, z) => 0.5 + 0.25 * z, 'uphill'));

  it('travels while the feet take turns', () => {
    let switches = 0, last = null;
    const { st } = run(() => 0.5, { secs: 3, onFrame(model) { const s = model.anim.feet[0].stance; if (last !== null && s !== last) switches++; last = s; } });
    expect(st.pos[2]).toBeGreaterThan(8);
    expect(switches).toBeGreaterThanOrEqual(6);
  });

  it('walks and runs upright, without crouching', () => {
    for (const run of [false, true]) {
      const hy = [];
      run_(run, hy);
      const mean = hy.reduce((a, b) => a + b, 0) / hy.length;
      expect(mean, run ? 'run' : 'walk').toBeGreaterThan(0.98 - (run ? 0.1 : 0.07));
    }
    function run_(r, hy) {
      run(() => 0.5, { secs: 3, input: { mx: 0, mz: 1, run: r, jump: false }, onFrame(model, st, t) { if (t > 1.5) hy.push(wp(model, 'hips').y - 0.5); } });
    }
  });

  it('comes to rest with both feet on the ground, side by side', () => {
    const { model } = run(() => 0.5, { secs: 3.5, input: (t) => ({ mx: 0, mz: t < 2 ? 1 : 0, run: false, jump: false }) });
    const l = wp(model, 'footL'), r = wp(model, 'footR');
    expect(Math.abs(l.y - 0.59)).toBeLessThan(0.04);
    expect(Math.abs(r.y - 0.59)).toBeLessThan(0.04);
    expect(Math.abs(l.z - r.z)).toBeLessThan(0.3);
    expect(Math.abs(l.x - r.x)).toBeGreaterThan(0.12);
  });

  it('blinks and breathes while idle', () => {
    const lids = [], chest = [];
    run(() => 0.5, { secs: 7, input: { mx: 0, mz: 0, run: false, jump: false }, onFrame(model) { lids.push(model.rig.byName.lidL.rotation.x); chest.push(model.rig.byName.chest.rotation.x); } });
    expect(Math.max(...lids) - Math.min(...lids)).toBeGreaterThan(0.6);
    expect(Math.max(...chest) - Math.min(...chest)).toBeGreaterThan(0.01);
  });

  it('turns the head toward something to look at', () => {
    const model = createPlayerModel();
    const st = { pos: [0, 0, 0], vel: [0, 0, 0], yaw: 0, mode: 'walk', speed: 0 };
    for (let i = 0; i < 90; i++) model.animate(st, 1 / 60, { ground: () => 0, water: () => -10, t: i / 60, look: [5, 1.6, 0.5] });
    const f = new THREE.Vector3(0, 0, 1).applyQuaternion(model.rig.byName.head.getWorldQuaternion(new THREE.Quaternion()));
    expect(f.x).toBeGreaterThan(0.45);
  });
});

describe('swimming', () => {
  const deep = () => -6;
  it('keeps the eyes above the water while treading', () => {
    const ys = [];
    run(deep, { secs: 3, input: { mx: 0, mz: 0, run: false, jump: false }, water: () => 0, onFrame(model, st, t) { if (t > 1) ys.push(wp(model, 'eyeL').y); } });
    expect(Math.min(...ys)).toBeGreaterThan(0.03);
  });
  it('lifts the arms out of the water in the crawl, kicking below', () => {
    let handUp = -9, footUp = -9;
    run(deep, {
      secs: 4, input: { mx: 0, mz: 1, run: true, jump: false }, water: () => 0,
      onFrame(model, st, t) {
        if (t < 1.5) return;
        handUp = Math.max(handUp, wp(model, 'handL').y, wp(model, 'handR').y);
        footUp = Math.max(footUp, wp(model, 'toesL').y, wp(model, 'toesR').y);
      },
    });
    expect(handUp).toBeGreaterThan(0.12);
    expect(footUp).toBeLessThan(0.05);
  });
});

describe('actions', () => {
  it('brings the hand to the mouth when eating, then lets go', () => {
    const model = createPlayerModel();
    const st = { pos: [0, 0, 0], vel: [0, 0, 0], yaw: 0, mode: 'walk', speed: 0 };
    const ctx = { ground: () => 0, water: () => -10, t: 0, look: null };
    const dur = model.act('eat');
    expect(dur).toBeGreaterThan(1);
    let best = 9;
    for (let i = 0; i < Math.ceil(dur * 60) + 30; i++) {
      ctx.t = i / 60;
      model.animate(st, 1 / 60, ctx);
      if (i < dur * 60 - 5) expect(model.busy).toBe(true);
      best = Math.min(best, wp(model, 'middle1R').distanceTo(wp(model, 'jaw')));
    }
    expect(best).toBeLessThan(0.12);
    expect(model.busy).toBe(false);
  });
  it('reaches the ground when picking something up', () => {
    const model = createPlayerModel();
    const st = { pos: [0, 2, 0], vel: [0, 0, 0], yaw: 0, mode: 'walk', speed: 0 };
    const dur = model.act('pick');
    let low = 9;
    for (let i = 0; i < dur * 60; i++) { model.animate(st, 1 / 60, { ground: () => 2, water: () => -10, t: i / 60, look: null }); low = Math.min(low, wp(model, 'middle1R').y); }
    expect(low).toBeLessThan(2.2);
  });
  it('stands back up after sitting or sleeping: the pose fades out and ends', () => {
    for (const a of ['seat', 'sit', 'sleep']) {
      const model = createPlayerModel();
      const st = { pos: [0, 2, 0], vel: [0, 0, 0], yaw: 0, mode: 'walk', speed: 0 };
      const ctx = { ground: () => 2, water: () => -10, t: 0, look: null };
      const hipsY = () => wp(model, 'hips').y;
      for (let i = 0; i < 60; i++) model.animate(st, 1 / 60, ctx);
      const standing = hipsY();
      model.act(a);
      for (let i = 0; i < 180; i++) model.animate(st, 1 / 60, ctx);
      const down = hipsY();
      expect(down, a).toBeLessThan(standing - 0.2);
      model.cancel();
      expect(model.busy, a).toBe(false);
      for (let i = 0; i < 60; i++) model.animate(st, 1 / 60, ctx);
      expect(model.action, a).toBe(null);
      expect(Math.abs(hipsY() - standing), a).toBeLessThan(0.03); // breathing aside
    }
  });
  it('knows every survival gesture', () => {
    const model = createPlayerModel();
    for (const a of ['pick', 'reach', 'chop', 'drink', 'eat', 'build', 'sit', 'sleep', 'shake', 'craft']) expect(model.act(a), a).toBeGreaterThan(0);
  });
});
