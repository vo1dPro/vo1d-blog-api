import { type SteamAccount } from '../steam/steam-accounts.js';
import { ConfigService } from '@nestjs/config';
import type { Environment } from './environment.js';
export declare class AppConfigService {
    private readonly config;
    constructor(config: ConfigService<Environment, true>);
    get activity(): {
        enabled: boolean;
        secret: string;
        github: {
            user: string;
            token: string;
        };
        gitee: {
            user: string;
            token: string;
        };
    };
    get nodeEnv(): Environment['NODE_ENV'];
    get steam(): {
        accounts: SteamAccount[];
        apiKey: string;
        steamId: string;
        enabled: boolean;
        intervalMs: number;
        timeoutMs: number;
    };
    get isProduction(): boolean;
    get port(): number;
    get databaseUrl(): string;
    get frontendOrigins(): readonly string[];
    get trustProxy(): boolean;
    get bodyLimit(): string;
    get sessionCookieName(): string;
    get sessionTtlMs(): number;
    get sessionTouchIntervalMs(): number;
    get ipHashSecret(): string;
    get loginRateLimit(): {
        max: number;
        windowMs: number;
        blockMs: number;
    };
    get mediaPublicBaseUrl(): string;
    get apiPublicBaseUrl(): string;
    get mediaMaxUploadBytes(): number;
    get s3(): {
        endpoint: string;
        region: string;
        bucket: string;
        accessKeyId: string;
        secretAccessKey: string;
        forcePathStyle: boolean;
    };
}
//# sourceMappingURL=app-config.service.d.ts.map