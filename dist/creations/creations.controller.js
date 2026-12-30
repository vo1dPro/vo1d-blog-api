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
import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query, UseGuards, } from '@nestjs/common';
import { ApiCookieAuth, ApiProperty, ApiTags } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { CreationsService } from './creations.service.js';
class ImportCreationDto {
    url;
}
__decorate([
    ApiProperty({ example: 'https://x.com/vo1dZzz/status/1234567890123456789' }),
    IsString(),
    MaxLength(500),
    __metadata("design:type", String)
], ImportCreationDto.prototype, "url", void 0);
let CreationsController = class CreationsController {
    service;
    constructor(service) {
        this.service = service;
    }
    layout() {
        return this.service.layout();
    }
    feed(query) {
        return this.service.feed(query);
    }
};
__decorate([
    Get('layout'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CreationsController.prototype, "layout", null);
__decorate([
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], CreationsController.prototype, "feed", null);
CreationsController = __decorate([
    ApiTags('creations'),
    Controller('creations'),
    __metadata("design:paramtypes", [CreationsService])
], CreationsController);
export { CreationsController };
let AdminCreationsController = class AdminCreationsController {
    service;
    constructor(service) {
        this.service = service;
    }
    layout() {
        return this.service.layout();
    }
    saveLayout(body) {
        return this.service.saveLayout(body);
    }
    status() {
        return {
            owner: this.service.owner,
            profileUrl: `https://x.com/${this.service.owner}`,
            automaticSync: false,
        };
    }
    list(query) {
        return this.service.list(query);
    }
    importX(body) {
        return this.service.importX(body.url);
    }
    delete(params) {
        return this.service.delete(params.id);
    }
};
__decorate([
    Get('layout'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminCreationsController.prototype, "layout", null);
__decorate([
    Put('layout'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AdminCreationsController.prototype, "saveLayout", null);
__decorate([
    Get('status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminCreationsController.prototype, "status", null);
__decorate([
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], AdminCreationsController.prototype, "list", null);
__decorate([
    Post('import-x'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ImportCreationDto]),
    __metadata("design:returntype", void 0)
], AdminCreationsController.prototype, "importX", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", void 0)
], AdminCreationsController.prototype, "delete", null);
AdminCreationsController = __decorate([
    ApiTags('admin/creations'),
    ApiCookieAuth(),
    UseGuards(SessionAuthGuard),
    Controller('admin/creations'),
    __metadata("design:paramtypes", [CreationsService])
], AdminCreationsController);
export { AdminCreationsController };
//# sourceMappingURL=creations.controller.js.map