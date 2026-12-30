import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
export declare class LoginRateLimitService {
    private readonly prisma;
    private readonly config;
    constructor(prisma: PrismaService, config: AppConfigService);
    consume(email: string, ipAddress: string): Promise<void>;
}
//# sourceMappingURL=login-rate-limit.service.d.ts.map