// Simulated deploy: the app installs v1, then dist changes (new game.js, new sw.js VERSION).
// After relaunches the new code must run and the toast « Mise à jour installée » show.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
// Usage: npm run build && node tests/update.mjs (works on a copy of dist in scratch/).
import { cpSync, rmSync, mkdirSync } from 'node:fs';
const D = 'scratch/dist-up';
rmSync(D, { recursive: true, force: true }); mkdirSync('scratch', { recursive: true }); cpSync('dist', D, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const server = createServer((req, res) => {
  const u = req.url.split('?')[0]; const p = join(D, u === '/' ? 'index.html' : u);
  if (!existsSync(p)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': types[extname(p)] || 'application/octet-stream' }); res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 });
const page = await ctx.newPage();
const ready = () => page.waitForFunction(() => window.__ile && window.__ile.ready, null, { timeout: 90000 });
const toasts = new Set();
const watch = async (ms) => { for (let t = 0; t < ms; t += 300) { const x = await page.evaluate(() => [...document.querySelectorAll('.toast')].map((e) => e.textContent).join('|')); if (x) toasts.add(x); await page.waitForTimeout(300); } };
await page.goto(url); await ready();
await page.evaluate(async () => { await navigator.serviceWorker.ready; });
console.log('v1 controlled', await page.evaluate(() => !!navigator.serviceWorker.controller), 'version', await page.evaluate(() => localStorage.getItem('ile.version')));
// The deploy.
let g = readFileSync(`${D}/game.js`, 'utf8');
const old = g.match(/"[0-9a-f]{10}"/)[0];
g = g.replace(old, '"newbuild01"') + '\nwindow.__v2=1;';
writeFileSync(`${D}/game.js`, g);
writeFileSync(`${D}/sw.js`, readFileSync(`${D}/sw.js`, 'utf8').replace(/const VERSION = '[0-9a-f]+'/, "const VERSION = 'v2v2v2v2v2'"));
for (let i = 1; i <= 3; i++) {
  await page.reload(); await ready(); await watch(2500);
  const s = await page.evaluate(async () => ({ v2: !!window.__v2, ver: localStorage.getItem('ile.version'), caches: await caches.keys() }));
  console.log('launch', i, JSON.stringify(s));
  if (s.v2) break;
}
const said = [...toasts].some((t) => /Mise à jour installée/.test(t));
const last = await page.evaluate(() => !!window.__v2);
console.log('toast', said);
await browser.close(); server.close();
console.log(last && said ? 'UPDATE OK' : 'UPDATE FAIL');
process.exit(last && said ? 0 : 1);
