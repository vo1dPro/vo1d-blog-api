import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { extractImagePalette, paletteFromPixels, readImagePalette } from './palette.js';

function solid(red: number, green: number, blue: number, alpha = 255, count = 16): Uint8Array {
  return Uint8Array.from(
    { length: count * 4 },
    (_, index) => [red, green, blue, alpha][index % 4] ?? 0,
  );
}

describe('paletteFromPixels', () => {
  it('describes a single-colour image with that colour', () => {
    expect(paletteFromPixels(solid(200, 40, 40))).toEqual({
      dominant: '#c82828',
      average: '#c82828',
      accent: '#c82828',
    });
  });

  it('returns null when every pixel is too transparent to sample', () => {
    expect(paletteFromPixels(solid(200, 40, 40, 80))).toBeNull();
  });

  it('falls back to the average for a grey image instead of inventing an accent hue', () => {
    expect(paletteFromPixels(solid(90, 90, 90))?.accent).toBe('#5a5a5a');
  });

  it('lets the larger hue family win the dominant colour while keeping a vivid accent', () => {
    const pixels = Uint8Array.from([
      ...solid(30, 60, 160, 255, 30),
      ...solid(240, 140, 20, 255, 2),
    ]);
    const palette = paletteFromPixels(pixels);
    expect(palette?.dominant).toBe('#1e3ca0');
    expect(palette?.accent).toBe('#f08c14');
  });
});

describe('extractImagePalette', () => {
  it('samples a real encoded image', async () => {
    const image = await sharp({
      create: { width: 120, height: 60, channels: 3, background: { r: 20, g: 120, b: 60 } },
    })
      .webp()
      .toBuffer();
    const palette = await extractImagePalette(image);
    expect(palette).not.toBeNull();
    // Lossy WebP may move channels by a step or two; the hue family must survive.
    const [red, green, blue] = [1, 3, 5].map((start) =>
      Number.parseInt(palette?.dominant.slice(start, start + 2) ?? '', 16),
    );
    expect(green).toBeGreaterThan(red ?? 0);
    expect(green).toBeGreaterThan(blue ?? 0);
  });
});

describe('readImagePalette', () => {
  it('accepts a stored palette', () => {
    const palette = { dominant: '#112233', average: '#445566', accent: '#778899' };
    expect(readImagePalette(palette)).toEqual(palette);
  });

  it.each([
    null,
    [],
    'red',
    { dominant: '#112233', average: '#445566' },
    { dominant: 'red', average: '#445566', accent: '#778899' },
  ])('treats malformed value %j as missing', (value) => {
    expect(readImagePalette(value)).toBeNull();
  });
});
