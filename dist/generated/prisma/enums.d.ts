export declare const ArticleStatus: {
    readonly DRAFT: "DRAFT";
    readonly PUBLISHED: "PUBLISHED";
    readonly ARCHIVED: "ARCHIVED";
};
export type ArticleStatus = (typeof ArticleStatus)[keyof typeof ArticleStatus];
export declare const MediaKind: {
    readonly IMAGE: "IMAGE";
    readonly PHOTO_ORIGINAL: "PHOTO_ORIGINAL";
    readonly PHOTO_THUMBNAIL: "PHOTO_THUMBNAIL";
};
export type MediaKind = (typeof MediaKind)[keyof typeof MediaKind];
export declare const MediaStorage: {
    readonly OBJECT_STORAGE: "OBJECT_STORAGE";
    readonly DATABASE: "DATABASE";
};
export type MediaStorage = (typeof MediaStorage)[keyof typeof MediaStorage];
//# sourceMappingURL=enums.d.ts.map