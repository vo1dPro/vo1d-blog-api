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
export class SkillResponseDto {
    id;
    name;
    iconKey;
    iconMediaId;
    darkIconMediaId;
    icon;
    darkIcon;
    sortOrder;
    isVisible;
    createdAt;
    updatedAt;
    static fromModel(skill) {
        return {
            id: skill.id,
            name: skill.name,
            iconKey: skill.iconKey,
            iconMediaId: skill.iconMediaId,
            darkIconMediaId: skill.darkIconMediaId,
            icon: skill.icon,
            darkIcon: skill.darkIcon,
            sortOrder: skill.sortOrder,
            isVisible: skill.isVisible,
            createdAt: skill.createdAt.toISOString(),
            updatedAt: skill.updatedAt.toISOString(),
        };
    }
}
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], SkillResponseDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ example: 'TypeScript' }),
    __metadata("design:type", String)
], SkillResponseDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ example: 'typescript' }),
    __metadata("design:type", String)
], SkillResponseDto.prototype, "iconKey", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], SkillResponseDto.prototype, "iconMediaId", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], SkillResponseDto.prototype, "darkIconMediaId", void 0);
__decorate([
    ApiProperty({ type: MediaResponseDto, nullable: true }),
    __metadata("design:type", Object)
], SkillResponseDto.prototype, "icon", void 0);
__decorate([
    ApiProperty({ type: MediaResponseDto, nullable: true }),
    __metadata("design:type", Object)
], SkillResponseDto.prototype, "darkIcon", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], SkillResponseDto.prototype, "sortOrder", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SkillResponseDto.prototype, "isVisible", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], SkillResponseDto.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], SkillResponseDto.prototype, "updatedAt", void 0);
export class SkillPageResponseDto {
    items;
    page;
    pageSize;
    total;
    totalPages;
}
__decorate([
    ApiProperty({ type: [SkillResponseDto] }),
    __metadata("design:type", Array)
], SkillPageResponseDto.prototype, "items", void 0);
__decorate([
    ApiProperty({ minimum: 1 }),
    __metadata("design:type", Number)
], SkillPageResponseDto.prototype, "page", void 0);
__decorate([
    ApiProperty({ minimum: 1, maximum: 50 }),
    __metadata("design:type", Number)
], SkillPageResponseDto.prototype, "pageSize", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], SkillPageResponseDto.prototype, "total", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], SkillPageResponseDto.prototype, "totalPages", void 0);
//# sourceMappingURL=skill-response.dto.js.map