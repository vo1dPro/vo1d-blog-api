export declare function parseXDetails(value: unknown, id: string, owner: string): {
    text: string;
    metrics: Record<string, number>;
} | undefined;
export declare function parseXText(value: unknown, id: string, owner: string): string | undefined;
export declare class XTextResolver {
    private readonly cache;
    resolve(id: string, owner: string): Promise<string | undefined>;
    resolveDetails(id: string, owner: string): Promise<{
        text: string;
        metrics: Record<string, number>;
    } | undefined>;
    private fetch;
}
//# sourceMappingURL=x-text.d.ts.map