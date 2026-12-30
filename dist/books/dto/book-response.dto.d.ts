import { MediaKind } from '../../generated/prisma/enums.js';
import { MediaPaletteDto } from '../../media/dto/media-palette.dto.js';
export declare class BookMediaResponseDto {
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
export declare class BookResponseDto {
    id: number;
    title: string;
    author: string;
    coverMediaId: number;
    cover: BookMediaResponseDto;
    accent: string;
    sourceName: string | null;
    sourceUrl: string | null;
    readingOrder: number;
    readingNotes: string;
    lastReadAt: string | null;
    startedAt: string | null;
    finishedAt: string | null;
    progress: number;
    isVisible: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
}
export declare class BookPageResponseDto {
    items: BookResponseDto[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}
//# sourceMappingURL=book-response.dto.d.ts.map