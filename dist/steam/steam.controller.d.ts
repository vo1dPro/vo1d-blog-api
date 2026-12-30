import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { SteamLibraryPageDto, SteamStatusDto, SteamLinkResultDto } from './steam.dto.js';
import { SteamService } from './steam.service.js';
export declare class SteamController {
    private readonly service;
    constructor(service: SteamService);
    status(): Promise<SteamStatusDto>;
    library(query: PaginationQueryDto): Promise<SteamLibraryPageDto>;
    sync(): Promise<SteamStatusDto>;
    link(): Promise<SteamLinkResultDto>;
}
//# sourceMappingURL=steam.controller.d.ts.map