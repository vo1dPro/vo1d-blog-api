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
import { z } from 'zod';
import { AppConfigService } from '../config/app-config.service.js';
const integer = z.number().int().min(0).max(2_147_483_647);
const ownedSchema = z.object({
    response: z.object({
        game_count: integer.max(10000),
        games: z
            .array(z.object({
            appid: integer.min(1),
            name: z.string().min(1).max(500),
            playtime_forever: integer,
            rtime_last_played: z.number().int().min(0).max(253402300799).optional(),
        }))
            .max(10000)
            .optional(),
    }),
});
const recentSchema = z.object({
    response: z.object({
        total_count: integer.optional(),
        games: z
            .array(z.object({ appid: integer.min(1), playtime_2weeks: integer }))
            .max(100)
            .optional(),
    }),
});
export class SteamUpstreamError extends Error {
    code;
    constructor(code) {
        super(`Steam synchronization failed: ${code}`);
        this.code = code;
    }
}
export function parseLibrary(owned, recent) {
    // A missing game_count often means private game details; never interpret it as an empty library.
    const outer = z.object({ response: z.record(z.string(), z.unknown()) }).safeParse(owned);
    if (outer.success && Object.keys(outer.data.response).length === 0)
        throw new SteamUpstreamError('PRIVATE_LIBRARY');
    const library = ownedSchema.safeParse(owned);
    const recentResult = recentSchema.safeParse(recent);
    if (!library.success || !recentResult.success)
        throw new SteamUpstreamError('INVALID_RESPONSE');
    const games = library.data.response.games ?? [];
    if (library.data.response.game_count !== games.length ||
        new Set(games.map((g) => g.appid)).size !== games.length)
        throw new SteamUpstreamError('INVALID_RESPONSE');
    const recentGames = new Map((recentResult.data.response.games ?? []).map((g) => [g.appid, g.playtime_2weeks]));
    return games.map((game) => ({
        appId: game.appid,
        name: game.name,
        playtimeMinutes: game.playtime_forever,
        playtimeTwoWeeksMinutes: recentGames.get(game.appid) ?? (recentResult.data.response.total_count === 0 ? 0 : null),
        lastPlayedAt: game.rtime_last_played ? new Date(game.rtime_last_played * 1000) : null,
    }));
}
export function parsePlayingApp(value, steamId) {
    const parsed = z
        .object({
        response: z.object({
            players: z
                .array(z.object({
                steamid: z.string(),
                communityvisibilitystate: z.number().int(),
                personastate: z.number().int().min(0).max(6),
                gameid: z.string().optional(),
            }))
                .max(100),
        }),
    })
        .safeParse(value);
    if (!parsed.success)
        throw new SteamUpstreamError('INVALID_RESPONSE');
    const player = parsed.data.response.players.find((item) => item.steamid === steamId);
    if (!player)
        throw new SteamUpstreamError('INVALID_RESPONSE');
    if (player.communityvisibilitystate !== 3 || !/^\d+$/.test(player.gameid ?? ''))
        return null;
    const appId = Number(player.gameid);
    // Non-Steam shortcuts can have 64-bit game IDs; they are not catalog app IDs.
    return Number.isSafeInteger(appId) && appId > 0 && appId <= 2_147_483_647 ? appId : null;
}
let SteamClient = class SteamClient {
    config;
    constructor(config) {
        this.config = config;
    }
    async getPlayingApp(account) {
        const url = new URL('https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/');
        url.search = new URLSearchParams({
            key: account.apiKey,
            steamids: account.steamId,
            format: 'json',
        }).toString();
        return parsePlayingApp(await this.request(url), account.steamId);
    }
    async getLibrary(account) {
        const owned = await this.get('GetOwnedGames', {
            include_appinfo: 'true',
            include_played_free_games: 'true',
        }, account);
        const recent = await this.get('GetRecentlyPlayedGames', { count: '100' }, account);
        return parseLibrary(owned, recent);
    }
    async get(method, params, account) {
        const settings = this.config.steam;
        // No caller-controlled host, path, account or redirect; do not expose upstream bodies/URLs in errors.
        const url = new URL(`https://api.steampowered.com/IPlayerService/${method}/v1/`);
        url.search = new URLSearchParams({
            key: account?.apiKey ?? settings.apiKey,
            steamid: account?.steamId ?? settings.steamId,
            format: 'json',
            ...params,
        }).toString();
        return this.request(url);
    }
    async request(url) {
        const settings = this.config.steam;
        try {
            const response = await fetch(url, {
                redirect: 'error',
                signal: AbortSignal.timeout(settings.timeoutMs),
                headers: { Accept: 'application/json', 'User-Agent': 'vo1d-blog-api' },
            });
            if (!response.ok) {
                await response.body?.cancel();
                throw new SteamUpstreamError(response.status === 429
                    ? 'RATE_LIMITED'
                    : [401, 403].includes(response.status)
                        ? 'UNAUTHORIZED'
                        : 'UPSTREAM');
            }
            if (!response.body)
                throw new SteamUpstreamError('INVALID_RESPONSE');
            const reader = response.body.getReader();
            const chunks = [];
            let size = 0;
            try {
                for (;;) {
                    const result = await reader.read();
                    if (result.done)
                        break;
                    const value = result.value;
                    if (!(value instanceof Uint8Array))
                        throw new SteamUpstreamError('INVALID_RESPONSE');
                    size += value.byteLength;
                    if (size > 4 * 1024 * 1024)
                        throw new SteamUpstreamError('INVALID_RESPONSE');
                    chunks.push(value);
                }
            }
            finally {
                await reader.cancel();
                reader.releaseLock();
            }
            try {
                return JSON.parse(Buffer.concat(chunks).toString('utf8'));
            }
            catch {
                throw new SteamUpstreamError('INVALID_RESPONSE');
            }
        }
        catch (error) {
            if (error instanceof SteamUpstreamError)
                throw error;
            throw new SteamUpstreamError('NETWORK');
        }
    }
};
SteamClient = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AppConfigService])
], SteamClient);
export { SteamClient };
//# sourceMappingURL=steam.client.js.map