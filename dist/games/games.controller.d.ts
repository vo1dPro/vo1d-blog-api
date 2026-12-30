import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { GamePageResponseDto } from './dto/game-response.dto.js';
import { GamesService } from './games.service.js';
import { GamePresenceResponseDto } from './dto/game-presence-response.dto.js';
export declare class GamesController {
    private readonly gamesService;
    constructor(gamesService: GamesService);
    playing(): Promise<GamePresenceResponseDto>;
    findAll(query: PaginationQueryDto): Promise<GamePageResponseDto>;
}
//# sourceMappingURL=games.controller.d.ts.map