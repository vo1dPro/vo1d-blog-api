import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class.js";
import * as Prisma from "./internal/prismaNamespace.js";
export * as $Enums from './enums.js';
export * from "./enums.js";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more CreationPosts
 * const creationPosts = await prisma.creationPost.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model CreationPost
 *
 */
export type CreationPost = Prisma.CreationPostModel;
/**
 * Model ActivitySnapshot
 *
 */
export type ActivitySnapshot = Prisma.ActivitySnapshotModel;
/**
 * Model AdminUser
 *
 */
export type AdminUser = Prisma.AdminUserModel;
/**
 * Model AdminSession
 *
 */
export type AdminSession = Prisma.AdminSessionModel;
/**
 * Model LoginThrottle
 *
 */
export type LoginThrottle = Prisma.LoginThrottleModel;
/**
 * Model SiteProfile
 *
 */
export type SiteProfile = Prisma.SiteProfileModel;
/**
 * Model MediaContent
 *
 */
export type MediaContent = Prisma.MediaContentModel;
/**
 * Model MediaAsset
 *
 */
export type MediaAsset = Prisma.MediaAssetModel;
/**
 * Model Category
 *
 */
export type Category = Prisma.CategoryModel;
/**
 * Model Tag
 *
 */
export type Tag = Prisma.TagModel;
/**
 * Model Article
 *
 */
export type Article = Prisma.ArticleModel;
/**
 * Model ArticleTag
 *
 */
export type ArticleTag = Prisma.ArticleTagModel;
/**
 * Model Book
 *
 */
export type Book = Prisma.BookModel;
/**
 * Model Game
 *
 */
export type Game = Prisma.GameModel;
/**
 * Model SteamGame
 *
 */
export type SteamGame = Prisma.SteamGameModel;
/**
 * Model SteamSyncState
 *
 */
export type SteamSyncState = Prisma.SteamSyncStateModel;
/**
 * Model Photo
 *
 */
export type Photo = Prisma.PhotoModel;
/**
 * Model Skill
 *
 */
export type Skill = Prisma.SkillModel;
/**
 * Model SocialLink
 *
 */
export type SocialLink = Prisma.SocialLinkModel;
/**
 * Model CreationLayout
 *
 */
export type CreationLayout = Prisma.CreationLayoutModel;
//# sourceMappingURL=client.d.ts.map