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
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Query, UploadedFile, UseGuards, UseInterceptors, } from '@nestjs/common';
import { ApiBody, ApiConsumes, ApiCookieAuth, ApiCreatedResponse, ApiNoContentResponse, ApiTags, ApiOkResponse, ApiExtraModels, getSchemaPath, } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { UploadMediaDto } from './dto/upload-media.dto.js';
import { MediaService } from './media.service.js';
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { MediaPageResponseDto, MediaUploadResponseDto, PhotoUploadResponseDto, } from '../common/dto/api-response.dto.js';
let AdminMediaController = class AdminMediaController {
    mediaService;
    constructor(mediaService) {
        this.mediaService = mediaService;
    }
    list(query) {
        return this.mediaService.list(query);
    }
    upload(file, query) {
        return this.mediaService.upload(file, query.purpose, query.altText);
    }
    delete(params) {
        return this.mediaService.deleteUnreferenced(params.id);
    }
};
__decorate([
    Get(),
    ApiOkResponse({ type: MediaPageResponseDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", Promise)
], AdminMediaController.prototype, "list", null);
__decorate([
    Post('images'),
    UseInterceptors(FileInterceptor('file')),
    ApiConsumes('multipart/form-data'),
    ApiBody({
        schema: {
            type: 'object',
            required: ['file'],
            properties: {
                file: { type: 'string', format: 'binary' },
                purpose: { type: 'string', enum: ['IMAGE', 'PHOTO', 'ICON'], default: 'IMAGE' },
                altText: { type: 'string', maxLength: 500 },
            },
        },
    }),
    ApiCreatedResponse({
        schema: {
            oneOf: [
                { $ref: getSchemaPath(MediaUploadResponseDto) },
                { $ref: getSchemaPath(PhotoUploadResponseDto) },
            ],
        },
    }),
    __param(0, UploadedFile()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UploadMediaDto]),
    __metadata("design:returntype", Promise)
], AdminMediaController.prototype, "upload", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiNoContentResponse({ description: 'Unreferenced media asset deleted' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminMediaController.prototype, "delete", null);
AdminMediaController = __decorate([
    ApiTags('admin/media'),
    ApiExtraModels(MediaUploadResponseDto, PhotoUploadResponseDto),
    ApiCookieAuth(),
    UseGuards(SessionAuthGuard),
    Controller({ path: 'admin/media' }),
    __metadata("design:paramtypes", [MediaService])
], AdminMediaController);
export { AdminMediaController };
//# sourceMappingURL=admin-media.controller.js.map