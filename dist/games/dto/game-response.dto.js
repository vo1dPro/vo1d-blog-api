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
import { SteamGameDto } from '../../steam/steam.dto.js';
export class GameMediaResponseDto {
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
], GameMediaResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ format: 'uri' }),
    __metadata("design:type", String)
], GameMediaResponseDto.prototype, "url", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], GameMediaResponseDto.prototype, "mimeType", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], GameMediaResponseDto.prototype, "sizeBytes", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], GameMediaResponseDto.prototype, "width", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], GameMediaResponseDto.prototype, "height", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], GameMediaResponseDto.prototype, "altText", void 0);
__decorate([
    ApiProperty({ enum: MediaKind }),
    __metadata("design:type", String)
], GameMediaResponseDto.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        type: MediaPaletteDto,
        nullable: true,
        description: 'Colours sampled from the image; null when the asset predates sampling.',
    }),
    __metadata("design:type", Object)
], GameMediaResponseDto.prototype, "palette", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], GameMediaResponseDto.prototype, "createdAt", void 0);
export class GameResponseDto {
    steamAppId;
    steam;
    manualPlaytimeHours;
    id;
    title;
    platform;
    coverMediaId;
    cover;
    rating;
    playtimeHours;
    usesController;
    likeLevel;
    comment;
    isVisible;
    sortOrder;
    createdAt;
    updatedAt;
}
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], GameResponseDto.prototype, "steamAppId", void 0);
__decorate([
    ApiProperty({ type: SteamGameDto, nullable: true }),
    __metadata("design:type", Object)
], GameResponseDto.prototype, "steam", void 0);
__decorate([
    ApiProperty({
        description: 'Custom hours: positive values override Steam; 0 uses Steam. Legacy field name retained for compatibility.',
    }),
    __metadata("design:type", Number)
], GameResponseDto.prototype, "manualPlaytimeHours", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], GameResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], GameResponseDto.prototype, "title", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], GameResponseDto.prototype, "platform", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], GameResponseDto.prototype, "coverMediaId", void 0);
__decorate([
    ApiProperty({ type: GameMediaResponseDto }),
    __metadata("design:type", GameMediaResponseDto)
], GameResponseDto.prototype, "cover", void 0);
__decorate([
    ApiProperty({ minimum: 0, maximum: 10 }),
    __metadata("design:type", Number)
], GameResponseDto.prototype, "rating", void 0);
__decorate([
    ApiProperty({
        minimum: 0,
        description: 'Effective display hours: custom hours when positive, otherwise aggregated Steam minutes rounded down to hours, or 0 when unavailable. Never add custom and Steam hours.',
    }),
    __metadata("design:type", Number)
], GameResponseDto.prototype, "playtimeHours", void 0);
__decorate([
    ApiProperty({ default: false }),
    __metadata("design:type", Boolean)
], GameResponseDto.prototype, "usesController", void 0);
__decorate([
    ApiProperty({ minimum: 0, maximum: 5 }),
    __metadata("design:type", Number)
], GameResponseDto.prototype, "likeLevel", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], GameResponseDto.prototype, "comment", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], GameResponseDto.prototype, "isVisible", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], GameResponseDto.prototype, "sortOrder", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "updatedAt", void 0);
export class GamePageResponseDto {
    items;
    page;
    pageSize;
    total;
    totalPages;
}
__decorate([
    ApiProperty({ type: [GameResponseDto] }),
    __metadata("design:type", Array)
], GamePageResponseDto.prototype, "items", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], GamePageResponseDto.prototype, "page", void 0);
__decorate([
    ApiProperty({ minimum: 1, maximum: 50 }),
    __metadata("design:type", Number)
], GamePageResponseDto.prototype, "pageSize", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], GamePageResponseDto.prototype, "total", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], GamePageResponseDto.prototype, "totalPages", void 0);
//# sourceMappingURL=game-response.dto.js.map