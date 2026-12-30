var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { AuthModule } from '../auth/auth.module.js';
import { AppConfigService } from '../config/app-config.service.js';
import { AdminMediaController } from './admin-media.controller.js';
import { MediaService } from './media.service.js';
import { StorageService } from './storage.service.js';
import { MediaController } from './media.controller.js';
let MediaModule = class MediaModule {
};
MediaModule = __decorate([
    Module({
        imports: [
            AuthModule,
            MulterModule.registerAsync({
                inject: [AppConfigService],
                useFactory: (config) => ({
                    storage: memoryStorage(),
                    limits: { fileSize: config.mediaMaxUploadBytes, files: 1 },
                }),
            }),
        ],
        controllers: [AdminMediaController, MediaController],
        providers: [MediaService, StorageService],
        exports: [MediaService, StorageService],
    })
], MediaModule);
export { MediaModule };
//# sourceMappingURL=media.module.js.map