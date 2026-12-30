var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { MediaModule } from '../media/media.module.js';
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { AdminSocialLinksController } from './admin-social-links.controller.js';
import { SocialLinksController } from './social-links.controller.js';
import { SocialLinksService } from './social-links.service.js';
let SocialLinksModule = class SocialLinksModule {
};
SocialLinksModule = __decorate([
    Module({
        imports: [AuthModule, MediaModule],
        controllers: [SocialLinksController, AdminSocialLinksController],
        providers: [SocialLinksService],
        exports: [SocialLinksService],
    })
], SocialLinksModule);
export { SocialLinksModule };
//# sourceMappingURL=social-links.module.js.map