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
import { GameResponseDto } from './game-response.dto.js';
export class GamePresenceResponseDto {
    source;
    state;
    game;
    totalGameHours;
    updatedAt;
    expiresAt;
    refreshAfterMs;
}
__decorate([
    ApiProperty({ enum: ['steam'] }),
    __metadata("design:type", String)
], GamePresenceResponseDto.prototype, "source", void 0);
__decorate([
    ApiProperty({ enum: ['playing', 'idle', 'unavailable', 'unconfigured'] }),
    __metadata("design:type", String)
], GamePresenceResponseDto.prototype, "state", void 0);
__decorate([
    ApiProperty({ type: GameResponseDto, nullable: true }),
    __metadata("design:type", Object)
], GamePresenceResponseDto.prototype, "game", void 0);
__decorate([
    ApiProperty({ minimum: 0, description: 'Sum of effective hours of all visible games' }),
    __metadata("design:type", Number)
], GamePresenceResponseDto.prototype, "totalGameHours", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], GamePresenceResponseDto.prototype, "updatedAt", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], GamePresenceResponseDto.prototype, "expiresAt", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], GamePresenceResponseDto.prototype, "refreshAfterMs", void 0);
//# sourceMappingURL=game-presence-response.dto.js.map