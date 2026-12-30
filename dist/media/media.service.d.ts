import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { MediaKind, type MediaAsset } from '../generated/prisma/client.js';
import type { MediaResponse, UploadPurpose } from './media.types.js';
import { StorageService } from './storage.service.js';
import type { PaginationQueryDto, PaginatedResponseDto } from '../common/dto/pagination.dto.js';
export declare class MediaService {
    private readonly prisma;
    private readonly storage;
    private readonly config;
    private readonly logger;
    constructor(prisma: PrismaService, storage: StorageService, config: AppConfigService);
    toResponse(asset: MediaAsset): MediaResponse;
    list(query: PaginationQueryDto): Promise<PaginatedResponseDto<MediaResponse>>;
    upload(file: Express.Multer.File | undefined, purpose: UploadPurpose, altText?: string): Promise<{
        asset: MediaResponse;
    } | {
        original: MediaResponse;
        thumbnail: MediaResponse;
    }>;
    assertImageReferences(ids: readonly (number | null | undefined)[]): Promise<void>;
    databaseContent(id: number): Promise<{
        media: {
            id: number;
            createdAt: Date;
            objectKey: string;
            storage: import("../generated/prisma/enums.js").MediaStorage;
            mimeType: string;
            sizeBytes: number;
            width: number | null;
            height: number | null;
            altText: string | null;
            kind: MediaKind;
            palette: import("@prisma/client/runtime/client").JsonValue | null;
        };
    } & {
        mediaId: number;
        bytes: import("@prisma/client/runtime/client").Bytes;
        sha256: string;
    }>;
    /** Preserve media IDs and exact pixels when an existing library image becomes an icon. */
    ensureDatabaseImages(ids: readonly (number | null | undefined)[], checkOnly?: boolean): Promise<{
        existing: number;
        migrated: number;
        pending: number;
    }>;
    deleteUnreferenced(id: number): Promise<void>;
    /** Samples colours for assets uploaded before palettes existed; failures are reported, not thrown. */
    backfillPalettes(checkOnly?: boolean): Promise<{
        pending: number;
        updated: number;
        empty: number;
        failed: number[];
    }>;
    private samplePalette;
    private validateFile;
    private processImage;
}
//# sourceMappingURL=media.service.d.ts.map