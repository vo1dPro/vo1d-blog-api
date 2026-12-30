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
import { IsBoolean, IsInt, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min, ValidateIf, } from 'class-validator';
export class CreateGameDto {
    steamAppId;
    title;
    platform;
    coverMediaId;
    rating;
    playtimeHours;
    usesController;
    likeLevel;
    comment;
    isVisible;
    sortOrder;
}
__decorate([
    ApiPropertyOptional({
        type: Number,
        nullable: true,
        minimum: 1,
        description: 'App ID from the configured owner Steam library; null unlinks',
    }),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(2_147_483_647),
    __metadata("design:type", Object)
], CreateGameDto.prototype, "steamAppId", void 0);
__decorate([
    ApiProperty({ maxLength: 200 }),
    IsString(),
    MaxLength(200),
    Matches(/\S/, { message: 'title must contain at least one non-whitespace character' }),
    __metadata("design:type", String)
], CreateGameDto.prototype, "title", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, maxLength: 100 }),
    IsOptional(),
    IsString(),
    MaxLength(100),
    Matches(/\S/, { message: 'platform must contain at least one non-whitespace character' }),
    __metadata("design:type", Object)
], CreateGameDto.prototype, "platform", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    IsInt(),
    Max(2_147_483_647),
    Min(1),
    __metadata("design:type", Number)
], CreateGameDto.prototype, "coverMediaId", void 0);
__decorate([
    ApiProperty({ minimum: 0, maximum: 10, example: 8.5 }),
    IsNumber({ allowInfinity: false, allowNaN: false, maxDecimalPlaces: 1 }),
    Min(0),
    Max(10),
    __metadata("design:type", Number)
], CreateGameDto.prototype, "rating", void 0);
__decorate([
    ApiProperty({
        minimum: 0,
        description: 'Custom hours: positive values override Steam; 0 uses Steam hours.',
    }),
    IsInt(),
    Max(2_147_483_647),
    Min(0),
    __metadata("design:type", Number)
], CreateGameDto.prototype, "playtimeHours", void 0);
__decorate([
    ApiPropertyOptional({
        default: false,
        description: 'Whether this game is played with a controller',
    }),
    ValidateIf((_object, value) => value !== undefined),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateGameDto.prototype, "usesController", void 0);
__decorate([
    ApiProperty({ minimum: 0, maximum: 5 }),
    IsInt(),
    Min(0),
    Max(5),
    __metadata("design:type", Number)
], CreateGameDto.prototype, "likeLevel", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, maxLength: 5_000 }),
    IsOptional(),
    IsString(),
    MaxLength(5_000),
    Matches(/\S/, { message: 'comment must contain at least one non-whitespace character' }),
    __metadata("design:type", Object)
], CreateGameDto.prototype, "comment", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    ValidateIf((_object, value) => value !== undefined),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateGameDto.prototype, "isVisible", void 0);
__decorate([
    ApiPropertyOptional({ default: 0, minimum: 0 }),
    ValidateIf((_object, value) => value !== undefined),
    IsInt(),
    Max(2_147_483_647),
    Min(0),
    __metadata("design:type", Number)
], CreateGameDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=create-game.dto.js.map