import type { SteamGame } from '../generated/prisma/client.js';
import type { SteamAccountStatusDto, SteamGameDto } from './steam.dto.js';
/** Sum exact minutes before rounding. Never count an account/App ID twice. */
export declare function aggregateSteamGames(rows: readonly SteamGame[], accounts: readonly SteamAccountStatusDto[], intervalMs: number, now?: number, preserveFailedSnapshots?: boolean): Map<number, SteamGameDto>;
//# sourceMappingURL=steam-aggregate.d.ts.map