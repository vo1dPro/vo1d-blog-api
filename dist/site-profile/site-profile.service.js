var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import { MediaService } from '../media/media.service.js';
const PROFILE_ID = 1;
let SiteProfileService = class SiteProfileService {
    prisma;
    mediaService;
    constructor(prisma, mediaService) {
        this.prisma = prisma;
        this.mediaService = mediaService;
    }
    async getPublic() {
        const profile = await this.prisma.siteProfile.findUnique({
            where: { id: PROFILE_ID },
            include: { avatarMedia: true },
        });
        if (profile === null) {
            throw new NotFoundException('Site profile has not been configured');
        }
        return {
            displayName: profile.displayName,
            role: profile.role,
            heroTitlePrefix: profile.heroTitlePrefix,
            heroDescription: profile.heroDescription,
            learningNote: profile.learningNote,
            footerMessage: profile.footerMessage,
            avatar: profile.avatarMedia === null ? null : this.mediaService.toResponse(profile.avatarMedia),
            updatedAt: profile.updatedAt.toISOString(),
        };
    }
    async getAdmin() {
        const profile = await this.prisma.siteProfile.findUnique({
            where: { id: PROFILE_ID },
            include: { avatarMedia: true },
        });
        if (profile === null) {
            throw new NotFoundException('Site profile has not been configured');
        }
        return {
            id: profile.id,
            displayName: profile.displayName,
            role: profile.role,
            heroTitlePrefix: profile.heroTitlePrefix,
            heroDescription: profile.heroDescription,
            learningNote: profile.learningNote,
            footerMessage: profile.footerMessage,
            avatarMediaId: profile.avatarMediaId,
            avatar: profile.avatarMedia === null ? null : this.mediaService.toResponse(profile.avatarMedia),
            createdAt: profile.createdAt.toISOString(),
            updatedAt: profile.updatedAt.toISOString(),
        };
    }
    async update(input) {
        const existing = await this.prisma.siteProfile.findUnique({ where: { id: PROFILE_ID } });
        if (existing === null) {
            throw new NotFoundException('Site profile has not been configured');
        }
        if (input.avatarMediaId !== undefined && input.avatarMediaId !== null) {
            const media = await this.prisma.mediaAsset.findUnique({ where: { id: input.avatarMediaId } });
            if (media === null) {
                throw new NotFoundException('Avatar media asset not found');
            }
        }
        await this.prisma.siteProfile.update({ where: { id: PROFILE_ID }, data: input });
        return this.getAdmin();
    }
};
SiteProfileService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        MediaService])
], SiteProfileService);
export { SiteProfileService };
//# sourceMappingURL=site-profile.service.js.map