import { IdParamDto } from '../common/dto/id-param.dto.js';
import { UploadMediaDto } from './dto/upload-media.dto.js';
import { MediaService } from './media.service.js';
import type { MediaResponse } from './media.types.js';
import { PaginationQueryDto, type PaginatedResponseDto } from '../common/dto/pagination.dto.js';
export declare class AdminMediaController {
    private readonly mediaService;
    constructor(mediaService: MediaService);
    list(query: PaginationQueryDto): Promise<PaginatedResponseDto<MediaResponse>>;
    upload(file: Express.Multer.File | undefined, query: UploadMediaDto): Promise<{
        asset: MediaResponse;
    } | {
        original: MediaResponse;
        thumbnail: MediaResponse;
    }>;
    delete(params: IdParamDto): Promise<void>;
}
//# sourceMappingURL=admin-media.controller.d.ts.map