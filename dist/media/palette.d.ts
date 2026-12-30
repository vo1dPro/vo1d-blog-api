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
/** Samples RGBA pixels; returns null when nothing is opaque enough to describe the image. */
export declare function paletteFromPixels(pixels: Uint8Array | Buffer): ImagePalette | null;
export declare function extractImagePalette(source: Buffer): Promise<ImagePalette | null>;
/** Plain JSON shape for persistence (an interface has no index signature, which Prisma's JSON input needs). */
export declare function imagePaletteJson({ dominant, average, accent }: ImagePalette): {
    dominant: string;
    average: string;
    accent: string;
};
/** Reads a stored JSON value back into a palette; anything malformed is treated as missing. */
export declare function readImagePalette(value: unknown): ImagePalette | null;
//# sourceMappingURL=palette.d.ts.map