import * as THREE from 'three';
import { QUALITY, SEED, VOLCANO, CASCADE, SOURCES, LANDMARK_POS } from './config.js';
import { buildHeightfield, sampleHeight, findSpawn, biomeAt } from './world/terrain.js';
import { createTerrainMesh } from './world/terrainMesh.js';
import { createSky, skyState, applySkyToUniforms } from './world/sky.js';
import { createDayCycle } from './game/daycycle.js';
import { U } from './world/shading.js';
import { createOcean, makeHeightTexture, waveHeightAt } from './world/ocean.js';
import { createPlayerState, stepPlayer } from './player/movement.js';
import { createPlayerModel } from './player/model.js';
import { createTraces } from './player/traces.js';
import { createFollowCamera } from './player/camera.js';
import { createInput } from './input.js';
import { scatter, createVegetation, createGrass, makeGrassMask } from './world/vegetation.js';
import { createQualityMonitor } from './game/quality.js';
import { buildColliders } from './world/colliders.js';
import { createCanopyMap } from './world/canopy.js';
import { createMinimap, FOG_RES } from './ui/minimap.js';
import { createFauna } from './fauna/index.js';
import { createLandmarks, LANDMARKS, lavaRadius } from './world/landmarks.js';
import { createVolcanoFx } from './world/volcano.js';
import { createDiscoveries, nearby, createPlantIndex, wondersAt, entry } from './game/discoveries.js';
import { loadSave, writeSave, packGrid, unpackGrid } from './game/save.js';
import { createToasts, createBookButton, createSoundButton } from './ui/hud.js';
import { createAudio, shoreAround } from './audio/audio.js';
import { createJournal } from './ui/journal.js';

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
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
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
  const items = scatter(SEED, quality.densityMul, (x, z) => sampleHeight(hf, x, z));
  const vegetation = createVegetation(items, hf, quality);
  const canopy = createCanopyMap(items);
  U.uCanopy.value = canopy.tex;
  const colliders = buildColliders(items);
  scene.add(vegetation.group);
  await setLoad('Les herbes ondulent…', 0.85);
  const grass = createGrass(hf, heightTex, makeGrassMask(hf), quality);
  scene.add(grass.group);
  await setLoad('Des lieux secrets s’éveillent…', 0.9);
  const landmarks = createLandmarks(hf);
  scene.add(landmarks.group);
  for (const c of landmarks.colliders) colliders.add(c);
  const volcanoFx = createVolcanoFx(VOLCANO, lavaRadius(), (x, z) => sampleHeight(hf, x, z));
  scene.add(volcanoFx.group);
  let erupt = { power: 0, shake: 0, dist: 1e9 };

  const env = {
    height: (x, z) => { const g = sampleHeight(hf, x, z), f = landmarks.floor(x, z); return f > g ? f : g; },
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
  const player = createPlayerState(spawn.x, spawn.z, env);
  const model = createPlayerModel();
  scene.add(model.group, model.shadow);
  const traces = createTraces(scene, env, (x, z) => { const g = env.height(x, z); return g > 0.05 && biomeAt(x, z, g) === 'plage'; });
  // Sound: starts with the first touch (iOS rule), follows the explorer, can be switched off.
  const audio = createAudio({ on: !(saved && saved.settings && saved.settings.sound === false) });
  for (const ev of ['touchstart', 'touchend', 'pointerdown', 'keydown']) window.addEventListener(ev, () => audio.unlock(), { capture: true, passive: true });
  const IMPACT_SFX = { chop: 'chop', build: 'hammer', craft: 'hammer', pick: 'pick', reach: 'pick', shake: 'rustle', eat: 'eat', drink: 'drink' };
  function footSurface(x, z) {
    const g = sampleHeight(hf, x, z), f = landmarks.floor(x, z);
    let onFloor = null;
    if (f > g + 0.05) onFloor = Math.hypot(x - LANDMARK_POS.epave.x, z - LANDMARK_POS.epave.z) < 45 ? 'wood' : 'stone';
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
    };
  }
  const animCtx = { ground: env.height, water: (x, z) => env.wave(x, z, env.t), t: 0, look: null };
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
    if (on && journal.isOpen) return;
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
    else if (e.code === 'KeyC' && state === 'play') { setMap(false); journal.toggle(); }
    else if (e.code === 'Escape') { setMap(false); journal.hide(); }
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
  function save() {
    return writeSave({ found: disc.list(), explored: packGrid(minimap.explored), pos: [player.pos[0], player.pos[2]], tod: day.tod, settings });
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

  function applyQuality(level) {
    quality = QUALITY[level];
    resize();
    ocean.setResolution(quality.oceanRes);
    grass.setQuality(quality);
    vegetation.setQuality(quality);
  }
  const monitor = createQualityMonitor('moyen', applyQuality);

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
  let last = performance.now(), t = 0, hintTimer = 0, fpsAcc = 0, fpsN = 0, miniT = 1, revealT = 1, discT = 0, saveT = 0;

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
    U.uTime.value = t;

    const live = state === 'play' && !mapOpen && !journal.isOpen;
    let mv = live ? input.move : { x: 0, y: 0 };
    // A gesture holds the explorer in place; moving ends a loop (sitting, sleeping) or a stretch.
    if (model.busy && Math.hypot(mv.x, mv.y) > 0.2 && (model.action === 'stretch' || model.action === 'sit' || model.action === 'sleep')) model.cancel();
    if (model.busy) mv = { x: 0, y: 0 };
    const drive = TEST && window.__ile && window.__ile.drive; // test helper: a steady joystick
    if (drive && !model.busy) mv = drive;
    const inp = { mx: mv.x, mz: mv.y, run: (live && input.run) || !!(drive && drive.run), jump: live && !model.busy && input.consumeJump() };
    const look = input.consumeLook();
    if (live) follow.look(look.dx, look.dy);
    stepPlayer(player, inp, follow.yaw, dt, env);
    animCtx.t = t;
    lookT -= dt;
    if (lookT <= 0) { lookT = 0.4; pickLook(); }
    model.animate(player, dt, animCtx);
    for (const e of model.events) {
      traces.event(e, model, player);
      if (e.type === 'step') audio.sfx('step', { surface: footSurface(player.pos[0], player.pos[2]), power: 0.55 + 0.5 * e.run });
      else if (e.type === 'land') audio.sfx('land', { surface: footSurface(e.x, e.z), power: 0.5 + 0.8 * e.impact });
      else if (e.type === 'stroke') audio.sfx('stroke', { power: e.style === 'crawl' ? 0.32 : 0.22 });
      else if (e.type === 'impact') audio.sfx(IMPACT_SFX[e.action] || 'rustle');
    }
    model.events.length = 0;
    if (sound.mode !== 'air' && player.mode === 'air' && player.vel[1] > 2) audio.sfx('jump');
    if (sound.mode === 'air' && player.mode === 'swim') audio.sfx('splash', { power: 1.1 });
    sound.mode = player.mode;
    audio.update(dt, listen(dt));
    traces.update(dt, player, model);

    U.uPlayer.value.set(player.pos[0], player.pos[1], player.pos[2]);
    landmarks.update(t, day.tod);
    // The volcano wakes now and then: lava fountains, a rumble heard across the island, a tremble.
    erupt = volcanoFx.update(t, player.pos);
    if (erupt.started) audio.sfx('eruption', { power: Math.min(1, Math.max(0.12, 1.15 - erupt.dist / 650)) });
    fauna.update(dt, t, player.pos, day.tod);
    if (free.track) {
      // Test helper: keep the camera on the nearest animal of one species.
      let best = null, bd = Infinity;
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
        if (minimap.reveal(player.pos[0], player.pos[2]) && mapOpen) minimap.drawFull(mapCanvas, player);
      }
      miniT += dt;
      if (miniT > 1 / 30) { miniT = 0; minimap.draw(mini, player, follow.yaw, 200); }
      discT += dt;
      if (discT > 0.3) { discT = 0; lookAround(); }
      saveT += dt;
      if (saveT > 10) { saveT = 0; save(); }
    }
    hud.classList.toggle('idle', state === 'play' && now - input.lastTouch > 6000 && !TEST);

    sky.update(s, camera.position, t);
    ocean.update(camera.position);
    vegetation.update(dt, camera);
    // Jungle mist: it gathers while the explorer walks under the trees and lifts in the open.
    const hz = sound.biome === 'jungle' ? 1 : sound.biome === 'foret' ? 0.55 : 0;
    haze += (hz - haze) * Math.min(1, dt * 0.4);
    U.uHaze.value.set(U.uFogColor.value.r * 0.72 + 0.03, U.uFogColor.value.g * 0.9 + 0.05, U.uFogColor.value.b * 0.62, haze * 0.3);
    grass.update(camera.position, follow.yaw);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  await setLoad('Prêt', 1);
  startEl.classList.add('ready');
  requestAnimationFrame(frame);
  if (TEST && !params.has('title')) { enter(); blend = 1; }

  window.__ile = {
    ready: true,
    hf, day, player, follow, monitor, minimap, colliders, view, setMap, fauna, landmarks, disc, journal, toasts, save, model, traces, input, audio, vegetation, items, renderer, canopy, volcanoFx,
    applyQuality,
    setView(v) {
      free.track = v.track ? { id: v.track, off: v.off || [6, 2.5, 6] } : null;
      if (v.track) free.on = true;
      if (v.player) {
        free.on = false;
        Object.assign(player, createPlayerState(v.player[0], v.player[1], env));
      }
      if (v.pos) { free.on = true; free.pos.set(...v.pos); free.look.set(...(v.look || [0, 0, 0])); }
      if (v.yaw !== undefined) { follow.yaw = v.yaw; player.yaw = v.yaw + Math.PI; }
      if (v.pitch !== undefined) follow.pitch = v.pitch;
      if (v.tod !== undefined) day.tod = v.tod;
      if (v.erupt !== undefined) volcanoFx.force(v.erupt);
    },
  };
}

init().catch((e) => {
  loadText.textContent = 'Oups, l’île n’a pas pu se charger sur cet appareil.';
  console.error(e);
});
