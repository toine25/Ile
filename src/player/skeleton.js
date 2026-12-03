// The explorer's skeleton: bone table in the bind pose. Model space: metres, the explorer stands on
// y = 0 facing +z, so their left is +x. Arms hang down slightly away from the body, palms facing the
// thighs; fingers point down. Every bone's bind rotation is identity, so a bone's local axes are the
// model axes until it is posed.
import * as THREE from 'three';

const L = (name) => name + 'L', R = (name) => name + 'R';

/** [name, parent, offset from the parent's head] for one side (x mirrored for the right). */
function arm(s) {
  const n = s > 0 ? L : R;
  const f = (name, parent, x, y, z) => [n(name), n(parent), [x * s, y, z]];
  return [
    [n('clav'), 'chest', [0.03 * s, 0.15, 0]],
    f('upperArm', 'clav', 0.15, -0.02, -0.01),
    f('foreArm', 'upperArm', 0.03, -0.28, 0),
    f('hand', 'foreArm', 0.02, -0.25, 0.01),
    f('thumb1', 'hand', -0.012, -0.025, 0.035), f('thumb2', 'thumb1', -0.006, -0.036, 0.018),
    f('index1', 'hand', -0.004, -0.085, 0.03), f('index2', 'index1', 0, -0.042, 0),
    f('middle1', 'hand', -0.004, -0.09, 0.01), f('middle2', 'middle1', 0, -0.046, 0),
    f('ring1', 'hand', -0.004, -0.087, -0.01), f('ring2', 'ring1', 0, -0.042, 0),
    f('pinky1', 'hand', -0.002, -0.078, -0.028), f('pinky2', 'pinky1', 0, -0.034, 0),
  ];
}
function leg(s) {
  const n = s > 0 ? L : R;
  return [
    [n('thigh'), 'hips', [0.095 * s, -0.03, 0]],
    [n('shin'), n('thigh'), [0, -0.43, 0.01]],
    [n('foot'), n('shin'), [0, -0.43, -0.01]],
    [n('toes'), n('foot'), [0, -0.07, 0.13]],
  ];
}

export const BONES = [
  ['hips', null, [0, 0.98, 0]],
  ['spine', 'hips', [0, 0.12, 0]],
  ['chest', 'spine', [0, 0.16, 0]],
  ['neck', 'chest', [0, 0.2, 0]],
  ['head', 'neck', [0, 0.08, 0.01]],
  ['jaw', 'head', [0, 0.06, 0.035]],
  ['eyeL', 'head', [0.042, 0.115, 0.098]], ['eyeR', 'head', [-0.042, 0.115, 0.098]],
  ['lidL', 'head', [0.042, 0.115, 0.098]], ['lidR', 'head', [-0.042, 0.115, 0.098]],
  ['hairA', 'head', [0, 0.13, -0.105]], ['hairB', 'hairA', [0, -0.1, -0.035]],
  ['pack', 'chest', [0, 0.02, -0.15]],
  ...arm(1), ...arm(-1), ...leg(1), ...leg(-1),
];

export const FINGERS = ['thumb', 'index', 'middle', 'ring', 'pinky'];
export const ANKLE_HEIGHT = 0.09;

/** Bind-pose head position of every bone in model space. */
export function bindPositions() {
  const out = {};
  for (const [name, parent, off] of BONES) {
    const p = parent ? out[parent] : [0, 0, 0];
    out[name] = [p[0] + off[0], p[1] + off[1], p[2] + off[2]];
  }
  return out;
}

/** Build THREE.Bones: {list, byName, root}. */
export function createBones() {
  const byName = {}, list = [];
  for (const [name, parent, off] of BONES) {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(off[0], off[1], off[2]);
    b.rotation.order = 'ZXY';
    byName[name] = b;
    list.push(b);
    if (parent) byName[parent].add(b);
  }
  return { list, byName, root: byName.hips, index: Object.fromEntries(list.map((b, i) => [b.name, i])) };
}
