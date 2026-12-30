import { MediaService } from '../media/media.service.js';
import type { MediaResponse } from '../media/media.types.js';
import type { PaginationQueryDto, PaginatedResponseDto } from '../common/dto/pagination.dto.js';
import type { ReorderItemDto } from '../common/dto/reorder.dto.js';
import { PrismaService } from '../database/prisma.service.js';
import type { Skill } from '../generated/prisma/client.js';
import type { CreateSkillDto } from './dto/create-skill.dto.js';
import type { UpdateSkillDto } from './dto/update-skill.dto.js';
export type SkillWithIcons = Skill & {
    icon: MediaResponse | null;
    darkIcon: MediaResponse | null;
};
export declare class SkillsService {
    private readonly prisma;
    private readonly media;
    constructor(prisma: PrismaService, media: MediaService);
    listPublic(query: PaginationQueryDto): Promise<PaginatedResponseDto<SkillWithIcons>>;
    listAdmin(query: PaginationQueryDto): Promise<PaginatedResponseDto<SkillWithIcons>>;
    findOne(id: number): Promise<SkillWithIcons>;
    create(dto: CreateSkillDto): Promise<SkillWithIcons>;
    update(id: number, dto: UpdateSkillDto): Promise<SkillWithIcons>;
    delete(id: number): Promise<void>;
    reorder(items: readonly ReorderItemDto[]): Promise<void>;
    private withIcons;
}
//# sourceMappingURL=skills.service.d.ts.map