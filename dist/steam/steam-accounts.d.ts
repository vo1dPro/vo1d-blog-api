import { z } from 'zod';
declare const accountSchema: z.ZodObject<{
    name: z.ZodString;
    steamId: z.ZodString;
    apiKey: z.ZodString;
}, z.core.$strip>;
export type SteamAccount = z.infer<typeof accountSchema>;
/** Configuration is server-only. Never include parser input in errors. */
export declare function parseSteamAccounts(raw: string): SteamAccount[];
export {};
//# sourceMappingURL=steam-accounts.d.ts.map