import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { SkillsService } from './skills.service.js';
import { SkillPageResponseDto } from './dto/skill-response.dto.js';
export declare class SkillsController {
    private readonly skillsService;
    constructor(skillsService: SkillsService);
    list(query: PaginationQueryDto): Promise<SkillPageResponseDto>;
}
//# sourceMappingURL=skills.controller.d.ts.map