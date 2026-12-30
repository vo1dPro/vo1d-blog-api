import { PrismaService } from '../database/prisma.service.js';
export declare class HealthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    check(): Promise<{
        status: 'ok';
        database: 'up';
        timestamp: string;
    }>;
}
//# sourceMappingURL=health.service.d.ts.map