// Draws the home-screen icon (an island with a palm on a turquoise sea) and renders it to
// public/icon-{180,192,512}.png with Chromium. Run once after changing the drawing:
//   node scripts/icons.mjs
// Full bleed and opaque: iOS rounds the corners itself.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const frond = (a, l, bend) => {
  // A palm leaf from the crown (256, 196): a curved blade with a thin midrib.
  const r = (d) => (d * Math.PI) / 180;
  const ex = 256 + Math.cos(r(a)) * l, ey = 196 + Math.sin(r(a)) * l + bend;
  const mx = 256 + Math.cos(r(a)) * l * 0.55, my = 196 + Math.sin(r(a)) * l * 0.55 - 26 + bend * 0.2;
  const nx = -Math.sin(r(a)) * 20, ny = Math.cos(r(a)) * 20;
  return `<path d="M256 196 Q${mx + nx} ${my + ny} ${ex} ${ey} Q${mx - nx} ${my - ny} 256 196Z" fill="url(#leaf)"/>
  <path d="M256 196 Q${mx} ${my} ${ex} ${ey}" stroke="#2f7a3a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
};

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#5cc8f0"/><stop offset="1" stop-color="#bfeefa"/>
  </linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2fd0c8"/><stop offset="1" stop-color="#0b4f8a"/>
  </linearGradient>
  <radialGradient id="shallow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0.55" stop-color="#7ff0de"/><stop offset="1" stop-color="#7ff0de" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffe7a8"/><stop offset="1" stop-color="#e9c477"/>
  </linearGradient>
  <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#7fd34e"/><stop offset="1" stop-color="#3d9a3c"/>
  </linearGradient>
  <linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#a8743f"/><stop offset="1" stop-color="#7a4f28"/>
  </linearGradient>
</defs>
<rect width="512" height="512" fill="url(#sky)"/>
<circle cx="396" cy="118" r="46" fill="#fff4c2"/>
<circle cx="396" cy="118" r="34" fill="#ffd95a"/>
<path d="M60 150 q24 -18 48 0 q20 -14 40 2 q-44 10 -88 -2z" fill="#ffffff" opacity=".9"/>
<rect y="300" width="512" height="212" fill="url(#sea)"/>
<ellipse cx="256" cy="372" rx="230" ry="58" fill="url(#shallow)"/>
<path d="M70 372 Q256 268 442 372 Q256 404 70 372Z" fill="url(#sand)"/>
<path d="M70 372 Q256 404 442 372" stroke="#ffffff" stroke-width="7" fill="none" opacity=".75" stroke-linecap="round"/>
<path d="M236 352 C 230 300, 238 248, 256 196 L 270 200 C 254 250, 248 302, 256 352 Z" fill="url(#trunk)"/>
${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${240 - i * 0.5} ${336 - i * 21} q12 -4 22 0" stroke="#5e3b1c" stroke-width="3" fill="none" opacity=".55"/>`).join('')}
${frond(200, 120, 40)}${frond(165, 110, 26)}${frond(232, 96, 30)}
${frond(-20, 118, 40)}${frond(15, 112, 30)}${frond(-52, 92, 26)}${frond(-90, 70, 4)}
<circle cx="250" cy="206" r="10" fill="#6b4a2e"/><circle cx="265" cy="208" r="10" fill="#5a3d24"/><circle cx="258" cy="216" r="9" fill="#6b4a2e"/>
<path d="M120 440 q30 -10 60 0 M300 460 q36 -12 72 0 M60 486 q24 -8 48 0" stroke="#bff6ff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
</svg>`;

mkdirSync('public', { recursive: true });
const browser = await chromium.launch();
for (const s of [180, 192, 512]) {
  const page = await browser.newPage({ viewport: { width: s, height: s }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0">${svg.replace('width="512" height="512"', `width="${s}" height="${s}"`)}</body></html>`);
  await page.screenshot({ path: `public/icon-${s}.png`, clip: { x: 0, y: 0, width: s, height: s } });
  await page.close();
}
await browser.close();
console.log('icons: public/icon-180.png, icon-192.png, icon-512.png');
