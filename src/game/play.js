// The explorer's hands: what can be done right here (the action button), and how each thing is
// done — picking up, shaking a tree, cutting it down, drinking, eating, crafting, building with the
// hammer, sitting by the fire, sleeping in a shelter, fainting and waking up safe; and the hunt:
// shooting the bow, throwing the spear, butchering, picking up a crab, grilling at the campfire.
// findAction() is pure (tested); createPlay() ties the world, the bag and the gauges together.
import { ITEMS, TOOLS, GOURD, DRINK, COOK, isFood } from './items.js';
import { WEAPONS, GAME } from './hunt.js';
import { STACK } from './inventory.js';
import { BUILDINGS, canPlace, lockReason, PIER } from './build.js';
import { FRUIT, CHOP } from '../world/resources.js';

export const REACH = 1.8;
const NIGHT = (tod) => tod > 0.8 || tod < 0.22;
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/**
 * The bar at the bottom: what can be taken in hand (null = free hands, always first). The thing in
 * hand decides what the action button does:
 * - free hands: pick up, gather fruit, drink, pick up a crab, build what needs no tool;
 * - hache: cut; marteau: build anything; couteau: butcher; gourde: fill it at fresh water, or sip;
 * - lance, arc: hunt (see hunt.js); torche: light the way;
 * - whatever is in hand: sleep, sit, grill at the campfire, harvest the garden.
 */
export const HOTBAR = ['hache', 'marteau', 'couteau', 'lance', 'arc', 'torche', 'gourde'];
/** The prop shown in hand for each (see player/model.js). */
export const HAND_PROP = { hache: 'axe', marteau: 'hammer', couteau: 'knife', lance: 'spear', arc: 'bow', torche: 'torch', gourde: 'gourd' };

/** Distance from (x, z) to a building's body: to its deck for a pier, to its rim otherwise. */
export function distToBuilding(s, x, z) {
  const b = BUILDINGS[s.type];
  if (b.pier) {
    const dx = Math.sin(s.rot), dz = Math.cos(s.rot), px = x - s.x, pz = z - s.z;
    const u = Math.max(0, Math.min(PIER.length, px * dx + pz * dz));
    return Math.hypot(px - dx * u, pz - dz * u) - PIER.width / 2;
  }
  if (b.fence) {
    const dx = Math.cos(s.rot), dz = -Math.sin(s.rot), px = x - s.x, pz = z - s.z;
    const u = Math.max(-2, Math.min(2, px * dx + pz * dz));
    return Math.hypot(px - dx * u, pz - dz * u) - 0.2;
  }
  return Math.hypot(x - s.x, z - s.z) - b.r;
}

/** How many raw things to grill are in the bag. */
export const rawCount = (inv) => Object.keys(COOK).reduce((n, id) => n + inv.count(id), 0);

/**
 * The best thing to do from (x, z) facing yaw with `hand` in hand: {kind, label, icon, target} or null.
 * c: {x, z, yaw, tod, now, hand (null = free hands), pickups, plants, plantR(it), fruit(it), cut(it),
 *     water: [{x, z, r}], structures, thirsty, tired, gourdLow, carcasses?: [{id, x, z}], raw?}
 */
export function findAction(c) {
  const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
  const hand = c.hand || null, bare = hand === null;
  let best = null;
  const offer = (a, d, tx, tz, bias) => {
    const dx = tx - c.x, dz = tz - c.z, l = Math.hypot(dx, dz);
    const facing = l > 0.05 ? (dx * fx + dz * fz) / l : 1;
    const score = Math.max(0, d) + bias + (1 - facing) * 0.35;
    if (!best || score < best.score) best = { ...a, score };
  };
  if (bare) {
    for (const p of c.pickups) {
      const d = Math.hypot(p.x - c.x, p.z - c.z);
      if (d < REACH) offer({ kind: 'pickup', target: p, label: `Ramasser : ${lower(ITEMS[p.item].name)}`, icon: ITEMS[p.item].icon }, d, p.x, p.z, 0);
    }
  }
  if (bare || hand === 'hache') {
    for (const it of c.plants) {
      if (c.cut(it)) continue;
      const d = Math.hypot(it.x - c.x, it.z - c.z) - c.plantR(it);
      if (d > REACH) continue;
      if (bare && c.fruit(it)) {
        const f = FRUIT[it.type];
        offer({ kind: 'fruit', target: it, label: f.label, icon: ITEMS[f.item].icon }, d, it.x, it.z, 0.2);
      } else if (hand === 'hache' && CHOP[it.type] && !it.giant) {
        const small = it.type === 'buisson' || it.type === 'fougere';
        offer({ kind: 'chop', target: it, label: small ? 'Couper à la hache' : 'Abattre l’arbre', icon: '🪓' }, d, it.x, it.z, 0.6);
      }
    }
  }
  // Fresh water: drink with bare hands, fill the gourd when it is in hand.
  const fill = hand === 'gourde' && c.gourdLow;
  const wantsWater = (bare && c.thirsty) || (hand === 'gourde' && (c.gourdLow || c.thirsty));
  const drinkLabel = fill ? 'Remplir la gourde' : 'Boire';
  if (wantsWater) {
    for (const w of c.water) {
      const d = Math.hypot(w.x - c.x, w.z - c.z) - w.r;
      if (d < 0.6) offer({ kind: 'drink', target: w, label: drinkLabel, icon: fill ? '🧉' : '💧' }, d, w.x, w.z, 0.3);
    }
  }
  for (const k of c.carcasses || []) {
    const d = Math.hypot(k.x - c.x, k.z - c.z) - (k.id === 'gazelle' ? 0.5 : 0.1);
    if (d > REACH) continue;
    if (k.id === 'crabe' && bare) offer({ kind: 'collect', target: k, label: 'Ramasser le crabe', icon: ITEMS.crabe.icon }, d, k.x, k.z, 0);
    else if (k.id === 'gazelle' && hand === 'couteau') offer({ kind: 'skin', target: k, label: 'Dépecer la gazelle', icon: '🔪' }, d, k.x, k.z, 0);
  }
  for (const s of c.structures) {
    const b = BUILDINGS[s.type], d = distToBuilding(s, c.x, c.z);
    if (d > 1.6) continue;
    if (!s.done) {
      if (hand === 'marteau' || (bare && !b.tool)) offer({ kind: 'build', target: s, label: `Construire : ${lower(b.name)}`, icon: '🔨' }, d, s.x, s.z, -0.3);
      continue;
    }
    if (b.shelter && (NIGHT(c.tod) || c.tired)) offer({ kind: 'sleep', target: s, label: NIGHT(c.tod) ? 'Dormir jusqu’au matin' : 'Faire une sieste', icon: '🌙' }, d, s.x, s.z, 0.4);
    if (b.seat) offer({ kind: 'sit', target: s, label: b.fire ? 'S’asseoir près du feu' : 'S’asseoir sur le banc', icon: b.fire ? '🔥' : '🪑' }, d, s.x, s.z, 0.9);
    if (b.fire && b.seat && c.raw > 0) offer({ kind: 'cook', target: s, label: `Faire griller (${c.raw})`, icon: '🍖' }, d, s.x, s.z, 0.2);
    if (b.garden && c.now - (s.harvest ?? 0) >= 1) offer({ kind: 'harvest', target: s, label: 'Récolter les patates douces', icon: '🍠' }, d, s.x, s.z, 0.1);
    if (b.water && wantsWater) offer({ kind: 'drink', target: s, label: drinkLabel, icon: fill ? '🧉' : '💧' }, d, s.x, s.z, 0.3);
  }
  if (best) delete best.score;
  return best;
}

// Offered whatever is in hand: they say nothing about which slot to take.
const ANY_HAND = new Set(['sleep', 'sit', 'cook', 'harvest']);
/**
 * When what is in hand offers nothing here: the other slot of the bar that would (null: free hands,
 * or the knife by a carcass, the hammer by a site). undefined when none would. owned: ids in the bar.
 */
export function suggestHand(c, owned, mine = findAction(c)) {
  const cur = c.hand || null;
  if (mine && !ANY_HAND.has(mine.kind)) return undefined;
  for (const h of [null, 'couteau', 'marteau']) {
    if (h === cur || (h && !owned.includes(h))) continue;
    const a = findAction({ ...c, hand: h });
    if (a && !ANY_HAND.has(a.kind)) return h;
  }
  return undefined;
}

/** Where a new building goes while placing it: a little in front of the explorer, turned to face them. */
export function placementFor(type, x, z, yaw, turn) {
  const b = BUILDINGS[type], fx = Math.sin(yaw), fz = Math.cos(yaw);
  if (b.pier) return { x: x + fx * 1.4, z: z + fz * 1.4, rot: yaw + turn };
  if (b.fence) return { x: x + fx * 1.6, z: z + fz * 1.6, rot: yaw + turn };
  const d = b.r + 1.2;
  return { x: x + fx * d, z: z + fz * d, rot: yaw + Math.PI + turn };
}

/**
 * w: {player, model, day, inv, surv, res, structs, colliders, ground(x, z) (terrain without
 * buildings), water, blocked(x, z), audio, gains(text, icon), toast(text, icon, bold), veil,
 * teleport(x, z, yaw), spawn, save(), now(), hunt (createHunting), fauna}
 */
export function createPlay(w, saved = {}) {
  const { player, model, day, inv, surv, res, structs, hunt } = w;
  const st = {
    work: null,        // {kind: 'chop' | 'build', target, stop} while hammering or cutting
    pending: null,     // {action, run()} done at the gesture's impact
    gourd: Number.isFinite(saved.gourd) ? Math.max(0, Math.min(GOURD.sips, saved.gourd)) : 0,
    shelter: saved.shelter && Number.isFinite(saved.shelter.x) && Number.isFinite(saved.shelter.z) ? saved.shelter : null,
    hp: new Map(),     // blows left on trees being cut
    action: null,      // what the button offers right now
    findT: 0,
    placing: null,     // {type, turn, ghost, spot, check}
    lockUntil: 0,      // until then (performance.now ms) the explorer cannot act: sleeping, fainting
    lowSaid: { faim: false, soif: false, energie: false },
    sitting: null,     // the seat in use
    hand: HOTBAR.includes(saved.hand) && inv.count(saved.hand) > 0 ? saved.hand : null, // in hand (null: free hands)
    nightSaid: false,
    suggest: undefined, // the bar slot that would offer something here (null: free hands)
  };
  const clock = () => performance.now();
  const locked = () => clock() < st.lockUntil;

  const now = () => w.now();
  const hasTool = (id) => inv.count(id) > 0;
  const plantR = (it) => {
    const cs = w.colliders.circlesOf ? w.colliders.circlesOf(it) : null;
    if (cs && cs.length) return cs[0].r;
    return (it.type === 'buisson' ? 0.8 : it.type === 'fougere' ? 0.6 : 0.4) * it.s;
  };
  function faceTo(x, z) {
    const dx = x - player.pos[0], dz = z - player.pos[2];
    if (Math.hypot(dx, dz) > 0.05) player.yaw = Math.atan2(dx, dz);
  }
  function gain(id, n) {
    const got = inv.add(id, n);
    if (got > 0) w.gains(`+${got} ${ITEMS[id].name}`, ITEMS[id].icon);
    else w.toast('Ton sac est plein de', ITEMS[id].icon, ITEMS[id].name.toLowerCase());
    return got;
  }
  function gesture(name, prop, run) {
    model.hold(prop || null);
    model.act(name);
    st.pending = run ? { action: name, run, t: 0 } : null;
  }

  // ---- What the button does ----------------------------------------------------------------
  function start(a) {
    if (!a || locked()) return;
    const t = a.target;
    switch (a.kind) {
      case 'pickup':
        faceTo(t.x, t.z);
        gesture('pick', null, () => { const id = res.take(t.id, now()); if (id) gain(id, 1); });
        break;
      case 'fruit': {
        faceTo(t.x, t.z);
        const f = FRUIT[t.type];
        gesture(f.act, null, () => {
          const r = res.pickFruit(t, now());
          if (r) { gain(r.item, r.n); w.audio.sfx('pick'); }
        });
        break;
      }
      case 'chop':
        faceTo(t.x, t.z);
        if (!st.hp.has(t)) st.hp.set(t, CHOP[t.type].hp);
        st.work = { kind: 'chop', target: t, stop: false };
        gesture('chop', 'axe', null);
        break;
      case 'build':
        faceTo(t.x, t.z);
        st.work = { kind: 'build', target: t, stop: false };
        gesture('build', st.hand === 'marteau' ? 'hammer' : null, null);
        break;
      case 'drink':
        faceTo(t.x, t.z);
        gesture('drink', null, () => {
          surv.drink(DRINK);
          if (st.hand === 'gourde' && st.gourd < GOURD.sips) { st.gourd = GOURD.sips; w.gains('Gourde remplie', '🧉'); }
          else w.gains('Fraîche !', '💧');
        });
        break;
      case 'sip':
        sip();
        break;
      case 'sit':
        if (BUILDINGS[t.type].fire) { faceTo(t.x, t.z); model.hold(null); model.act('sit'); }
        else {
          // On the bench: step onto the middle of the seat, back to the backrest.
          w.teleport(t.x + Math.sin(t.rot) * 0.05, t.z + Math.cos(t.rot) * 0.05, t.rot, true);
          model.hold(null);
          model.act('seat');
        }
        st.sitting = t;
        break;
      case 'harvest':
        faceTo(t.x, t.z);
        gesture('pick', null, () => { t.harvest = now(); gain('patate', 2 + Math.floor(Math.random() * 2)); w.save(); });
        break;
      case 'sleep':
        sleep(t);
        break;
      case 'shoot': {
        const L = hunt.lock();
        if (!L) return;
        faceTo(L.prey.x, L.prey.z);
        const bow = L.weapon === 'arc';
        gesture(bow ? 'shoot' : 'throw', bow ? 'bow' : 'spear', () => {
          const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
          model.release();
          hunt.release(bow
            ? [player.pos[0] + fx * 0.6, player.pos[1] + 1.45, player.pos[2] + fz * 0.6]
            : [player.pos[0] + fx * 0.5 - fz * 0.15, player.pos[1] + 1.7, player.pos[2] + fz * 0.5 + fx * 0.15]);
        });
        break;
      }
      case 'skin':
        faceTo(t.x, t.z);
        gesture('skin', 'knife', () => {
          if (t.o.state !== 'dead') return;
          w.fauna.remove(t);
          for (const [id, n] of Object.entries(GAME[t.id].meat)) gain(id, n);
          w.save();
        });
        break;
      case 'collect':
        faceTo(t.x, t.z);
        gesture('pick', null, () => {
          if (t.o.state !== 'dead') return;
          w.fauna.remove(t);
          for (const [id, n] of Object.entries(GAME[t.id].meat)) gain(id, n);
        });
        break;
      case 'cook':
        faceTo(t.x, t.z);
        gesture('cook', 'skewer', () => {
          for (const [raw, done] of Object.entries(COOK)) {
            const n = inv.count(raw);
            if (n && inv.remove(raw, n)) gain(done, n);
          }
          w.audio.sfx('sizzle');
          w.save();
        });
        break;
      default:
    }
  }

  function sleep(s) {
    const night = NIGHT(day.tod);
    model.hold(null);
    model.act('sleep');
    st.lockUntil = clock() + 4200;
    st.shelter = { x: s.x, z: s.z, type: s.type };
    w.veil.show(night ? 'Bonne nuit…' : 'Une petite sieste…', night ? '🌙' : '💤');
    setTimeout(() => {
      if (night) day.skipTo(0.27); else day.tod = Math.min(0.79, day.tod + 0.1);
      surv.sleep();
      w.save();
    }, 1700);
    setTimeout(() => {
      w.veil.hide();
      model.cancel(); // and up they get
      w.toast(night ? 'Le jour se lève :' : 'Petite sieste :', night ? '☀️' : '😊', night ? 'quelle bonne nuit !' : 'te revoilà en forme');
    }, 3400);
  }

  function faint() {
    const why = surv.soif <= 0 ? 'de soif' : surv.faim <= 0 ? 'de faim' : 'd’épuisement';
    st.work = null; st.pending = null; st.lockUntil = clock() + 4600;
    if (hunt) hunt.unlock();
    model.cancel();
    w.veil.show(`Tu t’évanouis ${why}…`, '💫');
    setTimeout(() => {
      const s = st.shelter && structs.list.find((b) => b.done && BUILDINGS[b.type].shelter && Math.hypot(b.x - st.shelter.x, b.z - st.shelter.z) < 0.5);
      if (s) w.teleport(s.x + Math.sin(s.rot) * (BUILDINGS[s.type].r + 1.2), s.z + Math.cos(s.rot) * (BUILDINGS[s.type].r + 1.2), s.rot);
      else w.teleport(w.spawn.x, w.spawn.z, w.spawn.yaw);
      surv.wake();
      day.tod = (day.tod + 0.08) % 1;
      w.save();
    }, 1800);
    setTimeout(() => {
      w.veil.hide();
      w.toast('Tu te réveilles', '🌅', st.shelter ? 'à ton abri, rien n’est perdu' : 'sur la plage, rien n’est perdu');
    }, 3800);
  }

  // ---- Bag, workshop and building menu -----------------------------------------------------
  function eat(id) {
    if (!isFood(id) || !inv.count(id) || model.busy || locked()) return false;
    gesture('eat', id === 'coco' ? 'coconut' : 'fruit', () => { if (inv.remove(id, 1)) { surv.eat(id); w.gains(`Miam : ${lower(ITEMS[id].name)}`, ITEMS[id].icon); } });
    return true;
  }
  function sip() {
    if (!hasTool('gourde') || st.gourd <= 0 || model.busy || locked()) return false;
    gesture('drink', null, () => { st.gourd = Math.max(0, st.gourd - 1); surv.drink(GOURD.soif); w.gains(`Gourde : ${st.gourd}/${GOURD.sips}`, '🧉'); });
    return true;
  }
  /** Why a thing cannot be made right now ('' when it can). */
  function craftLock(id) {
    const t = TOOLS[id];
    if (!t) return 'Inconnu';
    if (!t.gives && hasTool(id)) return 'Déjà dans ton sac';
    if (t.needs && !hasTool(t.needs)) return `Il faut d’abord : ${lower(ITEMS[t.needs].name)}`;
    if (t.gives && inv.count(id) + t.gives > STACK) return 'Ton sac en est plein';
    if (!inv.has(t.cost)) return 'Il te manque des ressources';
    return '';
  }
  function craft(id) {
    const t = TOOLS[id];
    if (!t || craftLock(id) || !inv.pay(t.cost)) return false;
    inv.add(id, t.gives || 1);
    if (id === 'gourde') st.gourd = 0;
    model.hold(null);
    model.act('craft');
    w.audio.sfx('craft');
    w.toast('Fabriqué :', ITEMS[id].icon, t.gives ? `${t.gives} ${lower(ITEMS[id].name)}` : ITEMS[id].name);
    if ((id === 'arc' || id === 'lance') && !st.huntTip) {
      st.huntTip = true;
      setTimeout(() => w.toast('Pour chasser :', '🎯', `prends ${id === 'arc' ? 'l’arc' : 'la lance'} dans la barre du bas, puis tourne la vue vers un animal`), 2700);
    }
    w.save();
    return true;
  }
  function canBuild(type) { return lockReason(type, inv, structs.list); }
  function placeStart(type) {
    if (canBuild(type)) return false;
    placeCancel();
    const ghost = w.makeGhost(type);
    st.placing = { type, turn: 0, ghost, spot: null, check: null };
    return true;
  }
  function placeTurn() { if (st.placing) st.placing.turn += Math.PI / 4; }
  function placeCancel() {
    if (!st.placing) return;
    w.dropGhost(st.placing.ghost);
    st.placing = null;
  }
  function placeConfirm() {
    const P = st.placing;
    if (!P || !P.check || !P.check.ok) return false;
    if (!inv.pay(BUILDINGS[P.type].cost)) { w.toast('Il te manque', '🎒', 'des ressources'); placeCancel(); return false; }
    const s = structs.add(P.type, P.spot.x, P.spot.z, P.spot.rot, P.check.base, now());
    w.audio.sfx('place');
    placeCancel();
    w.save();
    // Start hammering right away when close enough.
    if (distToBuilding(s, player.pos[0], player.pos[2]) < 1.8) start({ kind: 'build', target: s });
    return true;
  }
  function updatePlacing() {
    const P = st.placing;
    if (!P) return;
    const spot = placementFor(P.type, player.pos[0], player.pos[2], player.yaw, P.turn);
    const moved = !P.spot || Math.hypot(spot.x - P.spot.x, spot.z - P.spot.z) > 0.04 || Math.abs(spot.rot - P.spot.rot) > 0.01;
    if (moved) {
      P.spot = spot;
      P.check = canPlace(P.type, spot.x, spot.z, spot.rot, { height: w.ground, colliders: w.colliders, structures: structs.list, blocked: w.blocked });
      P.ghost.setOk(P.check.ok);
    }
    const base = P.check.ok ? P.check.base : w.ground(spot.x, spot.z);
    P.ghost.group.position.set(spot.x, base, spot.z);
    P.ghost.group.rotation.y = spot.rot;
  }

  // ---- Every frame ----------------------------------------------------------------------------
  function onImpact(action) {
    if (st.pending && st.pending.action === action) { const p = st.pending; st.pending = null; p.run(); return; }
    const W = st.work;
    if (!W) return;
    if (W.kind === 'chop' && action === 'chop') {
      const t = W.target;
      if (res.isCut(t)) { st.work = null; return; }
      const left = (st.hp.get(t) ?? CHOP[t.type].hp) - 1;
      st.hp.set(t, left);
      if (left <= 0) {
        st.hp.delete(t);
        const big = t.type !== 'buisson' && t.type !== 'fougere' && t.type !== 'bananier';
        if (big) w.audio.sfx('creak');
        const give = res.fell(t, now(), player.pos[0], player.pos[2], () => { if (big) w.audio.sfx('thud'); });
        if (give) for (const [id, n] of Object.entries(give)) gain(id, n);
        st.work = null;
        model.cancel();
        w.save();
      }
    } else if (W.kind === 'build' && action === 'build') {
      const s = W.target;
      if (structs.hammer(s)) {
        st.work = null;
        model.cancel();
        w.audio.sfx('built');
        w.toast('Construction terminée :', BUILDINGS[s.type].icon, BUILDINGS[s.type].name);
        w.onBuilt && w.onBuilt(s);
        w.save();
      }
    }
  }

  function update(dt, a) {
    // A gesture whose impact never came (cut short): do it at its end anyway.
    if (st.pending) { st.pending.t += dt; if (!model.busy && st.pending.t > 0.3) { const p = st.pending; st.pending = null; p.run(); } }
    // Keep cutting or hammering until done, unless the explorer walks away.
    const W = st.work;
    if (W && !model.busy) {
      const gone = W.kind === 'chop' ? res.isCut(W.target) : W.target.done || !structs.list.includes(W.target);
      const far = W.kind === 'chop' ? Math.hypot(W.target.x - player.pos[0], W.target.z - player.pos[2]) - plantR(W.target) > REACH + 0.5 : distToBuilding(W.target, player.pos[0], player.pos[2]) > 2.4;
      if (W.stop || gone || far) st.work = null;
      else { faceTo(W.target.x, W.target.z); model.act(W.kind); }
    }
    if (st.sitting && model.action !== 'sit' && model.action !== 'seat') st.sitting = null;
    if (st.sitting && !model.busy) st.sitting = null;
    // Gauges.
    const resting = !!(st.sitting && BUILDINGS[st.sitting.type].fire) || model.action === 'sleep';
    const ev = surv.step(dt, { running: a.running, swimming: a.swimming, resting, sitting: !!st.sitting && !resting });
    if (ev === 'faint' && !locked()) faint();
    if (surv.enabled) {
      const tips = { soif: ['Tu as soif…', '💧', 'bois à une source ou mange une noix de coco'], faim: ['Tu as faim…', '🍌', 'cueille des fruits ou fais griller du gibier'], energie: ['Plus beaucoup d’énergie…', '⚡', 'assieds-toi près d’un feu ou dors dans un abri'] };
      for (const k of ['soif', 'faim', 'energie']) {
        const low = surv[k] < 0.2;
        if (low && !st.lowSaid[k]) { st.lowSaid[k] = true; w.toast(tips[k][0], tips[k][1], tips[k][2]); w.audio.sfx('need'); }
        if (surv[k] > 0.3) st.lowSaid[k] = false;
      }
    }
    // What the action button offers (refreshed a few times a second).
    // The hunt: arrows and the spear in flight, and what the aim would pick right now.
    const free = !st.placing && !locked() && player.mode === 'walk' && !st.work && !st.sitting && !model.busy;
    if (hunt) {
      hunt.update(dt, free);
      // Turn toward the animal while drawing the bow or winding up the spear.
      const L = hunt.locked;
      if (L && (model.action === 'shoot' || model.action === 'throw')) {
        const want = Math.atan2(L.prey.x - player.pos[0], L.prey.z - player.pos[2]);
        let d = want - player.yaw;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        player.yaw += d * (1 - Math.exp(-12 * dt));
      } else if (L && !model.busy) hunt.unlock();
    }
    st.findT -= dt;
    if (st.findT <= 0) {
      st.findT = 0.15;
      const c = st.placing || locked() || player.mode !== 'walk' ? null : {
        x: player.pos[0], z: player.pos[2], yaw: player.yaw, tod: day.tod, now: now(), hand: st.hand,
        pickups: res.pickups, plants: res.plants, plantR, fruit: (it) => res.hasFruit(it, now()), cut: res.isCut,
        water: w.water, structures: structs.list,
        thirsty: surv.soif < 0.97 || !surv.enabled, tired: surv.enabled && surv.energie < 0.5,
        gourdLow: st.gourd < GOURD.sips,
        carcasses: w.fauna ? w.fauna.carcasses() : [], raw: rawCount(inv),
      };
      const near = c ? findAction(c) : null;
      // A weapon in hand: the animal in the aim first. The gourd in hand, away from water: a sip.
      const A = hunt && free ? hunt.aim : null;
      const shoot = A ? { kind: 'shoot', target: A, label: WEAPONS[A.weapon].label, icon: WEAPONS[A.weapon].icon } : null;
      const sipNow = !near && free && st.hand === 'gourde' && st.gourd > 0 ? { kind: 'sip', label: `Boire une gorgée (${st.gourd}/${GOURD.sips})`, icon: '🧉' } : null;
      st.action = shoot || near || sipNow;
      // Nothing to do with this in hand, but another slot would: that slot glows in the bar.
      st.suggest = c && !shoot && !sipNow ? suggestHand(c, HOTBAR.filter(hasTool), near) : undefined;
    }
    updatePlacing();
    // What is in hand shows in the hand (nothing while swimming, nor the spear while it is away).
    if (st.hand && !inv.count(st.hand)) st.hand = null;
    if (!model.busy && !st.work) {
      const away = st.hand === 'lance' && hunt && hunt.spearOut;
      const want = st.hand && !away && player.mode !== 'swim' ? HAND_PROP[st.hand] : null;
      if (model.held !== want) model.hold(want);
    }
    // Nightfall with a torch in the bag but not in hand: say where it is, once a night.
    const dark = day.tod > 0.78 || day.tod < 0.24;
    if (dark && hasTool('torche') && st.hand !== 'torche' && !st.nightSaid && !locked()) {
      st.nightSaid = true;
      w.toast('La nuit tombe :', '🔥', 'prends ta torche dans la barre du bas');
    }
    if (!dark) st.nightSaid = false;
  }

  return {
    update,
    onImpact,
    get action() { return st.action; },
    get work() { return st.work; },
    get placing() { return st.placing; },
    get locked() { return locked(); },
    get gourd() { return st.gourd; },
    get shelter() { return st.shelter; },
    get torchLit() { return model.held === 'torch'; },
    /** What is in hand (null: free hands), and the things the bar offers right now. */
    get hand() { return st.hand; },
    /** The slot that would offer something here when the hand offers nothing (null: free hands), or undefined. */
    get suggest() { return st.suggest; },
    bar() { return [null, ...HOTBAR.filter((id) => inv.count(id) > 0)]; },
    /** Take something in hand from the bar; the same again puts it away. Stops cutting or hammering. */
    select(id) {
      if (locked() || st.placing) return st.hand;
      const next = id === st.hand || id === null ? null : inv.count(id) > 0 && HOTBAR.includes(id) ? id : st.hand;
      if (next === st.hand && id !== st.hand) return st.hand;
      if (st.work) { st.work.stop = true; st.work = null; model.cancel(); }
      if (hunt) hunt.unlock();
      st.hand = next;
      st.findT = 0;
      if (st.hand === 'arc' && !inv.count('fleche')) w.toast('Pas de flèches :', '🪶', 'fabrique-en dans ton sac');
      return st.hand;
    },
    /** The action button was pressed: do what it offers, or stop the current work. */
    press() {
      if (st.work) { st.work.stop = true; model.cancel(); st.work = null; return; }
      if (model.busy) return;
      start(st.action);
    },
    /** The joystick moved: stop working. */
    interrupt() { if (st.work) { st.work.stop = true; st.work = null; } },
    hp: (it) => st.hp.get(it),
    eat, sip, craft, craftLock, canBuild,
    placeStart, placeTurn, placeCancel, placeConfirm,
    faint,
    toJSON() { return { gourd: st.gourd, shelter: st.shelter, hand: st.hand }; },
  };
}
