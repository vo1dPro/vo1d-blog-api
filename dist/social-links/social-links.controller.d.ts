import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { SocialLinkPageResponseDto } from './dto/social-link-response.dto.js';
import { SocialLinksService } from './social-links.service.js';
export declare class SocialLinksController {
    private readonly socialLinksService;
    constructor(socialLinksService: SocialLinksService);
    list(query: PaginationQueryDto): Promise<SocialLinkPageResponseDto>;
}
//# sourceMappingURL=social-links.controller.d.ts.map