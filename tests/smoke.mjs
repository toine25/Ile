// Smoke test: serve dist/, open it in Chromium as an iPhone 13, check for errors,
// optionally drive views and take screenshots.
// Usage: node tests/smoke.mjs [views.json]   (views: [{name, pos, look, tod, wait, eval}])
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const types = { '.html': 'text/html', '.js': 'text/javascript' };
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

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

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
  for (const v of views) {
    if (v.touch) {
      // Two fingers at once: left joystick pushes forward, right finger drags to look.
      const before = await page.evaluate(() => ({ p: [...window.__ile.player.pos], yaw: window.__ile.follow.yaw }));
      const cdp = await ctx.newCDPSession(page);
      const vw = page.viewportSize();
      const L = { x: vw.width * 0.25, y: vw.height * 0.7 }, R = { x: vw.width * 0.75, y: vw.height * 0.5 };
      const send = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
      await send('touchStart', [{ x: L.x, y: L.y, id: 1 }]);
      await send('touchStart', [{ x: L.x, y: L.y, id: 1 }, { x: R.x, y: R.y, id: 2 }]);
      for (let i = 1; i <= 20; i++) {
        await send('touchMove', [{ x: L.x, y: L.y - 3 * Math.min(i, 20), id: 1 }, { x: R.x + i * 4, y: R.y, id: 2 }]);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(800);
      await send('touchEnd', []);
      const after = await page.evaluate(() => ({ p: [...window.__ile.player.pos], yaw: window.__ile.follow.yaw, sy: window.scrollY, zoom: window.visualViewport ? window.visualViewport.scale : 1 }));
      const moved = Math.hypot(after.p[0] - before.p[0], after.p[2] - before.p[2]);
      console.log('touch: moved', moved.toFixed(2), 'yaw delta', (after.yaw - before.yaw).toFixed(3), 'scrollY', after.sy, 'zoom', after.zoom);
      if (moved < 1 || Math.abs(after.yaw - before.yaw) < 0.05 || after.sy !== 0 || after.zoom !== 1) { ok = false; console.log('TOUCH CHECK FAILED'); }
      continue;
    }
    if (v.eval) await page.evaluate(v.eval);
    await page.evaluate((v) => window.__ile.setView(v), v);
    await page.waitForTimeout(v.wait || 1200);
    await page.screenshot({ path: `scratch/shot-${v.name}.png` });
    console.log('shot', v.name);
  }
  if (errors.length) { ok = false; console.log('ERRORS:\n' + errors.join('\n')); }
} catch (e) {
  ok = false;
  console.log('FAILED', e.message, errors.join('\n'));
}
await browser.close();
server.close();
console.log(ok ? 'SMOKE OK' : 'SMOKE FAIL');
process.exit(ok ? 0 : 1);
