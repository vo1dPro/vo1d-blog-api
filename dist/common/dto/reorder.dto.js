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
import { Type } from 'class-transformer';
import { ArrayMinSize, ArrayMaxSize, IsArray, IsInt, Min, Max, ValidateNested, } from 'class-validator';
export class ReorderItemDto {
    id;
    sortOrder;
}
__decorate([
    ApiProperty({ minimum: 1 }),
    IsInt(),
    Min(1),
    Max(2147483647),
    __metadata("design:type", Number)
], ReorderItemDto.prototype, "id", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    IsInt(),
    Min(0),
    Max(2147483647),
    __metadata("design:type", Number)
], ReorderItemDto.prototype, "sortOrder", void 0);
export class ReorderDto {
    items;
}
__decorate([
    ApiProperty({ type: [ReorderItemDto] }),
    IsArray(),
    ArrayMinSize(1),
    ArrayMaxSize(500),
    ValidateNested({ each: true }),
    Type(() => ReorderItemDto),
    __metadata("design:type", Array)
], ReorderDto.prototype, "items", void 0);
//# sourceMappingURL=reorder.dto.js.map