/**
 * Optional upstream data must not hold public reads hostage once it is cached:
 * expired entries are served immediately while one background request refreshes them.
 * Concurrent first readers share one upstream request.
 */
export declare class StaleWhileRevalidateCache<T> {
    private readonly successMs;
    private readonly failureMs;
    private readonly maxEntries;
    private readonly entries;
    constructor(successMs: number, failureMs: number, maxEntries?: number);
    get(key: string, load: () => Promise<T | undefined>): Promise<T | undefined>;
}
//# sourceMappingURL=upstream-cache.d.ts.map