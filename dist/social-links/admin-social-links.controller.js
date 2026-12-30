var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, UseGuards, } from '@nestjs/common';
import { ApiBadRequestResponse, ApiCookieAuth, ApiCreatedResponse, ApiNoContentResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse, } from '@nestjs/swagger';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { CreateSocialLinkDto } from './dto/create-social-link.dto.js';
import { SocialLinkPageResponseDto, SocialLinkResponseDto, } from './dto/social-link-response.dto.js';
import { UpdateSocialLinkDto } from './dto/update-social-link.dto.js';
import { SocialLinksService } from './social-links.service.js';
let AdminSocialLinksController = class AdminSocialLinksController {
    socialLinksService;
    constructor(socialLinksService) {
        this.socialLinksService = socialLinksService;
    }
    async list(query) {
        const socialLinks = await this.socialLinksService.listAdmin(query);
        return {
            ...socialLinks,
            items: socialLinks.items.map((socialLink) => SocialLinkResponseDto.fromModel(socialLink)),
        };
    }
    async get(params) {
        return SocialLinkResponseDto.fromModel(await this.socialLinksService.findOne(params.id));
    }
    async create(body) {
        return SocialLinkResponseDto.fromModel(await this.socialLinksService.create(body));
    }
    async reorder(body) {
        await this.socialLinksService.reorder(body.items);
    }
    async update(params, body) {
        return SocialLinkResponseDto.fromModel(await this.socialLinksService.update(params.id, body));
    }
    async delete(params) {
        await this.socialLinksService.delete(params.id);
    }
};
__decorate([
    Get(),
    ApiOperation({ summary: 'List all social links for administration' }),
    ApiOkResponse({ type: SocialLinkPageResponseDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", Promise)
], AdminSocialLinksController.prototype, "list", null);
__decorate([
    Get(':id'),
    ApiOperation({ summary: 'Get a social link by id' }),
    ApiOkResponse({ type: SocialLinkResponseDto }),
    ApiNotFoundResponse({ description: 'Social link not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminSocialLinksController.prototype, "get", null);
__decorate([
    Post(),
    ApiOperation({ summary: 'Create a social link' }),
    ApiCreatedResponse({ type: SocialLinkResponseDto }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateSocialLinkDto]),
    __metadata("design:returntype", Promise)
], AdminSocialLinksController.prototype, "create", null);
__decorate([
    Patch('reorder'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Update social-link sort positions in one transaction' }),
    ApiNoContentResponse({ description: 'Display positions updated atomically' }),
    ApiBadRequestResponse({ description: 'The reorder payload is invalid' }),
    ApiNotFoundResponse({ description: 'A social-link id was not found' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ReorderDto]),
    __metadata("design:returntype", Promise)
], AdminSocialLinksController.prototype, "reorder", null);
__decorate([
    Patch(':id'),
    ApiOperation({ summary: 'Update a social link' }),
    ApiOkResponse({ type: SocialLinkResponseDto }),
    ApiNotFoundResponse({ description: 'Social link not found' }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto,
        UpdateSocialLinkDto]),
    __metadata("design:returntype", Promise)
], AdminSocialLinksController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Delete a social link' }),
    ApiNoContentResponse({ description: 'Social link deleted' }),
    ApiNotFoundResponse({ description: 'Social link not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminSocialLinksController.prototype, "delete", null);
AdminSocialLinksController = __decorate([
    ApiTags('admin/social-links'),
    ApiCookieAuth(),
    ApiUnauthorizedResponse({ description: 'Administrator session is missing or expired' }),
    UseGuards(SessionAuthGuard),
    Controller({ path: 'admin/social-links' }),
    __metadata("design:paramtypes", [SocialLinksService])
], AdminSocialLinksController);
export { AdminSocialLinksController };
//# sourceMappingURL=admin-social-links.controller.js.map