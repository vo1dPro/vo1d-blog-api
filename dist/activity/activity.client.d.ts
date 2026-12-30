import { z } from 'zod';
export type Platform = 'github' | 'gitee';
interface Account {
    user: string;
    token: string;
}
declare const savedCommit: z.ZodObject<{
    sha: z.ZodString;
    at: z.ZodString;
    title: z.ZodString;
}, z.core.$strip>;
export declare const snapshotSchema: z.ZodObject<{
    user: z.ZodString;
    authenticated: z.ZodBoolean;
    repos: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        publicPath: z.ZodNullable<z.ZodString>;
        pushed: z.ZodNullable<z.ZodString>;
        checked: z.ZodNumber;
        items: z.ZodArray<z.ZodObject<{
            sha: z.ZodString;
            at: z.ZodString;
            title: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    partial: z.ZodBoolean;
}, z.core.$strip>;
type RecordItem = z.infer<typeof savedCommit>;
export type Snapshot = z.infer<typeof snapshotSchema>;
export declare class SourceError extends Error {
    readonly status: number;
    constructor(status: number);
}
export declare class ActivityClient {
    private readonly platform;
    private readonly account;
    constructor(platform: Platform, account: Account);
    private get;
    private pages;
    private collect;
    sync(previous?: Snapshot): Promise<Snapshot>;
}
type PublicEntry = RecordItem & {
    repo: string;
    links: Partial<Record<Platform, string>>;
};
export declare function mergeActivity(sources: Partial<Record<Platform, Snapshot>>): (PublicEntry | {
    date: string;
    title: string;
})[];
export {};
//# sourceMappingURL=activity.client.d.ts.map