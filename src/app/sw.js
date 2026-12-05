// The offline service of the home-screen app. build.mjs writes it to dist/sw.js with VERSION set
// to a fingerprint of the page and the code, so every new build is a new worker. Each version keeps
// its own cache, filled whole at install: the page and the code always come from the same build.
// The browser checks sw.js at each launch; a new one installs, takes over and drops the old cache,
// so the next launch runs the new version.
const VERSION = '__VERSION__';
export const PRECACHE = ['./', 'index.html', 'game.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const CACHE = `ile-${VERSION}`;
const FONTS = 'ile-fonts';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
// The rounded font linked by index.html: kept at install too, so the very first offline launch has it.
export const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&display=swap';

/** The font files a Google Fonts stylesheet points at. */
export function fontFiles(css) {
  return [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)\s]+)\)/g)].map((m) => m[1]);
}

async function keepFonts() {
  try {
    const c = await caches.open(FONTS);
    if (await c.match(FONT_CSS)) return;
    const r = await fetch(FONT_CSS);
    if (!r.ok) return;
    const css = await r.clone().text();
    await c.put(FONT_CSS, r);
    await Promise.all(fontFiles(css).map((u) => fetch(u).then((f) => (f.ok ? c.put(u, f) : null)).catch(() => null)));
  } catch { /* offline at install: the font comes later */ }
}

/**
 * The address a file of this version is fetched from: the version in the query gets past the
 * browser's and the hosting's caches (GitHub Pages keeps files up to 10 minutes), so a new worker
 * never stores an old game.js under its new version. It is stored under its plain name.
 */
export function freshUrl(u, version) {
  return `${u}?v=${version}`;
}

async function precache() {
  const c = await caches.open(CACHE);
  await Promise.all(PRECACHE.map(async (u) => {
    const r = await fetch(new Request(freshUrl(u, VERSION), { cache: 'reload' }));
    if (!r.ok) throw new Error(`${u}: ${r.status}`);
    await c.put(u, r);
  }));
}

const sw = typeof self !== 'undefined' && self.registration ? self : null;
if (sw) {
  sw.addEventListener('install', (e) => {
    e.waitUntil(precache().then(keepFonts).then(() => sw.skipWaiting()));
  });
  sw.addEventListener('activate', (e) => {
    e.waitUntil(caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ile-') && k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => sw.clients.claim()));
  });
  sw.addEventListener('fetch', (e) => {
    const req = e.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin === location.origin) {
      // The game itself: from this version's cache, the network only for what it lacks.
      const key = req.mode === 'navigate' ? 'index.html' : req;
      e.respondWith(caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: true }).then((hit) => hit || fetch(req))));
    } else if (FONT_HOSTS.includes(url.hostname)) {
      // The rounded font: served from the cache, refreshed when the network answers.
      e.respondWith(caches.open(FONTS).then(async (c) => {
        const hit = await c.match(req, { ignoreVary: true });
        const net = fetch(req).then((r) => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => null);
        // Offline and never kept: an empty stylesheet, the game falls back to the system font.
        return hit || (await net) || (url.hostname === FONT_HOSTS[0] ? new Response('', { headers: { 'Content-Type': 'text/css' } }) : Response.error());
      }));
    }
  });
}
