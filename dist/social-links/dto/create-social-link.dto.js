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
import { IsBoolean, IsInt, IsString, IsUrl, Matches, MaxLength, Min, ValidateIf, Max, } from 'class-validator';
export class CreateSocialLinkDto {
    name;
    platform;
    url;
    iconKey;
    iconMediaId;
    darkIconMediaId;
    sortOrder;
    isVisible;
}
__decorate([
    ApiProperty({ example: 'GitHub', maxLength: 200 }),
    IsString(),
    MaxLength(200),
    Matches(/\S/u, { message: 'name must not be blank' }),
    __metadata("design:type", String)
], CreateSocialLinkDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ example: 'github', maxLength: 100 }),
    IsString(),
    MaxLength(100),
    Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
        message: 'platform must contain only lowercase letters, numbers, or hyphens',
    }),
    __metadata("design:type", String)
], CreateSocialLinkDto.prototype, "platform", void 0);
__decorate([
    ApiProperty({ example: 'https://github.com/vo1dPro', format: 'uri', maxLength: 2048 }),
    IsString(),
    MaxLength(2048),
    IsUrl({ protocols: ['http', 'https'], require_protocol: true }),
    __metadata("design:type", String)
], CreateSocialLinkDto.prototype, "url", void 0);
__decorate([
    ApiProperty({ example: 'github', maxLength: 100 }),
    IsString(),
    MaxLength(100),
    Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
        message: 'iconKey must contain only lowercase letters, numbers, or hyphens',
    }),
    __metadata("design:type", String)
], CreateSocialLinkDto.prototype, "iconKey", void 0);
__decorate([
    ApiPropertyOptional({ type: Number, nullable: true, minimum: 1 }),
    ValidateIf((_object, value) => value !== undefined && value !== null),
    IsInt(),
    Min(1),
    Max(2_147_483_647),
    __metadata("design:type", Object)
], CreateSocialLinkDto.prototype, "iconMediaId", void 0);
__decorate([
    ApiPropertyOptional({ type: Number, nullable: true, minimum: 1 }),
    ValidateIf((_object, value) => value !== undefined && value !== null),
    IsInt(),
    Min(1),
    Max(2_147_483_647),
    __metadata("design:type", Object)
], CreateSocialLinkDto.prototype, "darkIconMediaId", void 0);
__decorate([
    ApiPropertyOptional({ default: 0, minimum: 0 }),
    ValidateIf((_object, value) => value !== undefined),
    IsInt(),
    Max(2_147_483_647),
    Min(0),
    __metadata("design:type", Number)
], CreateSocialLinkDto.prototype, "sortOrder", void 0);
__decorate([
    ApiPropertyOptional({ default: true }),
    ValidateIf((_object, value) => value !== undefined),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateSocialLinkDto.prototype, "isVisible", void 0);
//# sourceMappingURL=create-social-link.dto.js.map