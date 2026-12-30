import type { PaginationQueryDto, PaginatedResponseDto } from '../common/dto/pagination.dto.js';
import type { ReorderDto } from '../common/dto/reorder.dto.js';
import { MediaService } from '../media/media.service.js';
import { PrismaService } from '../database/prisma.service.js';
import type { CreateGameDto } from './dto/create-game.dto.js';
import type { GameResponseDto } from './dto/game-response.dto.js';
import type { UpdateGameDto } from './dto/update-game.dto.js';
import { SteamService } from '../steam/steam.service.js';
import { SteamPresenceService } from '../steam/steam-presence.service.js';
import type { GamePresenceResponseDto } from './dto/game-presence-response.dto.js';
export declare class GamesService {
    private readonly prisma;
    private readonly media;
    private readonly steamService;
    private readonly steamPresence;
    constructor(prisma: PrismaService, media: MediaService, steamService: SteamService, steamPresence: SteamPresenceService);
    playing(): Promise<GamePresenceResponseDto>;
    findPublic(query: PaginationQueryDto): Promise<PaginatedResponseDto<GameResponseDto>>;
    findAllAdmin(query: PaginationQueryDto): Promise<PaginatedResponseDto<GameResponseDto>>;
    findOneAdmin(id: number): Promise<GameResponseDto>;
    create(dto: CreateGameDto): Promise<GameResponseDto>;
    update(id: number, dto: UpdateGameDto): Promise<GameResponseDto>;
    remove(id: number): Promise<void>;
    reorder(dto: ReorderDto): Promise<void>;
    private assertCoverMedia;
    private assertUniqueReorder;
    private mapGames;
    private mapSingle;
    private mapGame;
    private mapMedia;
}
//# sourceMappingURL=games.service.d.ts.map