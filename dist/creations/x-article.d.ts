interface XArticle {
    id: string;
    url: string;
    title: string;
    excerpt: string;
    coverUrl?: string;
}
export declare function articleIdInText(text: string): string | undefined;
export declare function parseXArticle(value: unknown, postId: string, articleId: string, owner: string): XArticle | undefined;
/** Cache both successes and failures; concurrent readers share one upstream request. */
export declare class XArticleResolver {
    private readonly cache;
    resolve(postId: string, articleId: string, owner: string): Promise<XArticle | undefined>;
    private fetch;
}
export {};
//# sourceMappingURL=x-article.d.ts.map