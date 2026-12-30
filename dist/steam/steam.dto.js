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
import { PaginatedResponseDto } from '../common/dto/pagination.dto.js';
class SteamAccountPlaytimeDto {
    accountName;
    playtimeMinutes;
    stale;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SteamAccountPlaytimeDto.prototype, "accountName", void 0);
__decorate([
    ApiProperty({ minimum: 0 }),
    __metadata("design:type", Number)
], SteamAccountPlaytimeDto.prototype, "playtimeMinutes", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SteamAccountPlaytimeDto.prototype, "stale", void 0);
export class SteamAccountStatusDto {
    name;
    steamId;
    syncing;
    libraryVisible;
    gameCount;
    lastSuccessAt;
    nextSyncAt;
    lastErrorCode;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SteamAccountStatusDto.prototype, "name", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SteamAccountStatusDto.prototype, "steamId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SteamAccountStatusDto.prototype, "syncing", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SteamAccountStatusDto.prototype, "libraryVisible", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], SteamAccountStatusDto.prototype, "gameCount", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], SteamAccountStatusDto.prototype, "lastSuccessAt", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], SteamAccountStatusDto.prototype, "nextSyncAt", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], SteamAccountStatusDto.prototype, "lastErrorCode", void 0);
export class SteamGameDto {
    appId;
    name;
    playtimeMinutes;
    playtimeTwoWeeksMinutes;
    lastPlayedAt;
    syncedAt;
    stale;
    incomplete;
    accountBreakdown;
    storeUrl;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], SteamGameDto.prototype, "appId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], SteamGameDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ minimum: 0, description: 'Exact Steam total, in minutes' }),
    __metadata("design:type", Number)
], SteamGameDto.prototype, "playtimeMinutes", void 0);
__decorate([
    ApiProperty({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], SteamGameDto.prototype, "playtimeTwoWeeksMinutes", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], SteamGameDto.prototype, "lastPlayedAt", void 0);
__decorate([
    ApiProperty({ format: 'date-time' }),
    __metadata("design:type", String)
], SteamGameDto.prototype, "syncedAt", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SteamGameDto.prototype, "stale", void 0);
__decorate([
    ApiProperty({ description: 'One or more configured accounts have no visible snapshot' }),
    __metadata("design:type", Boolean)
], SteamGameDto.prototype, "incomplete", void 0);
__decorate([
    ApiProperty({ type: [SteamAccountPlaytimeDto] }),
    __metadata("design:type", Array)
], SteamGameDto.prototype, "accountBreakdown", void 0);
__decorate([
    ApiProperty({ format: 'uri' }),
    __metadata("design:type", String)
], SteamGameDto.prototype, "storeUrl", void 0);
export class SteamLibraryPageDto extends PaginatedResponseDto {
}
__decorate([
    ApiProperty({ type: [SteamGameDto] }),
    __metadata("design:type", Array)
], SteamLibraryPageDto.prototype, "items", void 0);
export class SteamStatusDto {
    accounts;
    enabled;
    steamId;
    intervalSeconds;
    syncing;
    libraryVisible;
    gameCount;
    lastSuccessAt;
    nextSyncAt;
    lastErrorCode;
}
__decorate([
    ApiProperty({ type: [SteamAccountStatusDto] }),
    __metadata("design:type", Array)
], SteamStatusDto.prototype, "accounts", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SteamStatusDto.prototype, "enabled", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], SteamStatusDto.prototype, "steamId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], SteamStatusDto.prototype, "intervalSeconds", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SteamStatusDto.prototype, "syncing", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], SteamStatusDto.prototype, "libraryVisible", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], SteamStatusDto.prototype, "gameCount", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], SteamStatusDto.prototype, "lastSuccessAt", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], SteamStatusDto.prototype, "nextSyncAt", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], SteamStatusDto.prototype, "lastErrorCode", void 0);
export class SteamLinkResultDto {
    linkedGameIds;
}
__decorate([
    ApiProperty({ type: [Number] }),
    __metadata("design:type", Array)
], SteamLinkResultDto.prototype, "linkedGameIds", void 0);
//# sourceMappingURL=steam.dto.js.map