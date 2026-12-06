// The explorer's motion, computed every frame from the movement state (no keyframe files):
// - a gait whose stance foot stays planted on the ground (inverse kinematics, terrain under each
//   foot, heel strike → flat → toe-off, hips that bob, sway and rotate, arms that swing);
// - rest: breathing, weight shifts, looking around, blinking, a stretch now and then;
// - jumps with tucked legs and a landing that bends the knees;
// - three swims: treading water, breaststroke, front crawl with body roll and a breath to the side;
// - gestures for the survival: pick, reach, shake, chop, drink, eat, build, craft, sit, sleep;
//   and for the hunt: shoot (the bow), throw (the spear), skin (kneeling with the knife), cook.
// Poses are Euler angles per bone (order ZXY, bind rotations are identity, so angles read in the
// explorer's frame: x bends forward/back, z swings sideways, y twists). Left is +x, forward +z.
import * as THREE from 'three';
import { solveTwoBone, aimQuat } from './ik.js';
import { BONES, bindPositions, ANKLE_HEIGHT, FINGERS } from './skeleton.js';

const BP = bindPositions();
const VB = (n) => new THREE.Vector3(...BP[n]);
const LEG1 = VB('shinL').distanceTo(VB('thighL')), LEG2 = VB('footL').distanceTo(VB('shinL'));
const ARM1 = VB('foreArmL').distanceTo(VB('upperArmL')), ARM2 = VB('handL').distanceTo(VB('foreArmL'));
const LEG_MAX = (LEG1 + LEG2) * 0.995;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (k, dt) => 1 - Math.exp(-k * dt);
const SIDES = [['L', 1], ['R', -1]];
const NAMES = BONES.map((b) => b[0]);

// A cheap deterministic random stream for idle behaviour.
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---- Gestures -------------------------------------------------------------------------------
// Each: { dur, loop?, legsFK?, pose(A, u, t) } where u = t / dur (0…1, or cycle phase for loops).
// A.e(bone, x, y, z) adds angles; A.hips(x, y, z) offsets the hips (root frame);
// A.hand(side, [x, y, z], w, frame) asks inverse kinematics for the wrist ('root' or 'mouth');
// A.curl(side, c) closes the hand; A.jaw(v), A.lids(v), A.heels(v) (tiptoe), A.impact().
const bump = (u, a, b, f = 0.08) => smooth(a - f, a + f, u) * (1 - smooth(b - f, b + f, u));
// Impacts (the blow lands, the hand closes on the fruit…) at fixed times, so a slow frame never skips one:
// hits(t) is how many have landed after t seconds.
const once = (at) => (t) => (t >= at ? 1 : 0);
const every = (start, period, n) => (t) => Math.max(0, Math.min(n, Math.floor((t - start) / period) + 1));
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/** Kneeling on the right knee, left foot flat (craft, skin, cook). */
function kneel(A, k) {
  A.hips(0, -0.44 * k, -0.08 * k);
  A.e('thighR', -1.45 * k, 0, 0); A.e('shinR', 1.5 * k, 0, 0); A.e('footR', -0.05 * k, 0, 0);
  A.e('thighL', 0.05 * k, 0, 0.05 * k); A.e('shinL', 1.55 * k, 0, 0); A.e('footL', 0.75 * k, 0, 0);
}

export const ACTIONS = {
  pick: {
    dur: 1.4,
    hits: once(0.71),
    pose(A, u) {
      const k = bump(u, 0.22, 0.78, 0.18);
      A.hips(0, -0.6 * k, -0.14 * k);
      A.e('spine', 0.55 * k, 0, 0); A.e('chest', 0.42 * k, 0, 0); A.e('neck', 0.15 * k, 0, 0); A.e('head', 0.2 * k, 0, 0);
      A.hand('R', [-0.1, 0.06, 0.42], bump(u, 0.3, 0.62, 0.12));
      A.hand('L', [0.18, 0.62, 0.3], k * 0.6);
      A.curl('R', u > 0.5 ? 1.0 : 0.1);
    },
  },
  reach: {
    dur: 1.7,
    hits: once(0.83),
    pose(A, u) {
      const k = bump(u, 0.18, 0.72, 0.16);
      A.heels(0.55 * k); A.hips(0, 0.06 * k, 0);
      A.e('spine', -0.1 * k, 0, 0); A.e('neck', -0.3 * k, 0, 0); A.e('head', -0.25 * k, 0, 0);
      A.hand('R', [0.02, 2.22, 0.32], bump(u, 0.22, 0.62, 0.14));
      A.hand('L', [0.2, 1.75, 0.28], k * 0.7);
      A.curl('R', u > 0.48 ? 1.0 : 0.05);
    },
  },
  shake: {
    dur: 2.0,
    hits: every(0.547, 1 / 6.4, 6), // each time the trunk sways to its fullest
    pose(A, u, t) {
      const k = bump(u, 0.15, 0.85, 0.12), r = Math.sin(t * TAU * 3.2) * k;
      A.hips(0, -0.08 * k, -0.06 * k + 0.05 * r);
      A.e('spine', 0.15 * k - 0.1 * r, 0, 0);
      for (const [s, sg] of SIDES) A.hand(s, [0.11 * sg, 1.25 + 0.03 * r, 0.36 + 0.04 * r], k);
      A.curl('L', 1.1 * k); A.curl('R', 1.1 * k);
    },
  },
  chop: {
    dur: 3.3,
    hits: every(0.674, 1.1, 3),
    pose(A, u, t) {
      const c = (t / 1.1) % 1, k = bump(u, 0.06, 0.94, 0.06);
      // Wind up over the shoulder, then a swing down and across; the blow lands at c ≈ 0.62.
      const up = c < 0.5 ? smooth(0, 0.5, c) : 1 - smooth(0.5, 0.66, c);
      A.hips(0, -0.07 * k, 0);
      A.e('spine', (-0.12 * up + 0.32 * (1 - up)) * k, (0.25 * up - 0.2 * (1 - up)) * k, 0);
      A.e('chest', 0.1 * (1 - up) * k, (0.2 * up - 0.15 * (1 - up)) * k, 0);
      for (const [s, sg] of SIDES) {
        A.e('upperArm' + s, lerp(-0.85, -2.5, up) * k, 0, -0.32 * sg * k);
        A.e('foreArm' + s, lerp(-0.25, -1.1, up) * k, 0, 0);
        A.e('hand' + s, 0.2 * k, 0, 0);
        A.curl(s, 1.25 * k);
      }
    },
  },
  drink: {
    dur: 2.8, legsFK: true,
    hits: once(1.68),
    pose(A, u) {
      const k = bump(u, 0.12, 0.88, 0.12), scoop = bump(u, 0.25, 0.48, 0.07), sip = bump(u, 0.56, 0.82, 0.08);
      A.hips(0, -0.46 * k, -0.06 * k);
      for (const [s] of SIDES) { A.e('thigh' + s, -0.05 * k, 0, 0); A.e('shin' + s, 1.55 * k, 0, 0); A.e('foot' + s, 0.75 * k, 0, 0); }
      A.e('spine', (0.55 * scoop + 0.15) * k, 0, 0); A.e('chest', (0.35 * scoop) * k, 0, 0);
      A.e('neck', (0.2 * scoop - 0.15 * sip) * k, 0, 0); A.e('head', (0.2 * scoop - 0.25 * sip) * k, 0, 0);
      for (const [s, sg] of SIDES) {
        A.hand(s, [0.05 * sg, 0.1, 0.42], scoop * k);
        A.hand(s, [0.035 * sg, -0.07, 0.07], sip * k, 'mouth');
        A.curl(s, 0.35 * k);
      }
      A.jaw(0.25 * sip);
    },
  },
  eat: {
    dur: 2.3,
    hits: once(0.7),
    pose(A, u, t) {
      const bite = bump(u, 0.2, 0.42, 0.08) + bump(u, 0.55, 0.75, 0.08);
      A.hand('R', [-0.01, -0.06, 0.035], bite, 'mouth');
      A.e('neck', 0.05 * bite, 0, 0); A.e('head', 0.08 * bite, 0, 0);
      A.curl('R', 0.9);
      A.jaw(bite * 0.3 + (1 - bite) * 0.12 * Math.max(0, Math.sin(t * TAU * 4.5)) * bump(u, 0.1, 0.95, 0.05));
    },
  },
  build: {
    dur: 2.4,
    hits: every(0.516, 0.8, 3),
    pose(A, u, t) {
      const c = (t / 0.8) % 1, k = bump(u, 0.08, 0.92, 0.08);
      const up = c < 0.55 ? smooth(0, 0.55, c) : 1 - smooth(0.55, 0.68, c);
      A.hips(0, -0.3 * k, -0.05 * k);
      A.e('spine', 0.35 * k, 0, 0); A.e('chest', 0.12 * k, 0.1 * k, 0); A.e('neck', 0.2 * k, 0, 0);
      A.e('upperArmR', lerp(-0.55, -1.9, up) * k, 0, 0.15 * k);
      A.e('foreArmR', lerp(-0.4, -1.4, up) * k, 0, 0);
      A.e('handR', lerp(0.35, -0.3, up) * k, 0, 0);
      A.curl('R', 1.2 * k);
      A.hand('L', [0.1, 0.62, 0.52], k);
      A.curl('L', 0.8 * k);
    },
  },
  craft: {
    dur: 2.6, legsFK: true,
    pose(A, u, t) {
      const k = bump(u, 0.12, 0.88, 0.12), w = Math.sin(t * TAU * 1.6);
      A.hips(0, -0.44 * k, -0.08 * k);
      A.e('thighR', -1.45 * k, 0, 0); A.e('shinR', 1.5 * k, 0, 0); A.e('footR', -0.05 * k, 0, 0);
      A.e('thighL', 0.05 * k, 0, 0.05 * k); A.e('shinL', 1.55 * k, 0, 0); A.e('footL', 0.75 * k, 0, 0);
      A.e('spine', 0.3 * k, 0, 0); A.e('neck', 0.35 * k, 0, 0); A.e('head', 0.15 * k, 0, 0);
      A.hand('R', [-0.08, 0.66 + 0.03 * w, 0.42], k);
      A.hand('L', [0.08, 0.64 - 0.03 * w, 0.4], k);
      A.curl('R', 0.9 * k); A.curl('L', 0.7 * k);
    },
  },
  sit: {
    dur: 4, loop: true, legsFK: true,
    pose(A, u, t, k) {
      const b = Math.sin(t * TAU * 0.22);
      A.hips(0, -0.84 * k, -0.12 * k);
      for (const [s, sg] of SIDES) {
        A.e('thigh' + s, -2.2 * k, 0, 0.14 * sg * k); A.e('shin' + s, 1.45 * k, 0, 0); A.e('foot' + s, -0.2 * k, 0, 0);
        A.hand(s, [0.14 * sg, 0.42, 0.42], k);
        A.curl(s, 0.5 * k);
      }
      A.e('spine', (0.22 + 0.01 * b) * k, 0, 0); A.e('chest', 0.05 * k, 0, 0); A.e('neck', -0.05 * k, 0, 0);
    },
  },
  // Sitting on a bench: thighs level on the seat, shins hanging down.
  seat: {
    dur: 4, loop: true, legsFK: true,
    pose(A, u, t, k) {
      const b = Math.sin(t * TAU * 0.22);
      A.hips(0, -0.43 * k, -0.02 * k);
      for (const [s, sg] of SIDES) {
        A.e('thigh' + s, -1.5 * k, 0, 0.1 * sg * k); A.e('shin' + s, 1.45 * k, 0, 0); A.e('foot' + s, 0.05 * k, 0, 0);
        A.hand(s, [0.2 * sg, 0.5, 0.22], k);
        A.curl(s, 0.5 * k);
      }
      A.e('spine', (-0.06 + 0.01 * b) * k, 0, 0); A.e('chest', 0.02 * k, 0, 0); A.e('neck', 0.05 * k, 0, 0);
    },
  },
  sleep: {
    dur: 5, loop: true, legsFK: true,
    pose(A, u, t, k) {
      A.hips(0, -0.8 * k, 0);
      A.e('hips', 0, 0, 1.5 * k);
      A.e('thighL', -0.85 * k, 0, 0); A.e('shinL', 1.3 * k, 0, 0);
      A.e('thighR', -0.6 * k, 0, 0); A.e('shinR', 1.0 * k, 0, 0);
      A.e('spine', 0.2 * k, 0, 0); A.e('neck', 0.15 * k, 0, -0.35 * k);
      A.e('upperArmL', -2.4 * k, 0, 0.2 * k); A.e('foreArmL', -1.6 * k, 0, 0);
      A.e('upperArmR', -0.9 * k, 0, -0.3 * k); A.e('foreArmR', -0.9 * k, 0, 0);
      A.curl('L', 0.6 * k); A.curl('R', 0.6 * k);
      A.lids(k);
    },
  },
  stretch: {
    dur: 2.6,
    pose(A, u) {
      const k = bump(u, 0.22, 0.75, 0.18);
      A.heels(0.3 * k); A.hips(0, 0.03 * k, 0);
      A.e('spine', -0.18 * k, 0, 0); A.e('chest', -0.1 * k, 0, 0); A.e('neck', -0.25 * k, 0, 0);
      for (const [s, sg] of SIDES) { A.e('upperArm' + s, -2.85 * k, 0, 0.25 * sg * k); A.e('foreArm' + s, -0.25 * k, 0, 0); A.curl(s, -0.1 * k); }
      A.jaw(0.4 * bump(u, 0.3, 0.6, 0.1));
      A.lids(0.6 * bump(u, 0.3, 0.6, 0.1));
    },
  },
  // The bow: raise it, nock, draw to the cheek, hold, loose (the impact), lower.
  shoot: {
    dur: 1.6,
    hits: once(0.9),
    pose(A, u) {
      const k = bump(u, 0.12, 0.86, 0.1);
      const draw = smooth(0.24, 0.5, u), rel = smooth(0.56, 0.6, u);
      // Side-on: the left shoulder toward the animal, the head turned back to it.
      A.hips(0, -0.04 * k, 0);
      A.e('spine', 0, -0.32 * k, 0); A.e('chest', -0.04 * k, -0.22 * k, 0);
      A.e('neck', 0, 0.28 * k, 0); A.e('head', 0, 0.22 * k, 0);
      A.hand('L', [0.05, 1.45, 0.64], k);
      const nock = [0.03, 1.46, 0.5], anchor = [-0.08, 1.52, 0.06], after = [-0.2, 1.5, -0.05];
      A.hand('R', rel > 0 ? mix(anchor, after, rel) : mix(nock, anchor, draw), k);
      A.curl('L', 1.15 * k); A.curl('R', 0.85 * k * (1 - rel));
    },
  },
  // The spear: wind up over the shoulder, a long stride of the arm, let go, follow through.
  throw: {
    dur: 1.5,
    hits: once(0.84),
    pose(A, u) {
      const k = bump(u, 0.06, 0.88, 0.1);
      const wind = smooth(0.08, 0.42, u), fly = smooth(0.5, 0.58, u), follow = smooth(0.58, 0.8, u);
      const back = wind * (1 - fly);
      A.hips(0, -0.06 * k, (-0.08 * back + 0.12 * fly) * k);
      A.e('spine', (-0.12 * back + 0.32 * fly * (1 - 0.5 * follow)) * k, (-0.5 * back + 0.25 * fly) * k, 0);
      A.e('chest', (-0.05 * back + 0.1 * fly) * k, (-0.25 * back + 0.15 * fly) * k, 0);
      A.e('neck', 0, (0.45 * back - 0.2 * fly) * k, 0); A.e('head', 0, (0.3 * back - 0.1 * fly) * k, 0);
      const R0 = [-0.22, 1.2, 0.15], R1 = [-0.3, 1.68, -0.42], R2 = [-0.12, 1.62, 0.62], R3 = [-0.02, 1.12, 0.42];
      A.hand('R', u < 0.5 ? mix(R0, R1, wind) : u < 0.58 ? mix(R1, R2, fly) : mix(R2, R3, follow), k);
      A.hand('L', mix([0.22, 1.5, 0.55], [0.28, 0.95, -0.05], fly), k * wind);
      A.curl('R', 1.15 * k * (1 - fly)); A.curl('L', 0.3 * k);
    },
  },
  // Butchering: kneeling by the carcass, the knife at work.
  skin: {
    dur: 2.8, legsFK: true,
    hits: once(2.1),
    pose(A, u, t) {
      const k = bump(u, 0.1, 0.9, 0.1), w = Math.sin(t * TAU * 2.2);
      kneel(A, k);
      A.hips(0, -0.06 * k, -0.02 * k);
      A.e('spine', 0.48 * k, 0, 0); A.e('chest', 0.14 * k, 0, 0); A.e('neck', 0.3 * k, 0, 0); A.e('head', 0.2 * k, 0, 0);
      A.hand('R', [-0.06 + 0.05 * w, 0.34, 0.56 + 0.04 * w], k);
      A.hand('L', [0.13, 0.32, 0.5], k);
      A.curl('R', 1.1 * k); A.curl('L', 0.6 * k);
    },
  },
  // Grilling: kneeling at the campfire, the skewer held over the flames and turned.
  cook: {
    dur: 3.4, legsFK: true,
    hits: once(2.9),
    pose(A, u, t) {
      const k = bump(u, 0.1, 0.9, 0.1), w = Math.sin(t * TAU * 0.8);
      kneel(A, k);
      A.e('spine', 0.22 * k, 0, 0); A.e('neck', 0.2 * k, 0, 0); A.e('head', 0.1 * k, 0, 0);
      A.hand('R', [-0.08, 0.74 + 0.02 * w, 0.48], k);
      A.hand('L', [0.17, 0.52, 0.3], k * 0.8);
      A.curl('R', 1.0 * k); A.curl('L', 0.5 * k);
    },
  },
};

/**
 * rig: createBones() result (skinned to the body); root: the object placed at the explorer.
 * Returns {update(state, dt, ctx), act(name), cancel(), feet, busy, action, events, wet}.
 * ctx: {ground(x, z), water(x, z), t, look: [x, y, z] | null}.
 */
export function createAnimator(rig, root) {
  const Bn = rig.byName;
  const E = Object.fromEntries(NAMES.map((n) => [n, [0, 0, 0]]));
  const EA = Object.fromEntries(NAMES.map((n) => [n, [0, 0, 0]]));
  const restPos = Object.fromEntries(NAMES.map((n) => [n, Bn[n].position.clone()]));
  const rand = rng(7);
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion();
  const rootQ = new THREE.Quaternion(), rootInv = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  const restLeg1 = VB('shinL').sub(VB('thighL')).normalize(), restLeg2 = VB('footL').sub(VB('shinL')).normalize();
  const restArm = { L: VB('foreArmL').sub(VB('upperArmL')).normalize(), R: VB('foreArmR').sub(VB('upperArmR')).normalize() };
  const restFore = { L: VB('handL').sub(VB('foreArmL')).normalize(), R: VB('handR').sub(VB('foreArmR')).normalize() };

  const st8 = {
    phase: 0, swimPhase: 0, swim: 0, air: 0, run: 0, move: 0, wade: 0, tread: 1, crawl: 0,
    drop: 0, land: 0, landV: 0, lastMode: 'walk', lastY: null, vy: 0, lastYaw: null, yawRate: 0,
    fatigue: 0, blinkT: 2, blink: 1, gazeT: 2, gaze: [0, 0], look: [0, 0], idleT: 0, shiftT: 3, shift: 0, shiftTo: 0,
    hair: [0, 0, 0, 0], prevHead: null, headVel: new THREE.Vector3(), wet: 0, stepState: [true, true],
    strokeL: 0, crawlHandIn: [false, false],
  };
  const feet = [{ stance: true, s: 0.5 }, { stance: true, s: 0.5 }];
  let act = null; // {name, def, t, cancel}
  const events = [];

  const zero = (T) => { for (const n of NAMES) { const e = T[n]; e[0] = e[1] = e[2] = 0; } };
  const add = (T, n, x, y, z, w = 1) => { const e = T[n]; e[0] += x * w; e[1] += y * w; e[2] += z * w; };
  const curlHand = (T, s, c, w = 1, spread = 0) => {
    const sg = s === 'L' ? 1 : -1;
    FINGERS.forEach((f, i) => {
      if (f === 'thumb') { add(T, 'thumb1' + s, 0.25 * c, 0, -sg * 0.35 * c, w); add(T, 'thumb2' + s, 0, 0, -sg * 0.55 * c, w); return; }
      const k = 0.9 + i * 0.07;
      add(T, f + '1' + s, 0, 0, -sg * 1.15 * c * k, w); add(T, f + '2' + s, 0, 0, -sg * 1.35 * c * k, w);
      add(T, f + '1' + s, (i - 2.5) * spread * 0.12, 0, 0, w);
    });
  };

  const fqa = new THREE.Quaternion(), fqb = new THREE.Quaternion(), fv = new THREE.Vector3();
  function footQuat(yawQ, slopeX, slopeZ, pitch, out) {
    fqa.setFromAxisAngle(fv.set(0, 0, 1), slopeZ);
    fqb.setFromAxisAngle(fv.set(1, 0, 0), slopeX + pitch);
    return out.copy(yawQ).multiply(fqa).multiply(fqb);
  }
  function setWorldQuat(bone, worldQ, w = 1) {
    bone.parent.getWorldQuaternion(q3).invert().multiply(worldQ);
    if (w >= 1) bone.quaternion.copy(q3); else bone.quaternion.slerp(q3, w);
    bone.updateMatrixWorld(true);
  }

  /** Two-bone chain (upper → lower → end) to a world target. */
  function chainIK(upper, lower, l1, l2, restA, restB, side, target, pole, w) {
    const S = upper.getWorldPosition(new THREE.Vector3());
    const r = solveTwoBone(S, target, l1, l2, pole);
    const perp = v2.copy(pole);
    const ax = v3.subVectors(r.mid, S).normalize();
    aimQuat(restA, side, ax, perp, q1);
    setWorldQuat(upper, q1, w);
    const ax2 = new THREE.Vector3().subVectors(r.end, r.mid).normalize();
    aimQuat(restB, side, ax2, perp, q2);
    setWorldQuat(lower, q2, w);
    return r;
  }

  function update(state, dt, ctx) {
    dt = Math.min(Math.max(dt, 1e-4), 0.1);
    const t = ctx.t || 0;
    const sp = state.speed || 0;
    const S = st8;
    // ---- Blends ---------------------------------------------------------------------------
    const swimNow = state.mode === 'swim' ? 1 : 0;
    S.swim += (swimNow - S.swim) * ease(5, dt);
    if (S.lastY !== null) S.vy = lerp(S.vy, (state.pos[1] - S.lastY) / dt, ease(20, dt));
    S.lastY = state.pos[1];
    const airNow = state.mode === 'air' ? 1 : 0;
    S.air += (airNow - S.air) * ease(12, dt);
    if (S.lastMode === 'air' && state.mode === 'walk') {
      const impact = clamp(-S.vy / 11, 0.15, 1);
      S.landV = -impact * 3.2;
      events.push({ type: 'land', impact, x: state.pos[0], y: state.pos[1], z: state.pos[2] });
    }
    S.lastMode = state.mode;
    // Landing crouch: a damped spring.
    S.landV += (-90 * S.land - 16 * S.landV) * dt;
    S.land = clamp(S.land + S.landV * dt, -0.6, 0.2);
    if (S.lastYaw !== null) {
      let d = state.yaw - S.lastYaw;
      while (d > Math.PI) d -= TAU;
      while (d < -Math.PI) d += TAU;
      S.yawRate = lerp(S.yawRate, d / dt, ease(8, dt));
    }
    S.lastYaw = state.yaw;
    const moving = smooth(0.12, 1.0, sp);
    S.move += (moving - S.move) * ease(8, dt);
    S.wade += ((state.wading || 0) - S.wade) * ease(4, dt);
    const fat = sp > 6 ? 1 : 0;
    S.fatigue = clamp(S.fatigue + (fat ? dt / 12 : -dt / 20), 0, 1);
    if (S.swim > 0.5) S.wet = 1; else S.wet = Math.max(0, S.wet - dt / 45);

    // Gait: the stride grows with speed (cadence ~110 steps/min walking, ~170 jogging, ~200
    // sprinting). The stance foot covers at most ~0.84 m walking and 0.7 m running, so faster means
    // a shorter contact: a walk, then a jog and a sprint with a flight phase.
    const stride = 0.85 + 0.48 * sp;
    const Ls = Math.min(0.62 * stride, lerp(0.84, 0.7, smooth(1.8, 3.5, sp)) - 0.25 * S.wade);
    const beta = clamp(Ls / stride, 0.18, 0.62);
    S.run += (smooth(0.5, 0.3, beta) - S.run) * ease(6, dt);
    const sprint = smooth(5.5, 8.5, sp);
    const run = S.run, mv = S.move, land = 1 - S.swim;
    if (sp > 0.05) S.phase = (S.phase + (dt * sp) / stride) % 1;

    // ---- Root -------------------------------------------------------------------------------
    root.position.set(state.pos[0], state.pos[1], state.pos[2]);
    rootQ.setFromAxisAngle(UP, state.yaw);
    root.quaternion.copy(rootQ);
    rootInv.copy(rootQ).invert();
    root.updateMatrixWorld(true);

    zero(E);
    const hips = new THREE.Vector3();
    const busyW = act ? act.w : 0;
    const idle = (1 - mv) * land * (1 - S.air);

    // ---- Land locomotion ------------------------------------------------------------------
    const ph = S.phase, br = Math.sin(t * TAU * (0.24 + 0.32 * S.fatigue)), brA = 1 + 1.6 * S.fatigue;
    S.br = br;
    // Idle: weight shifts from one leg to the other now and then.
    S.shiftT -= dt * idle;
    if (S.shiftT <= 0) { S.shiftT = 4 + rand() * 5; S.shiftTo = rand() < 0.5 ? -1 : 1; }
    S.shift += (S.shiftTo * idle - S.shift) * ease(1.5, dt);
    {
      const w = land;
      const midS = beta / 2;
      const bob = mv * (lerp(0.018, -0.025, run) * Math.cos(TAU * 2 * (ph - midS)) - 0.012 - 0.018 * run);
      const sway = mv * 0.024 * (1 - 0.7 * run) * Math.cos(TAU * (ph - midS));
      hips.x += (sway + 0.022 * S.shift) * w;
      hips.y += (bob - 0.012 * Math.abs(S.shift) + 0.004 * br * idle) * w;
      hips.z += 0.05 * run * w;
      const pYaw = -mv * lerp(0.13, 0.2, run) * Math.cos(TAU * ph);
      const pRoll = mv * 0.05 * (1 - run) * Math.cos(TAU * (ph - midS)) + 0.03 * S.shift;
      const turnRoll = clamp(-S.yawRate * sp * 0.016, -0.25, 0.25);
      add(E, 'hips', 0.05 * run, pYaw, pRoll + turnRoll, w);
      // Uphill: lean into the slope.
      const ahead = ctx.ground(state.pos[0] + Math.sin(state.yaw) * 0.8, state.pos[2] + Math.cos(state.yaw) * 0.8) - state.pos[1];
      const lean = 0.04 * mv + 0.1 * run + 0.1 * sprint + clamp(ahead * 0.35, -0.1, 0.25) * mv;
      add(E, 'spine', lean * 0.6 + 0.012 * br * brA * idle, -pYaw * 0.55, -pRoll * 0.5, w);
      add(E, 'chest', lean * 0.4 - 0.018 * br * brA, -pYaw * 0.6, -pRoll * 0.3, w);
      add(E, 'neck', -lean * 0.5, 0, pRoll * 0.3, w);
      add(E, 'head', -lean * 0.35, pYaw * 0.15, pRoll * 0.3, w);
      // Arms swing against the legs; elbows bend more as the swing comes forward and when running.
      const armA = mv * lerp(0.32, 0.6, run) * (1 + 0.35 * sprint) * (1 - 0.5 * S.wade);
      for (const [s, sg] of SIDES) {
        const flex = sg * armA * Math.cos(TAU * ph) + 0.04;
        add(E, 'clav' + s, -0.06 * run, 0, sg * (-0.03 + 0.025 * br * brA * idle), w);
        add(E, 'upperArm' + s, flex - 0.2 * S.wade, sg * 0.1, sg * (0.09 + 0.07 * run + 0.42 * S.wade), w);
        add(E, 'foreArm' + s, -(0.18 + 0.2 * mv + 1.0 * run + 0.25 * sprint + 0.35 * Math.max(0, -flex) + 0.75 * S.wade), 0, 0, w);
        add(E, 'hand' + s, 0.08 + 0.15 * run, 0, sg * 0.05, w);
        curlHand(E, s, lerp(lerp(0.32, 0.4, mv), 0.9, run) * (1 - 0.7 * S.wade), w * (1 - S.air));
      }
      // Air: tuck going up, reach for the ground coming down; arms up then out for balance.
      const a = S.air * w, rising = S.vy > 0 ? 1 : 0;
      for (const [s, sg] of SIDES) {
        const lead = s === 'L' ? 1 : 0.6;
        add(E, 'thigh' + s, lerp(-0.4, -0.85, rising) * lead, 0, sg * 0.06, a);
        add(E, 'shin' + s, lerp(0.55, 1.3, rising) * lead, 0, 0, a);
        add(E, 'foot' + s, 0.35, 0, 0, a);
        add(E, 'upperArm' + s, lerp(-0.4, -1.5, rising), 0, sg * lerp(0.9, 0.35, rising), a);
        add(E, 'foreArm' + s, -0.5, 0, 0, a);
        curlHand(E, s, 0.2, a, 0.5);
      }
      add(E, 'spine', 0.08, 0, 0, a);
      // Landing: knees take the blow, arms come forward.
      const l = Math.max(0, -S.land) * w;
      hips.y -= 0.32 * l;
      add(E, 'spine', 0.5 * l, 0, 0); add(E, 'neck', -0.3 * l, 0, 0);
      for (const [s, sg] of SIDES) add(E, 'upperArm' + s, -0.7 * l, 0, sg * 0.2 * l);
    }

    // ---- Swimming -----------------------------------------------------------------------------
    if (S.swim > 0.01) {
      const w = S.swim;
      S.tread += ((1 - smooth(0.35, 1.2, sp)) - S.tread) * ease(3, dt);
      S.crawl += (smooth(3.4, 4.2, sp) - S.crawl) * ease(3, dt);
      const tread = S.tread, crawl = S.crawl * (1 - tread), breast = Math.max(0, 1 - tread - crawl);
      S.swimPhase += dt * (0.75 * tread + 0.85 * breast + 0.72 * crawl);
      const ps = S.swimPhase, u = ps % 1;
      const surf = ctx.water(state.pos[0], state.pos[2]) - state.pos[1];
      // Body: upright when treading, inclined for breaststroke, flat with a roll for the crawl.
      const bu = (u < 0.5 ? 0 : Math.sin((u - 0.5) * TAU)) * breast;
      const recL = u < 0.4 ? Math.sin(Math.PI * u / 0.4) : 0, uR = (u + 0.5) % 1, recR = uR < 0.4 ? Math.sin(Math.PI * uR / 0.4) : 0;
      const roll = 0.55 * (recL - recR) * crawl;
      const hy = (surf - 0.56 + 0.03 * Math.sin(t * TAU * 0.8)) * tread + (surf - 0.24 + 0.07 * bu) * breast + (surf - 0.13) * crawl;
      hips.y += (hy - BP.hips[1]) * w;
      hips.z -= (0.25 * breast + 0.45 * crawl) * w;
      add(E, 'hips', 0.22 * tread + 1.12 * breast + 1.36 * crawl, roll * 0.45, 0, w);
      add(E, 'spine', -0.05 * tread + 0.05 * breast, roll * 0.3, 0, w);
      add(E, 'chest', -0.05 * tread - 0.1 * bu, roll * 0.25, 0, w);
      // Head: above the water (tread, breaststroke), face down in the crawl and turned up to
      // breathe every second stroke on the left.
      const breathe = crawl * (Math.floor(ps) % 2 === 0 ? recL : 0);
      add(E, 'neck', -0.12 * tread - 0.55 * breast - 0.15 * crawl, -roll * 0.4 + 0.7 * breathe, 0, w);
      add(E, 'head', -0.1 * tread - (0.45 + 0.25 * bu) * breast - 0.15 * crawl, 0.5 * breathe, 0, w);
      add(E, 'jaw', 0.25 * breathe + 0.12 * breast * Math.max(0, bu), 0, 0, w);
      SIDES.forEach(([s, sg], i) => {
        // Tread: arms out, sculling in small figure-eights; legs in an egg-beater.
        const sc = Math.sin(t * TAU * 1.1 + i * Math.PI);
        add(E, 'upperArm' + s, -0.35 + 0.22 * sc, 0.5 * sc * sg, sg * 1.1, w * tread);
        add(E, 'foreArm' + s, -0.85, 0, 0, w * tread);
        add(E, 'hand' + s, 0, 0, -sg * 0.3 * sc, w * tread);
        const eb = t * TAU * 1.2 + i * Math.PI;
        add(E, 'thigh' + s, -0.75 + 0.25 * Math.sin(eb), 0, sg * (0.35 + 0.18 * Math.cos(eb)), w * tread);
        add(E, 'shin' + s, 1.25 + 0.2 * Math.cos(eb), 0, 0, w * tread);
        add(E, 'foot' + s, 0.3, 0, 0, w * tread);
        // Breaststroke: arms forward, sweep out, pull in under the chin, glide; frog kick.
        const out = smooth(0.0, 0.35, u) * (1 - smooth(0.42, 0.6, u)), inn = bump(u, 0.45, 0.62, 0.06), glide = 1 - out - inn;
        add(E, 'upperArm' + s, -2.9 * glide - 2.2 * out - 1.4 * inn, 0, sg * (0.12 * glide + 0.95 * out + 0.25 * inn), w * breast);
        add(E, 'foreArm' + s, -0.05 * glide - 0.4 * out - 1.7 * inn, 0, 0, w * breast);
        add(E, 'hand' + s, 0, 0, sg * 0.3 * out, w * breast);
        const rec = bump(u, 0.55, 0.75, 0.06), kick = bump(u, 0.78, 0.9, 0.04);
        add(E, 'thigh' + s, -0.95 * rec - 0.2 * kick, 0, sg * (0.5 * rec + 0.55 * kick + 0.05), w * breast);
        add(E, 'shin' + s, 2.0 * rec + 0.4 * kick + 0.05, 0, 0, w * breast);
        add(E, 'foot' + s, -0.35 * rec + 0.6 * (1 - rec), 0, 0, w * breast);
        // Crawl: the arm turns over the back (recovery, elbow high) then pulls under the body.
        const ua = (u + i * 0.5) % 1;
        const alpha = ua < 0.4 ? Math.PI * ua / 0.4 : Math.PI + Math.PI * (ua - 0.4) / 0.6;
        const recv = ua < 0.4 ? Math.sin(Math.PI * ua / 0.4) : 0, pull = ua >= 0.4 ? Math.sin(Math.PI * (ua - 0.4) / 0.6) : 0;
        add(E, 'upperArm' + s, alpha, 0, sg * (0.5 * recv + 0.1), w * crawl);
        add(E, 'foreArm' + s, -1.3 * recv - 0.55 * pull, 0, 0, w * crawl);
        add(E, 'hand' + s, 0.2 * pull, 0, 0, w * crawl);
        const fk = Math.sin(t * TAU * 2.6 + i * Math.PI);
        add(E, 'thigh' + s, -0.08 + 0.2 * fk, 0, 0, w * crawl);
        add(E, 'shin' + s, 0.18 + 0.18 * Math.max(0, -fk), 0, 0, w * crawl);
        add(E, 'foot' + s, 0.75, 0, 0, w * crawl);
        add(E, 'toes' + s, 0.25, 0, 0, w);
        curlHand(E, s, 0.12, w, 0.0);
        // Splash when a hand goes back into the water.
        const inWater = ua > 0.38 && ua < 0.5;
        if (inWater && !S.crawlHandIn[i] && crawl > 0.5 && w > 0.9) {
          events.push({ type: 'stroke', side: s, style: 'crawl' });
        }
        S.crawlHandIn[i] = inWater;
      });
      if (breast > 0.5 && w > 0.9 && Math.floor(ps) !== Math.floor(ps - dt * 0.85)) events.push({ type: 'stroke', style: 'breast' });
    }

    // A stretch after a long rest.
    S.idleT = idle > 0.9 && !act ? S.idleT + dt : 0;
    if (S.idleT > 24) { S.idleT = 0; act = { name: 'stretch', def: ACTIONS.stretch, t: 0, w: 0, cancel: false, cancelAt: 0, impacted: false, hitN: 0, noHits: false }; }

    // ---- Gesture -----------------------------------------------------------------------------
    const handReq = [];
    let heels = 0, lidsClose = 0, jawOpen = 0, legsFK = 0;
    if (act) {
      act.t += dt;
      const def = act.def;
      // A loop that was stopped fades out over half a second, then ends.
      const fin = def.loop ? (act.cancel ? smooth(0, 0.5, act.t - act.cancelAt) : 0) : smooth(def.dur - 0.3, def.dur, act.t);
      const w = smooth(0, 0.3, act.t) * (1 - fin);
      act.w = w;
      zero(EA);
      const AH = new THREE.Vector3();
      let impact = false;
      const A = {
        e: (n, x, y, z) => add(EA, n, x, y, z),
        hips: (x, y, z) => AH.set(AH.x + x, AH.y + y, AH.z + z),
        hand: (s, p, hw, frame = 'root') => { if (hw > 0.001) handReq.push({ s, p, w: hw * w, frame }); },
        curl: (s, c) => curlHand(EA, s, c),
        jaw: (v) => { jawOpen = Math.max(jawOpen, v * w); },
        lids: (v) => { lidsClose = Math.max(lidsClose, v * w); },
        heels: (v) => { heels = Math.max(heels, v * w); },
        impact: () => { impact = true; },
      };
      const u = def.loop ? (act.t / def.dur) % 1 : clamp(act.t / def.dur, 0, 1);
      def.pose(A, u, act.t, 1);
      if (def.hits) {
        // A gesture cut short lands no more blows.
        const n = act.noHits ? act.hitN : def.hits(act.t);
        while (act.hitN < n) { act.hitN++; events.push({ type: 'impact', action: act.name }); }
      } else {
        if (impact && !act.impacted) { act.impacted = true; events.push({ type: 'impact', action: act.name }); }
        if (!impact) act.impacted = false;
      }
      // Bones the gesture moves take its pose; the others keep the locomotion (breathing, look).
      for (const n of NAMES) {
        const a = EA[n];
        if (a[0] === 0 && a[1] === 0 && a[2] === 0) continue;
        const e = E[n];
        for (let k = 0; k < 3; k++) e[k] = lerp(e[k], a[k], w);
      }
      hips.addScaledVector(AH, w);
      if (def.legsFK) legsFK = w;
      if ((def.loop && act.cancel && fin >= 1) || (!def.loop && act.t >= def.dur)) act = null;
    }

    // ---- Look, blink, breathe ----------------------------------------------------------------
    S.gazeT -= dt;
    if (S.gazeT <= 0) {
      S.gazeT = 2.5 + rand() * 4.5;
      S.gaze = idle > 0.5 ? [(rand() - 0.5) * 1.5, (rand() - 0.6) * 0.35] : [(rand() - 0.5) * 0.4, (rand() - 0.5) * 0.12];
    }
    let gy = S.gaze[0], gp = S.gaze[1];
    if (ctx.look) {
      root.worldToLocal(v1.set(ctx.look[0], ctx.look[1], ctx.look[2]));
      v1.y -= 1.62;
      gy = Math.atan2(v1.x, v1.z);
      gp = -Math.atan2(v1.y, Math.hypot(v1.x, v1.z));
    }
    const lookW = (1 - S.swim * (1 - S.tread)) * (1 - busyW * 0.8);
    S.look[0] += (clamp(gy, -1.15, 1.15) * lookW - S.look[0]) * ease(4, dt);
    S.look[1] += (clamp(gp, -0.45, 0.5) * lookW - S.look[1]) * ease(4, dt);
    add(E, 'neck', S.look[1] * 0.35, S.look[0] * 0.35, 0);
    add(E, 'head', S.look[1] * 0.5, S.look[0] * 0.55, 0);
    const eyeY = clamp((gy - S.look[0]) * 0.6 + S.look[0] * 0.1, -0.5, 0.5), eyeP = clamp((gp - S.look[1]) * 0.5, -0.3, 0.3);
    S.blinkT -= dt;
    if (S.blinkT <= 0) { S.blink = 0; S.blinkT = 1.8 + rand() * 3.8; if (rand() < 0.15) S.blinkT = 0.35; }
    S.blink = Math.min(1, S.blink + dt / 0.16);
    const blink = Math.sin(Math.PI * S.blink);
    const close = Math.max(blink, lidsClose);
    for (const [s] of SIDES) {
      add(E, 'eye' + s, eyeP, eyeY, 0);
      add(E, 'lid' + s, lerp(-0.72 + eyeP * 0.6, 0.85, close), 0, 0);
    }
    add(E, 'jaw', Math.max(jawOpen, 0.04 + 0.12 * S.fatigue * (0.5 + 0.5 * br)), 0, 0);

    // ---- Apply ---------------------------------------------------------------------------------
    for (const n of NAMES) { const e = E[n]; Bn[n].rotation.set(e[0], e[1], e[2]); Bn[n].position.copy(restPos[n]); }
    Bn.hips.position.add(hips);

    // Ponytail: a damped spring that lags behind the head and hangs with gravity.
    root.updateMatrixWorld(true);
    const hw = Bn.head.getWorldPosition(v1);
    if (S.prevHead) S.headVel.lerp(v2.subVectors(hw, S.prevHead).divideScalar(dt), ease(10, dt)); else S.prevHead = new THREE.Vector3();
    S.prevHead.copy(hw);
    Bn.head.getWorldQuaternion(q1);
    const hv = v2.copy(S.headVel).applyQuaternion(q2.copy(q1).invert());
    // Head tilt in the explorer's frame: the hair turns the other way to keep hanging down.
    const tilt = v3.set(0, 1, 0).applyQuaternion(q1).applyQuaternion(rootInv);
    const targetX = clamp(hv.z * 0.1 - Math.asin(clamp(tilt.z, -1, 1)) * 0.85, -1.5, 1.2);
    const targetZ = clamp(-hv.x * 0.08 + Math.asin(clamp(tilt.x, -1, 1)) * 0.85, -1.2, 1.2);
    const H = S.hair;
    H[1] += ((targetX - H[0]) * 60 - H[1] * 7) * dt; H[0] += H[1] * dt;
    H[3] += ((targetZ - H[2]) * 60 - H[3] * 7) * dt; H[2] += H[3] * dt;
    Bn.hairA.rotation.set(H[0] * 0.6, 0, H[2] * 0.6);
    Bn.hairB.rotation.set(H[0] * 0.5 + 0.1, 0, H[2] * 0.5);

    // ---- Legs: planted feet ------------------------------------------------------------------
    const legW = land * (1 - S.air) * (1 - legsFK);
    const targets = [];
    if (legW > 0.001) {
      root.updateMatrixWorld(true);
      SIDES.forEach(([s, sg], i) => {
        const p = (ph + i * 0.5) % 1;
        let z, lift = 0, pitch, stance;
        if (p < beta) {
          stance = true;
          const u = p / beta;
          z = Ls * (0.5 - u) - 0.12 * run * Ls;
          pitch = u < 0.12 ? -0.24 * (1 - u / 0.12) : u > 0.62 ? 0.6 * Math.pow((u - 0.62) / 0.38, 1.5) : 0;
          feet[i].s = u;
        } else {
          stance = false;
          const u = (p - beta) / (1 - beta), e = u * u * (3 - 2 * u);
          z = Ls * (-0.5 + e) - 0.12 * run * Ls;
          lift = (lerp(0.1, 0.2, run) + 0.12 * sprint + 0.16 * S.wade) * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.75)), 1.2);
          pitch = u < 0.4 ? lerp(0.6, -0.08, u / 0.4) : lerp(-0.08, -0.24, (u - 0.4) / 0.6);
          feet[i].s = u;
        }
        feet[i].stance = stance;
        // Rest stance blended in as the explorer slows down.
        const ix = sg * 0.108, iz = sg * 0.03 + 0.01;
        const fx = lerp(ix, sg * lerp(0.1, 0.075, run), mv);
        const fz = lerp(iz, z, mv);
        lift *= mv; pitch *= mv;
        pitch += heels;
        if (stance && !S.stepState[i] && mv > 0.3) events.push({ type: 'step', foot: i, run, wade: S.wade });
        S.stepState[i] = stance;
        // Heel and toe rockers keep the contact point still while the foot rolls.
        let ay, dz = 0;
        if (pitch > 0) { ay = 0.02 + 0.07 * Math.cos(pitch) + 0.13 * Math.sin(pitch); dz = 0.07 * Math.sin(pitch) + 0.13 * (1 - Math.cos(pitch)); }
        else { ay = 0.01 + 0.08 * Math.cos(pitch) - 0.05 * Math.sin(pitch); dz = 0.08 * Math.sin(pitch) + 0.05 * (Math.cos(pitch) - 1); }
        const wpos = root.localToWorld(new THREE.Vector3(fx, 0, fz + dz));
        const g = ctx.ground(wpos.x, wpos.z);
        const fwd = v1.set(0, 0, 0.15).applyQuaternion(rootQ), side = v2.set(0.12, 0, 0).applyQuaternion(rootQ);
        const sx = -Math.atan2(ctx.ground(wpos.x + fwd.x, wpos.z + fwd.z) - ctx.ground(wpos.x - fwd.x, wpos.z - fwd.z), 0.3);
        const sz = Math.atan2(ctx.ground(wpos.x + side.x, wpos.z + side.z) - ctx.ground(wpos.x - side.x, wpos.z - side.z), 0.24);
        const flat = 1 - smooth(0.02, 0.12, lift);
        wpos.y = g + ay / Math.max(0.7, Math.cos(sx * flat)) + lift;
        targets.push({ pos: wpos, sx: sx * flat, sz: sz * flat, pitch, toes: stance ? Math.max(0, pitch - heels * 0.5) : -0.1 * mv });
      });
      // Lower the hips if a foot cannot be reached (slopes, long steps).
      let need = 0;
      SIDES.forEach(([s], i) => {
        const H = Bn['thigh' + s].getWorldPosition(v1), A = targets[i].pos;
        const dh = Math.hypot(A.x - H.x, A.z - H.z), dy = H.y - A.y;
        if (dh < LEG_MAX) need = Math.max(need, dy - Math.sqrt(LEG_MAX * LEG_MAX - dh * dh));
      });
      need = clamp(need, 0, 0.45);
      S.drop += (need - S.drop) * (need > S.drop ? 1 : ease(10, dt));
      if (S.drop > 1e-4) {
        Bn.hips.position.addScaledVector(v1.set(0, -1, 0).applyQuaternion(rootInv), S.drop * legW);
        root.updateMatrixWorld(true);
      }
      SIDES.forEach(([s, sg], i) => {
        const T = targets[i];
        const fwd = v3.set(0, 0, 1).applyQuaternion(Bn.hips.getWorldQuaternion(q1));
        const pole = new THREE.Vector3(fwd.x + sg * 0.15 * Math.cos(state.yaw), 0.0, fwd.z - sg * 0.15 * Math.sin(state.yaw)).normalize();
        chainIK(Bn['thigh' + s], Bn['shin' + s], LEG1, LEG2, restLeg1, restLeg2, new THREE.Vector3(0, 0, 1), T.pos, pole, legW);
        footQuat(rootQ, T.sx, T.sz, T.pitch, q2);
        setWorldQuat(Bn['foot' + s], q2, legW);
        const toes = Bn['toes' + s];
        toes.quaternion.slerp(q1.setFromAxisAngle(v1.set(1, 0, 0), -T.toes), legW);
        toes.updateMatrixWorld(true);
      });
    }

    // ---- Hands to targets (gestures) --------------------------------------------------------
    if (handReq.length) {
      root.updateMatrixWorld(true);
      const mouth = Bn.jaw.localToWorld(new THREE.Vector3(0, -0.02, 0.07));
      const headQ = Bn.head.getWorldQuaternion(new THREE.Quaternion());
      const bySide = {};
      for (const r of handReq) {
        const tw = r.frame === 'mouth' ? mouth.clone().add(new THREE.Vector3(...r.p).applyQuaternion(headQ)) : root.localToWorld(new THREE.Vector3(...r.p));
        const b = bySide[r.s] || (bySide[r.s] = { p: new THREE.Vector3(), w: 0 });
        b.p.addScaledVector(tw, r.w); b.w += r.w;
      }
      for (const [s, b] of Object.entries(bySide)) {
        const sg = s === 'L' ? 1 : -1, w = Math.min(1, b.w);
        b.p.divideScalar(b.w);
        const pole = new THREE.Vector3(sg * 0.5, -0.5, -0.45).applyQuaternion(rootQ).normalize();
        chainIK(Bn['upperArm' + s], Bn['foreArm' + s], ARM1, ARM2, restArm[s], restFore[s], new THREE.Vector3(0, 0, -1), b.p, pole, w);
      }
    }
    root.updateMatrixWorld(true);
  }

  return {
    update,
    feet,
    events,
    get busy() { return !!act && (act.def.loop ? !act.cancel : act.t < act.def.dur); },
    get action() { return act ? act.name : null; },
    /** Seconds into the current gesture. */
    get actT() { return act ? act.t : 0; },
    get wet() { return st8.wet; },
    /** Out of breath after running (0..1), and the breathing cycle (−1 exhale … 1 inhale). */
    get fatigue() { return st8.fatigue; },
    get breath() { return st8.br || 0; },
    /** Start a gesture; returns its length in seconds (one cycle for loops). */
    act(name) {
      const def = ACTIONS[name];
      if (!def) return 0;
      act = { name, def, t: 0, w: 0, cancel: false, cancelAt: 0, impacted: false, hitN: 0, noHits: false };
      return def.dur;
    },
    /** Stop a looping gesture (sit, sleep) or cut a gesture short. */
    cancel() {
      if (!act) return;
      act.noHits = true;
      if (act.def.loop) { if (!act.cancel) { act.cancel = true; act.cancelAt = act.t; } } else act.t = Math.max(act.t, act.def.dur - 0.3);
    },
  };
}
