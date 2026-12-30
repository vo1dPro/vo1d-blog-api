import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { PhotoPageResponseDto } from './dto/photo-response.dto.js';
import { PhotosService } from './photos.service.js';
export declare class PhotosController {
    private readonly photosService;
    constructor(photosService: PhotosService);
    findAll(query: PaginationQueryDto): Promise<PhotoPageResponseDto>;
}
//# sourceMappingURL=photos.controller.d.ts.map