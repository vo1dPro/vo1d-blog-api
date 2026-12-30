import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { CreateGameDto } from './dto/create-game.dto.js';
import { GamePageResponseDto, GameResponseDto } from './dto/game-response.dto.js';
import { UpdateGameDto } from './dto/update-game.dto.js';
import { GamesService } from './games.service.js';
export declare class AdminGamesController {
    private readonly gamesService;
    constructor(gamesService: GamesService);
    findAll(query: PaginationQueryDto): Promise<GamePageResponseDto>;
    reorder(body: ReorderDto): Promise<void>;
    create(body: CreateGameDto): Promise<GameResponseDto>;
    findOne(params: IdParamDto): Promise<GameResponseDto>;
    update(params: IdParamDto, body: UpdateGameDto): Promise<GameResponseDto>;
    remove(params: IdParamDto): Promise<void>;
}
//# sourceMappingURL=admin-games.controller.d.ts.map