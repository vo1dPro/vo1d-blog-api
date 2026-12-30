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
export class BookMediaResponseDto {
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
], BookMediaResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ format: 'uri' }),
    __metadata("design:type", String)
], BookMediaResponseDto.prototype, "url", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], BookMediaResponseDto.prototype, "mimeType", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], BookMediaResponseDto.prototype, "sizeBytes", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], BookMediaResponseDto.prototype, "width", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], BookMediaResponseDto.prototype, "height", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], BookMediaResponseDto.prototype, "altText", void 0);
__decorate([
    ApiProperty({ enum: MediaKind }),
    __metadata("design:type", String)
], BookMediaResponseDto.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        type: MediaPaletteDto,
        nullable: true,
        description: 'Colours sampled from the image; null when the asset predates sampling.',
    }),
    __metadata("design:type", Object)
], BookMediaResponseDto.prototype, "palette", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], BookMediaResponseDto.prototype, "createdAt", void 0);
export class BookResponseDto {
    id;
    title;
    author;
    coverMediaId;
    cover;
    accent;
    sourceName;
    sourceUrl;
    readingOrder;
    readingNotes;
    lastReadAt;
    startedAt;
    finishedAt;
    progress;
    isVisible;
    sortOrder;
    createdAt;
    updatedAt;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], BookResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], BookResponseDto.prototype, "title", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], BookResponseDto.prototype, "author", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], BookResponseDto.prototype, "coverMediaId", void 0);
__decorate([
    ApiProperty({ type: BookMediaResponseDto }),
    __metadata("design:type", BookMediaResponseDto)
], BookResponseDto.prototype, "cover", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], BookResponseDto.prototype, "accent", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], BookResponseDto.prototype, "sourceName", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'uri' }),
    __metadata("design:type", Object)
], BookResponseDto.prototype, "sourceUrl", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], BookResponseDto.prototype, "readingOrder", void 0);
__decorate([
    ApiProperty({ maxLength: 50000 }),
    __metadata("design:type", String)
], BookResponseDto.prototype, "readingNotes", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], BookResponseDto.prototype, "lastReadAt", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], BookResponseDto.prototype, "startedAt", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], BookResponseDto.prototype, "finishedAt", void 0);
__decorate([
    ApiProperty({ minimum: 0, maximum: 100 }),
    __metadata("design:type", Number)
], BookResponseDto.prototype, "progress", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], BookResponseDto.prototype, "isVisible", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], BookResponseDto.prototype, "sortOrder", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], BookResponseDto.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], BookResponseDto.prototype, "updatedAt", void 0);
export class BookPageResponseDto {
    items;
    page;
    pageSize;
    total;
    totalPages;
}
__decorate([
    ApiProperty({ type: [BookResponseDto] }),
    __metadata("design:type", Array)
], BookPageResponseDto.prototype, "items", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], BookPageResponseDto.prototype, "page", void 0);
__decorate([
    ApiProperty({ minimum: 1, maximum: 50 }),
    __metadata("design:type", Number)
], BookPageResponseDto.prototype, "pageSize", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], BookPageResponseDto.prototype, "total", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], BookPageResponseDto.prototype, "totalPages", void 0);
//# sourceMappingURL=book-response.dto.js.map