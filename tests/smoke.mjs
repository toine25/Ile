// Smoke test: serve dist/, open it in Chromium as an iPhone 13, check for errors,
// optionally drive views and take screenshots.
// Usage: DEVICE='iPhone 13 landscape' node tests/smoke.mjs [views.json]
//   views: [{name, pos, look, tod, wait, eval} | {touch:true} | {mapTap:true} | {reload:true} | {check, hold?, ms?}]
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const types = { '.html': 'text/html', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const server = createServer((req, res) => {
  const u = req.url.split('?')[0];
  const p = join('dist', u === '/' ? 'index.html' : u);
  if (!existsSync(p)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': types[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/`;

const views = process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : [];
mkdirSync('scratch', { recursive: true });

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const DEVICE = process.env.DEVICE || 'iPhone 13';
const ctx = await browser.newContext({ ...devices[DEVICE], deviceScaleFactor: 1 });
const page = await ctx.newPage();
// NOSTORAGE=1: the browser refuses localStorage (private mode, sandboxed frame) — the island must still start.
if (process.env.NOSTORAGE) await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } }));
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
const failed = []; // requests that failed, named when something goes wrong
page.on('requestfailed', (r) => failed.push(r.url().slice(0, 120)));

let ok = true;
try {
  await page.goto(url + '?test' + (process.env.QUERY || ''));
  await page.waitForFunction(() => window.__ile && window.__ile.ready, null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  const px = await page.evaluate(() => {
    const c = document.getElementById('c');
    const g = c.getContext('webgl2', { preserveDrawingBuffer: true }) || c.getContext('webgl2');
    const p = new Uint8Array(4);
    g.readPixels(Math.floor(c.width / 2), Math.floor(c.height / 2), 1, 1, g.RGBA, g.UNSIGNED_BYTE, p);
    return Array.from(p);
  });
  console.log('centre pixel', px.join(','));
  const vw = page.viewportSize();
  const lay = await page.evaluate(() => ({ rotated: window.__ile.view.rotated, w: window.__ile.view.w, h: window.__ile.view.h }));
  console.log(DEVICE, 'viewport', vw.width + 'x' + vw.height, 'game', lay.w + 'x' + lay.h, 'rotated', lay.rotated);
  if (lay.rotated !== vw.height > vw.width || lay.w < lay.h) { ok = false; console.log('LAYOUT CHECK FAILED'); }
  // Game coordinates (always landscape) → physical screen coordinates.
  const phys = (gx, gy) => (lay.rotated ? { x: vw.width - gy, y: gx } : { x: gx, y: gy });
  let cdp = null;
  const touch = async (type, pts) => {
    cdp = cdp || await ctx.newCDPSession(page);
    await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  };
  for (const v of views) {
    if (v.touch) {
      // Two fingers at once: left joystick pushes forward, right finger drags to look.
      const before = await page.evaluate(() => ({ p: [...window.__ile.player.pos], yaw: window.__ile.follow.yaw }));
      const L = { x: lay.w * 0.25, y: lay.h * 0.7 }, R = { x: lay.w * 0.7, y: lay.h * 0.5 };
      const pt = (g, id) => ({ ...phys(g.x, g.y), id });
      await touch('touchStart', [pt(L, 1)]);
      await touch('touchStart', [pt(L, 1), pt(R, 2)]);
      for (let i = 1; i <= 20; i++) {
        await touch('touchMove', [pt({ x: L.x, y: L.y - 3 * i }, 1), pt({ x: R.x + i * 4, y: R.y }, 2)]);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(800);
      await touch('touchEnd', []);
      const after = await page.evaluate(() => ({ p: [...window.__ile.player.pos], yaw: window.__ile.follow.yaw, sy: window.scrollY, zoom: window.visualViewport ? window.visualViewport.scale : 1 }));
      const moved = Math.hypot(after.p[0] - before.p[0], after.p[2] - before.p[2]);
      console.log('touch: moved', moved.toFixed(2), 'yaw delta', (after.yaw - before.yaw).toFixed(3), 'scrollY', after.sy, 'zoom', after.zoom);
      if (moved < 1 || Math.abs(after.yaw - before.yaw) < 0.05 || after.sy !== 0 || after.zoom !== 1) { ok = false; console.log('TOUCH CHECK FAILED'); }
      continue;
    }
    if (v.mapTap) {
      // Tap the minimap → full map opens; tap again → it closes.
      const r = await page.evaluate(() => { const b = document.getElementById('mini').getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
      await touch('touchStart', [{ ...r, id: 7 }]); await touch('touchEnd', []);
      await page.waitForTimeout(500);
      const open = await page.evaluate(() => document.getElementById('mapFull').classList.contains('on'));
      await page.screenshot({ path: `scratch/shot-${v.name || 'map'}.png` });
      await touch('touchStart', [{ x: vw.width / 2, y: vw.height / 2, id: 8 }]); await touch('touchEnd', []);
      await page.waitForTimeout(400);
      const closed = !(await page.evaluate(() => document.getElementById('mapFull').classList.contains('on')));
      console.log('map: opened', open, 'closed', closed);
      if (!open || !closed) { ok = false; console.log('MAP CHECK FAILED'); }
      continue;
    }
    if (v.reload) {
      // Leave and come back: the save must bring the carnet and the explorer's place back.
      await page.reload();
      await page.waitForFunction(() => window.__ile && window.__ile.ready, null, { timeout: 60000 });
      await page.waitForTimeout(1200);
      continue;
    }
    if (v.dump) {
      // {dump: "async js expression → {wav (base64), peak, rms}", file}: write the audio, check it.
      const r = await page.evaluate(v.dump);
      writeFileSync(v.file, Buffer.from(r.wav, 'base64'));
      console.log('audio', v.file, 'peak', r.peak.toFixed(3), 'rms', r.rms.toFixed(4));
      if (!(r.peak < 1 && r.peak > 0.05 && r.rms > 0.005)) { ok = false; console.log('AUDIO CHECK FAILED'); }
      continue;
    }
    if (v.eval) await page.evaluate(v.eval);
    if (v.check) {
      // {check: "js expression", setView?, hold?: "KeyW", ms?}: optional key hold, then the expression must be truthy.
      if (v.player || v.yaw !== undefined) await page.evaluate((v) => window.__ile.setView(v), v);
      if (v.hold) { await page.keyboard.down(v.hold); await page.waitForTimeout(v.ms || 2000); await page.keyboard.up(v.hold); }
      const res = await page.evaluate(v.check);
      console.log('check', v.name, JSON.stringify(res));
      if (!res || (typeof res === 'object' && res.ok === false)) { ok = false; console.log('CHECK FAILED', v.name); }
      continue;
    }
    await page.evaluate((v) => window.__ile.setView(v), v);
    await page.waitForTimeout(v.wait || 1200);
    await page.screenshot({ path: `scratch/shot-${v.name}.png` });
    console.log('shot', v.name);
  }
  // OFFLINE=1: once the offline service holds the game, it must start again without any network.
  if (process.env.OFFLINE) {
    const sw = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return 'unsupported';
      await navigator.serviceWorker.ready;
      return navigator.serviceWorker.controller ? 'controlled' : 'ready';
    });
    if (sw === 'ready') { await page.reload(); await page.waitForFunction(() => window.__ile && window.__ile.ready, null, { timeout: 60000 }); }
    await ctx.setOffline(true);
    errors.length = 0;
    await page.reload();
    await page.waitForFunction(() => window.__ile && window.__ile.ready, null, { timeout: 60000 });
    await page.waitForTimeout(1000);
    // Only the web font may be missing offline.
    for (let i = errors.length - 1; i >= 0; i--) if (/ERR_INTERNET_DISCONNECTED|fonts\.g/.test(errors[i])) errors.splice(i, 1);
    const st = await page.evaluate(async () => { await document.fonts.ready; return { controlled: !!navigator.serviceWorker.controller, ready: !!window.__ile.ready, font: [...document.fonts].filter((f) => /Fredoka/.test(f.family) && f.status === 'loaded').length }; });
    console.log('offline: service', sw, '→ restarted offline', JSON.stringify(st));
    if (!st.controlled || !st.ready) { ok = false; console.log('OFFLINE CHECK FAILED'); }
  }
  // LEVELS=1: the quality steps up to haut then down to bas while playing (shadows and finish switch
  // on and off): the picture must not go black and nothing may fail.
  if (process.env.LEVELS) {
    const centre = () => page.evaluate(() => {
      const c = document.getElementById('c');
      const g = c.getContext('webgl2', { preserveDrawingBuffer: true }) || c.getContext('webgl2');
      const p = new Uint8Array(4);
      g.readPixels(Math.floor(c.width / 2), Math.floor(c.height / 2), 1, 1, g.RGBA, g.UNSIGNED_BYTE, p);
      return Array.from(p);
    });
    for (const level of ['haut', 'bas']) {
      await page.evaluate((l) => window.__ile.applyQuality(l), level);
      await page.waitForTimeout(1000);
      const p = await centre();
      console.log('level', level, 'centre pixel', p.join(','));
      if (p[0] + p[1] + p[2] < 6) { ok = false; console.log('LEVELS CHECK FAILED (black frame)'); }
    }
  }
  if (errors.length) { ok = false; console.log('ERRORS:\n' + errors.join('\n') + (failed.length ? '\nFAILED REQUESTS:\n' + failed.join('\n') : '')); }
} catch (e) {
  ok = false;
  console.log('FAILED', e.message, errors.join('\n'));
}
await browser.close();
server.close();
console.log(ok ? 'SMOKE OK' : 'SMOKE FAIL');
process.exit(ok ? 0 : 1);
