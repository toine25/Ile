// The explorer: one skinned body (see body.js) animated by the procedural animator (see anim.js),
// plus a soft blob shadow and the object held: small tools ride the right hand; the bow, the spear
// and the skewer are placed every frame from both hands (the bow in the left, its string drawn to
// the right hand, the arrow lying between them).
import * as THREE from 'three';
import { createBody } from './body.js';
import { createAnimator } from './anim.js';
import { paint, merge } from '../world/geo.js';
import { createToonMaterial, createBlobShadow } from '../world/shading.js';
import { arrowGeo, spearGeo } from '../game/hunting.js';

let propMat = null;
const PROPS = {
  axe: () => merge([
    paint(new THREE.CylinderGeometry(0.018, 0.022, 0.5, 6).translate(0, -0.12, 0), 0x8a5f3a),
    paint(new THREE.BoxGeometry(0.03, 0.1, 0.13).translate(0, -0.34, 0.06), 0x9aa3a8),
    paint(new THREE.BoxGeometry(0.036, 0.04, 0.04).translate(0, -0.3, 0.0), 0x5d3d24),
  ]),
  hammer: () => merge([
    paint(new THREE.CylinderGeometry(0.016, 0.02, 0.36, 6).translate(0, -0.08, 0), 0x8a5f3a),
    paint(new THREE.BoxGeometry(0.06, 0.06, 0.15).translate(0, -0.25, 0.02), 0x7d7368),
  ]),
  fruit: () => paint(new THREE.SphereGeometry(0.04, 10, 8).scale(1, 1.1, 1).translate(0, -0.03, 0.035), 0xe8a23a),
  coconut: () => paint(new THREE.SphereGeometry(0.075, 10, 8).translate(0, -0.05, 0.06), 0x6b4a2e),
  torch: () => merge([
    paint(new THREE.CylinderGeometry(0.018, 0.024, 0.5, 6).translate(0, 0.1, 0.0), 0x6e4a2c),
    paint(new THREE.CylinderGeometry(0.04, 0.03, 0.08, 7).translate(0, 0.36, 0), 0x3d2b1c),
  ]),
  wood: () => paint(new THREE.CylinderGeometry(0.045, 0.05, 0.6, 7).rotateZ(Math.PI / 2).translate(0, -0.05, 0.05), 0x9a6b40),
  gourd: () => merge([
    paint(new THREE.SphereGeometry(0.07, 9, 7).scale(1, 1.15, 1).translate(0, -0.1, 0.04), 0xb88a4a),
    paint(new THREE.SphereGeometry(0.045, 8, 6).translate(0, 0.0, 0.04), 0xc29652),
    paint(new THREE.CylinderGeometry(0.014, 0.016, 0.04, 6).translate(0, 0.05, 0.04), 0x6e4a2c),
  ]),
  knife: () => merge([
    paint(new THREE.CylinderGeometry(0.016, 0.018, 0.12, 6).translate(0, -0.02, 0), 0x6e4a2c),
    paint(new THREE.BoxGeometry(0.012, 0.15, 0.036).translate(0, -0.15, 0.008), 0x8d8f93),
  ]),
};

// Held with both hands, placed each frame in the explorer's own frame (+z forward, +y up).
const BOW_H = 0.62; // half the bow's height
function bowGeo() {
  // A longbow: the grip forward, the limbs curving back toward the archer, a tip nock at each end.
  const pts = [];
  for (let i = 0; i <= 12; i++) { const y = -BOW_H + (2 * BOW_H * i) / 12; pts.push(new THREE.Vector3(0, y, -0.17 * (y / BOW_H) ** 2)); }
  return merge([
    paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.014, 5), 0x7a4e2a),
    paint(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 6), 0x3e2a1a),
  ]);
}
function skewerGeo() {
  return merge([
    paint(new THREE.CylinderGeometry(0.008, 0.008, 0.9, 5).rotateX(Math.PI / 2).translate(0, 0, 0.35), 0x9a6b40),
    paint(new THREE.SphereGeometry(0.05, 7, 6).scale(1, 0.85, 1.25).translate(0, 0, 0.62), 0x8e4a2c),
    paint(new THREE.SphereGeometry(0.045, 7, 6).scale(1, 0.85, 1.2).translate(0, 0, 0.73), 0xa45a34),
  ]);
}
const FREE = { bow: true, spear: true, skewer: true };


export function createPlayerModel() {
  const group = new THREE.Group();
  const { mesh, rig } = createBody();
  group.add(mesh);
  const anim = createAnimator(rig, group);
  const shadow = createBlobShadow(0.55, 0.38);
  const holder = new THREE.Group();
  holder.position.set(-0.01, -0.08, 0.02);
  rig.byName.handR.add(holder);
  let held = null;
  // Two-handed things: in the root group, placed from the hands after each animation step.
  const free = { name: null, parts: [], bow: null, string: null, arrow: null, spear: null, skewer: null, loosed: false };
  const unitString = new THREE.CylinderGeometry(0.004, 0.004, 1, 4).translate(0, 0.5, 0);
  const vL = new THREE.Vector3(), vR = new THREE.Vector3(), vA = new THREE.Vector3(), vB = new THREE.Vector3(), vD = new THREE.Vector3();
  const Y = new THREE.Vector3(0, 1, 0), Zf = new THREE.Vector3(0, 0, 1), qT = new THREE.Quaternion();
  function freeMesh(geo, color) {
    propMat = propMat || createToonMaterial();
    const m = new THREE.Mesh(color ? paint(geo, color) : geo, propMat);
    m.frustumCulled = false;
    group.add(m);
    free.parts.push(m);
    return m;
  }
  function clearFree() {
    for (const m of free.parts) { group.remove(m); if (m.geometry !== unitString) m.geometry.dispose(); }
    free.parts = []; free.name = null; free.bow = free.string = free.arrow = free.spear = free.skewer = null;
    free.loosed = false;
  }
  function setFree(name) {
    clearFree();
    free.name = name;
    if (name === 'bow') {
      free.bow = freeMesh(bowGeo());
      free.string = [freeMesh(unitString.clone(), 0xf0e6d0), freeMesh(unitString.clone(), 0xf0e6d0)];
      free.arrow = freeMesh(arrowGeo());
    } else if (name === 'spear') free.spear = freeMesh(spearGeo());
    else if (name === 'skewer') free.skewer = freeMesh(skewerGeo());
  }
  /** A string segment from a to b (root frame). */
  function segment(m, a, b) {
    vD.subVectors(b, a);
    const l = vD.length();
    m.position.copy(a);
    m.quaternion.setFromUnitVectors(Y, vD.divideScalar(l || 1));
    m.scale.set(1, l, 1);
  }
  function placeFree() {
    if (!free.name) return;
    group.updateMatrixWorld(true);
    group.worldToLocal(rig.byName.handL.getWorldPosition(vL));
    group.worldToLocal(rig.byName.handR.getWorldPosition(vR));
    const gesture = anim.busy ? anim.action : null;
    if (free.bow) {
      // The grip sits in the left fist, the limbs upright; the string runs to the right hand while it
      // draws. Carried, the bow hangs along the left leg, its top leaning forward.
      const drawing = gesture === 'shoot' && !free.loosed;
      const g = vA.copy(vL).add(vD.set(0, -0.06, 0.04));
      free.bow.position.copy(g);
      if (gesture === 'shoot') free.bow.rotation.set(0, 0, -0.12);
      else free.bow.rotation.set(0.3, 0, 0.06);
      free.bow.updateMatrix();
      const top = vB.set(0, BOW_H, -0.17).applyEuler(free.bow.rotation).add(g);
      const bot = new THREE.Vector3(0, -BOW_H, -0.17).applyEuler(free.bow.rotation).add(g);
      const pull = drawing && vR.distanceTo(g) < 0.8 && vR.z < g.z - 0.1;
      const nock = pull ? vR : vD.addVectors(top, bot).multiplyScalar(0.5);
      segment(free.string[0], top, nock.clone());
      segment(free.string[1], bot, nock.clone());
      free.arrow.visible = drawing;
      if (drawing) {
        // Nocked at the right hand, resting on the bow hand.
        free.arrow.position.copy(vR).addScaledVector(vD.subVectors(g, vR).normalize(), 0.62);
        free.arrow.quaternion.setFromUnitVectors(Zf, vD);
      }
    }
    if (free.spear) {
      free.spear.visible = !free.loosed;
      if (gesture === 'throw') {
        // Gripped in the right hand, pointing where the explorer looks, a little upward.
        free.spear.position.copy(vR);
        free.spear.quaternion.setFromUnitVectors(Zf, vD.set(0, 0.28, 1).normalize());
      } else {
        // Carried like a staff, the point high and forward, the butt clear of the ground.
        vD.set(-0.08, 0.88, 0.46).normalize();
        free.spear.quaternion.setFromUnitVectors(Zf, vD);
        free.spear.position.copy(vR).addScaledVector(vD, 0.32);
      }
    }
    if (free.skewer) {
      free.skewer.position.copy(vR);
      free.skewer.quaternion.setFromUnitVectors(Zf, vD.set(0.12, -0.42, 1).normalize());
      free.skewer.quaternion.multiply(qT.setFromAxisAngle(Zf, anim.actT * 2.4));
    }
  }

  function animate(state, dt, ctx) {
    if (typeof ctx === 'number') {
      const g = ctx;
      ctx = { ground: () => g, water: () => -1e3, t: 0, look: null };
    }
    anim.update(state, dt, ctx);
    placeFree();
    mesh.material.uniforms.uWet.value = anim.wet;
    const ground = ctx.ground(state.pos[0], state.pos[2]);
    const sea = ctx.water(state.pos[0], state.pos[2]);
    shadow.visible = state.mode !== 'swim' && ground > sea - 0.3;
    shadow.position.set(state.pos[0], Math.max(ground, sea) + 0.06, state.pos[2]);
    const lift = Math.max(0, state.pos[1] - ground);
    shadow.scale.setScalar(1 / (1 + lift * 0.25));
    shadow.material.uniforms.uOpacity.value = 0.38 / (1 + lift * 0.4);
  }

  return {
    group, shadow, mesh, rig, anim,
    animate,
    act: (name) => anim.act(name),
    cancel: () => anim.cancel(),
    get busy() { return anim.busy; },
    get action() { return anim.action; },
    get events() { return anim.events; },
    get wet() { return anim.wet; },
    /** Put an object in hand ('axe', 'hammer', 'fruit', 'coconut', 'torch', 'wood', 'knife', 'gourd', 'bow', 'spear', 'skewer') or null. */
    hold(name) {
      // The same two-handed thing again (a new shot): just ready it.
      if (name && FREE[name] && free.name === name) { free.loosed = false; return; }
      if (held) { holder.remove(held); held.geometry.dispose(); held = null; }
      if (free.name) clearFree();
      if (name && FREE[name]) { setFree(name); return; }
      if (!name || !PROPS[name]) return;
      propMat = propMat || createToonMaterial();
      held = new THREE.Mesh(PROPS[name](), propMat);
      held.frustumCulled = false;
      held.name = name;
      holder.add(held);
    },
    get held() { return held ? held.name : free.name; },
    /** The arrow or the spear leaves the hand. */
    release() { free.loosed = true; },
    /** Where the held torch's flame burns, in the world (from the last drawn frame). */
    torchTip(out) {
      holder.updateWorldMatrix(true, false);
      return out.set(0, 0.43, 0).applyMatrix4(holder.matrixWorld);
    },
  };
}
