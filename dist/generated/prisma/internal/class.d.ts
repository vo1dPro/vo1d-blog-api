import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace.js";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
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
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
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
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    /**
     * Connect with the database
     */
    $connect(): runtime.Types.Utils.JsPromise<void>;
    /**
     * Disconnect from the database
     */
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    /**
       * Executes a prepared raw query and returns the number of affected rows.
       * @example
       * ```
       * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
       * ```
       *
       * Read more in our [docs](https://pris.ly/d/raw-queries).
       */
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Executes a raw query and returns the number of affected rows.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Performs a prepared raw query and returns the `SELECT` data.
     * @example
     * ```
     * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Performs a raw query and returns the `SELECT` data.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
     * @example
     * ```
     * const [george, bob, alice] = await prisma.$transaction([
     *   prisma.user.create({ data: { name: 'George' } }),
     *   prisma.user.create({ data: { name: 'Bob' } }),
     *   prisma.user.create({ data: { name: 'Alice' } }),
     * ])
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
     */
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    /**
 * `prisma.creationPost`: Exposes CRUD operations for the **CreationPost** model.
  * Example usage:
  * ```ts
  * // Fetch zero or more CreationPosts
  * const creationPosts = await prisma.creationPost.findMany()
  * ```
  */
    get creationPost(): Prisma.CreationPostDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.activitySnapshot`: Exposes CRUD operations for the **ActivitySnapshot** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ActivitySnapshots
      * const activitySnapshots = await prisma.activitySnapshot.findMany()
      * ```
      */
    get activitySnapshot(): Prisma.ActivitySnapshotDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.adminUser`: Exposes CRUD operations for the **AdminUser** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AdminUsers
      * const adminUsers = await prisma.adminUser.findMany()
      * ```
      */
    get adminUser(): Prisma.AdminUserDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.adminSession`: Exposes CRUD operations for the **AdminSession** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more AdminSessions
      * const adminSessions = await prisma.adminSession.findMany()
      * ```
      */
    get adminSession(): Prisma.AdminSessionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.loginThrottle`: Exposes CRUD operations for the **LoginThrottle** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more LoginThrottles
      * const loginThrottles = await prisma.loginThrottle.findMany()
      * ```
      */
    get loginThrottle(): Prisma.LoginThrottleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.siteProfile`: Exposes CRUD operations for the **SiteProfile** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SiteProfiles
      * const siteProfiles = await prisma.siteProfile.findMany()
      * ```
      */
    get siteProfile(): Prisma.SiteProfileDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mediaContent`: Exposes CRUD operations for the **MediaContent** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MediaContents
      * const mediaContents = await prisma.mediaContent.findMany()
      * ```
      */
    get mediaContent(): Prisma.MediaContentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.mediaAsset`: Exposes CRUD operations for the **MediaAsset** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more MediaAssets
      * const mediaAssets = await prisma.mediaAsset.findMany()
      * ```
      */
    get mediaAsset(): Prisma.MediaAssetDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.category`: Exposes CRUD operations for the **Category** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Categories
      * const categories = await prisma.category.findMany()
      * ```
      */
    get category(): Prisma.CategoryDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.tag`: Exposes CRUD operations for the **Tag** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Tags
      * const tags = await prisma.tag.findMany()
      * ```
      */
    get tag(): Prisma.TagDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.article`: Exposes CRUD operations for the **Article** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Articles
      * const articles = await prisma.article.findMany()
      * ```
      */
    get article(): Prisma.ArticleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.articleTag`: Exposes CRUD operations for the **ArticleTag** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ArticleTags
      * const articleTags = await prisma.articleTag.findMany()
      * ```
      */
    get articleTag(): Prisma.ArticleTagDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.book`: Exposes CRUD operations for the **Book** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Books
      * const books = await prisma.book.findMany()
      * ```
      */
    get book(): Prisma.BookDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.game`: Exposes CRUD operations for the **Game** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Games
      * const games = await prisma.game.findMany()
      * ```
      */
    get game(): Prisma.GameDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.steamGame`: Exposes CRUD operations for the **SteamGame** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SteamGames
      * const steamGames = await prisma.steamGame.findMany()
      * ```
      */
    get steamGame(): Prisma.SteamGameDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.steamSyncState`: Exposes CRUD operations for the **SteamSyncState** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SteamSyncStates
      * const steamSyncStates = await prisma.steamSyncState.findMany()
      * ```
      */
    get steamSyncState(): Prisma.SteamSyncStateDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.photo`: Exposes CRUD operations for the **Photo** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Photos
      * const photos = await prisma.photo.findMany()
      * ```
      */
    get photo(): Prisma.PhotoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.skill`: Exposes CRUD operations for the **Skill** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Skills
      * const skills = await prisma.skill.findMany()
      * ```
      */
    get skill(): Prisma.SkillDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.socialLink`: Exposes CRUD operations for the **SocialLink** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more SocialLinks
      * const socialLinks = await prisma.socialLink.findMany()
      * ```
      */
    get socialLink(): Prisma.SocialLinkDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.creationLayout`: Exposes CRUD operations for the **CreationLayout** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more CreationLayouts
      * const creationLayouts = await prisma.creationLayout.findMany()
      * ```
      */
    get creationLayout(): Prisma.CreationLayoutDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
//# sourceMappingURL=class.d.ts.map