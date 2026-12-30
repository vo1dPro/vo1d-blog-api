import { MediaService } from '../media/media.service.js';
import type { MediaResponse } from '../media/media.types.js';
import type { PaginationQueryDto, PaginatedResponseDto } from '../common/dto/pagination.dto.js';
import type { ReorderItemDto } from '../common/dto/reorder.dto.js';
import { PrismaService } from '../database/prisma.service.js';
import type { SocialLink } from '../generated/prisma/client.js';
import type { CreateSocialLinkDto } from './dto/create-social-link.dto.js';
import type { UpdateSocialLinkDto } from './dto/update-social-link.dto.js';
export type SocialLinkWithIcons = SocialLink & {
    icon: MediaResponse | null;
    darkIcon: MediaResponse | null;
};
export declare class SocialLinksService {
    private readonly prisma;
    private readonly media;
    constructor(prisma: PrismaService, media: MediaService);
    listPublic(query: PaginationQueryDto): Promise<PaginatedResponseDto<SocialLinkWithIcons>>;
    listAdmin(query: PaginationQueryDto): Promise<PaginatedResponseDto<SocialLinkWithIcons>>;
    findOne(id: number): Promise<SocialLinkWithIcons>;
    create(dto: CreateSocialLinkDto): Promise<SocialLinkWithIcons>;
    update(id: number, dto: UpdateSocialLinkDto): Promise<SocialLinkWithIcons>;
    delete(id: number): Promise<void>;
    reorder(items: readonly ReorderItemDto[]): Promise<void>;
    private withIcons;
}
//# sourceMappingURL=social-links.service.d.ts.map