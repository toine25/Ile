// Two-bone inverse kinematics and the "aim" rotation used to point a bone along a direction.
import * as THREE from 'three';

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _m1 = new THREE.Matrix4(), _m2 = new THREE.Matrix4();

/**
 * Root S, target T (Vector3), bone lengths l1, l2, pole direction P (which side the middle joint
 * bends toward). Returns {mid, end, reach}: joint positions (end = T if reachable, else the
 * closest point on the line toward T).
 */
export function solveTwoBone(S, T, l1, l2, P, out = { mid: new THREE.Vector3(), end: new THREE.Vector3() }) {
  const dir = _a.subVectors(T, S);
  let d = dir.length();
  if (d < 1e-6) { dir.set(0, -1, 0); d = 1e-6; } else dir.divideScalar(d);
  const reach = d;
  d = Math.min(Math.max(d, Math.abs(l1 - l2) + 1e-4), l1 + l2 - 1e-4);
  const cosA = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  // Pole made perpendicular to the root→target line.
  const perp = _b.copy(P).addScaledVector(dir, -P.dot(dir));
  if (perp.lengthSq() < 1e-8) perp.set(0, 0, 1).addScaledVector(dir, -dir.z);
  perp.normalize();
  out.mid.copy(S).addScaledVector(dir, l1 * cosA).addScaledVector(perp, l1 * sinA);
  out.end.copy(S).addScaledVector(dir, d);
  out.reach = reach;
  return out;
}

/**
 * Rotation taking a rest frame (axis a, side b) onto a target frame (axis a2, side b2): the bone's
 * axis goes to a2 and its side vector turns as close to b2 as possible.
 */
export function aimQuat(a, b, a2, b2, out = new THREE.Quaternion()) {
  const x1 = _a.copy(a).normalize(), z1 = _c.crossVectors(x1, b).normalize(), y1 = _b.crossVectors(z1, x1);
  _m1.makeBasis(x1, y1, z1);
  const x2 = _a.copy(a2).normalize(), z2 = _c.crossVectors(x2, b2);
  if (z2.lengthSq() < 1e-10) z2.crossVectors(x2, Math.abs(x2.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0));
  z2.normalize();
  const y2 = _b.crossVectors(z2, x2);
  _m2.makeBasis(x2, y2, z2);
  _m2.multiply(_m1.transpose());
  return out.setFromRotationMatrix(_m2);
}
