import { UpdateSiteProfileDto } from './dto/site-profile.dto.js';
import { SiteProfileService } from './site-profile.service.js';
export declare class AdminSiteProfileController {
    private readonly service;
    constructor(service: SiteProfileService);
    get(): Promise<Record<string, unknown>>;
    update(body: UpdateSiteProfileDto): Promise<Record<string, unknown>>;
}
//# sourceMappingURL=admin-site-profile.controller.d.ts.map