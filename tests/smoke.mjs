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
  await page.goto(url + '?test');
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
