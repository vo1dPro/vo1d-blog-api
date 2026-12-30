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
import { Controller, Get, Param, Req, Res, StreamableFile } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiProduces, ApiTags } from '@nestjs/swagger';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { MediaService } from './media.service.js';
let MediaController = class MediaController {
    media;
    constructor(media) {
        this.media = media;
    }
    async content(params, request, response) {
        const content = await this.media.databaseContent(params.id);
        response.setHeader('ETag', `"${content.sha256}"`);
        response.setHeader('Cache-Control', 'public, max-age=86400');
        response.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
        if (request.fresh) {
            response.status(304);
            return undefined;
        }
        return new StreamableFile(Buffer.from(content.bytes), {
            type: content.media.mimeType,
            length: content.bytes.byteLength,
        });
    }
};
__decorate([
    Get(':id/content'),
    ApiProduces('image/webp', 'image/png', 'image/jpeg'),
    ApiOkResponse({ schema: { type: 'string', format: 'binary' } }),
    ApiNotFoundResponse({ description: 'Database image not found' }),
    __param(0, Param()),
    __param(1, Req()),
    __param(2, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto, Object, Object]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "content", null);
MediaController = __decorate([
    ApiTags('media'),
    Controller('media'),
    __metadata("design:paramtypes", [MediaService])
], MediaController);
export { MediaController };
//# sourceMappingURL=media.controller.js.map