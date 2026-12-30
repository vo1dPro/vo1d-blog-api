import type { SkillWithIcons } from '../skills.service.js';
import { MediaResponseDto } from '../../common/dto/api-response.dto.js';
export declare class SkillResponseDto {
    id: number;
    name: string;
    iconKey: string;
    iconMediaId: number | null;
    darkIconMediaId: number | null;
    icon: MediaResponseDto | null;
    darkIcon: MediaResponseDto | null;
    sortOrder: number;
    isVisible: boolean;
    createdAt: string;
    updatedAt: string;
    static fromModel(skill: SkillWithIcons): SkillResponseDto;
}
export declare class SkillPageResponseDto {
    items: SkillResponseDto[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}
//# sourceMappingURL=skill-response.dto.d.ts.map