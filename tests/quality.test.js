import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createQualityMonitor } from '../src/game/quality.js';
import { QUALITY } from '../src/config.js';

const run = (mon, fps, seconds) => { for (let t = 0; t < seconds; t += 1 / fps) mon.sample(1 / fps); };

describe('quality monitor', () => {
  it('steps down one level after sustained low fps, then again', () => {
    const changes = [];
    const mon = createQualityMonitor('haut', (l) => changes.push(l));
    run(mon, 25, 5);
    expect(changes).toEqual(['moyen']);
    run(mon, 25, 5);
    expect(changes).toEqual(['moyen', 'bas']);
    run(mon, 25, 10);
    expect(changes).toEqual(['moyen', 'bas']);
    expect(mon.level).toBe('bas');
  });

  it('never changes at 60 fps', () => {
    const changes = [];
    const mon = createQualityMonitor('moyen', (l) => changes.push(l));
    run(mon, 60, 30);
    expect(changes).toEqual([]);
  });

  it('ignores long pauses (tab hidden, phone locked)', () => {
    const changes = [];
    const mon = createQualityMonitor('moyen', (l) => changes.push(l));
    for (let i = 0; i < 20; i++) mon.sample(2.0);
    run(mon, 60, 2);
    expect(changes).toEqual([]);
  });

  it('holds the top level as long as it stays above about 32 fps (beauty first, user 6 Dec)', () => {
    const changes = [];
    const mon = createQualityMonitor('haut', (l) => changes.push(l));
    run(mon, 35, 20);
    expect(changes).toEqual([]);
    run(mon, 28, 6);
    expect(changes).toEqual(['moyen']);
  });
});

describe('top quality', () => {
  it('is where the game starts', () => {
    const main = readFileSync('src/main.js', 'utf8');
    expect(main).toContain("createQualityMonitor('haut', applyQuality)");
    expect(main).toMatch(/applyQuality\(monitor\.level\)/);
  });
  it('is sharper and sees the plants further than before', () => {
    expect(QUALITY.haut.pixelRatio).toBeGreaterThanOrEqual(2.5);
    expect(QUALITY.haut.grassRadius).toBeGreaterThanOrEqual(64);
    expect(QUALITY.haut.lodMul).toBeGreaterThanOrEqual(1.8);
  });
  it('draws every pixel of the screen at the top level, and stays sharp when it steps down (user 6 Dec: « 1080p minimum »)', () => {
    // An iPhone 13 has 3 screen pixels per CSS pixel: 3 is its full resolution (about as many pixels as
    // 1080p in the browser window, more in full screen). A step down lowers the grass and the
    // distances first, the sharpness only a little.
    expect(QUALITY.haut.pixelRatio).toBe(3);
    expect(QUALITY.moyen.pixelRatio).toBeGreaterThanOrEqual(2.5);
    expect(QUALITY.bas.pixelRatio).toBeGreaterThanOrEqual(2);
  });
  it('keeps the same island whatever the level (saves name plants by their place in the list)', () => {
    expect(readFileSync('src/main.js', 'utf8')).toContain('scatter(SEED, QUALITY.moyen.densityMul');
  });
});
