// The game as a home-screen app: manifest, icons, page head.
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';

const pub = (f) => new URL(`../public/${f}`, import.meta.url);

describe('home-screen app', () => {
  it('manifest says Île, full screen, from ./', () => {
    const m = JSON.parse(readFileSync(pub('manifest.webmanifest'), 'utf8'));
    expect(m.name).toBe('Île');
    expect(m.display).toBe('fullscreen');
    expect(m.start_url).toBe('./');
    expect(m.scope).toBe('./');
    expect(m.background_color).toBe('#0b4f8a');
    const sizes = m.icons.map((i) => i.sizes);
    expect(sizes).toContain('192x192');
    expect(sizes).toContain('512x512');
    for (const i of m.icons) {
      expect(i.type).toBe('image/png');
      expect(existsSync(pub(i.src))).toBe(true);
    }
  });

  it('icons are PNGs of the stated size', () => {
    for (const s of [180, 192, 512]) {
      const b = readFileSync(pub(`icon-${s}.png`));
      expect([...b.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
      expect(b.readUInt32BE(16)).toBe(s);
      expect(b.readUInt32BE(20)).toBe(s);
    }
  });

  it('page head links the app', () => {
    const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    expect(h).toContain('rel="manifest" href="manifest.webmanifest"');
    expect(h).toContain('rel="apple-touch-icon" href="icon-180.png"');
    expect(h).toContain('black-translucent');
    expect(h).toContain('apple-mobile-web-app-title" content="Île"');
  });
});

describe('offline app', async () => {
  const { shouldRegister, updateNote } = await import('../src/app/pwa.js');
  const { PRECACHE, FONT_CSS, fontFiles, freshUrl } = await import('../src/app/sw.js');

  it('registers the worker only on its own secure page', () => {
    expect(shouldRegister({ framed: false, secure: true, hasSW: true })).toBe(true);
    expect(shouldRegister({ framed: true, secure: true, hasSW: true })).toBe(false);
    expect(shouldRegister({ framed: false, secure: false, hasSW: true })).toBe(false);
    expect(shouldRegister({ framed: false, secure: true, hasSW: false })).toBe(false);
  });

  it('announces an update only when a known version changed', () => {
    expect(updateNote(null, 'a')).toBe(false);
    expect(updateNote('a', 'a')).toBe(false);
    expect(updateNote('a', 'b')).toBe(true);
  });

  it('precache list holds page, code, manifest, icons', () => {
    expect(PRECACHE).toEqual(['./', 'index.html', 'game.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']);
  });

  it('keeps the web font linked by the page', () => {
    const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    expect(h).toContain(`href="${FONT_CSS}"`);
    const css = "@font-face { src: url(https://fonts.gstatic.com/s/fredoka/v1/a.woff2) format('woff2'); }\n@font-face { src: url(https://fonts.gstatic.com/s/fredoka/v1/b.woff2) format('woff2'); }";
    expect(fontFiles(css)).toEqual(['https://fonts.gstatic.com/s/fredoka/v1/a.woff2', 'https://fonts.gstatic.com/s/fredoka/v1/b.woff2']);
  });

  it('fetches each file of a new version past any cache, under its own name', () => {
    expect(freshUrl('game.js', 'ab12')).toBe('game.js?v=ab12');
    expect(freshUrl('./', 'ab12')).toBe('./?v=ab12');
  });
});
