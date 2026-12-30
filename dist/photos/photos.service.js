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
let PhotosService = class PhotosService {
    prisma;
    media;
    constructor(prisma, media) {
        this.prisma = prisma;
        this.media = media;
    }
    async findPublic(query) {
        const where = { isVisible: true };
        const [records, total] = await this.prisma.$transaction([
            this.prisma.photo.findMany({
                where,
                include: { originalMedia: true, thumbnailMedia: true },
                orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
                skip: (query.page - 1) * query.pageSize,
                take: query.pageSize,
            }),
            this.prisma.photo.count({ where }),
        ], { isolationLevel: 'RepeatableRead' });
        return {
            items: records.map((record) => this.mapPhoto(record)),
            page: query.page,
            pageSize: query.pageSize,
            total,
            totalPages: Math.ceil(total / query.pageSize),
        };
    }
    async findAllAdmin(query) {
        const where = {};
        const [records, total] = await this.prisma.$transaction([
            this.prisma.photo.findMany({
                where,
                include: { originalMedia: true, thumbnailMedia: true },
                orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
                skip: (query.page - 1) * query.pageSize,
                take: query.pageSize,
            }),
            this.prisma.photo.count({ where }),
        ], { isolationLevel: 'RepeatableRead' });
        return {
            items: records.map((record) => this.mapPhoto(record)),
            page: query.page,
            pageSize: query.pageSize,
            total,
            totalPages: Math.ceil(total / query.pageSize),
        };
    }
    async findOneAdmin(id) {
        const photo = await this.prisma.photo.findUnique({
            where: { id },
            include: { originalMedia: true, thumbnailMedia: true },
        });
        if (photo === null) {
            throw new NotFoundException('Photo not found');
        }
        return this.mapPhoto(photo);
    }
    async create(dto) {
        await this.assertPhotoMediaPair(dto.originalMediaId, dto.thumbnailMediaId);
        const data = {
            originalMediaId: dto.originalMediaId,
            thumbnailMediaId: dto.thumbnailMediaId,
            alt: dto.alt,
            title: dto.title,
            description: dto.description,
            capturedAt: this.toNullableDate(dto.capturedAt),
            isVisible: dto.isVisible ?? true,
            sortOrder: dto.sortOrder ?? 0,
        };
        const photo = await this.prisma.photo.create({
            data,
            include: { originalMedia: true, thumbnailMedia: true },
        });
        return this.mapPhoto(photo);
    }
    async update(id, dto) {
        if (dto.originalMediaId !== undefined || dto.thumbnailMediaId !== undefined) {
            const current = await this.prisma.photo.findUnique({
                where: { id },
                select: { originalMediaId: true, thumbnailMediaId: true },
            });
            if (current === null) {
                throw new NotFoundException('Photo not found');
            }
            await this.assertPhotoMediaPair(dto.originalMediaId ?? current.originalMediaId, dto.thumbnailMediaId ?? current.thumbnailMediaId);
        }
        const data = {};
        if (dto.originalMediaId !== undefined)
            data.originalMediaId = dto.originalMediaId;
        if (dto.thumbnailMediaId !== undefined)
            data.thumbnailMediaId = dto.thumbnailMediaId;
        if (dto.alt !== undefined)
            data.alt = dto.alt;
        if (dto.title !== undefined)
            data.title = dto.title;
        if (dto.description !== undefined)
            data.description = dto.description;
        if (dto.capturedAt !== undefined)
            data.capturedAt = this.toNullableDate(dto.capturedAt);
        if (dto.isVisible !== undefined)
            data.isVisible = dto.isVisible;
        if (dto.sortOrder !== undefined)
            data.sortOrder = dto.sortOrder;
        const photo = await this.prisma.photo.update({
            where: { id },
            data,
            include: { originalMedia: true, thumbnailMedia: true },
        });
        return this.mapPhoto(photo);
    }
    async remove(id) {
        await this.prisma.photo.delete({ where: { id } });
    }
    async reorder(dto) {
        this.assertUniqueReorder(dto);
        const ids = dto.items.map((item) => item.id);
        const existing = await this.prisma.photo.findMany({
            where: { id: { in: ids } },
            select: { id: true },
        });
        if (existing.length !== ids.length) {
            const existingIds = new Set(existing.map((photo) => photo.id));
            const missingIds = ids.filter((id) => !existingIds.has(id));
            throw new NotFoundException(`Photos not found: ${missingIds.join(', ')}`);
        }
        await this.prisma.$transaction(dto.items.map((item) => this.prisma.photo.update({
            where: { id: item.id },
            data: { sortOrder: item.sortOrder },
        })));
    }
    async assertPhotoMediaPair(originalMediaId, thumbnailMediaId) {
        if (originalMediaId === thumbnailMediaId) {
            throw new BadRequestException('Original and thumbnail media assets must be different');
        }
        const [original, thumbnail] = await Promise.all([
            this.prisma.mediaAsset.findUnique({
                where: { id: originalMediaId },
                select: { kind: true },
            }),
            this.prisma.mediaAsset.findUnique({
                where: { id: thumbnailMediaId },
                select: { kind: true },
            }),
        ]);
        if (original === null) {
            throw new NotFoundException('Original media asset not found');
        }
        if (thumbnail === null) {
            throw new NotFoundException('Thumbnail media asset not found');
        }
        if (original.kind !== MediaKind.PHOTO_ORIGINAL) {
            throw new BadRequestException('originalMediaId must reference a PHOTO_ORIGINAL media asset');
        }
        if (thumbnail.kind !== MediaKind.PHOTO_THUMBNAIL) {
            throw new BadRequestException('thumbnailMediaId must reference a PHOTO_THUMBNAIL media asset');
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
    toNullableDate(value) {
        return value === null || value === undefined ? null : new Date(value);
    }
    mapPhoto(photo) {
        return {
            id: photo.id,
            originalMediaId: photo.originalMediaId,
            original: this.mapMedia(photo.originalMedia),
            thumbnailMediaId: photo.thumbnailMediaId,
            thumbnail: this.mapMedia(photo.thumbnailMedia),
            alt: photo.alt,
            title: photo.title,
            description: photo.description,
            capturedAt: photo.capturedAt?.toISOString() ?? null,
            isVisible: photo.isVisible,
            sortOrder: photo.sortOrder,
            createdAt: photo.createdAt.toISOString(),
            updatedAt: photo.updatedAt.toISOString(),
        };
    }
    mapMedia(media) {
        // Database-stored icons have no object-storage copy; share the media URL rules.
        return this.media.toResponse(media);
    }
};
PhotosService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        MediaService])
], PhotosService);
export { PhotosService };
//# sourceMappingURL=photos.service.js.map