var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, MaxLength, Min, MinLength } from 'class-validator';
class SiteProfileFieldsDto {
    displayName;
    role;
    heroTitlePrefix;
    heroDescription;
    learningNote;
    footerMessage;
    avatarMediaId;
}
__decorate([
    ApiProperty({ maxLength: 120 }),
    IsString(),
    MinLength(1),
    MaxLength(120),
    __metadata("design:type", String)
], SiteProfileFieldsDto.prototype, "displayName", void 0);
__decorate([
    ApiProperty({ maxLength: 160 }),
    IsString(),
    MinLength(1),
    MaxLength(160),
    __metadata("design:type", String)
], SiteProfileFieldsDto.prototype, "role", void 0);
__decorate([
    ApiProperty({ maxLength: 160 }),
    IsString(),
    MinLength(1),
    MaxLength(160),
    __metadata("design:type", String)
], SiteProfileFieldsDto.prototype, "heroTitlePrefix", void 0);
__decorate([
    ApiProperty({ maxLength: 2000 }),
    IsString(),
    MinLength(1),
    MaxLength(2000),
    __metadata("design:type", String)
], SiteProfileFieldsDto.prototype, "heroDescription", void 0);
__decorate([
    ApiProperty({ maxLength: 4000 }),
    IsString(),
    MinLength(1),
    MaxLength(4000),
    __metadata("design:type", String)
], SiteProfileFieldsDto.prototype, "learningNote", void 0);
__decorate([
    ApiProperty({ maxLength: 500 }),
    IsString(),
    MinLength(1),
    MaxLength(500),
    __metadata("design:type", String)
], SiteProfileFieldsDto.prototype, "footerMessage", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, minimum: 1 }),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Object)
], SiteProfileFieldsDto.prototype, "avatarMediaId", void 0);
export class UpdateSiteProfileDto extends PartialType(SiteProfileFieldsDto, {
    skipNullProperties: false,
}) {
}
//# sourceMappingURL=site-profile.dto.js.map