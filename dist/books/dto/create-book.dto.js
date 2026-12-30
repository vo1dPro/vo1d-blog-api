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
import { IsBoolean, IsHexColor, IsInt, IsISO8601, IsOptional, IsString, IsUrl, Matches, Max, MaxLength, Min, ValidateIf, } from 'class-validator';
export class CreateBookDto {
    title;
    author;
    coverMediaId;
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
}
__decorate([
    ApiProperty({ maxLength: 200 }),
    IsString(),
    MaxLength(200),
    Matches(/\S/, { message: 'title must contain at least one non-whitespace character' }),
    __metadata("design:type", String)
], CreateBookDto.prototype, "title", void 0);
__decorate([
    ApiProperty({ maxLength: 200 }),
    IsString(),
    MaxLength(200),
    Matches(/\S/, { message: 'author must contain at least one non-whitespace character' }),
    __metadata("design:type", String)
], CreateBookDto.prototype, "author", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    IsInt(),
    Max(2_147_483_647),
    Min(1),
    __metadata("design:type", Number)
], CreateBookDto.prototype, "coverMediaId", void 0);
__decorate([
    ApiProperty({ example: '#d7a536' }),
    IsHexColor(),
    __metadata("design:type", String)
], CreateBookDto.prototype, "accent", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, maxLength: 100 }),
    IsOptional(),
    IsString(),
    MaxLength(100),
    Matches(/\S/, { message: 'sourceName must contain at least one non-whitespace character' }),
    __metadata("design:type", Object)
], CreateBookDto.prototype, "sourceName", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, example: 'https://example.com/book' }),
    IsOptional(),
    IsUrl({ protocols: ['http', 'https'], require_protocol: true }),
    __metadata("design:type", Object)
], CreateBookDto.prototype, "sourceUrl", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    IsInt(),
    Max(2_147_483_647),
    Min(1),
    __metadata("design:type", Number)
], CreateBookDto.prototype, "readingOrder", void 0);
__decorate([
    ApiPropertyOptional({
        default: '',
        maxLength: 50000,
        description: 'Plain-text reading notes; an empty string clears the notes.',
    }),
    ValidateIf((_object, value) => value !== undefined),
    IsString(),
    MaxLength(50000),
    __metadata("design:type", String)
], CreateBookDto.prototype, "readingNotes", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }),
    IsOptional(),
    IsISO8601({ strict: true }),
    Matches(/(?:Z|[+-]\d{2}:\d{2})$/, {
        message: 'Date-time must include a UTC or numeric timezone offset',
    }),
    __metadata("design:type", Object)
], CreateBookDto.prototype, "lastReadAt", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }),
    IsOptional(),
    IsISO8601({ strict: true }),
    Matches(/(?:Z|[+-]\d{2}:\d{2})$/, {
        message: 'Date-time must include a UTC or numeric timezone offset',
    }),
    __metadata("design:type", Object)
], CreateBookDto.prototype, "startedAt", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }),
    IsOptional(),
    IsISO8601({ strict: true }),
    Matches(/(?:Z|[+-]\d{2}:\d{2})$/, {
        message: 'Date-time must include a UTC or numeric timezone offset',
    }),
    __metadata("design:type", Object)
], CreateBookDto.prototype, "finishedAt", void 0);
__decorate([
    ApiPropertyOptional({ default: 0, minimum: 0, maximum: 100 }),
    ValidateIf((_object, value) => value !== undefined),
    IsInt(),
    Min(0),
    Max(100),
    __metadata("design:type", Number)
], CreateBookDto.prototype, "progress", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    ValidateIf((_object, value) => value !== undefined),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateBookDto.prototype, "isVisible", void 0);
__decorate([
    ApiPropertyOptional({ default: 0, minimum: 0 }),
    ValidateIf((_object, value) => value !== undefined),
    IsInt(),
    Max(2_147_483_647),
    Min(0),
    __metadata("design:type", Number)
], CreateBookDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=create-book.dto.js.map