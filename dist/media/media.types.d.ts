import type { MediaKind } from '../generated/prisma/enums.js';
import type { ImagePalette } from './palette.js';
export interface MediaResponse {
    id: number;
    url: string;
    mimeType: string;
    sizeBytes: number;
    width: number | null;
    height: number | null;
    altText: string | null;
    kind: MediaKind;
    palette: ImagePalette | null;
    createdAt: string;
}
export type UploadPurpose = 'IMAGE' | 'PHOTO' | 'ICON';
//# sourceMappingURL=media.types.d.ts.map