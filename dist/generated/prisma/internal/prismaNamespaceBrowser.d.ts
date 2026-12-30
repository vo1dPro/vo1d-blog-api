import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client/runtime/client").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client/runtime/client").AnyNullClass;
export declare const ModelName: {
    readonly CreationPost: "CreationPost";
    readonly ActivitySnapshot: "ActivitySnapshot";
    readonly AdminUser: "AdminUser";
    readonly AdminSession: "AdminSession";
    readonly LoginThrottle: "LoginThrottle";
    readonly SiteProfile: "SiteProfile";
    readonly MediaContent: "MediaContent";
    readonly MediaAsset: "MediaAsset";
    readonly Category: "Category";
    readonly Tag: "Tag";
    readonly Article: "Article";
    readonly ArticleTag: "ArticleTag";
    readonly Book: "Book";
    readonly Game: "Game";
    readonly SteamGame: "SteamGame";
    readonly SteamSyncState: "SteamSyncState";
    readonly Photo: "Photo";
    readonly Skill: "Skill";
    readonly SocialLink: "SocialLink";
    readonly CreationLayout: "CreationLayout";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const CreationPostScalarFieldEnum: {
    readonly id: "id";
    readonly platform: "platform";
    readonly externalId: "externalId";
    readonly sourceUrl: "sourceUrl";
    readonly publishedAt: "publishedAt";
    readonly payload: "payload";
    readonly deletedAt: "deletedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CreationPostScalarFieldEnum = (typeof CreationPostScalarFieldEnum)[keyof typeof CreationPostScalarFieldEnum];
export declare const ActivitySnapshotScalarFieldEnum: {
    readonly source: "source";
    readonly data: "data";
    readonly updatedAt: "updatedAt";
};
export type ActivitySnapshotScalarFieldEnum = (typeof ActivitySnapshotScalarFieldEnum)[keyof typeof ActivitySnapshotScalarFieldEnum];
export declare const AdminUserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly passwordHash: "passwordHash";
    readonly isActive: "isActive";
    readonly lastLoginAt: "lastLoginAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AdminUserScalarFieldEnum = (typeof AdminUserScalarFieldEnum)[keyof typeof AdminUserScalarFieldEnum];
export declare const AdminSessionScalarFieldEnum: {
    readonly id: "id";
    readonly adminUserId: "adminUserId";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
    readonly lastUsedAt: "lastUsedAt";
    readonly userAgent: "userAgent";
    readonly ipHash: "ipHash";
    readonly createdAt: "createdAt";
};
export type AdminSessionScalarFieldEnum = (typeof AdminSessionScalarFieldEnum)[keyof typeof AdminSessionScalarFieldEnum];
export declare const LoginThrottleScalarFieldEnum: {
    readonly keyHash: "keyHash";
    readonly attemptCount: "attemptCount";
    readonly windowStart: "windowStart";
    readonly blockedUntil: "blockedUntil";
    readonly updatedAt: "updatedAt";
};
export type LoginThrottleScalarFieldEnum = (typeof LoginThrottleScalarFieldEnum)[keyof typeof LoginThrottleScalarFieldEnum];
export declare const SiteProfileScalarFieldEnum: {
    readonly id: "id";
    readonly displayName: "displayName";
    readonly role: "role";
    readonly heroTitlePrefix: "heroTitlePrefix";
    readonly heroDescription: "heroDescription";
    readonly learningNote: "learningNote";
    readonly footerMessage: "footerMessage";
    readonly avatarMediaId: "avatarMediaId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SiteProfileScalarFieldEnum = (typeof SiteProfileScalarFieldEnum)[keyof typeof SiteProfileScalarFieldEnum];
export declare const MediaContentScalarFieldEnum: {
    readonly mediaId: "mediaId";
    readonly bytes: "bytes";
    readonly sha256: "sha256";
};
export type MediaContentScalarFieldEnum = (typeof MediaContentScalarFieldEnum)[keyof typeof MediaContentScalarFieldEnum];
export declare const MediaAssetScalarFieldEnum: {
    readonly id: "id";
    readonly objectKey: "objectKey";
    readonly storage: "storage";
    readonly mimeType: "mimeType";
    readonly sizeBytes: "sizeBytes";
    readonly width: "width";
    readonly height: "height";
    readonly altText: "altText";
    readonly kind: "kind";
    readonly palette: "palette";
    readonly createdAt: "createdAt";
};
export type MediaAssetScalarFieldEnum = (typeof MediaAssetScalarFieldEnum)[keyof typeof MediaAssetScalarFieldEnum];
export declare const CategoryScalarFieldEnum: {
    readonly id: "id";
    readonly key: "key";
    readonly label: "label";
    readonly iconKey: "iconKey";
    readonly sortOrder: "sortOrder";
    readonly isVisible: "isVisible";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum];
export declare const TagScalarFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly name: "name";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TagScalarFieldEnum = (typeof TagScalarFieldEnum)[keyof typeof TagScalarFieldEnum];
export declare const ArticleScalarFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly title: "title";
    readonly summary: "summary";
    readonly bodyMarkdown: "bodyMarkdown";
    readonly categoryId: "categoryId";
    readonly coverMediaId: "coverMediaId";
    readonly status: "status";
    readonly publishedAt: "publishedAt";
    readonly readingTimeMinutes: "readingTimeMinutes";
    readonly seoTitle: "seoTitle";
    readonly seoDescription: "seoDescription";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ArticleScalarFieldEnum = (typeof ArticleScalarFieldEnum)[keyof typeof ArticleScalarFieldEnum];
export declare const ArticleTagScalarFieldEnum: {
    readonly articleId: "articleId";
    readonly tagId: "tagId";
};
export type ArticleTagScalarFieldEnum = (typeof ArticleTagScalarFieldEnum)[keyof typeof ArticleTagScalarFieldEnum];
export declare const BookScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly author: "author";
    readonly coverMediaId: "coverMediaId";
    readonly accent: "accent";
    readonly sourceName: "sourceName";
    readonly sourceUrl: "sourceUrl";
    readonly readingOrder: "readingOrder";
    readonly readingNotes: "readingNotes";
    readonly lastReadAt: "lastReadAt";
    readonly startedAt: "startedAt";
    readonly finishedAt: "finishedAt";
    readonly progress: "progress";
    readonly isVisible: "isVisible";
    readonly sortOrder: "sortOrder";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type BookScalarFieldEnum = (typeof BookScalarFieldEnum)[keyof typeof BookScalarFieldEnum];
export declare const GameScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly platform: "platform";
    readonly coverMediaId: "coverMediaId";
    readonly rating: "rating";
    readonly playtimeHours: "playtimeHours";
    readonly usesController: "usesController";
    readonly likeLevel: "likeLevel";
    readonly comment: "comment";
    readonly isVisible: "isVisible";
    readonly sortOrder: "sortOrder";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly steamAppId: "steamAppId";
};
export type GameScalarFieldEnum = (typeof GameScalarFieldEnum)[keyof typeof GameScalarFieldEnum];
export declare const SteamGameScalarFieldEnum: {
    readonly id: "id";
    readonly steamId: "steamId";
    readonly appId: "appId";
    readonly name: "name";
    readonly playtimeMinutes: "playtimeMinutes";
    readonly playtimeTwoWeeksMinutes: "playtimeTwoWeeksMinutes";
    readonly lastPlayedAt: "lastPlayedAt";
    readonly isOwned: "isOwned";
    readonly syncedAt: "syncedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SteamGameScalarFieldEnum = (typeof SteamGameScalarFieldEnum)[keyof typeof SteamGameScalarFieldEnum];
export declare const SteamSyncStateScalarFieldEnum: {
    readonly id: "id";
    readonly steamId: "steamId";
    readonly lastAttemptAt: "lastAttemptAt";
    readonly lastSuccessAt: "lastSuccessAt";
    readonly nextSyncAt: "nextSyncAt";
    readonly leaseToken: "leaseToken";
    readonly leaseUntil: "leaseUntil";
    readonly lastErrorCode: "lastErrorCode";
    readonly failureCount: "failureCount";
    readonly libraryVisible: "libraryVisible";
    readonly gameCount: "gameCount";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SteamSyncStateScalarFieldEnum = (typeof SteamSyncStateScalarFieldEnum)[keyof typeof SteamSyncStateScalarFieldEnum];
export declare const PhotoScalarFieldEnum: {
    readonly id: "id";
    readonly originalMediaId: "originalMediaId";
    readonly thumbnailMediaId: "thumbnailMediaId";
    readonly alt: "alt";
    readonly title: "title";
    readonly description: "description";
    readonly capturedAt: "capturedAt";
    readonly isVisible: "isVisible";
    readonly sortOrder: "sortOrder";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PhotoScalarFieldEnum = (typeof PhotoScalarFieldEnum)[keyof typeof PhotoScalarFieldEnum];
export declare const SkillScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly iconKey: "iconKey";
    readonly sortOrder: "sortOrder";
    readonly isVisible: "isVisible";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly iconMediaId: "iconMediaId";
    readonly darkIconMediaId: "darkIconMediaId";
};
export type SkillScalarFieldEnum = (typeof SkillScalarFieldEnum)[keyof typeof SkillScalarFieldEnum];
export declare const SocialLinkScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly platform: "platform";
    readonly url: "url";
    readonly iconKey: "iconKey";
    readonly sortOrder: "sortOrder";
    readonly isVisible: "isVisible";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly iconMediaId: "iconMediaId";
    readonly darkIconMediaId: "darkIconMediaId";
};
export type SocialLinkScalarFieldEnum = (typeof SocialLinkScalarFieldEnum)[keyof typeof SocialLinkScalarFieldEnum];
export declare const CreationLayoutScalarFieldEnum: {
    readonly id: "id";
    readonly revision: "revision";
    readonly config: "config";
};
export type CreationLayoutScalarFieldEnum = (typeof CreationLayoutScalarFieldEnum)[keyof typeof CreationLayoutScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client/runtime/client").DbNullClass;
    readonly JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client/runtime/client").DbNullClass;
    readonly JsonNull: import("@prisma/client/runtime/client").JsonNullClass;
    readonly AnyNull: import("@prisma/client/runtime/client").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map