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
import { MediaResponseDto } from '../../common/dto/api-response.dto.js';
export class SocialLinkResponseDto {
    id;
    name;
    platform;
    url;
    iconKey;
    iconMediaId;
    darkIconMediaId;
    icon;
    darkIcon;
    sortOrder;
    isVisible;
    createdAt;
    updatedAt;
    static fromModel(socialLink) {
        return {
            id: socialLink.id,
            name: socialLink.name,
            platform: socialLink.platform,
            url: socialLink.url,
            iconKey: socialLink.iconKey,
            iconMediaId: socialLink.iconMediaId,
            darkIconMediaId: socialLink.darkIconMediaId,
            icon: socialLink.icon,
            darkIcon: socialLink.darkIcon,
            sortOrder: socialLink.sortOrder,
            isVisible: socialLink.isVisible,
            createdAt: socialLink.createdAt.toISOString(),
            updatedAt: socialLink.updatedAt.toISOString(),
        };
    }
}
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], SocialLinkResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ example: 'GitHub' }),
    __metadata("design:type", String)
], SocialLinkResponseDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ example: 'github' }),
    __metadata("design:type", String)
], SocialLinkResponseDto.prototype, "platform", void 0);
__decorate([
    ApiProperty({ example: 'https://github.com/vo1dPro', format: 'uri' }),
    __metadata("design:type", String)
], SocialLinkResponseDto.prototype, "url", void 0);
__decorate([
    ApiProperty({ example: 'github' }),
    __metadata("design:type", String)
], SocialLinkResponseDto.prototype, "iconKey", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], SocialLinkResponseDto.prototype, "iconMediaId", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], SocialLinkResponseDto.prototype, "darkIconMediaId", void 0);
__decorate([
    ApiProperty({ type: MediaResponseDto, nullable: true }),
    __metadata("design:type", Object)
], SocialLinkResponseDto.prototype, "icon", void 0);
__decorate([
    ApiProperty({ type: MediaResponseDto, nullable: true }),
    __metadata("design:type", Object)
], SocialLinkResponseDto.prototype, "darkIcon", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], SocialLinkResponseDto.prototype, "sortOrder", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SocialLinkResponseDto.prototype, "isVisible", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], SocialLinkResponseDto.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], SocialLinkResponseDto.prototype, "updatedAt", void 0);
export class SocialLinkPageResponseDto {
    items;
    page;
    pageSize;
    total;
    totalPages;
}
__decorate([
    ApiProperty({ type: [SocialLinkResponseDto] }),
    __metadata("design:type", Array)
], SocialLinkPageResponseDto.prototype, "items", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], SocialLinkPageResponseDto.prototype, "page", void 0);
__decorate([
    ApiProperty({ minimum: 1, maximum: 50 }),
    __metadata("design:type", Number)
], SocialLinkPageResponseDto.prototype, "pageSize", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], SocialLinkPageResponseDto.prototype, "total", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], SocialLinkPageResponseDto.prototype, "totalPages", void 0);
//# sourceMappingURL=social-link-response.dto.js.map