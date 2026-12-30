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
import { Controller, Get, Post, Query, HttpCode, UseGuards } from '@nestjs/common';
import { ApiCookieAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { SteamLibraryPageDto, SteamStatusDto, SteamLinkResultDto } from './steam.dto.js';
import { SteamService } from './steam.service.js';
let SteamController = class SteamController {
    service;
    constructor(service) {
        this.service = service;
    }
    status() {
        return this.service.status();
    }
    library(query) {
        return this.service.library(query);
    }
    sync() {
        return this.service.sync();
    }
    link() {
        return this.service.linkMatches();
    }
};
__decorate([
    Get('status'),
    ApiOkResponse({ type: SteamStatusDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SteamController.prototype, "status", null);
__decorate([
    Get('library'),
    ApiOkResponse({ type: SteamLibraryPageDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", Promise)
], SteamController.prototype, "library", null);
__decorate([
    Post('sync'),
    HttpCode(200),
    ApiOperation({
        summary: 'Sync configured owner library; durable cooldown also applies to manual sync',
    }),
    ApiOkResponse({ type: SteamStatusDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SteamController.prototype, "sync", null);
__decorate([
    Post('link-matches'),
    HttpCode(200),
    ApiOperation({
        summary: 'Link only unique exact normalized titles; preserve existing links and editorial fields',
    }),
    ApiOkResponse({ type: SteamLinkResultDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SteamController.prototype, "link", null);
SteamController = __decorate([
    ApiTags('admin/steam'),
    ApiCookieAuth(),
    UseGuards(SessionAuthGuard),
    Controller('admin/steam'),
    __metadata("design:paramtypes", [SteamService])
], SteamController);
export { SteamController };
//# sourceMappingURL=steam.controller.js.map