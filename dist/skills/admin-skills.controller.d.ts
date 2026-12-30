import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { SkillsService } from './skills.service.js';
import { CreateSkillDto } from './dto/create-skill.dto.js';
import { SkillPageResponseDto, SkillResponseDto } from './dto/skill-response.dto.js';
import { UpdateSkillDto } from './dto/update-skill.dto.js';
export declare class AdminSkillsController {
    private readonly skillsService;
    constructor(skillsService: SkillsService);
    list(query: PaginationQueryDto): Promise<SkillPageResponseDto>;
    get(params: IdParamDto): Promise<SkillResponseDto>;
    create(body: CreateSkillDto): Promise<SkillResponseDto>;
    reorder(body: ReorderDto): Promise<void>;
    update(params: IdParamDto, body: UpdateSkillDto): Promise<SkillResponseDto>;
    delete(params: IdParamDto): Promise<void>;
}
//# sourceMappingURL=admin-skills.controller.d.ts.map