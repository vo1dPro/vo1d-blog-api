import { type OnModuleInit, type OnModuleDestroy } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { type Platform } from './activity.client.js';
export declare class ActivityService implements OnModuleInit, OnModuleDestroy {
    private readonly db;
    private readonly config;
    private readonly logger;
    private readonly running;
    private readonly failed;
    private timer?;
    constructor(db: PrismaService, config: AppConfigService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private sync;
    read(): Promise<{
        commits: (({
            sha: string;
            at: string;
            title: string;
        } & {
            repo: string;
            links: Partial<Record<Platform, string>>;
        }) | {
            date: string;
            title: string;
        })[];
        tokens: string | number | boolean | import("@prisma/client/runtime/client").JsonObject | import("@prisma/client/runtime/client").JsonArray | null;
        usageAt: Date | null;
        status: ("public" | "stale" | "loading" | "partial" | "ready")[];
    }>;
    upload(authorization: string | undefined, total: number): Promise<void>;
}
//# sourceMappingURL=activity.service.d.ts.map