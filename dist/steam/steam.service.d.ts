import { type OnApplicationBootstrap, type BeforeApplicationShutdown } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import type { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { SteamClient } from './steam.client.js';
import type { SteamGameDto, SteamLibraryPageDto, SteamStatusDto, SteamLinkResultDto } from './steam.dto.js';
export declare function normalizeSteamTitle(title: string): string;
export declare class SteamService implements OnApplicationBootstrap, BeforeApplicationShutdown {
    private readonly prisma;
    private readonly config;
    private readonly client;
    private readonly logger;
    private timer;
    private background;
    constructor(prisma: PrismaService, config: AppConfigService, client: SteamClient);
    onApplicationBootstrap(): void;
    beforeApplicationShutdown(): Promise<void>;
    status(): Promise<SteamStatusDto>;
    sync(manual?: boolean): Promise<SteamStatusDto>;
    private syncAccount;
    library(query: PaginationQueryDto): Promise<SteamLibraryPageDto>;
    forAppIds(ids: number[]): Promise<Map<number, SteamGameDto>>;
    private aggregate;
    assertApp(appId: number): Promise<void>;
    linkMatches(): Promise<SteamLinkResultDto>;
}
//# sourceMappingURL=steam.service.d.ts.map