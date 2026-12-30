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
import { CreatePhotoDto } from './dto/create-photo.dto.js';
import { PhotoPageResponseDto, PhotoResponseDto } from './dto/photo-response.dto.js';
import { UpdatePhotoDto } from './dto/update-photo.dto.js';
import { PhotosService } from './photos.service.js';
let AdminPhotosController = class AdminPhotosController {
    photosService;
    constructor(photosService) {
        this.photosService = photosService;
    }
    findAll(query) {
        return this.photosService.findAllAdmin(query);
    }
    reorder(body) {
        return this.photosService.reorder(body);
    }
    create(body) {
        return this.photosService.create(body);
    }
    findOne(params) {
        return this.photosService.findOneAdmin(params.id);
    }
    update(params, body) {
        return this.photosService.update(params.id, body);
    }
    remove(params) {
        return this.photosService.remove(params.id);
    }
};
__decorate([
    Get(),
    ApiOperation({ summary: 'List all photos, including hidden records' }),
    ApiOkResponse({ type: PhotoPageResponseDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", Promise)
], AdminPhotosController.prototype, "findAll", null);
__decorate([
    Patch('reorder'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Atomically update photo display positions' }),
    ApiNoContentResponse({ description: 'Photo display positions updated' }),
    ApiBadRequestResponse({ description: 'Duplicate IDs or display positions' }),
    ApiNotFoundResponse({ description: 'At least one photo does not exist' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ReorderDto]),
    __metadata("design:returntype", Promise)
], AdminPhotosController.prototype, "reorder", null);
__decorate([
    Post(),
    ApiOperation({ summary: 'Create a photo' }),
    ApiCreatedResponse({ type: PhotoResponseDto }),
    ApiBadRequestResponse({ description: 'Input or media relationship is invalid' }),
    ApiNotFoundResponse({ description: 'Original or thumbnail media asset not found' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreatePhotoDto]),
    __metadata("design:returntype", Promise)
], AdminPhotosController.prototype, "create", null);
__decorate([
    Get(':id'),
    ApiOperation({ summary: 'Get one photo for administration' }),
    ApiOkResponse({ type: PhotoResponseDto }),
    ApiNotFoundResponse({ description: 'Photo not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminPhotosController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiOperation({ summary: 'Update a photo' }),
    ApiOkResponse({ type: PhotoResponseDto }),
    ApiBadRequestResponse({ description: 'Input or media relationship is invalid' }),
    ApiNotFoundResponse({ description: 'Photo or media asset not found' }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto, UpdatePhotoDto]),
    __metadata("design:returntype", Promise)
], AdminPhotosController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Delete a photo' }),
    ApiNoContentResponse({ description: 'Photo deleted' }),
    ApiNotFoundResponse({ description: 'Photo not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminPhotosController.prototype, "remove", null);
AdminPhotosController = __decorate([
    ApiTags('admin/photos'),
    ApiCookieAuth(),
    ApiUnauthorizedResponse({ description: 'A valid administrator session is required' }),
    UseGuards(SessionAuthGuard),
    Controller({ path: 'admin/photos' }),
    __metadata("design:paramtypes", [PhotosService])
], AdminPhotosController);
export { AdminPhotosController };
//# sourceMappingURL=admin-photos.controller.js.map