var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { SiteProfileService } from './site-profile.service.js';
import { SiteProfileResponseDto } from '../common/dto/api-response.dto.js';
let SiteProfileController = class SiteProfileController {
    service;
    constructor(service) {
        this.service = service;
    }
    get() {
        return this.service.getPublic();
    }
};
__decorate([
    Get(),
    ApiOkResponse({ type: SiteProfileResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SiteProfileController.prototype, "get", null);
SiteProfileController = __decorate([
    ApiTags('site-profile'),
    Controller({ path: 'site-profile' }),
    __metadata("design:paramtypes", [SiteProfileService])
], SiteProfileController);
export { SiteProfileController };
//# sourceMappingURL=site-profile.controller.js.map