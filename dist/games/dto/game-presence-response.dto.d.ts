import { GameResponseDto } from './game-response.dto.js';
export declare class GamePresenceResponseDto {
    source: 'steam';
    state: 'playing' | 'idle' | 'unavailable' | 'unconfigured';
    game: GameResponseDto | null;
    totalGameHours: number;
    updatedAt: string;
    expiresAt: string;
    refreshAfterMs: number;
}
//# sourceMappingURL=game-presence-response.dto.d.ts.map