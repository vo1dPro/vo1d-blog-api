import { AppConfigService } from '../config/app-config.service.js';
import { SteamClient } from './steam.client.js';
interface SteamPresence {
    source: 'steam';
    state: 'playing' | 'idle' | 'unavailable' | 'unconfigured';
    appId: number | null;
    updatedAt: string;
    expiresAt: string;
    refreshAfterMs: number;
}
export declare class SteamPresenceService {
    private readonly config;
    private readonly client;
    private cached;
    private pending;
    constructor(config: AppConfigService, client: SteamClient);
    read(): Promise<SteamPresence>;
    private query;
}
export {};
//# sourceMappingURL=steam-presence.service.d.ts.map