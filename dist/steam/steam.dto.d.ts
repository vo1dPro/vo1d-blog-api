import { PaginatedResponseDto } from '../common/dto/pagination.dto.js';
declare class SteamAccountPlaytimeDto {
    accountName: string;
    playtimeMinutes: number;
    stale: boolean;
}
export declare class SteamAccountStatusDto {
    name: string;
    steamId: string;
    syncing: boolean;
    libraryVisible: boolean;
    gameCount: number;
    lastSuccessAt: string | null;
    nextSyncAt: string | null;
    lastErrorCode: string | null;
}
export declare class SteamGameDto {
    appId: number;
    name: string;
    playtimeMinutes: number;
    playtimeTwoWeeksMinutes: number | null;
    lastPlayedAt: string | null;
    syncedAt: string;
    stale: boolean;
    incomplete: boolean;
    accountBreakdown: SteamAccountPlaytimeDto[];
    storeUrl: string;
}
export declare class SteamLibraryPageDto extends PaginatedResponseDto<SteamGameDto> {
    items: SteamGameDto[];
}
export declare class SteamStatusDto {
    accounts: SteamAccountStatusDto[];
    enabled: boolean;
    steamId: string | null;
    intervalSeconds: number;
    syncing: boolean;
    libraryVisible: boolean;
    gameCount: number;
    lastSuccessAt: string | null;
    nextSyncAt: string | null;
    lastErrorCode: string | null;
}
export declare class SteamLinkResultDto {
    linkedGameIds: number[];
}
export {};
//# sourceMappingURL=steam.dto.d.ts.map