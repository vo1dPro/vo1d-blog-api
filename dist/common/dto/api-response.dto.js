var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { BookMediaResponseDto } from '../../books/dto/book-response.dto.js';
export class MediaResponseDto extends BookMediaResponseDto {
}
export class MediaUploadResponseDto {
    asset;
}
__decorate([
    ApiProperty({ type: MediaResponseDto }),
    __metadata("design:type", MediaResponseDto)
], MediaUploadResponseDto.prototype, "asset", void 0);
export class PhotoUploadResponseDto {
    original;
    thumbnail;
}
__decorate([
    ApiProperty({ type: MediaResponseDto }),
    __metadata("design:type", MediaResponseDto)
], PhotoUploadResponseDto.prototype, "original", void 0);
__decorate([
    ApiProperty({ type: MediaResponseDto }),
    __metadata("design:type", MediaResponseDto)
], PhotoUploadResponseDto.prototype, "thumbnail", void 0);
class PageMetadataDto {
    page;
    pageSize;
    total;
    totalPages;
}
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], PageMetadataDto.prototype, "page", void 0);
__decorate([
    ApiProperty({ minimum: 1, maximum: 50 }),
    __metadata("design:type", Number)
], PageMetadataDto.prototype, "pageSize", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], PageMetadataDto.prototype, "total", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], PageMetadataDto.prototype, "totalPages", void 0);
export class MediaPageResponseDto extends PageMetadataDto {
    items;
}
__decorate([
    ApiProperty({ type: [MediaResponseDto] }),
    __metadata("design:type", Array)
], MediaPageResponseDto.prototype, "items", void 0);
export class SiteProfileResponseDto {
    displayName;
    role;
    heroTitlePrefix;
    heroDescription;
    learningNote;
    footerMessage;
    avatar;
    updatedAt;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SiteProfileResponseDto.prototype, "displayName", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SiteProfileResponseDto.prototype, "role", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SiteProfileResponseDto.prototype, "heroTitlePrefix", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SiteProfileResponseDto.prototype, "heroDescription", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SiteProfileResponseDto.prototype, "learningNote", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SiteProfileResponseDto.prototype, "footerMessage", void 0);
__decorate([
    ApiProperty({ type: MediaResponseDto, nullable: true }),
    __metadata("design:type", Object)
], SiteProfileResponseDto.prototype, "avatar", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], SiteProfileResponseDto.prototype, "updatedAt", void 0);
export class AdminSiteProfileResponseDto extends SiteProfileResponseDto {
    id;
    avatarMediaId;
    createdAt;
}
__decorate([
    ApiProperty({ enum: [1] }),
    __metadata("design:type", Number)
], AdminSiteProfileResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], AdminSiteProfileResponseDto.prototype, "avatarMediaId", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], AdminSiteProfileResponseDto.prototype, "createdAt", void 0);
export class AdminIdentityDto {
    id;
    email;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], AdminIdentityDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ format: 'email' }),
    __metadata("design:type", String)
], AdminIdentityDto.prototype, "email", void 0);
export class LoginResponseDto {
    admin;
    expiresAt;
}
__decorate([
    ApiProperty({ type: AdminIdentityDto }),
    __metadata("design:type", AdminIdentityDto)
], LoginResponseDto.prototype, "admin", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], LoginResponseDto.prototype, "expiresAt", void 0);
export class HealthResponseDto {
    status;
    database;
    timestamp;
}
__decorate([
    ApiProperty({ enum: ['ok'] }),
    __metadata("design:type", String)
], HealthResponseDto.prototype, "status", void 0);
__decorate([
    ApiProperty({ enum: ['up'] }),
    __metadata("design:type", String)
], HealthResponseDto.prototype, "database", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], HealthResponseDto.prototype, "timestamp", void 0);
//# sourceMappingURL=api-response.dto.js.map