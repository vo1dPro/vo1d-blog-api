import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { CreateSocialLinkDto } from './dto/create-social-link.dto.js';
import { SocialLinkPageResponseDto, SocialLinkResponseDto } from './dto/social-link-response.dto.js';
import { UpdateSocialLinkDto } from './dto/update-social-link.dto.js';
import { SocialLinksService } from './social-links.service.js';
export declare class AdminSocialLinksController {
    private readonly socialLinksService;
    constructor(socialLinksService: SocialLinksService);
    list(query: PaginationQueryDto): Promise<SocialLinkPageResponseDto>;
    get(params: IdParamDto): Promise<SocialLinkResponseDto>;
    create(body: CreateSocialLinkDto): Promise<SocialLinkResponseDto>;
    reorder(body: ReorderDto): Promise<void>;
    update(params: IdParamDto, body: UpdateSocialLinkDto): Promise<SocialLinkResponseDto>;
    delete(params: IdParamDto): Promise<void>;
}
//# sourceMappingURL=admin-social-links.controller.d.ts.map