var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
import { SteamClient, SteamUpstreamError } from './steam.client.js';
const INTERVAL = 180_000;
let SteamPresenceService = class SteamPresenceService {
    config;
    client;
    cached;
    pending;
    constructor(config, client) {
        this.config = config;
        this.client = client;
    }
    read() {
        if (this.pending)
            return this.pending;
        if (this.cached &&
            Date.now() < Date.parse(this.cached.updatedAt) + this.cached.refreshAfterMs) {
            return Promise.resolve(this.cached);
        }
        this.pending = this.query()
            .then((result) => {
            this.cached = result;
            return result;
        })
            .finally(() => {
            this.pending = undefined;
        });
        return this.pending;
    }
    async query() {
        const settings = this.config.steam;
        const create = (state, appId = null, delay = INTERVAL) => {
            const now = Date.now();
            return {
                source: 'steam',
                state,
                appId,
                updatedAt: new Date(now).toISOString(),
                expiresAt: new Date(now + delay + (state === 'playing' ? 20_000 : 0)).toISOString(),
                refreshAfterMs: delay,
            };
        };
        if (!settings.enabled || !settings.accounts.length)
            return create('unconfigured');
        const results = await Promise.allSettled(settings.accounts.map((account) => this.client.getPlayingApp(account)));
        const active = results.find((result) => result.status === 'fulfilled' && result.value !== null);
        if (active?.status === 'fulfilled')
            return create('playing', active.value);
        const failed = results.filter((result) => result.status === 'rejected');
        if (failed.length) {
            const limited = failed.some((result) => result.reason instanceof SteamUpstreamError && result.reason.code === 'RATE_LIMITED');
            return create('unavailable', null, limited ? INTERVAL : 30_000);
        }
        return create('idle');
    }
};
SteamPresenceService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AppConfigService,
        SteamClient])
], SteamPresenceService);
export { SteamPresenceService };
//# sourceMappingURL=steam-presence.service.js.map