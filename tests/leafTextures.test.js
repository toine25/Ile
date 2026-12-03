import { describe, it, expect } from 'vitest';
import { paintCards, paintCarpet, paintBark, CARD_CELLS } from '../src/world/leafTextures.js';

const cards = paintCards(), carpet = paintCarpet(), bark = paintBark();
const px = (t, x, y, c) => t.data[(y * t.size + x) * 4 + c];

/** Mean |difference| between two columns (or rows) of a channel. */
function colDiff(t, a, b, c, rows = false) {
  let s = 0;
  for (let i = 0; i < t.size; i++) s += Math.abs(rows ? px(t, i, a, c) - px(t, i, b, c) : px(t, a, i, c) - px(t, b, i, c));
  return s / t.size;
}
function tiles(t, c) {
  // Across the wrap seam the texture changes no more than between two ordinary neighbouring columns.
  let inner = 0;
  for (let k = 1; k < t.size; k++) inner += colDiff(t, k - 1, k, c);
  inner /= t.size - 1;
  expect(colDiff(t, t.size - 1, 0, c)).toBeLessThan(inner * 2.5 + 2);
  let innerR = 0;
  for (let k = 1; k < t.size; k++) innerR += colDiff(t, k - 1, k, c, true);
  innerR /= t.size - 1;
  expect(colDiff(t, t.size - 1, 0, c, true)).toBeLessThan(innerR * 2.5 + 2);
}

describe('painted leaf textures', () => {
  it('paints a 2×2 atlas of leaf sprays, each cell partly see-through', () => {
    expect(cards.size).toBe(512);
    expect(cards.data.length).toBe(512 * 512 * 4);
    for (const [name, cell] of Object.entries(CARD_CELLS)) {
      const x0 = (cell % 2) * 256, y0 = Math.floor(cell / 2) * 256;
      let solid = 0;
      for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) if (px(cards, x0 + x, y0 + y, 3) > 127) solid++;
      const cover = solid / 65536;
      expect(cover, name).toBeGreaterThan(0.18);
      expect(cover, name).toBeLessThan(0.75);
      // The twig starts at the bottom middle of the cell (v = 0), where the card meets the crown.
      let base = 0;
      for (let y = 0; y < 14; y++) for (let x = 112; x < 144; x++) if (px(cards, x0 + x, y0 + y, 3) > 127) base++;
      expect(base, `${name} base`).toBeGreaterThan(0);
      // The cell's border stays clear so mipmaps don't bleed between cells.
      for (let k = 0; k < 256; k++) {
        expect(px(cards, x0 + k, y0 + 255, 3), `${name} top edge`).toBe(0);
        expect(px(cards, x0, y0 + k, 3), `${name} left edge`).toBe(0);
        expect(px(cards, x0 + 255, y0 + k, 3), `${name} right edge`).toBe(0);
      }
    }
  });

  it('paints a seamless carpet of leaves with dark gaps between them', () => {
    expect(carpet.size).toBe(256);
    tiles(carpet, 0);
    let dark = 0;
    for (let i = 0; i < 256 * 256; i++) if (carpet.data[i * 4] < 90) dark++;
    expect(dark / 65536).toBeGreaterThan(0.04);
    expect(dark / 65536).toBeLessThan(0.4);
  });

  it('paints seamless bark with fissures', () => {
    expect(bark.size).toBe(256);
    tiles(bark, 0);
    let fissure = 0;
    for (let i = 0; i < 256 * 256; i++) if (bark.data[i * 4] < 110) fissure++;
    expect(fissure / 65536).toBeGreaterThan(0.08);
    expect(fissure / 65536).toBeLessThan(0.4);
  });

  it('paints the same textures every time', () => {
    expect(paintCards().data).toEqual(cards.data);
    expect(paintBark().data).toEqual(bark.data);
  });
});
