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
import { Type } from 'class-transformer';
import { IsInt, ValidateIf, Max, Min } from 'class-validator';
const MAX_PAGE_SIZE = 50;
export class PaginationQueryDto {
    page = 1;
    pageSize = 10;
}
__decorate([
    ApiPropertyOptional({ default: 1, minimum: 1 }),
    ValidateIf((_object, value) => value !== undefined),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(1_000_000),
    __metadata("design:type", Object)
], PaginationQueryDto.prototype, "page", void 0);
__decorate([
    ApiPropertyOptional({ default: 10, minimum: 1, maximum: MAX_PAGE_SIZE }),
    ValidateIf((_object, value) => value !== undefined),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(MAX_PAGE_SIZE),
    __metadata("design:type", Object)
], PaginationQueryDto.prototype, "pageSize", void 0);
export class PaginatedResponseDto {
    items;
    page;
    pageSize;
    total;
    totalPages;
}
__decorate([
    ApiProperty({ isArray: true }),
    __metadata("design:type", Array)
], PaginatedResponseDto.prototype, "items", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PaginatedResponseDto.prototype, "page", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PaginatedResponseDto.prototype, "pageSize", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PaginatedResponseDto.prototype, "total", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PaginatedResponseDto.prototype, "totalPages", void 0);
//# sourceMappingURL=pagination.dto.js.map