var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ActivityService_1;
import { Injectable, Logger, NotFoundException, UnauthorizedException, } from '@nestjs/common';
import { timingSafeEqual } from 'node:crypto';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { ActivityClient, mergeActivity, snapshotSchema, SourceError, } from './activity.client.js';
const platforms = ['github', 'gitee'];
let ActivityService = ActivityService_1 = class ActivityService {
    db;
    config;
    logger = new Logger(ActivityService_1.name);
    running = new Set();
    failed = new Set();
    timer;
    constructor(db, config) {
        this.db = db;
        this.config = config;
    }
    onModuleInit() {
        if (!this.config.activity.enabled)
            return;
        const tick = () => {
            for (const platform of platforms)
                void this.sync(platform);
        };
        tick();
        this.timer = setInterval(tick, 300000);
        this.timer.unref();
    }
    onModuleDestroy() {
        clearInterval(this.timer);
    }
    async sync(source) {
        if (this.running.has(source))
            return;
        this.running.add(source);
        try {
            const old = await this.db.activitySnapshot.findUnique({ where: { source } });
            const data = await new ActivityClient(source, this.config.activity[source]).sync(snapshotSchema.safeParse(old?.data).data);
            await this.db.activitySnapshot.upsert({
                where: { source },
                create: { source, data },
                update: { data },
            });
            this.failed.delete(source);
            this.logger.log(source +
                ' synced ' +
                data.repos.length +
                ' repositories' +
                (data.partial ? ' (partial)' : ''));
        }
        catch (error) {
            this.failed.add(source);
            this.logger.warn(source +
                ' sync failed: ' +
                (error instanceof SourceError ? error.status : 'source unavailable'));
        }
        finally {
            this.running.delete(source);
        }
    }
    async read() {
        const config = this.config.activity;
        if (!config.enabled)
            throw new NotFoundException();
        const rows = await this.db.activitySnapshot.findMany();
        const sources = {};
        const status = platforms.map((platform) => {
            const row = rows.find((r) => r.source === platform);
            const source = snapshotSchema.safeParse(row?.data).data;
            const account = config[platform];
            if (source?.user === account.user && source.authenticated === Boolean(account.token)) {
                sources[platform] = source;
            }
            if (this.failed.has(platform))
                return 'stale';
            if (!sources[platform])
                return 'loading';
            if (source?.partial)
                return 'partial';
            return source?.authenticated ? 'ready' : 'public';
        });
        const usage = rows.find((r) => r.source === 'usage');
        return {
            commits: mergeActivity(sources),
            tokens: usage?.data ?? null,
            usageAt: usage?.updatedAt ?? null,
            status,
        };
    }
    async upload(authorization, total) {
        const { enabled, secret } = this.config.activity;
        const expected = Buffer.from('Bearer ' + secret);
        const provided = Buffer.from(authorization ?? '');
        if (!enabled ||
            secret.length < 32 ||
            expected.length !== provided.length ||
            !timingSafeEqual(expected, provided))
            throw new UnauthorizedException();
        // Store an absolute counter. Retries are idempotent and a late request cannot roll it back.
        await this.db.$executeRaw `
      INSERT INTO "activity_snapshots" ("source","data","updatedAt") VALUES ('usage',to_jsonb(${BigInt(total)}::bigint),NOW())
      ON CONFLICT ("source") DO UPDATE SET "data"=EXCLUDED."data","updatedAt"=NOW()
      WHERE "activity_snapshots"."data" <= EXCLUDED."data"
    `;
    }
};
ActivityService = ActivityService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        AppConfigService])
], ActivityService);
export { ActivityService };
//# sourceMappingURL=activity.service.js.map