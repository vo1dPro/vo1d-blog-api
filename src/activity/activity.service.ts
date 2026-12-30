import {
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
  type OnModuleInit,
  type OnModuleDestroy,
} from '@nestjs/common';
import { timingSafeEqual } from 'node:crypto';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import {
  ActivityClient,
  mergeActivity,
  snapshotSchema,
  SourceError,
  type Platform,
  type Snapshot,
} from './activity.client.js';

const platforms = ['github', 'gitee'] as const;
@Injectable()
export class ActivityService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(ActivityService.name);
  private readonly running = new Set<Platform>();
  private readonly failed = new Set<Platform>();
  private timer?: NodeJS.Timeout;
  constructor(
    private readonly db: PrismaService,
    private readonly config: AppConfigService,
  ) {}
  onModuleInit() {
    if (!this.config.activity.enabled) return;
    const tick = () => {
      for (const platform of platforms) void this.sync(platform);
    };
    tick();
    this.timer = setInterval(tick, 300000);
    this.timer.unref();
  }
  onModuleDestroy() {
    clearInterval(this.timer);
  }
  private async sync(source: Platform) {
    if (this.running.has(source)) return;
    this.running.add(source);
    try {
      const old = await this.db.activitySnapshot.findUnique({ where: { source } });
      const data = await new ActivityClient(source, this.config.activity[source]).sync(
        snapshotSchema.safeParse(old?.data).data,
      );
      await this.db.activitySnapshot.upsert({
        where: { source },
        create: { source, data },
        update: { data },
      });
      this.failed.delete(source);
      this.logger.log(
        source +
          ' synced ' +
          data.repos.length +
          ' repositories' +
          (data.partial ? ' (partial)' : ''),
      );
    } catch (error) {
      this.failed.add(source);
      this.logger.warn(
        source +
          ' sync failed: ' +
          (error instanceof SourceError ? error.status : 'source unavailable'),
      );
    } finally {
      this.running.delete(source);
    }
  }

  async read() {
    const config = this.config.activity;
    if (!config.enabled) throw new NotFoundException();
    const rows = await this.db.activitySnapshot.findMany();
    const sources: Partial<Record<Platform, Snapshot>> = {};
    const status = platforms.map((platform) => {
      const row = rows.find((r) => r.source === platform);
      const source = snapshotSchema.safeParse(row?.data).data;
      const account = config[platform];
      if (source?.user === account.user && source.authenticated === Boolean(account.token)) {
        sources[platform] = source;
      }
      if (this.failed.has(platform)) return 'stale';
      if (!sources[platform]) return 'loading';
      if (source?.partial) return 'partial';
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

  async upload(authorization: string | undefined, total: number) {
    const { enabled, secret } = this.config.activity;
    const expected = Buffer.from('Bearer ' + secret);
    const provided = Buffer.from(authorization ?? '');
    if (
      !enabled ||
      secret.length < 32 ||
      expected.length !== provided.length ||
      !timingSafeEqual(expected, provided)
    )
      throw new UnauthorizedException();
    // Store an absolute counter. Retries are idempotent and a late request cannot roll it back.
    await this.db.$executeRaw`
      INSERT INTO "activity_snapshots" ("source","data","updatedAt") VALUES ('usage',to_jsonb(${BigInt(total)}::bigint),NOW())
      ON CONFLICT ("source") DO UPDATE SET "data"=EXCLUDED."data","updatedAt"=NOW()
      WHERE "activity_snapshots"."data" <= EXCLUDED."data"
    `;
  }
}
