import type { SteamAccount } from './steam-accounts.js';
import { AppConfigService } from '../config/app-config.service.js';
type SteamErrorCode = 'NETWORK' | 'RATE_LIMITED' | 'UNAUTHORIZED' | 'UPSTREAM' | 'INVALID_RESPONSE' | 'PRIVATE_LIBRARY';
export declare class SteamUpstreamError extends Error {
    readonly code: SteamErrorCode;
    constructor(code: SteamErrorCode);
}
interface SteamLibraryGame {
    appId: number;
    name: string;
    playtimeMinutes: number;
    playtimeTwoWeeksMinutes: number | null;
    lastPlayedAt: Date | null;
}
export declare function parseLibrary(owned: unknown, recent: unknown): SteamLibraryGame[];
export declare function parsePlayingApp(value: unknown, steamId: string): number | null;
export declare class SteamClient {
    private readonly config;
    constructor(config: AppConfigService);
    getPlayingApp(account: SteamAccount): Promise<number | null>;
    getLibrary(account?: SteamAccount): Promise<SteamLibraryGame[]>;
    private get;
    private request;
}
export {};
//# sourceMappingURL=steam.client.d.ts.map