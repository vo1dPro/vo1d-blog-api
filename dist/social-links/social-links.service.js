var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { MediaService } from '../media/media.service.js';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
let SocialLinksService = class SocialLinksService {
    prisma;
    media;
    constructor(prisma, media) {
        this.prisma = prisma;
        this.media = media;
    }
    async listPublic(query) {
        const where = { isVisible: true };
        const [records, total] = await this.prisma.$transaction([
            this.prisma.socialLink.findMany({
                where,
                orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
                skip: (query.page - 1) * query.pageSize,
                take: query.pageSize,
            }),
            this.prisma.socialLink.count({ where }),
        ], { isolationLevel: 'RepeatableRead' });
        return {
            items: await Promise.all(records.map((row) => this.withIcons(row))),
            page: query.page,
            pageSize: query.pageSize,
            total,
            totalPages: Math.ceil(total / query.pageSize),
        };
    }
    async listAdmin(query) {
        const where = {};
        const [records, total] = await this.prisma.$transaction([
            this.prisma.socialLink.findMany({
                where,
                orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
                skip: (query.page - 1) * query.pageSize,
                take: query.pageSize,
            }),
            this.prisma.socialLink.count({ where }),
        ], { isolationLevel: 'RepeatableRead' });
        return {
            items: await Promise.all(records.map((row) => this.withIcons(row))),
            page: query.page,
            pageSize: query.pageSize,
            total,
            totalPages: Math.ceil(total / query.pageSize),
        };
    }
    async findOne(id) {
        const socialLink = await this.prisma.socialLink.findUnique({ where: { id } });
        if (socialLink === null) {
            throw new NotFoundException('Social link not found');
        }
        return this.withIcons(socialLink);
    }
    async create(dto) {
        await this.media.ensureDatabaseImages([dto.iconMediaId, dto.darkIconMediaId]);
        const row = await this.prisma.socialLink.create({
            data: {
                name: dto.name.trim(),
                platform: dto.platform,
                url: dto.url,
                iconKey: dto.iconKey,
                iconMediaId: dto.iconMediaId ?? null,
                darkIconMediaId: dto.darkIconMediaId ?? null,
                ...(dto.sortOrder === undefined ? {} : { sortOrder: dto.sortOrder }),
                ...(dto.isVisible === undefined ? {} : { isVisible: dto.isVisible }),
            },
        });
        return this.withIcons(row);
    }
    async update(id, dto) {
        await this.media.ensureDatabaseImages([dto.iconMediaId, dto.darkIconMediaId]);
        const row = await this.prisma.socialLink.update({
            where: { id },
            data: {
                ...(dto.name === undefined ? {} : { name: dto.name.trim() }),
                ...(dto.platform === undefined ? {} : { platform: dto.platform }),
                ...(dto.url === undefined ? {} : { url: dto.url }),
                ...(dto.iconKey === undefined ? {} : { iconKey: dto.iconKey }),
                ...(dto.iconMediaId === undefined ? {} : { iconMediaId: dto.iconMediaId }),
                ...(dto.darkIconMediaId === undefined ? {} : { darkIconMediaId: dto.darkIconMediaId }),
                ...(dto.sortOrder === undefined ? {} : { sortOrder: dto.sortOrder }),
                ...(dto.isVisible === undefined ? {} : { isVisible: dto.isVisible }),
            },
        });
        return this.withIcons(row);
    }
    async delete(id) {
        await this.prisma.socialLink.delete({ where: { id } });
    }
    async reorder(items) {
        const ids = items.map((item) => item.id);
        if (new Set(ids).size !== ids.length) {
            throw new BadRequestException('Reorder items must contain unique ids');
        }
        if (new Set(items.map((item) => item.sortOrder)).size !== items.length) {
            throw new BadRequestException('Reorder items must contain unique sortOrder values');
        }
        await this.prisma.$transaction(items.map((item) => this.prisma.socialLink.update({
            where: { id: item.id },
            data: { sortOrder: item.sortOrder },
        })));
    }
    async withIcons(row) {
        const ids = [row.iconMediaId, row.darkIconMediaId].filter((id) => id !== null);
        const assets = ids.length
            ? await this.prisma.mediaAsset.findMany({ where: { id: { in: ids } } })
            : [];
        const find = (id) => {
            const asset = assets.find((item) => item.id === id);
            return asset ? this.media.toResponse(asset) : null;
        };
        return { ...row, icon: find(row.iconMediaId), darkIcon: find(row.darkIconMediaId) };
    }
};
SocialLinksService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        MediaService])
], SocialLinksService);
export { SocialLinksService };
//# sourceMappingURL=social-links.service.js.map