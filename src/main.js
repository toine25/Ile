import * as THREE from 'three';
import { QUALITY, SEED, VOLCANO, CASCADE, SOURCES, LANDMARK_POS } from './config.js';
import { buildHeightfield, sampleHeight, findSpawn, biomeAt } from './world/terrain.js';
import { createTerrainMesh } from './world/terrainMesh.js';
import { createSky, skyState, applySkyToUniforms } from './world/sky.js';
import { createDayCycle } from './game/daycycle.js';
import { U, SAFE, setShadowMode, nextShadowMode } from './world/shading.js';
import { createSunShadow } from './world/sunShadow.js';
import { createPost } from './world/post.js';
import { createFootMap } from './world/feet.js';
import { windStrength, windGust } from './world/wind.js';
import { createOcean, makeHeightTexture, waveHeightAt } from './world/ocean.js';
import { createPlayerState, stepPlayer, surfaceAt } from './player/movement.js';
import { createPlayerModel } from './player/model.js';
import { createTraces } from './player/traces.js';
import { createFollowCamera } from './player/camera.js';
import { createInput } from './input.js';
import { scatter, createVegetation, createGrass, makeGrassMask, clearGrass } from './world/vegetation.js';
import { createQualityMonitor } from './game/quality.js';
import { buildColliders } from './world/colliders.js';
import { createCanopyMap } from './world/canopy.js';
import { createMinimap, FOG_RES } from './ui/minimap.js';
import { createFauna } from './fauna/index.js';
import { createLandmarks, LANDMARKS, lavaRadius } from './world/landmarks.js';
import { createVolcanoFx } from './world/volcano.js';
import { createDiscoveries, nearby, createPlantIndex, wondersAt, entry } from './game/discoveries.js';
import { loadSave, writeSave, packGrid, unpackGrid } from './game/save.js';
import { createToasts, createBookButton, createSoundButton, createGpuNote } from './ui/hud.js';
import { createAudio, shoreAround } from './audio/audio.js';
import { createJournal } from './ui/journal.js';
import { createInventory } from './game/inventory.js';
import { createSurvival } from './game/survival.js';
import { BUILDINGS } from './game/build.js';
import { GOURD } from './game/items.js';
import { createPlay, distToBuilding } from './game/play.js';
import { createHunting } from './game/hunting.js';
import { createResources, CHOP } from './world/resources.js';
import { createStructures, createGhost } from './world/structures.js';
import { createFire } from './world/fire.js';
import { startApp } from './app/pwa.js';
import { createGpuCheck } from './app/gpucheck.js';
import { createNeeds, createActionButton, createBagButton, createGains, createVeil, createBuildBar, createBag, createAim, createHotbar } from './ui/camp.js';

THREE.ColorManagement.enabled = false;

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const TEST = params.has('test');
const canvas = $('c');
const app = $('app');
const startEl = $('start'), loadText = $('loadText'), loadBar = $('loadBar'), goEl = $('go');
const hud = $('hud'), hint = $('hint'), fpsEl = $('fps');
const tick = () => new Promise((r) => setTimeout(r, 20));
const setLoad = async (text, f) => { loadText.textContent = text; loadBar.style.width = `${Math.round(f * 100)}%`; await tick(); };

async function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0x0b4f8a);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 5000);
  let quality = QUALITY.moyen;

  await setLoad('Le relief de l’île se dessine…', 0.05);
  const hf = buildHeightfield();
  await setLoad('Le sable, la roche, la terre…', 0.3);
  scene.add(createTerrainMesh(hf));
  const sky = createSky();
  scene.add(sky.group);
  const day = createDayCycle(0.3);
  await setLoad('La mer se lève…', 0.45);
  const heightTex = makeHeightTexture(hf);
  const ocean = createOcean(hf, heightTex, quality.oceanRes);
  scene.add(ocean.mesh);
  await setLoad('Les forêts poussent…', 0.6);
  // The same island at every level: saves name the plants by their place in this list.
  const items = scatter(SEED, QUALITY.moyen.densityMul, (x, z) => sampleHeight(hf, x, z));
  const vegetation = createVegetation(items, hf, quality);
  const canopy = createCanopyMap(items);
  U.uCanopy.value = canopy.tex;
  const colliders = buildColliders(items, (x, z) => sampleHeight(hf, x, z));
  const feet = createFootMap(items);
  scene.add(vegetation.group);
  await setLoad('Les herbes ondulent…', 0.85);
  const grassMask = makeGrassMask(hf);
  const grass = createGrass(hf, heightTex, grassMask, quality);
  scene.add(grass.group);
  await setLoad('Des lieux secrets s’éveillent…', 0.9);
  const landmarks = createLandmarks(hf);
  scene.add(landmarks.group);
  for (const c of landmarks.colliders) colliders.add(c);
  const volcanoFx = createVolcanoFx(VOLCANO, lavaRadius(), (x, z) => sampleHeight(hf, x, z));
  scene.add(volcanoFx.group);
  let erupt = { power: 0, shake: 0, dist: 1e9 };

  // The ground without buildings (where a new one may stand), and with them (where one walks).
  const ground = (x, z) => { const g = sampleHeight(hf, x, z), f = landmarks.floor(x, z); return f > g ? f : g; };
  let structs = null;
  const env = {
    height: (x, z) => { const g = ground(x, z); if (!structs) return g; const f = structs.floor(x, z); return f > g ? f : g; },
    wave: (x, z, t) => waveHeightAt(x, z, t, Math.max(0, -sampleHeight(hf, x, z))),
    t: 0,
    colliders: (x, z) => colliders.query(x, z),
  };
  await setLoad('Les animaux arrivent…', 0.93);
  const fauna = createFauna(scene, env);
  // A saved game resumes where the explorer was (on land or in shallow water), at the same hour.
  const saved = loadSave();
  const spawn = findSpawn(env.height);
  if (saved && saved.pos && env.height(saved.pos[0], saved.pos[1]) > -0.8) { spawn.x = saved.pos[0]; spawn.z = saved.pos[1]; }
  if (saved && saved.tod !== null) day.tod = saved.tod;
  if (saved) day.n = saved.day;
  // What the explorer carries, the three gauges, the buildings and what the island gives.
  const inv = createInventory(saved ? saved.bag : {});
  const surv = createSurvival(saved ? saved.needs : {});
  structs = createStructures(colliders, saved ? saved.builds : []);
  scene.add(structs.group);
  // A grid of the plants, to clear the small ones from under a building.
  const plantGrid = new Map();
  for (const it of items) { const k = `${Math.floor(it.x / 16)},${Math.floor(it.z / 16)}`; if (!plantGrid.has(k)) plantGrid.set(k, []); plantGrid.get(k).push(it); }
  function clearUnder(s) {
    const r = BUILDINGS[s.type].pier ? 14 : BUILDINGS[s.type].r + 4;
    for (let j = Math.floor((s.z - r) / 16); j <= Math.floor((s.z + r) / 16); j++) for (let i = Math.floor((s.x - r) / 16); i <= Math.floor((s.x + r) / 16); i++) {
      for (const it of plantGrid.get(`${i},${j}`) || []) if (distToBuilding(s, it.x, it.z) < 0.4) { vegetation.setHidden(it, true); colliders.setPlant(it, false); }
    }
    if (!BUILDINGS[s.type].pier) clearGrass(grassMask, hf.size, s.x, s.z, BUILDINGS[s.type].r + 0.6);
  }
  for (const s of structs.list) clearUnder(s);
  const res = createResources({ items, vegetation, colliders, height: (x, z) => sampleHeight(hf, x, z), biomeOf: biomeAt, covered: (x, z) => structs.list.some((s) => distToBuilding(s, x, z) < 0.4) }, saved ? saved.land : {});
  scene.add(res.group);
  const fire = createFire();
  scene.add(fire.mesh);
  const player = createPlayerState(spawn.x, spawn.z, env);
  const model = createPlayerModel();
  scene.add(model.group, model.shadow);
  // Sun shadows around the explorer (moyen and haut): plants, buildings, places, animals, themselves.
  const sunShadow = createSunShadow(renderer, quality.shadow);
  for (const m of vegetation.casters()) sunShadow.addCaster(m);
  for (const g of [landmarks.group, structs.group, res.group, fauna.group, model.group]) sunShadow.addCaster(g);
  const shadowKeep = () => vegetation.setShadowKeep(quality.shadow ? quality.shadow.radius * 0.4 : 0);
  shadowKeep();
  // The cinema finish: halo on moyen and haut, grade everywhere (drawn directly without float targets).
  let level = 'moyen';
  const post = createPost(renderer, scene, camera, level);
  // A device that cannot draw part of the look (an iPhone showed only the sky and the sea: no ground,
  // explorer or plants) steps the sun shadows down, hardware → by hand → none, with a note saying why.
  // The mode it settles on is kept for the next launch (the key changes with the shadow code).
  const gpuNote = createGpuNote($('app'));
  const SHADOW_KEY = 'ile-ombres-v2';
  const shadowLevel = () => (SAFE.shadow === 'off' ? null : quality.shadow);
  function useShadowMode(mode) {
    setShadowMode(mode);
    sunShadow.setLevel(shadowLevel(), SAFE.shadow === 'manual');
  }
  function gpuProblem(p) {
    const next = nextShadowMode(SAFE.shadow);
    gpuNote.show(p, next);
    if (!next) return;
    useShadowMode(next);
    gpu.reset();
    try { localStorage.setItem(SHADOW_KEY, next); } catch (e) { /* no storage: tried again next time */ }
  }
  const gpu = createGpuCheck(renderer, gpuProblem);
  {
    // ?ombres=normal|manuel|aucune (or ?sansombres) tries a mode by hand; normal forgets the kept one.
    const asked = params.has('sansombres') ? 'off' : { normal: 'hw', manuel: 'manual', aucune: 'off' }[params.get('ombres')];
    let kept = null;
    try { if (asked === 'hw') localStorage.removeItem(SHADOW_KEY); kept = localStorage.getItem(SHADOW_KEY); } catch (e) { /* no storage */ }
    const mode = asked || kept;
    if (mode && mode !== 'hw') useShadowMode(mode);
  }
  const traces = createTraces(scene, env, (x, z) => { const g = env.height(x, z); return g > 0.05 && biomeAt(x, z, g) === 'plage'; });
  // Sound: starts with the first touch (iOS rule), follows the explorer, can be switched off.
  const audio = createAudio({ on: !(saved && saved.settings && saved.settings.sound === false) });
  for (const ev of ['touchstart', 'touchend', 'pointerdown', 'keydown']) window.addEventListener(ev, () => audio.unlock(), { capture: true, passive: true });
  // The sound of each gesture's impact ('' when the game plays its own: the bowstring, the sizzle).
  const IMPACT_SFX = { chop: 'chop', build: 'hammer', craft: 'hammer', pick: 'pick', reach: 'pick', shake: 'rustle', eat: 'eat', drink: 'drink', shoot: '', throw: '', skin: 'slice', cook: '' };
  function footSurface(x, z) {
    const g = sampleHeight(hf, x, z), f = landmarks.floor(x, z);
    let onFloor = null;
    if (f > g + 0.05) onFloor = Math.hypot(x - LANDMARK_POS.epave.x, z - LANDMARK_POS.epave.z) < 45 ? 'wood' : 'stone';
    if (structs.floor(x, z) > Math.max(g, f) + 0.05) onFloor = 'wood';
    return audio.surface({ biome: biomeAt(x, z, g), wading: player.wading, onFloor });
  }
  const sound = { shore: { dist: 999, dir: null }, biome: 'plage', t: 0, mode: player.mode };
  function listen(dt) {
    const px = player.pos[0], py = player.pos[1], pz = player.pos[2];
    sound.t -= dt;
    if (sound.t <= 0) {
      sound.t = 0.5;
      const s = shoreAround((x, z) => sampleHeight(hf, x, z), px, pz);
      sound.shore = { dist: Math.min(999, s.dist), dir: s.dir };
      sound.biome = biomeAt(px, pz, sampleHeight(hf, px, pz));
    }
    return {
      shoreDist: sound.shore.dist, shoreDir: sound.shore.dir, altitude: py, biome: sound.biome,
      night: U.uNight.value, tod: day.tod,
      volcanoDist: Math.hypot(px - VOLCANO.x, pz - VOLCANO.z), volcanoDir: [VOLCANO.x - px, VOLCANO.z - pz],
      craterDist: Math.hypot(px - VOLCANO.x, py - VOLCANO.lavaLevel, pz - VOLCANO.z),
      cascadeDist: Math.hypot(px - CASCADE.x, pz - CASCADE.z), cascadeDir: [CASCADE.x - px, CASCADE.z - pz],
      springsDist: Math.hypot(px - SOURCES.x, pz - SOURCES.z),
      swimming: player.mode === 'swim', wading: player.wading || 0, speed: player.speed,
      fatigue: model.anim.fatigue, breath: model.anim.breath, camYaw: follow.yaw,
      gust: windGust(px, pz, U.uTime.value, [U.uWind.value.x, U.uWind.value.y], U.uWindK.value),
    };
  }
  // Feet and shadow rest on what the explorer stands on: the ground, or the top of a rock or a trunk.
  const animCtx = { ground: (x, z) => surfaceAt(env, x, z, player.pos[1]), water: (x, z) => env.wave(x, z, env.t), t: 0, look: null };
  // The explorer glances at the closest animal in front of them.
  let lookT = 0;
  function pickLook() {
    let best = null, bd = 14 * 14;
    const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
    for (const a of fauna.targets()) {
      const dx = a.x - player.pos[0], dz = a.z - player.pos[2], d = dx * dx + dz * dz;
      if (d < bd && d > 0.6 && dx * fx + dz * fz > -0.2 * Math.sqrt(d)) { bd = d; best = a; }
    }
    animCtx.look = best ? [best.x, best.y !== undefined ? best.y : env.height(best.x, best.z) + 0.3, best.z] : null;
  }
  const follow = createFollowCamera(camera);
  follow.yaw = spawn.yaw;
  player.yaw = spawn.yaw + Math.PI;
  // Landscape always: in a portrait viewport the whole #app is turned 90° clockwise.
  const view = { rotated: false, w: 1, h: 1 };
  const toGame = (cx, cy) => (view.rotated ? { x: cy, y: window.innerWidth - cx } : { x: cx, y: cy });
  const input = createInput(canvas, $('joy'), $('knob'), toGame, () => ({ w: view.w, h: view.h }));
  $('bJump').addEventListener('pointerdown', (e) => { input.jump(); e.preventDefault(); e.stopPropagation(); });

  function resize() {
    const W = window.innerWidth, H = window.innerHeight;
    view.rotated = H > W;
    view.w = view.rotated ? H : W;
    view.h = view.rotated ? W : H;
    app.classList.toggle('rot', view.rotated);
    app.style.width = `${view.w}px`;
    app.style.height = `${view.h}px`;
    app.style.transform = view.rotated ? `translateX(${W}px) rotate(90deg)` : 'none';
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.pixelRatio));
    renderer.setSize(view.w, view.h, false);
    post.setSize(view.w, view.h, renderer.getPixelRatio());
    camera.aspect = view.w / view.h;
    camera.fov = 58;
    camera.updateProjectionMatrix();
    fauna.resize(view.h * renderer.getPixelRatio(), camera.fov);
    const ms = Math.round(Math.max(160, Math.min(view.h - 96, view.w - 60)));
    mapCanvas.style.width = mapCanvas.style.height = `${ms}px`;
    mapCanvas.width = mapCanvas.height = ms * 2;
    if (mapOpen) minimap.drawFull(mapCanvas, player);
    window.scrollTo(0, 0);
  }
  // Minimap (top right) and the full map it opens.
  const minimap = createMinimap(hf, saved && saved.explored ? unpackGrid(saved.explored, FOG_RES * FOG_RES) : undefined);
  const mini = $('mini'), mapFull = $('mapFull'), mapCanvas = $('mapCanvas');
  let mapOpen = false;
  const setMap = (on) => {
    if (on && (journal.isOpen || bag.isOpen)) return;
    if (mapOpen !== on) audio.sfx('ui');
    mapOpen = on;
    mapFull.classList.toggle('on', on);
    if (on) minimap.drawFull(mapCanvas, player);
  };
  const tapMini = (e) => { e.preventDefault(); e.stopPropagation(); setMap(true); };
  const tapFull = (e) => { e.preventDefault(); e.stopPropagation(); setMap(false); };
  mini.addEventListener('touchstart', tapMini, { passive: false });
  mini.addEventListener('mousedown', tapMini);
  mapFull.addEventListener('touchstart', tapFull, { passive: false });
  mapFull.addEventListener('mousedown', tapFull);
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM') setMap(!mapOpen);
    else if (e.code === 'KeyC' && state === 'play') { setMap(false); bag.hide(); journal.toggle(); }
    else if (e.code === 'Escape') { setMap(false); journal.hide(); bag.hide(); play.placeCancel(); }
    else if (state !== 'play') return;
    else if (e.code === 'KeyE') { if (!play.placing) play.press(); }
    else if (/^Digit[0-9]$/.test(e.code) && state === 'play') {
      // 1 = free hands, 2… = the bar's slots; 0 = free hands too.
      const n = Number(e.code.slice(5)), list = play.bar();
      if (n === 0 || n === 1) play.select(null); else if (list[n - 1] !== undefined) play.select(list[n - 1]);
      refreshBar();
    }
    else if (e.code === 'KeyB' || e.code === 'KeyI') toggleBag();
    else if (e.code === 'KeyR' && play.placing) play.placeTurn();
    else if (e.code === 'Enter' && play.placing) placeOk();
  });

  // The carnet: what has been found, the toasts that announce it, and the save that keeps it.
  const disc = createDiscoveries(saved ? saved.found : []);
  const plants = createPlantIndex(items);
  const placeMarker = (id) => { const l = LANDMARKS.find((x) => x.id === id); if (l) minimap.markers.push({ x: l.x, z: l.z, label: l.name }); };
  for (const id of disc.list()) placeMarker(id);
  const book = createBookButton(hud, () => { setMap(false); journal.toggle(); audio.sfx('ui'); });
  const journal = createJournal(hud, { discoveries: disc, minimap, getPlayer: () => player, onUnread: (on) => book.setUnread(on) });
  const toasts = createToasts(hud, (id) => { setMap(false); journal.show(id); });
  const settings = (saved && saved.settings) || {};
  createSoundButton(hud, audio.on, (on) => { audio.setOn(on); settings.sound = on; save(); });

  // Survival and building: the gauges, the action button, the bag and its workshop.
  const gains = createGains(hud);
  const veil = createVeil(app);
  const say = (msg, icon, name) => toasts.push({ msg, icon, name: name || '' });
  // The home-screen app: offline service, a save kept for good, a word after an update.
  startApp({ say, version: typeof __BUILD__ === 'string' ? __BUILD__ : 'dev', storage: (() => { try { return window.localStorage; } catch { return null; } })() });
  const markBuilding = (s) => {
    const b = BUILDINGS[s.type];
    if (!s.done || !(b.shelter || b.water || s.type === 'feu')) return;
    minimap.markers.push({ x: s.x, z: s.z, color: '#ff9b5e', label: b.house ? (s.type === 'maison' ? 'Ta maison' : 'Ta cabane') : '' });
  };
  for (const s of structs.list) markBuilding(s);
  // The hunt: the aim follows where the camera looks.
  const hunt = createHunting({
    scene, fauna, player, inv, ground, audio, gains: (text, icon) => gains.push(text, icon), toast: say,
    look: () => [-Math.sin(follow.yaw), -Math.cos(follow.yaw)], rand: () => Math.random(),
    hand: () => play.hand,
  });
  sunShadow.addCaster(hunt.group);
  const play = createPlay({
    player, model, day, inv, surv, res, structs, colliders, ground, water: landmarks.water,
    blocked: (x, z) => {
      for (const l of Object.values(LANDMARK_POS)) if (Math.hypot(x - l.x, z - l.z) < l.clear - 3) return true;
      return Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.craterRadius + 8;
    },
    audio, gains: (text, icon) => gains.push(text, icon), toast: say, veil,
    teleport(x, z, yaw, keepCam) {
      Object.assign(player, createPlayerState(x, z, env));
      player.yaw = yaw;
      if (!keepCam) follow.yaw = yaw - Math.PI;
    },
    spawn: { x: spawn.x, z: spawn.z, yaw: spawn.yaw + Math.PI },
    save: () => save(), now: () => day.now(),
    makeGhost(type) { const g = createGhost(type); scene.add(g.group); buildBar.show(type); hud.classList.add('placing'); return g; },
    dropGhost(g) { scene.remove(g.group); g.dispose(); buildBar.hide(); hud.classList.remove('placing'); },
    onBuilt(s) { clearUnder(s); res.refresh(); markBuilding(s); villageCheck(); },
    hunt, fauna,
  }, saved ? saved.hands : {});
  const aimUi = createAim(hud);
  // The bar at the bottom: what is in hand decides what the action button does.
  const hotbar = createHotbar(hud, (id) => { if (state !== 'play') return; play.select(id); audio.sfx('ui'); refreshBar(); });
  function refreshBar() {
    const badges = {}, off = {};
    if (inv.count('arc')) { badges.arc = String(inv.count('fleche')); off.arc = !inv.count('fleche'); }
    if (inv.count('gourde')) badges.gourde = `${play.gourd}/${GOURD.sips}`;
    if (hunt.spearOut) off.lance = true;
    hotbar.set(play.bar(), play.hand, badges, off, play.suggest);
  }
  let barOwned = new Set(play.bar());
  inv.onChange(() => {
    const now = play.bar();
    for (const id of now) if (id && !barOwned.has(id)) setTimeout(() => hotbar.flash(id), 50);
    barOwned = new Set(now);
  });
  const aimV = new THREE.Vector3();
  const needs = createNeeds(hud, () => openBag('sac'));
  const actBtn = createActionButton(hud, () => { if (!play.placing) play.press(); });
  const bagBtn = createBagButton(hud, () => toggleBag());
  const buildBar = createBuildBar(hud, { onTurn: () => { play.placeTurn(); audio.sfx('ui'); }, onOk: () => placeOk(), onCancel: () => { play.placeCancel(); audio.sfx('ui'); } });
  function placeOk() {
    const P = play.placing;
    if (P && P.check && !P.check.ok) { say('Impossible ici :', '🚫', P.check.reason.toLowerCase()); return; }
    if (play.placeConfirm()) res.refresh();
  }
  const bag = createBag(app, {
    inv, surv, play, structures: structs, day,
    onClose: () => { bag.hide(); audio.sfx('ui'); },
    onBalade(on) {
      surv.enabled = !on;
      say(on ? 'Mode balade :' : 'Mode survie :', on ? '🌺' : '🍌', on ? 'faim, soif et fatigue en pause' : 'pense à boire et à manger');
      save();
    },
    onBuild(type) { bag.hide(); if (play.placeStart(type)) audio.sfx('ui'); },
  });
  function openBag(tab) { if (state !== 'play' || play.locked) return; setMap(false); journal.hide(); play.placeCancel(); bag.show(tab); audio.sfx('ui'); }
  function toggleBag() { if (bag.isOpen) { bag.hide(); audio.sfx('ui'); } else openBag(); }
  // A village: three finished buildings standing together.
  function villageCheck() {
    const done = structs.list.filter((s) => s.done && !BUILDINGS[s.type].fence && s.type !== 'torche');
    for (const s of done) if (done.filter((o) => Math.hypot(o.x - s.x, o.z - s.z) < 25).length >= 3) { discover('village'); return; }
  }
  function save() {
    res.prune(day.now());
    return writeSave({
      found: disc.list(), explored: packGrid(minimap.explored), pos: [player.pos[0], player.pos[2]], tod: day.tod, settings,
      day: day.n, bag: inv.toJSON(), needs: surv.toJSON(), builds: structs.toJSON(), land: res.toJSON(), hands: play.toJSON(),
    });
  }
  function discover(id) {
    if (!disc.unlock(id)) return;
    audio.discovery(U.uNight.value);
    const e = entry(id);
    toasts.push(e);
    journal.found(id);
    placeMarker(id);
    save();
  }
  const placeTargets = LANDMARKS.map((l) => ({ id: l.id, x: l.x, z: l.z, r: l.r }));
  function seaAhead() {
    const fx = -Math.sin(follow.yaw), fz = -Math.cos(follow.yaw);
    for (let d = 30; d <= 330; d += 50) if (sampleHeight(hf, player.pos[0] + fx * d, player.pos[2] + fz * d) < 0) return true;
    return false;
  }
  function lookAround() {
    const p = player.pos, g = env.height(p[0], p[2]);
    for (const id of nearby(p, placeTargets)) discover(id);
    for (const id of nearby(p, fauna.targets())) discover(id);
    for (const id of plants.near(p[0], p[2], 7)) discover(id);
    const w = wondersAt({ tod: day.tod, night: U.uNight.value, pos: p, biome: biomeAt(p[0], p[2], g), seaAhead: seaAhead(), rainbow: landmarks.rainbow, erupt: erupt.power });
    for (const id of w) discover(id);
  }
  document.addEventListener('visibilitychange', () => { audio.setHidden(document.hidden); if (document.hidden && state === 'play') save(); });
  window.addEventListener('pagehide', () => { if (state === 'play') save(); });

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 250));
  resize();

  function applyQuality(name) {
    level = name;
    quality = QUALITY[level];
    post.setLevel(level);
    resize();
    ocean.setResolution(quality.oceanRes);
    grass.setQuality(quality);
    vegetation.setQuality(quality);
    sunShadow.setLevel(shadowLevel(), SAFE.shadow === 'manual');
    U.uLeafFx.value = quality.leafFx;
    shadowKeep();
  }
  // The game starts at the top level and only steps down if the picture gets choppy.
  const monitor = createQualityMonitor('haut', applyQuality);
  applyQuality(monitor.level);

  // Hidden frame-rate readout: triple-tap the top-left corner.
  let taps = [];
  $('fpsZone').addEventListener('pointerdown', (e) => {
    const now = performance.now();
    taps = taps.filter((x) => now - x < 700).concat(now);
    if (taps.length >= 3) { fpsEl.style.display = fpsEl.style.display === 'block' ? 'none' : 'block'; taps = []; }
    e.stopPropagation();
  });

  // Title screen → play.
  let state = 'title', blend = 0, orbit = 0.6;
  const titlePos = new THREE.Vector3(), titleLook = new THREE.Vector3();
  function enter() {
    if (state !== 'title') return;
    state = 'play';
    // The first time: how to gather and build.
    if (!settings.campTip && !TEST) {
      settings.campTip = true;
      setTimeout(() => say('Astuce :', '🎒', 'ramasse ce qui traîne au sol, puis ouvre ton sac pour fabriquer et construire'), 9000);
    }
    startEl.classList.add('gone');
    hud.classList.remove('hidden');
    try { const el = document.documentElement; if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); } catch (_) { /* not allowed */ }
    window.dispatchEvent(new Event('ile:enter'));
  }
  startEl.addEventListener('pointerdown', (e) => { e.preventDefault(); enter(); });
  window.addEventListener('keydown', (e) => { if (e.code === 'Enter' || e.code === 'Space') enter(); });

  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); monitor.reset(); } });

  const free = { on: false, track: null, pos: new THREE.Vector3(), look: new THREE.Vector3() };
  let haze = 0;
  let last = performance.now(), t = 0, hintTimer = 0, fpsAcc = 0, fpsN = 0, miniT = 1, revealT = 1, discT = 0, saveT = 0, crackleT = 0, hudT = 0;
  const tipV = new THREE.Vector3();
  const STOPPABLE = new Set(['stretch', 'sit', 'seat', 'sleep', 'chop', 'build', 'craft']);

  function frame(now) {
    const raw = Math.max(0, (now - last) / 1000);
    const dt = Math.min(0.1, raw);
    last = now;
    t += dt;
    env.t = t;
    if (state === 'play') monitor.sample(raw);
    fpsAcc += raw; fpsN++;
    if (fpsAcc > 0.5) { fpsEl.textContent = `${Math.round(fpsN / fpsAcc)} i/s · ${monitor.level}`; fpsAcc = 0; fpsN = 0; }
    day.update(dt);
    const s = skyState(day.tod);
    applySkyToUniforms(s);
    post.setNight(s.night);
    U.uTime.value = t;
    U.uWindK.value = windStrength(t);

    const live = state === 'play' && !mapOpen && !journal.isOpen && !bag.isOpen && !play.locked;
    let mv = live ? input.move : { x: 0, y: 0 };
    // A gesture holds the explorer in place; moving ends a loop (sitting, sleeping), a stretch or the work.
    if (model.busy && Math.hypot(mv.x, mv.y) > 0.2 && STOPPABLE.has(model.action)) { model.cancel(); play.interrupt(); }
    if (model.busy) mv = { x: 0, y: 0 };
    const drive = TEST && window.__ile && window.__ile.drive; // test helper: a steady joystick
    if (drive && !model.busy) mv = drive;
    const inp = { mx: mv.x, mz: mv.y, run: ((live && input.run) || !!(drive && drive.run)) && surv.canRun(), jump: live && !model.busy && input.consumeJump(), speedMul: surv.speedMul() };
    const look = input.consumeLook();
    if (live) follow.look(look.dx, look.dy);
    // Seated on a bench the explorer stays put (the bench is solid and would push them off).
    if (model.action === 'seat' && model.busy) { player.vel[0] = player.vel[2] = 0; } else stepPlayer(player, inp, follow.yaw, dt, env);
    animCtx.t = t;
    lookT -= dt;
    if (lookT <= 0) { lookT = 0.4; pickLook(); }
    model.animate(player, dt, animCtx);
    for (const e of model.events) {
      traces.event(e, model, player);
      if (e.type === 'step') audio.sfx('step', { surface: footSurface(player.pos[0], player.pos[2]), power: 0.55 + 0.5 * e.run });
      else if (e.type === 'land') audio.sfx('land', { surface: footSurface(e.x, e.z), power: 0.5 + 0.8 * e.impact });
      else if (e.type === 'stroke') audio.sfx('stroke', { power: e.style === 'crawl' ? 0.32 : 0.22 });
      else if (e.type === 'impact') {
        const sn = e.action in IMPACT_SFX ? IMPACT_SFX[e.action] : 'rustle';
        if (sn) audio.sfx(sn);
        if (state === 'play') play.onImpact(e.action);
      }
    }
    model.events.length = 0;
    if (sound.mode !== 'air' && player.mode === 'air' && player.vel[1] > 2) audio.sfx('jump');
    if (sound.mode === 'air' && player.mode === 'swim') audio.sfx('splash', { power: 1.1 });
    sound.mode = player.mode;
    audio.update(dt, listen(dt));
    traces.update(dt, player, model);
    if (state === 'play') play.update(dt, { running: inp.run && player.speed > 5, swimming: player.mode === 'swim' });
    res.update(dt, player.pos[0], player.pos[2], day.now());
    structs.update(dt, player.pos);
    // Fires and the torch: flames, their warm light, the crackle heard close by.
    const flames = structs.flames();
    let torch = null;
    if (play.torchLit) { model.torchTip(tipV); torch = { x: tipV.x, y: tipV.y, z: tipV.z, s: 0.32 }; }
    fire.update(flames, torch, player.pos, t);
    crackleT -= dt;
    if (crackleT <= 0) {
      crackleT = 0.7;
      let nd = 1e9;
      for (const f of flames) nd = Math.min(nd, Math.hypot(f.x - player.pos[0], f.z - player.pos[2]) / (f.s > 1 ? 1 : 0.5));
      if (torch) nd = Math.min(nd, 4);
      if (nd < 16) audio.sfx('fire', { power: 1 - nd / 16 });
    }

    U.uPlayer.value.set(player.pos[0], player.pos[1], player.pos[2]);
    landmarks.update(t, day.tod);
    // The volcano wakes now and then: lava fountains, a rumble heard across the island, a tremble.
    erupt = volcanoFx.update(t, player.pos);
    if (erupt.started) audio.sfx('eruption', { power: Math.min(1, Math.max(0.12, 1.15 - erupt.dist / 650)) });
    fauna.update(dt, t, player.pos, day.tod);
    if (free.track) {
      // Test helper: keep the camera on the nearest animal of one species (or on the explorer).
      let best = free.track.id === 'player' ? { x: player.pos[0], y: player.pos[1], z: player.pos[2] } : null, bd = best ? -1 : Infinity;
      for (const a of fauna.targets()) {
        if (a.id !== free.track.id) continue;
        const d = (a.x - camera.position.x) ** 2 + (a.z - camera.position.z) ** 2;
        if (d < bd) { bd = d; best = a; }
      }
      if (best) {
        const o = free.track.off;
        free.pos.set(best.x + o[0], best.y + o[1], best.z + o[2]);
        free.look.set(best.x, best.y + (o[3] || 0.5), best.z);
      }
    }
    if (free.on) {
      camera.position.copy(free.pos); camera.lookAt(free.look);
    } else {
      follow.update(player, inp, dt, env);
      // Title: slow orbit around the island from the sea, then glide down to the explorer.
      orbit += dt * 0.025;
      titlePos.set(Math.cos(orbit) * 980, 190, Math.sin(orbit) * 980);
      titleLook.set(0, 40, 0);
      if (state === 'play') blend = Math.min(1, blend + dt / 2.2);
      if (blend < 1) {
        const k = blend * blend * (3 - 2 * blend);
        const followPos = camera.position.clone();
        camera.position.lerpVectors(titlePos, followPos, k);
        const tgt = new THREE.Vector3(player.pos[0], player.pos[1] + 1.4, player.pos[2]);
        camera.lookAt(titleLook.clone().lerp(tgt, k));
      }
      if (erupt.shake > 0.002 && state === 'play') {
        const a = erupt.shake;
        camera.position.x += a * (Math.sin(t * 37) + 0.5 * Math.sin(t * 61 + 1));
        camera.position.y += a * 0.7 * (Math.sin(t * 43 + 2) + 0.4 * Math.sin(t * 71));
        camera.position.z += a * (Math.sin(t * 53 + 3) + 0.5 * Math.sin(t * 29));
      }
    }

    if (Math.hypot(mv.x, mv.y) > 0.1) { hintTimer += dt; if (hintTimer > 2) hint.style.opacity = '0'; }
    if (state === 'play') {
      revealT += dt;
      if (revealT > 0.5) {
        revealT = 0;
        // From up on the watchtower the view carries far across the island.
        const high = player.pos[1] - ground(player.pos[0], player.pos[2]) > 4;
        if (minimap.reveal(player.pos[0], player.pos[2], high ? 260 : undefined) && mapOpen) minimap.drawFull(mapCanvas, player);
      }
      hudT -= dt;
      if (hudT <= 0) {
        hudT = 0.12;
        needs.update(surv);
        refreshBar();
        const W = play.work;
        if (W) {
          const p = W.kind === 'build' ? W.target.progress / BUILDINGS[W.target.type].work : 1 - (play.hp(W.target) ?? CHOP[W.target.type].hp) / CHOP[W.target.type].hp;
          actBtn.set({ icon: '✋', label: W.kind === 'build' ? 'Arrêter de construire' : 'Arrêter de couper' }, p);
        } else actBtn.set(play.placing || model.busy ? null : play.action);
        if (play.placing) buildBar.set(play.placing.check);
      }
      miniT += dt;
      if (miniT > 1 / 30) { miniT = 0; minimap.draw(mini, player, follow.yaw, 200); }
      discT += dt;
      if (discT > 0.3) { discT = 0; lookAround(); }
      saveT += dt;
      if (saveT > 10) { saveT = 0; save(); }
    }
    // The reticle on the animal the action button would shoot at (or the one being aimed at).
    const offered = play.action && play.action.kind === 'shoot';
    if (state === 'play' && !mapOpen && !bag.isOpen && (offered || hunt.locked) && hunt.marker(aimV)) {
      const A = hunt.locked || hunt.aim || play.action.target;
      const d = Math.hypot(aimV.x - player.pos[0], aimV.z - player.pos[2]);
      aimV.project(camera);
      if (aimV.z < 1 && Math.abs(aimV.x) < 1.1 && Math.abs(aimV.y) < 1.1) aimUi.set((aimV.x + 1) / 2 * view.w, (1 - aimV.y) / 2 * view.h, A.chance, `${Math.round(d)} m`, !!hunt.locked);
      else aimUi.hide();
    } else aimUi.hide();
    hud.classList.toggle('idle', state === 'play' && now - input.lastTouch > 6000 && !TEST);

    sky.update(s, camera.position, t);
    ocean.update(camera.position);
    vegetation.update(dt, camera);
    // Jungle mist: it gathers while the explorer walks under the trees and lifts in the open.
    const hz = sound.biome === 'jungle' ? 1 : sound.biome === 'foret' ? 0.55 : 0;
    haze += (hz - haze) * Math.min(1, dt * 0.4);
    U.uHaze.value.set(U.uFogColor.value.r * 0.72 + 0.03, U.uFogColor.value.g * 0.9 + 0.05, U.uFogColor.value.b * 0.62, haze * 0.3);
    grass.update(camera.position, follow.yaw);
    feet.update(player.pos[0], player.pos[2]);
    sunShadow.update(player.pos, U.uLightDir.value.toArray(), U.uSunColor.value.toArray(), U.uNight.value);
    sunShadow.render(scene);
    post.render();
    gpu.poll();
    requestAnimationFrame(frame);
  }

  await setLoad('Prêt', 1);
  startEl.classList.add('ready');
  requestAnimationFrame(frame);
  if (TEST && !params.has('title')) { enter(); blend = 1; }

  window.__ile = {
    ready: true,
    hf, day, player, follow, monitor, minimap, colliders, view, setMap, fauna, landmarks, disc, journal, toasts, save, model, traces, input, audio, vegetation, items, renderer, canopy, volcanoFx,
    inv, surv, play, structs, res, bag, fire, openBag, hunt, groundAt: ground, sunShadow, post,
    applyQuality, gpuProblem, gpuNote, SAFE,
    setView(v) {
      free.track = v.track ? { id: v.track, off: v.off || [6, 2.5, 6] } : null;
      if (v.track) free.on = true;
      if (v.player) {
        free.on = false;
        model.cancel();
        Object.assign(player, createPlayerState(v.player[0], v.player[1], env));
      }
      if (v.pos) { free.on = true; free.pos.set(...v.pos); free.look.set(...(v.look || [0, 0, 0])); }
      if (v.yaw !== undefined) { follow.yaw = v.yaw; player.yaw = v.yaw + Math.PI; }
      if (v.pitch !== undefined) follow.pitch = v.pitch;
      if (v.tod !== undefined) day.tod = v.tod;
      if (v.erupt !== undefined) volcanoFx.force(v.erupt);
      if (v.give) for (const [id, n] of Object.entries(v.give)) inv.add(id, n);
      if (v.needs) for (const [k, x] of Object.entries(v.needs)) { if (k === 'enabled') surv.enabled = x; else surv.set(k, x); }
      // Buildings put up at once, around a point: [{type, at: [dx, dz], rot, progress?}].
      if (v.build) {
        for (const b of v.build) {
          const x = player.pos[0] + b.at[0], z = player.pos[2] + b.at[1];
          const s = structs.add(b.type, x, z, b.rot || 0, b.base ?? ground(x, z), day.now());
          s.progress = Math.max(0, (b.progress ?? BUILDINGS[b.type].work) - 1);
          structs.hammer(s);
          clearUnder(s);
          markBuilding(s);
        }
        res.refresh();
      }
    },
  };
}

init().catch((e) => {
  loadText.textContent = 'Oups, l’île n’a pas pu se charger sur cet appareil.';
  console.error(e);
});
