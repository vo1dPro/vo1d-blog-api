import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { CreatePhotoDto } from './dto/create-photo.dto.js';
import { PhotoPageResponseDto, PhotoResponseDto } from './dto/photo-response.dto.js';
import { UpdatePhotoDto } from './dto/update-photo.dto.js';
import { PhotosService } from './photos.service.js';
export declare class AdminPhotosController {
    private readonly photosService;
    constructor(photosService: PhotosService);
    findAll(query: PaginationQueryDto): Promise<PhotoPageResponseDto>;
    reorder(body: ReorderDto): Promise<void>;
    create(body: CreatePhotoDto): Promise<PhotoResponseDto>;
    findOne(params: IdParamDto): Promise<PhotoResponseDto>;
    update(params: IdParamDto, body: UpdatePhotoDto): Promise<PhotoResponseDto>;
    remove(params: IdParamDto): Promise<void>;
}
//# sourceMappingURL=admin-photos.controller.d.ts.map