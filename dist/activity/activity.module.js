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
import { Controller, Get, Post, Body, Headers, HttpCode, Module } from '@nestjs/common';
import { IsInt, Max, Min } from 'class-validator';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import { ActivityService } from './activity.service.js';
class UsageDto {
    total;
}
__decorate([
    IsInt(),
    Min(0),
    Max(Number.MAX_SAFE_INTEGER),
    __metadata("design:type", Number)
], UsageDto.prototype, "total", void 0);
let ActivityController = class ActivityController {
    service;
    constructor(service) {
        this.service = service;
    }
    read() {
        return this.service.read();
    }
    upload(authorization, body) {
        return this.service.upload(authorization, body.total);
    }
};
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "read", null);
__decorate([
    ApiExcludeEndpoint(),
    Post('usage'),
    HttpCode(204),
    __param(0, Headers('authorization')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UsageDto]),
    __metadata("design:returntype", void 0)
], ActivityController.prototype, "upload", null);
ActivityController = __decorate([
    Controller('activity'),
    __metadata("design:paramtypes", [ActivityService])
], ActivityController);
let ActivityModule = class ActivityModule {
};
ActivityModule = __decorate([
    Module({ providers: [ActivityService], controllers: [ActivityController] })
], ActivityModule);
export { ActivityModule };
//# sourceMappingURL=activity.module.js.map