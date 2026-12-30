import { type OnApplicationShutdown, type OnModuleInit } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaClient } from '../generated/prisma/client.js';
export declare class PrismaService extends PrismaClient implements OnModuleInit, OnApplicationShutdown {
    constructor(config: AppConfigService);
    onModuleInit(): Promise<void>;
    onApplicationShutdown(): Promise<void>;
}
//# sourceMappingURL=prisma.service.d.ts.map