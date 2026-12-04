// The hunt in the world: the assisted aim (what the reticle shows), arrows and the spear in flight,
// what they hit, and picking them back up. The maths are in hunt.js.
import * as THREE from 'three';
import { WEAPONS, GAME, GRAVITY, pickTarget, hitChance, solveShot } from './hunt.js';
import { ITEMS } from './items.js';
import { paint, merge } from '../world/geo.js';
import { createToonMaterial } from '../world/shading.js';

/** An arrow along +z, its tip at +0.2. */
export function arrowGeo() {
  return merge([
    paint(new THREE.CylinderGeometry(0.008, 0.008, 0.74, 5).rotateX(Math.PI / 2).translate(0, 0, -0.25), 0xb48a55),
    paint(new THREE.ConeGeometry(0.02, 0.08, 5).rotateX(Math.PI / 2).translate(0, 0, 0.16), 0x6f6a66),
    paint(new THREE.BoxGeometry(0.002, 0.04, 0.1).translate(0, 0.012, -0.55), 0xf4efe6),
    paint(new THREE.BoxGeometry(0.04, 0.002, 0.1).translate(0, 0, -0.55), 0xd6503a),
  ]);
}
/** The spear along +z, gripped at the origin, its stone tip at +0.85. */
export function spearGeo() {
  return merge([
    paint(new THREE.CylinderGeometry(0.017, 0.02, 1.75, 6).rotateX(Math.PI / 2).translate(0, 0, -0.17), 0x8a5f3a),
    paint(new THREE.ConeGeometry(0.035, 0.16, 5).rotateX(Math.PI / 2).translate(0, 0, 0.79), 0x7d7670),
    paint(new THREE.CylinderGeometry(0.024, 0.024, 0.07, 6).rotateX(Math.PI / 2).translate(0, 0, 0.68), 0xc9b27a),
  ]);
}

const Z = new THREE.Vector3(0, 0, 1);
const RECOVER = 1.8;      // m: walk this close to an arrow or the spear to pick it up
const FLOAT_RECOVER = 2.6;
const SPEAR_BACK = 90;    // s: a spear never found again comes back to the bag
const ARROW_KEEP = 180;   // s: arrows lying around for longer are lost
const MAX_LYING = 14;

/**
 * w: {scene, fauna, player, inv, ground(x, z), audio, gains(text, icon), toast(msg, icon, name),
 * look() → [fx, fz] (where the camera looks), hand() → the thing in hand ('arc', 'lance'…), rand?}
 */
export function createHunting(w) {
  const { fauna, player, inv } = w;
  const rand = w.rand || Math.random;
  const mat = createToonMaterial();
  const geos = { fleche: arrowGeo(), lance: spearGeo() };
  const group = new THREE.Group();
  group.name = 'hunt';
  w.scene.add(group);
  const shots = [];
  const st = { aim: null, locked: null, spear: null, findT: 0, outOfArrows: false };
  const tmp = new THREE.Vector3(), dir = new THREE.Vector3();

  // Only the weapon in hand shoots (see the bar in play.js).
  const has = () => {
    const h = w.hand ? w.hand() : null;
    return { arc: h === 'arc' && inv.count('arc') > 0 && inv.count('fleche') > 0, lance: h === 'lance' && inv.count('lance') > 0 && !st.spear };
  };
  const eye = () => [player.pos[0], player.pos[1] + 1.5, player.pos[2]];
  /** Nothing but air between the explorer's eyes and the animal (terrain samples). */
  function clear(p) {
    const [ex, ey, ez] = eye();
    for (let k = 1; k < 10; k++) {
      const u = k / 10, x = ex + (p.x - ex) * u, z = ez + (p.z - ez) * u, y = ey + (p.y - ey) * u;
      if (w.ground(x, z) > y + 0.05) return false;
    }
    return true;
  }

  function findAim() {
    const h = has();
    if (!h.arc && !h.lance) return null;
    const [fx, fz] = w.look();
    const [x, y, z] = eye();
    return pickTarget({ x, y, z, fx, fz, prey: fauna.prey(x, z, WEAPONS.arc.range + 2), has: h, clear });
  }

  function addShot(kind, from, sol, hit, entry) {
    const mesh = new THREE.Mesh(geos[kind], mat);
    mesh.frustumCulled = false;
    group.add(mesh);
    const s = { kind, mesh, p0: from, v0: sol.vel, T: sol.T, aim: sol.aim, hit, entry, age: 0, state: 'fly', t: 0, off: null, pos: new THREE.Vector3(...from) };
    shots.push(s);
    place(s, 0);
    return s;
  }
  function drop(s) {
    group.remove(s.mesh);
    const i = shots.indexOf(s);
    if (i >= 0) shots.splice(i, 1);
    if (st.spear === s) st.spear = null;
  }
  /** Where a shot in flight is after `a` seconds; a hit is steered onto the animal as it moves. */
  function place(s, a) {
    const g = 0.5 * GRAVITY * a * a;
    tmp.set(s.p0[0] + s.v0[0] * a, s.p0[1] + s.v0[1] * a - g, s.p0[2] + s.v0[2] * a);
    dir.set(s.v0[0], s.v0[1] - GRAVITY * a, s.v0[2]);
    if (s.hit && s.entry) {
      fauna.track(s.entry);
      const k = Math.min(1, a / s.T);
      tmp.x += (s.entry.x - s.aim[0]) * k; tmp.y += (s.entry.y - s.aim[1]) * k; tmp.z += (s.entry.z - s.aim[2]) * k;
    }
    s.pos.copy(tmp);
    s.mesh.position.copy(tmp);
    if (dir.lengthSq() > 1e-6) s.mesh.quaternion.setFromUnitVectors(Z, dir.normalize());
  }

  /** The shot reached the animal. */
  function arrive(s) {
    const e = s.entry, info = GAME[e.id];
    fauna.track(e);
    if (!e.alive || !fauna.kill(e, player.pos[0], player.pos[2])) { s.hit = false; return; }
    if (info.water) {
      // A fish on the spear: in the bag at once; the spear floats where it fell.
      fauna.splash(s.pos.x, 0, s.pos.z, 0.6);
      w.audio.sfx('splash', { power: 0.6 });
      const got = inv.add('poisson', 1);
      if (got) w.gains(`+1 ${ITEMS.poisson.name}`, ITEMS.poisson.icon);
      w.toast('Bien visé :', '🐟', 'un poisson au bout de la lance !');
      toFloat(s);
      return;
    }
    w.audio.sfx('thunk');
    w.toast('Touché :', '🎯', info.skin ? `${info.name} est à terre, prends le couteau pour la dépecer` : `${info.name} est à terre`);
    s.state = 'carcass'; s.t = 0;
    // Stuck in the body: kept within its girth.
    const ox = s.pos.x - e.x, oz = s.pos.z - e.z, l = Math.hypot(ox, oz), k = l > 0.3 ? 0.3 / l : 1;
    s.off = [ox * k, Math.min(0.15, Math.max(-0.1, s.pos.y - e.y)), oz * k];
  }
  function toFloat(s) {
    s.state = 'float'; s.t = 0;
    s.pos.y = 0.02;
    const yaw = Math.atan2(dir.x, dir.z);
    s.mesh.quaternion.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, yaw);
  }
  function land(s, water) {
    fauna.scare(s.pos.x, s.pos.z, 12);
    if (water) {
      fauna.splash(s.pos.x, 0, s.pos.z, s.kind === 'lance' ? 0.6 : 0.3);
      w.audio.sfx('splash', { power: s.kind === 'lance' ? 0.5 : 0.25 });
      if (s.kind === 'lance') toFloat(s); else { s.state = 'sink'; s.t = 0; }
      return;
    }
    w.audio.sfx('thunk', { power: 0.6 });
    s.state = 'stuck'; s.t = 0;
    // Planted in the ground tip first, steep enough to stand out of the grass.
    const hz = Math.hypot(dir.x, dir.z);
    if (-dir.y < hz * 0.6) { dir.y = -hz * 0.6; dir.normalize(); }
    s.mesh.quaternion.setFromUnitVectors(Z, dir);
    s.pos.addScaledVector(dir, s.kind === 'lance' ? 0.3 : 0.12);
    s.mesh.position.copy(s.pos);
    trimLying();
  }
  function trimLying() {
    const lying = shots.filter((s) => s.kind === 'fleche' && s.state !== 'fly');
    while (lying.length > MAX_LYING) drop(lying.shift());
  }
  function recover(s) {
    if (s.kind === 'lance') w.gains('Lance récupérée', ITEMS.lance.icon);
    else if (inv.add('fleche', 1)) w.gains(`+1 ${ITEMS.fleche.name}`, ITEMS.fleche.icon);
    w.audio.sfx('pick');
    drop(s);
  }

  const below = (s) => s.pos.y <= Math.max(w.ground(s.pos.x, s.pos.z), 0);

  function update(dt, canAim) {
    // The aim: refreshed a few times a second while it may be used.
    st.findT -= dt;
    if (st.findT <= 0) { st.findT = 0.1; st.aim = canAim && !st.locked ? findAim() : null; }
    if (st.aim) fauna.track(st.aim.prey);
    if (st.locked) fauna.track(st.locked.prey);
    const px = player.pos[0], py = player.pos[1], pz = player.pos[2];
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i];
      if (s.state === 'fly') {
        const a0 = s.age;
        s.age += dt;
        // A hit lands exactly on the animal, however long the frame was.
        if (s.hit && s.age >= s.T) { place(s, s.T); arrive(s); if (s.hit) continue; }
        place(s, s.age);
        if (s.hit) continue;
        if (s.age > s.T + 4) { drop(s); continue; }
        if (below(s) && s.age > 0.05) {
          // Back up to where it met the ground or the water.
          let lo = a0, hi = s.age;
          for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2; place(s, m); if (below(s)) hi = m; else lo = m; }
          place(s, hi);
          const g = w.ground(s.pos.x, s.pos.z);
          land(s, g < 0 && s.pos.y <= 0.02);
        }
        continue;
      }
      s.t += dt;
      if (s.state === 'sink') { s.mesh.position.y -= dt * 0.6; if (s.t > 1.2) drop(s); continue; }
      if (s.state === 'carcass') {
        fauna.track(s.entry);
        if (s.entry.gone) { s.state = 'stuck'; s.pos.y = w.ground(s.pos.x, s.pos.z) + 0.1; s.mesh.position.copy(s.pos); }
        else { s.pos.set(s.entry.x + s.off[0], s.entry.y + s.off[1], s.entry.z + s.off[2]); s.mesh.position.copy(s.pos); }
      }
      if (s.state === 'float') { s.mesh.position.set(s.pos.x, 0.03 + 0.03 * Math.sin(s.t * 2.2), s.pos.z); }
      const d = Math.hypot(s.pos.x - px, s.pos.z - pz);
      const reach = s.state === 'float' ? FLOAT_RECOVER : RECOVER;
      if (d < reach && Math.abs(s.pos.y - py) < 2.5) { recover(s); continue; }
      if (s.kind === 'lance' && s.t > SPEAR_BACK) { drop(s); w.toast('Tu retrouves', ITEMS.lance.icon, 'ta lance'); continue; }
      if (s.kind === 'fleche' && s.t > ARROW_KEEP) drop(s);
    }
  }

  return {
    group,
    update,
    /** {prey, weapon, d, chance} the action button offers, or null. */
    get aim() { return st.aim; },
    get locked() { return st.locked; },
    get spearOut() { return !!st.spear; },
    get shots() { return shots; },
    /** Keep the current target for the shot about to come (while drawing or winding up). */
    lock() { st.locked = st.aim; st.aim = null; return st.locked; },
    unlock() { st.locked = null; },
    /** Let fly at the locked target (the gesture's release). from: where the hand is. */
    release(from) {
      const L = st.locked;
      st.locked = null;
      if (!L) return null;
      const W = WEAPONS[L.weapon];
      if (L.weapon === 'arc' && !inv.remove('fleche', 1)) return null;
      if (L.weapon === 'lance' && st.spear) return null;
      const e = fauna.track(L.prey);
      const d = Math.hypot(e.x - from[0], e.z - from[2]);
      const hit = e.alive && rand() < hitChance(L.weapon, d, Math.hypot(e.vx, e.vz));
      let to = [e.x, e.y, e.z];
      if (!hit) {
        // A near miss: a little to one side, a little short or long.
        const ux = (e.x - from[0]) / (d || 1), uz = (e.z - from[2]) / (d || 1);
        const side = (rand() < 0.5 ? -1 : 1) * (GAME[e.id].r + 0.5 + rand() * 1.4), along = (rand() - 0.4) * 2.5;
        to = [e.x - uz * side + ux * along, e.y, e.z + ux * side + uz * along];
      }
      const sol = solveShot(from, to, [e.vx, e.vz], W.speed);
      const s = addShot(L.weapon === 'arc' ? 'fleche' : 'lance', from, sol, hit, e);
      if (L.weapon === 'lance') st.spear = s;
      w.audio.sfx(L.weapon === 'arc' ? 'twang' : 'whoosh');
      if (L.weapon === 'arc' && !inv.count('fleche')) w.toast('Plus de flèches :', ITEMS.fleche.icon, 'fabrique-en dans ton sac ou ramasse les tiennes');
      return s;
    },
    /** Where the reticle goes (the locked target, or the one offered): out.set(x, y, z) or null. */
    marker(out) {
      const a = st.locked || st.aim;
      if (!a) return null;
      return out.set(a.prey.x, a.prey.y, a.prey.z);
    },
    /** Everything thrown comes back (tests, reloading). */
    clear() { for (const s of [...shots]) drop(s); st.spear = null; st.locked = null; st.aim = null; },
  };
}
