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
import { MediaKind } from '../../generated/prisma/enums.js';
import { MediaPaletteDto } from '../../media/dto/media-palette.dto.js';
export class PhotoMediaResponseDto {
    id;
    url;
    mimeType;
    sizeBytes;
    width;
    height;
    altText;
    kind;
    palette;
    createdAt;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PhotoMediaResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ format: 'uri' }),
    __metadata("design:type", String)
], PhotoMediaResponseDto.prototype, "url", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PhotoMediaResponseDto.prototype, "mimeType", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], PhotoMediaResponseDto.prototype, "sizeBytes", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], PhotoMediaResponseDto.prototype, "width", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], PhotoMediaResponseDto.prototype, "height", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PhotoMediaResponseDto.prototype, "altText", void 0);
__decorate([
    ApiProperty({ enum: MediaKind }),
    __metadata("design:type", String)
], PhotoMediaResponseDto.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        type: MediaPaletteDto,
        nullable: true,
        description: 'Colours sampled from the image; null when the asset predates sampling.',
    }),
    __metadata("design:type", Object)
], PhotoMediaResponseDto.prototype, "palette", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], PhotoMediaResponseDto.prototype, "createdAt", void 0);
export class PhotoResponseDto {
    id;
    originalMediaId;
    original;
    thumbnailMediaId;
    thumbnail;
    alt;
    title;
    description;
    capturedAt;
    isVisible;
    sortOrder;
    createdAt;
    updatedAt;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PhotoResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PhotoResponseDto.prototype, "originalMediaId", void 0);
__decorate([
    ApiProperty({ type: PhotoMediaResponseDto }),
    __metadata("design:type", PhotoMediaResponseDto)
], PhotoResponseDto.prototype, "original", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PhotoResponseDto.prototype, "thumbnailMediaId", void 0);
__decorate([
    ApiProperty({ type: PhotoMediaResponseDto }),
    __metadata("design:type", PhotoMediaResponseDto)
], PhotoResponseDto.prototype, "thumbnail", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PhotoResponseDto.prototype, "alt", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PhotoResponseDto.prototype, "title", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PhotoResponseDto.prototype, "description", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], PhotoResponseDto.prototype, "capturedAt", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], PhotoResponseDto.prototype, "isVisible", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], PhotoResponseDto.prototype, "sortOrder", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], PhotoResponseDto.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], PhotoResponseDto.prototype, "updatedAt", void 0);
export class PhotoPageResponseDto {
    items;
    page;
    pageSize;
    total;
    totalPages;
}
__decorate([
    ApiProperty({ type: [PhotoResponseDto] }),
    __metadata("design:type", Array)
], PhotoPageResponseDto.prototype, "items", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], PhotoPageResponseDto.prototype, "page", void 0);
__decorate([
    ApiProperty({ minimum: 1, maximum: 50 }),
    __metadata("design:type", Number)
], PhotoPageResponseDto.prototype, "pageSize", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], PhotoPageResponseDto.prototype, "total", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], PhotoPageResponseDto.prototype, "totalPages", void 0);
//# sourceMappingURL=photo-response.dto.js.map