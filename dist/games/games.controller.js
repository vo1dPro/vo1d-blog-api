var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { Controller, Get, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GamePageResponseDto } from './dto/game-response.dto.js';
import { GamesService } from './games.service.js';
import { GamePresenceResponseDto } from './dto/game-presence-response.dto.js';
let GamesController = class GamesController {
    gamesService;
    constructor(gamesService) {
        this.gamesService = gamesService;
    }
    playing() {
        return this.gamesService.playing();
    }
    findAll(query) {
        return this.gamesService.findPublic(query);
    }
};
__decorate([
    Get('playing'),
    ApiOperation({
        summary: 'Current visible game confirmed by Steam; never infer presence from browsing',
    }),
    ApiOkResponse({ type: GamePresenceResponseDto }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "playing", null);
__decorate([
    Get(),
    ApiOperation({ summary: 'List visible games in display order' }),
    ApiOkResponse({ type: GamePageResponseDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "findAll", null);
GamesController = __decorate([
    ApiTags('games'),
    Controller({ path: 'games' }),
    __metadata("design:paramtypes", [GamesService])
], GamesController);
export { GamesController };
//# sourceMappingURL=games.controller.js.map