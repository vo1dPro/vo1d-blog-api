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
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, UseGuards, } from '@nestjs/common';
import { ApiBadRequestResponse, ApiCookieAuth, ApiCreatedResponse, ApiNoContentResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse, } from '@nestjs/swagger';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { CreateGameDto } from './dto/create-game.dto.js';
import { GamePageResponseDto, GameResponseDto } from './dto/game-response.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { GamesService } from './games.service.js';
let AdminGamesController = class AdminGamesController {
    gamesService;
    constructor(gamesService) {
        this.gamesService = gamesService;
    }
    findAll(query) {
        return this.gamesService.findAllAdmin(query);
    }
    reorder(body) {
        return this.gamesService.reorder(body);
    }
    create(body) {
        return this.gamesService.create(body);
    }
    findOne(params) {
        return this.gamesService.findOneAdmin(params.id);
    }
    update(params, body) {
        return this.gamesService.update(params.id, body);
    }
    remove(params) {
        return this.gamesService.remove(params.id);
    }
};
__decorate([
    Get(),
    ApiOperation({ summary: 'List all games, including hidden records' }),
    ApiOkResponse({ type: GamePageResponseDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", Promise)
], AdminGamesController.prototype, "findAll", null);
__decorate([
    Patch('reorder'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Atomically update game display positions' }),
    ApiNoContentResponse({ description: 'Game display positions updated' }),
    ApiBadRequestResponse({ description: 'Duplicate IDs or display positions' }),
    ApiNotFoundResponse({ description: 'At least one game does not exist' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ReorderDto]),
    __metadata("design:returntype", Promise)
], AdminGamesController.prototype, "reorder", null);
__decorate([
    Post(),
    ApiOperation({ summary: 'Create a game' }),
    ApiCreatedResponse({ type: GameResponseDto }),
    ApiBadRequestResponse({ description: 'Input or cover media kind is invalid' }),
    ApiNotFoundResponse({ description: 'Cover media asset not found' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateGameDto]),
    __metadata("design:returntype", Promise)
], AdminGamesController.prototype, "create", null);
__decorate([
    Get(':id'),
    ApiOperation({ summary: 'Get one game for administration' }),
    ApiOkResponse({ type: GameResponseDto }),
    ApiNotFoundResponse({ description: 'Game not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminGamesController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiOperation({ summary: 'Update a game' }),
    ApiOkResponse({ type: GameResponseDto }),
    ApiBadRequestResponse({ description: 'Input or cover media kind is invalid' }),
    ApiNotFoundResponse({ description: 'Game or cover media asset not found' }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto, UpdateGameDto]),
    __metadata("design:returntype", Promise)
], AdminGamesController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Delete a game' }),
    ApiNoContentResponse({ description: 'Game deleted' }),
    ApiNotFoundResponse({ description: 'Game not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminGamesController.prototype, "remove", null);
AdminGamesController = __decorate([
    ApiTags('admin/games'),
    ApiCookieAuth(),
    ApiUnauthorizedResponse({ description: 'A valid administrator session is required' }),
    UseGuards(SessionAuthGuard),
    Controller({ path: 'admin/games' }),
    __metadata("design:paramtypes", [GamesService])
], AdminGamesController);
export { AdminGamesController };
//# sourceMappingURL=admin-games.controller.js.map