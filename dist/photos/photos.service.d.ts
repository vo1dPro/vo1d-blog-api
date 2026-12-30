import type { PaginationQueryDto, PaginatedResponseDto } from '../common/dto/pagination.dto.js';
import type { ReorderDto } from '../common/dto/reorder.dto.js';
import { MediaService } from '../media/media.service.js';
import { PrismaService } from '../database/prisma.service.js';
import type { CreatePhotoDto } from './dto/create-photo.dto.js';
import type { PhotoResponseDto } from './dto/photo-response.dto.js';
import type { UpdatePhotoDto } from './dto/update-photo.dto.js';
export declare class PhotosService {
    private readonly prisma;
    private readonly media;
    constructor(prisma: PrismaService, media: MediaService);
    findPublic(query: PaginationQueryDto): Promise<PaginatedResponseDto<PhotoResponseDto>>;
    findAllAdmin(query: PaginationQueryDto): Promise<PaginatedResponseDto<PhotoResponseDto>>;
    findOneAdmin(id: number): Promise<PhotoResponseDto>;
    create(dto: CreatePhotoDto): Promise<PhotoResponseDto>;
    update(id: number, dto: UpdatePhotoDto): Promise<PhotoResponseDto>;
    remove(id: number): Promise<void>;
    reorder(dto: ReorderDto): Promise<void>;
    private assertPhotoMediaPair;
    private assertUniqueReorder;
    private toNullableDate;
    private mapPhoto;
    private mapMedia;
}
//# sourceMappingURL=photos.service.d.ts.map