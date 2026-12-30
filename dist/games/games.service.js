var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { MediaService } from '../media/media.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { MediaKind } from '../generated/prisma/enums.js';
import { SteamService } from '../steam/steam.service.js';
import { SteamPresenceService } from '../steam/steam-presence.service.js';
let GamesService = class GamesService {
    prisma;
    media;
    steamService;
    steamPresence;
    constructor(prisma, media, steamService, steamPresence) {
        this.prisma = prisma;
        this.media = media;
        this.steamService = steamService;
        this.steamPresence = steamPresence;
    }
    async playing() {
        const presence = await this.steamPresence.read();
        const { appId, ...publicPresence } = presence;
        if (presence.state !== 'playing') {
            return { ...publicPresence, game: null, totalGameHours: 0 };
        }
        // Use the same editorial fields and effective hours as the public player.
        const records = await this.prisma.game.findMany({
            where: { isVisible: true },
            include: { coverMedia: true },
        });
        const games = await this.mapGames(records);
        const game = games.find((item) => item.steamAppId === appId) ?? null;
        return {
            source: 'steam',
            state: game ? 'playing' : 'idle',
            game,
            totalGameHours: games.reduce((total, item) => total + item.playtimeHours, 0),
            updatedAt: presence.updatedAt,
            expiresAt: presence.expiresAt,
            refreshAfterMs: presence.refreshAfterMs,
        };
    }
    async findPublic(query) {
        const where = { isVisible: true };
        const [records, total] = await this.prisma.$transaction([
            this.prisma.game.findMany({
                where,
                include: { coverMedia: true },
                orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
                skip: (query.page - 1) * query.pageSize,
                take: query.pageSize,
            }),
            this.prisma.game.count({ where }),
        ], { isolationLevel: 'RepeatableRead' });
        return {
            items: await this.mapGames(records),
            page: query.page,
            pageSize: query.pageSize,
            total,
            totalPages: Math.ceil(total / query.pageSize),
        };
    }
    async findAllAdmin(query) {
        const where = {};
        const [records, total] = await this.prisma.$transaction([
            this.prisma.game.findMany({
                where,
                include: { coverMedia: true },
                orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
                skip: (query.page - 1) * query.pageSize,
                take: query.pageSize,
            }),
            this.prisma.game.count({ where }),
        ], { isolationLevel: 'RepeatableRead' });
        return {
            items: await this.mapGames(records),
            page: query.page,
            pageSize: query.pageSize,
            total,
            totalPages: Math.ceil(total / query.pageSize),
        };
    }
    async findOneAdmin(id) {
        const game = await this.prisma.game.findUnique({
            where: { id },
            include: { coverMedia: true },
        });
        if (game === null) {
            throw new NotFoundException('Game not found');
        }
        return this.mapSingle(game);
    }
    async create(dto) {
        if (dto.steamAppId !== undefined && dto.steamAppId !== null)
            await this.steamService.assertApp(dto.steamAppId);
        await this.assertCoverMedia(dto.coverMediaId);
        const data = {
            title: dto.title,
            steamAppId: dto.steamAppId ?? null,
            platform: dto.platform ?? null,
            coverMediaId: dto.coverMediaId,
            rating: dto.rating,
            playtimeHours: dto.playtimeHours,
            usesController: dto.usesController ?? false,
            likeLevel: dto.likeLevel,
            comment: dto.comment ?? null,
            isVisible: dto.isVisible ?? true,
            sortOrder: dto.sortOrder ?? 0,
        };
        const game = await this.prisma.game.create({
            data,
            include: { coverMedia: true },
        });
        return this.mapSingle(game);
    }
    async update(id, dto) {
        if (dto.steamAppId !== undefined && dto.steamAppId !== null)
            await this.steamService.assertApp(dto.steamAppId);
        if (dto.coverMediaId !== undefined) {
            await this.assertCoverMedia(dto.coverMediaId);
        }
        const data = {};
        if (dto.steamAppId !== undefined)
            data.steamAppId = dto.steamAppId;
        if (dto.title !== undefined)
            data.title = dto.title;
        if (dto.platform !== undefined)
            data.platform = dto.platform;
        if (dto.coverMediaId !== undefined)
            data.coverMediaId = dto.coverMediaId;
        if (dto.rating !== undefined)
            data.rating = dto.rating;
        if (dto.playtimeHours !== undefined)
            data.playtimeHours = dto.playtimeHours;
        if (dto.usesController !== undefined)
            data.usesController = dto.usesController;
        if (dto.likeLevel !== undefined)
            data.likeLevel = dto.likeLevel;
        if (dto.comment !== undefined)
            data.comment = dto.comment;
        if (dto.isVisible !== undefined)
            data.isVisible = dto.isVisible;
        if (dto.sortOrder !== undefined)
            data.sortOrder = dto.sortOrder;
        const game = await this.prisma.game.update({
            where: { id },
            data,
            include: { coverMedia: true },
        });
        return this.mapSingle(game);
    }
    async remove(id) {
        await this.prisma.game.delete({ where: { id } });
    }
    async reorder(dto) {
        this.assertUniqueReorder(dto);
        const ids = dto.items.map((item) => item.id);
        const existing = await this.prisma.game.findMany({
            where: { id: { in: ids } },
            select: { id: true },
        });
        if (existing.length !== ids.length) {
            const existingIds = new Set(existing.map((game) => game.id));
            const missingIds = ids.filter((id) => !existingIds.has(id));
            throw new NotFoundException(`Games not found: ${missingIds.join(', ')}`);
        }
        await this.prisma.$transaction(dto.items.map((item) => this.prisma.game.update({
            where: { id: item.id },
            data: { sortOrder: item.sortOrder },
        })));
    }
    async assertCoverMedia(id) {
        const media = await this.prisma.mediaAsset.findUnique({
            where: { id },
            select: { kind: true },
        });
        if (media === null) {
            throw new NotFoundException('Cover media asset not found');
        }
        if (media.kind !== MediaKind.IMAGE) {
            throw new BadRequestException('coverMediaId must reference an IMAGE media asset');
        }
    }
    assertUniqueReorder(dto) {
        const ids = dto.items.map((item) => item.id);
        if (new Set(ids).size !== ids.length) {
            throw new BadRequestException('Reorder items contain duplicate ids');
        }
        const orders = dto.items.map((item) => item.sortOrder);
        if (new Set(orders).size !== orders.length) {
            throw new BadRequestException('Reorder items contain duplicate sortOrder values');
        }
    }
    async mapGames(games) {
        const stats = await this.steamService.forAppIds(games.flatMap((g) => (g.steamAppId === null ? [] : [g.steamAppId])));
        return games.map((g) => this.mapGame(g, g.steamAppId === null ? null : (stats.get(g.steamAppId) ?? null)));
    }
    async mapSingle(game) {
        const stats = await this.steamService.forAppIds(game.steamAppId === null ? [] : [game.steamAppId]);
        return this.mapGame(game, game.steamAppId === null ? null : (stats.get(game.steamAppId) ?? null));
    }
    mapGame(game, steam) {
        return {
            id: game.id,
            steamAppId: game.steamAppId,
            steam,
            manualPlaytimeHours: game.playtimeHours,
            title: game.title,
            platform: game.platform,
            usesController: game.usesController,
            coverMediaId: game.coverMediaId,
            cover: this.mapMedia(game.coverMedia),
            rating: Number(game.rating),
            playtimeHours: game.playtimeHours > 0
                ? game.playtimeHours
                : steam === null
                    ? 0
                    : Math.floor(steam.playtimeMinutes / 60),
            likeLevel: game.likeLevel,
            comment: game.comment,
            isVisible: game.isVisible,
            sortOrder: game.sortOrder,
            createdAt: game.createdAt.toISOString(),
            updatedAt: game.updatedAt.toISOString(),
        };
    }
    mapMedia(media) {
        // Database-stored icons have no object-storage copy; share the media URL rules.
        return this.media.toResponse(media);
    }
};
GamesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        MediaService,
        SteamService,
        SteamPresenceService])
], GamesService);
export { GamesService };
//# sourceMappingURL=games.service.js.map