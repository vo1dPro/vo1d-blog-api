import sharp from 'sharp';

/**
 * Neutral colours sampled from an image. Clients derive their own backgrounds from these;
 * the server never bakes in presentation choices such as darkening or desaturation.
 */
export interface ImagePalette {
  /** Average of the most prominent hue family. */
  dominant: string;
  /** Saturation-weighted average of the whole image. */
  average: string;
  /** Most saturated mid-lightness pixel. */
  accent: string;
}

type Rgb = [number, number, number];

const SAMPLE_SIZE = 36;
const HUE_BUCKETS = 18;
const HEX_COLOR = /^#[0-9a-f]{6}$/;

function toHex([red, green, blue]: Rgb): string {
  const channel = (value: number) =>
    Math.max(0, Math.min(255, Math.round(value)))
      .toString(16)
      .padStart(2, '0');
  return `#${channel(red)}${channel(green)}${channel(blue)}`;
}

function rgbToHsl(red: number, green: number, blue: number) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  if (max === min) return { hue: 0, saturation: 0, lightness };

  const delta = max - min;
  const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  let hue: number;
  if (max === r) hue = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
  else if (max === g) hue = ((b - r) / delta + 2) / 6;
  else hue = ((r - g) / delta + 4) / 6;
  return { hue, saturation, lightness };
}

/** Samples RGBA pixels; returns null when nothing is opaque enough to describe the image. */
export function paletteFromPixels(pixels: Uint8Array | Buffer): ImagePalette | null {
  const buckets = Array.from({ length: HUE_BUCKETS }, () => ({
    red: 0,
    green: 0,
    blue: 0,
    weight: 0,
    score: 0,
  }));
  let red = 0;
  let green = 0;
  let blue = 0;
  let total = 0;
  let accent: Rgb | null = null;
  let accentScore = 0;

  for (let index = 0; index + 3 < pixels.length; index += 4) {
    const alpha = (pixels[index + 3] ?? 0) / 255;
    if (alpha < 0.45) continue;

    const r = pixels[index] ?? 0;
    const g = pixels[index + 1] ?? 0;
    const b = pixels[index + 2] ?? 0;
    const { hue, saturation, lightness } = rgbToHsl(r, g, b);
    // Mid-lightness pixels describe the artwork; near-black and near-white ones are backdrop.
    const balancedLightness = 1 - Math.abs(lightness - 0.48);
    const weight = alpha * (0.25 + saturation) * Math.max(0.28, balancedLightness);
    const bucket = buckets[Math.min(HUE_BUCKETS - 1, Math.floor(hue * HUE_BUCKETS))];
    if (bucket === undefined) continue;

    red += r * weight;
    green += g * weight;
    blue += b * weight;
    total += weight;

    bucket.red += r * weight;
    bucket.green += g * weight;
    bucket.blue += b * weight;
    bucket.weight += weight;
    bucket.score += weight * (0.7 + saturation) * Math.max(0.35, balancedLightness);

    const candidateScore = saturation * Math.max(0, 1 - Math.abs(lightness - 0.5)) * alpha;
    if (candidateScore > accentScore) {
      accentScore = candidateScore;
      accent = [r, g, b];
    }
  }

  if (!total) return null;

  const average: Rgb = [red / total, green / total, blue / total];
  const dominantBucket = buckets.reduce((best, bucket) =>
    bucket.score > best.score ? bucket : best,
  );
  const dominant: Rgb = dominantBucket.weight
    ? [
        dominantBucket.red / dominantBucket.weight,
        dominantBucket.green / dominantBucket.weight,
        dominantBucket.blue / dominantBucket.weight,
      ]
    : average;

  return {
    dominant: toHex(dominant),
    average: toHex(average),
    // A fully grey image has no saturated pixel; its average is the most honest accent.
    accent: toHex(accent ?? average),
  };
}

export async function extractImagePalette(source: Buffer): Promise<ImagePalette | null> {
  // Stretch to a fixed grid like a canvas thumbnail: every region votes, regardless of aspect ratio.
  const pixels = await sharp(source, { failOn: 'error', limitInputPixels: 80_000_000 })
    .rotate()
    .resize(SAMPLE_SIZE, SAMPLE_SIZE, { fit: 'fill' })
    .ensureAlpha()
    .raw()
    .toBuffer();
  return paletteFromPixels(pixels);
}

/** Plain JSON shape for persistence (an interface has no index signature, which Prisma's JSON input needs). */
export function imagePaletteJson({ dominant, average, accent }: ImagePalette) {
  return { dominant, average, accent };
}

/** Reads a stored JSON value back into a palette; anything malformed is treated as missing. */
export function readImagePalette(value: unknown): ImagePalette | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
  const { dominant, average, accent } = value as Record<string, unknown>;
  if (
    typeof dominant !== 'string' ||
    typeof average !== 'string' ||
    typeof accent !== 'string' ||
    !HEX_COLOR.test(dominant) ||
    !HEX_COLOR.test(average) ||
    !HEX_COLOR.test(accent)
  ) {
    return null;
  }
  return { dominant, average, accent };
}
