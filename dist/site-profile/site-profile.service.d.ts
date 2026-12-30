import { PrismaService } from '../database/prisma.service.js';
import { MediaService } from '../media/media.service.js';
import type { UpdateSiteProfileDto } from './dto/site-profile.dto.js';
export declare class SiteProfileService {
    private readonly prisma;
    private readonly mediaService;
    constructor(prisma: PrismaService, mediaService: MediaService);
    getPublic(): Promise<Record<string, unknown>>;
    getAdmin(): Promise<Record<string, unknown>>;
    update(input: UpdateSiteProfileDto): Promise<Record<string, unknown>>;
}
//# sourceMappingURL=site-profile.service.d.ts.map