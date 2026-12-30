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
export class MediaPaletteDto {
    dominant;
    average;
    accent;
}
__decorate([
    ApiProperty({
        pattern: '^#[0-9a-f]{6}$',
        description: 'Average of the most prominent hue family.',
    }),
    __metadata("design:type", String)
], MediaPaletteDto.prototype, "dominant", void 0);
__decorate([
    ApiProperty({
        pattern: '^#[0-9a-f]{6}$',
        description: 'Saturation-weighted average of the image.',
    }),
    __metadata("design:type", String)
], MediaPaletteDto.prototype, "average", void 0);
__decorate([
    ApiProperty({ pattern: '^#[0-9a-f]{6}$', description: 'Most saturated mid-lightness colour.' }),
    __metadata("design:type", String)
], MediaPaletteDto.prototype, "accent", void 0);
//# sourceMappingURL=media-palette.dto.js.map