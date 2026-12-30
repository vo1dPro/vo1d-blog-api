var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsISO8601, IsOptional, IsString, Matches, MaxLength, Min, ValidateIf, Max, } from 'class-validator';
export class CreatePhotoDto {
    originalMediaId;
    thumbnailMediaId;
    alt;
    title;
    description;
    capturedAt;
    isVisible;
    sortOrder;
}
__decorate([
    ApiProperty({ minimum: 1 }),
    IsInt(),
    Max(2_147_483_647),
    Min(1),
    __metadata("design:type", Number)
], CreatePhotoDto.prototype, "originalMediaId", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    IsInt(),
    Max(2_147_483_647),
    Min(1),
    __metadata("design:type", Number)
], CreatePhotoDto.prototype, "thumbnailMediaId", void 0);
__decorate([
    ApiProperty({ maxLength: 500 }),
    IsString(),
    MaxLength(500),
    Matches(/\S/, { message: 'alt must contain at least one non-whitespace character' }),
    __metadata("design:type", String)
], CreatePhotoDto.prototype, "alt", void 0);
__decorate([
    ApiProperty({ maxLength: 200 }),
    IsString(),
    MaxLength(200),
    Matches(/\S/, { message: 'title must contain at least one non-whitespace character' }),
    __metadata("design:type", String)
], CreatePhotoDto.prototype, "title", void 0);
__decorate([
    ApiProperty({ maxLength: 2_000 }),
    IsString(),
    MaxLength(2_000),
    __metadata("design:type", String)
], CreatePhotoDto.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }),
    IsOptional(),
    IsISO8601({ strict: true }),
    Matches(/(?:Z|[+-]\d{2}:\d{2})$/, {
        message: 'Date-time must include a UTC or numeric timezone offset',
    }),
    __metadata("design:type", Object)
], CreatePhotoDto.prototype, "capturedAt", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    ValidateIf((_object, value) => value !== undefined),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreatePhotoDto.prototype, "isVisible", void 0);
__decorate([
    ApiPropertyOptional({ default: 0, minimum: 0 }),
    ValidateIf((_object, value) => value !== undefined),
    IsInt(),
    Max(2_147_483_647),
    Min(0),
    __metadata("design:type", Number)
], CreatePhotoDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=create-photo.dto.js.map