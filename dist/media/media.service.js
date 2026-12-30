var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MediaService_1;
import { createHash, randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, Logger, NotFoundException, } from '@nestjs/common';
import { fileTypeFromBuffer } from 'file-type';
import sharp from 'sharp';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { MediaKind, Prisma } from '../generated/prisma/client.js';
import { StorageService } from './storage.service.js';
import { extractImagePalette, imagePaletteJson, readImagePalette, } from './palette.js';
import { nullableText } from '../common/text.js';
const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const DATABASE_IMAGE_MAX_BYTES = 10 * 1024 * 1024;
let MediaService = MediaService_1 = class MediaService {
    prisma;
    storage;
    config;
    logger = new Logger(MediaService_1.name);
    constructor(prisma, storage, config) {
        this.prisma = prisma;
        this.storage = storage;
        this.config = config;
    }
    toResponse(asset) {
        return {
            id: asset.id,
            url: asset.storage === 'DATABASE'
                ? `${this.config.apiPublicBaseUrl}/media/${asset.id}/content`
                : `${this.config.mediaPublicBaseUrl}/${asset.objectKey}`,
            mimeType: asset.mimeType,
            sizeBytes: asset.sizeBytes,
            width: asset.width,
            height: asset.height,
            altText: asset.altText,
            kind: asset.kind,
            palette: readImagePalette(asset.palette),
            createdAt: asset.createdAt.toISOString(),
        };
    }
    async list(query) {
        const [assets, total] = await this.prisma.$transaction([
            this.prisma.mediaAsset.findMany({
                orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
                take: query.pageSize,
                skip: (query.page - 1) * query.pageSize,
            }),
            this.prisma.mediaAsset.count(),
        ], { isolationLevel: 'RepeatableRead' });
        return {
            items: assets.map((asset) => this.toResponse(asset)),
            total,
            page: query.page,
            pageSize: query.pageSize,
            totalPages: Math.ceil(total / query.pageSize),
        };
    }
    async upload(file, purpose, altText) {
        if (file === undefined) {
            throw new BadRequestException('An image file is required');
        }
        if (file.size > this.config.mediaMaxUploadBytes) {
            throw new BadRequestException('Image exceeds the configured upload size limit');
        }
        await this.validateFile(file);
        const processed = purpose === 'PHOTO'
            ? await Promise.all([
                this.processImage(file.buffer, MediaKind.PHOTO_ORIGINAL, 2560, 90),
                this.processImage(file.buffer, MediaKind.PHOTO_THUMBNAIL, 640, 80),
            ])
            : [
                await this.processImage(file.buffer, MediaKind.IMAGE, purpose === 'ICON' ? 512 : 2560, 88, purpose === 'ICON'),
            ];
        const uploadedKeys = [];
        try {
            for (const image of processed) {
                if (purpose === 'ICON')
                    continue;
                uploadedKeys.push(image.objectKey);
                await this.storage.putObject(image.objectKey, image.buffer, 'image/webp');
            }
            const assets = await this.prisma.$transaction(processed.map((image) => this.prisma.mediaAsset.create({
                data: {
                    objectKey: image.objectKey,
                    mimeType: 'image/webp',
                    sizeBytes: image.buffer.byteLength,
                    width: image.width,
                    height: image.height,
                    altText: nullableText(altText),
                    kind: image.kind,
                    ...(image.palette ? { palette: imagePaletteJson(image.palette) } : {}),
                    ...(purpose === 'ICON'
                        ? {
                            storage: 'DATABASE',
                            content: {
                                create: {
                                    bytes: Uint8Array.from(image.buffer),
                                    sha256: createHash('sha256').update(image.buffer).digest('hex'),
                                },
                            },
                        }
                        : {}),
                },
            })));
            const first = assets[0];
            if (first === undefined) {
                throw new InternalServerErrorException('No media asset was created');
            }
            if (purpose !== 'PHOTO') {
                return { asset: this.toResponse(first) };
            }
            const second = assets[1];
            if (second === undefined) {
                throw new InternalServerErrorException('Photo thumbnail was not created');
            }
            return { original: this.toResponse(first), thumbnail: this.toResponse(second) };
        }
        catch (error) {
            const cleanup = await Promise.allSettled(uploadedKeys.map((key) => this.storage.deleteObject(key)));
            cleanup.forEach((result, index) => {
                if (result.status === 'rejected')
                    this.logger.error(`Orphan cleanup required: ${uploadedKeys[index] ?? 'unknown key'}`);
            });
            throw error;
        }
    }
    async assertImageReferences(ids) {
        for (const id of new Set(ids)) {
            if (id == null)
                continue;
            const asset = await this.prisma.mediaAsset.findUnique({ where: { id } });
            if (asset?.kind !== MediaKind.IMAGE)
                throw new BadRequestException('Icon must reference an existing IMAGE asset');
        }
    }
    async databaseContent(id) {
        const content = await this.prisma.mediaContent.findUnique({
            where: { mediaId: id },
            include: { media: true },
        });
        if (content?.media.storage !== 'DATABASE') {
            throw new NotFoundException('Database image not found');
        }
        return content;
    }
    /** Preserve media IDs and exact pixels when an existing library image becomes an icon. */
    async ensureDatabaseImages(ids, checkOnly = false) {
        await this.assertImageReferences(ids);
        const result = { existing: 0, migrated: 0, pending: 0 };
        for (const id of new Set(ids)) {
            if (id == null)
                continue;
            const asset = await this.prisma.mediaAsset.findUniqueOrThrow({ where: { id } });
            if (asset.storage === 'DATABASE') {
                const content = await this.databaseContent(id);
                if (content.bytes.byteLength !== asset.sizeBytes ||
                    createHash('sha256').update(content.bytes).digest('hex') !== content.sha256) {
                    throw new ConflictException('Database image integrity check failed');
                }
                result.existing += 1;
                continue;
            }
            const bytes = await this.storage.getObject(asset.objectKey, DATABASE_IMAGE_MAX_BYTES);
            const detected = await fileTypeFromBuffer(bytes);
            if (bytes.byteLength !== asset.sizeBytes ||
                !detected ||
                !ALLOWED_MIME_TYPES.has(detected.mime) ||
                detected.mime !== asset.mimeType) {
                throw new ConflictException('Stored image does not match its database metadata');
            }
            const metadata = await sharp(bytes, {
                failOn: 'error',
                limitInputPixels: 80_000_000,
            }).metadata();
            if (metadata.width !== asset.width || metadata.height !== asset.height) {
                throw new ConflictException('Stored image dimensions do not match its database metadata');
            }
            if (checkOnly) {
                result.pending += 1;
                continue;
            }
            const sha256 = createHash('sha256').update(bytes).digest('hex');
            await this.prisma.$transaction(async (tx) => {
                // A repeated/concurrent migration keeps the first committed image content.
                const content = await tx.mediaContent.upsert({
                    where: { mediaId: id },
                    create: { mediaId: id, bytes: Uint8Array.from(bytes), sha256 },
                    update: {},
                });
                if (content.sha256 !== sha256)
                    throw new ConflictException('Icon changed during migration');
                await tx.mediaAsset.update({ where: { id }, data: { storage: 'DATABASE' } });
            });
            // Existing MinIO objects are deliberately retained for rollback; never delete shared originals.
            result.migrated += 1;
        }
        return result;
    }
    async deleteUnreferenced(id) {
        const asset = await this.prisma.mediaAsset.findUnique({ where: { id } });
        if (asset === null) {
            throw new NotFoundException('Media asset not found');
        }
        const [avatars, articles, books, games, photoOriginals, photoThumbnails, skills, socials] = await this.prisma.$transaction([
            this.prisma.siteProfile.count({ where: { avatarMediaId: id } }),
            this.prisma.article.count({ where: { coverMediaId: id } }),
            this.prisma.book.count({ where: { coverMediaId: id } }),
            this.prisma.game.count({ where: { coverMediaId: id } }),
            this.prisma.photo.count({ where: { originalMediaId: id } }),
            this.prisma.photo.count({ where: { thumbnailMediaId: id } }),
            this.prisma.skill.count({ where: { OR: [{ iconMediaId: id }, { darkIconMediaId: id }] } }),
            this.prisma.socialLink.count({
                where: { OR: [{ iconMediaId: id }, { darkIconMediaId: id }] },
            }),
        ]);
        const references = avatars + articles + books + games + photoOriginals + photoThumbnails + skills + socials;
        if (references > 0) {
            throw new ConflictException('Media asset is still referenced');
        }
        await this.prisma.mediaAsset.delete({ where: { id } });
        if (asset.storage === 'DATABASE')
            return;
        try {
            await this.storage.deleteObject(asset.objectKey);
        }
        catch (error) {
            this.logger.error(`Orphan cleanup required: ${asset.objectKey}`);
            throw new InternalServerErrorException('Database record removed; storage cleanup failed and was logged for retry', { cause: error });
        }
    }
    /** Samples colours for assets uploaded before palettes existed; failures are reported, not thrown. */
    async backfillPalettes(checkOnly = false) {
        const assets = await this.prisma.mediaAsset.findMany({
            where: { palette: { equals: Prisma.DbNull } },
            orderBy: { id: 'asc' },
        });
        const result = { pending: assets.length, updated: 0, empty: 0, failed: [] };
        if (checkOnly)
            return result;
        for (const asset of assets) {
            try {
                const bytes = asset.storage === 'DATABASE'
                    ? Buffer.from((await this.databaseContent(asset.id)).bytes)
                    : await this.storage.getObject(asset.objectKey, DATABASE_IMAGE_MAX_BYTES);
                const palette = await extractImagePalette(bytes);
                if (palette === null) {
                    // Fully transparent images have nothing to sample; leave them null for clients' defaults.
                    result.empty += 1;
                    continue;
                }
                await this.prisma.mediaAsset.update({
                    where: { id: asset.id },
                    data: { palette: imagePaletteJson(palette) },
                });
                result.updated += 1;
            }
            catch (error) {
                this.logger.error(`Palette backfill failed for media ${asset.id}`, error);
                result.failed.push(asset.id);
            }
        }
        return result;
    }
    async samplePalette(image) {
        try {
            return await extractImagePalette(image);
        }
        catch (error) {
            // Colour is decorative; an unreadable sample must never block an otherwise valid upload.
            this.logger.warn('Palette sampling failed; storing the image without one', error);
            return null;
        }
    }
    async validateFile(file) {
        const extension = extname(file.originalname).toLocaleLowerCase('en-US');
        if (!ALLOWED_EXTENSIONS.has(extension)) {
            throw new BadRequestException('Only JPEG, PNG and WebP filename extensions are allowed');
        }
        if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
            throw new BadRequestException('Only JPEG, PNG and WebP MIME types are allowed');
        }
        const detected = await fileTypeFromBuffer(file.buffer);
        if (detected === undefined || !ALLOWED_MIME_TYPES.has(detected.mime)) {
            throw new BadRequestException('File signature is not a supported image');
        }
        if (detected.mime !== file.mimetype) {
            throw new BadRequestException('Declared MIME type does not match the file signature');
        }
        const extensionMatches = (detected.mime === 'image/jpeg' && (extension === '.jpg' || extension === '.jpeg')) ||
            (detected.mime === 'image/png' && extension === '.png') ||
            (detected.mime === 'image/webp' && extension === '.webp');
        if (!extensionMatches) {
            throw new BadRequestException('Filename extension does not match the file signature');
        }
    }
    async processImage(source, kind, maxDimension, quality, lossless = false) {
        let output;
        try {
            output = await sharp(source, { failOn: 'error', limitInputPixels: 80_000_000 })
                .rotate()
                .resize({
                width: maxDimension,
                height: maxDimension,
                fit: 'inside',
                withoutEnlargement: true,
            })
                .webp({ quality, lossless })
                .toBuffer();
        }
        catch (error) {
            throw new BadRequestException('Image cannot be decoded safely', { cause: error });
        }
        const metadata = await sharp(output).metadata();
        if (metadata.width === undefined || metadata.height === undefined) {
            throw new BadRequestException('Image dimensions could not be determined');
        }
        const now = new Date();
        const month = String(now.getUTCMonth() + 1).padStart(2, '0');
        return {
            buffer: output,
            width: metadata.width,
            height: metadata.height,
            kind,
            palette: await this.samplePalette(output),
            objectKey: `media/${now.getUTCFullYear()}/${month}/${randomUUID()}.webp`,
        };
    }
};
MediaService = MediaService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        StorageService,
        AppConfigService])
], MediaService);
export { MediaService };
//# sourceMappingURL=media.service.js.map