var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { MediaModule } from '../media/media.module.js';
import { AdminPhotosController } from './admin-photos.controller.js';
import { PhotosController } from './photos.controller.js';
import { PhotosService } from './photos.service.js';
let PhotosModule = class PhotosModule {
};
PhotosModule = __decorate([
    Module({
        imports: [AuthModule, MediaModule],
        controllers: [PhotosController, AdminPhotosController],
        providers: [PhotosService],
        exports: [PhotosService],
    })
], PhotosModule);
export { PhotosModule };
//# sourceMappingURL=photos.module.js.map