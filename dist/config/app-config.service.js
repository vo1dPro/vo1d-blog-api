var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { parseSteamAccounts } from '../steam/steam-accounts.js';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
let AppConfigService = class AppConfigService {
    config;
    constructor(config) {
        this.config = config;
    }
    get activity() {
        return {
            enabled: this.config.get('ACTIVITY_ENABLED', { infer: true }),
            secret: this.config.get('ACTIVITY_UPLOAD_SECRET', { infer: true }),
            github: {
                user: this.config.get('ACTIVITY_GITHUB_USER', { infer: true }),
                token: this.config.get('ACTIVITY_GITHUB_TOKEN', { infer: true }),
            },
            gitee: {
                user: this.config.get('ACTIVITY_GITEE_USER', { infer: true }),
                token: this.config.get('ACTIVITY_GITEE_TOKEN', { infer: true }),
            },
        };
    }
    get nodeEnv() {
        return this.config.get('NODE_ENV', { infer: true });
    }
    get steam() {
        const accounts = parseSteamAccounts(this.config.get('STEAM_ACCOUNTS', { infer: true }) ?? '');
        const steamId = this.config.get('STEAM_ID', { infer: true });
        const apiKey = this.config.get('STEAM_API_KEY', { infer: true });
        return {
            accounts: accounts.length
                ? accounts
                : steamId && apiKey
                    ? [{ name: 'vo1d', steamId, apiKey }]
                    : [],
            apiKey: this.config.get('STEAM_API_KEY', { infer: true }),
            steamId: this.config.get('STEAM_ID', { infer: true }),
            enabled: this.config.get('STEAM_SYNC_ENABLED', { infer: true }),
            intervalMs: this.config.get('STEAM_SYNC_INTERVAL_SECONDS', { infer: true }) * 1000,
            timeoutMs: this.config.get('STEAM_REQUEST_TIMEOUT_MS', { infer: true }),
        };
    }
    get isProduction() {
        return this.nodeEnv === 'production';
    }
    get port() {
        return this.config.get('PORT', { infer: true });
    }
    get databaseUrl() {
        return this.config.get('DATABASE_URL', { infer: true });
    }
    get frontendOrigins() {
        return this.config
            .get('FRONTEND_ORIGINS', { infer: true })
            .split(',')
            .map((origin) => origin.trim());
    }
    get trustProxy() {
        return this.config.get('TRUST_PROXY', { infer: true });
    }
    get bodyLimit() {
        return this.config.get('BODY_LIMIT', { infer: true });
    }
    get sessionCookieName() {
        return this.config.get('SESSION_COOKIE_NAME', { infer: true });
    }
    get sessionTtlMs() {
        return this.config.get('SESSION_TTL_HOURS', { infer: true }) * 60 * 60 * 1000;
    }
    get sessionTouchIntervalMs() {
        return this.config.get('SESSION_TOUCH_INTERVAL_MINUTES', { infer: true }) * 60 * 1000;
    }
    get ipHashSecret() {
        return this.config.get('IP_HASH_SECRET', { infer: true });
    }
    get loginRateLimit() {
        return {
            max: this.config.get('LOGIN_RATE_LIMIT_MAX', { infer: true }),
            windowMs: this.config.get('LOGIN_RATE_LIMIT_WINDOW_SECONDS', { infer: true }) * 1000,
            blockMs: this.config.get('LOGIN_RATE_LIMIT_BLOCK_SECONDS', { infer: true }) * 1000,
        };
    }
    get mediaPublicBaseUrl() {
        return this.config.get('MEDIA_PUBLIC_BASE_URL', { infer: true }).replace(/\/+$/, '');
    }
    get apiPublicBaseUrl() {
        return this.config.get('API_PUBLIC_BASE_URL', { infer: true }).replace(/\/+$/, '');
    }
    get mediaMaxUploadBytes() {
        return this.config.get('MEDIA_MAX_UPLOAD_BYTES', { infer: true });
    }
    get s3() {
        return {
            endpoint: this.config.get('S3_ENDPOINT', { infer: true }),
            region: this.config.get('S3_REGION', { infer: true }),
            bucket: this.config.get('S3_BUCKET', { infer: true }),
            accessKeyId: this.config.get('S3_ACCESS_KEY_ID', { infer: true }),
            secretAccessKey: this.config.get('S3_SECRET_ACCESS_KEY', { infer: true }),
            forcePathStyle: this.config.get('S3_FORCE_PATH_STYLE', { infer: true }),
        };
    }
};
AppConfigService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], AppConfigService);
export { AppConfigService };
//# sourceMappingURL=app-config.service.js.map