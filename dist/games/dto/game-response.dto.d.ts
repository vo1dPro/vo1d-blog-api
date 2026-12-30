import { MediaKind } from '../../generated/prisma/enums.js';
import { MediaPaletteDto } from '../../media/dto/media-palette.dto.js';
import { SteamGameDto } from '../../steam/steam.dto.js';
export declare class GameMediaResponseDto {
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
export declare class GameResponseDto {
    steamAppId: number | null;
    steam: SteamGameDto | null;
    manualPlaytimeHours: number;
    id: number;
    title: string;
    platform: string | null;
    coverMediaId: number;
    cover: GameMediaResponseDto;
    rating: number;
    playtimeHours: number;
    usesController: boolean;
    likeLevel: number;
    comment: string | null;
    isVisible: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
}
export declare class GamePageResponseDto {
    items: GameResponseDto[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}
//# sourceMappingURL=game-response.dto.d.ts.map