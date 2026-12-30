import { MediaKind } from '../../generated/prisma/enums.js';
import { MediaPaletteDto } from '../../media/dto/media-palette.dto.js';
export declare class PhotoMediaResponseDto {
    id: number;
    url: string;
    mimeType: string;
    sizeBytes: number;
    width: number | null;
    height: number | null;
    altText: string | null;
    kind: MediaKind;
    palette: MediaPaletteDto | null;
    createdAt: string;
}
export declare class PhotoResponseDto {
    id: number;
    originalMediaId: number;
    original: PhotoMediaResponseDto;
    thumbnailMediaId: number;
    thumbnail: PhotoMediaResponseDto;
    alt: string;
    title: string;
    description: string;
    capturedAt: string | null;
    isVisible: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
}
export declare class PhotoPageResponseDto {
    items: PhotoResponseDto[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}
//# sourceMappingURL=photo-response.dto.d.ts.map