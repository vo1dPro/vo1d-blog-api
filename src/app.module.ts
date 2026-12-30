import { Module } from '@nestjs/common';
import { ActivityModule } from './activity/activity.module.js';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from './config/config.module.js';
import { DatabaseModule } from './database/database.module.js';
import { OriginGuard } from './common/guards/origin.guard.js';
import { PrismaExceptionFilter } from './common/filters/prisma-exception.filter.js';
import { PublicCacheInterceptor } from './common/interceptors/public-cache.interceptor.js';
import { AuthModule } from './auth/auth.module.js';
import { MediaModule } from './media/media.module.js';
import { HealthModule } from './health/health.module.js';
import { SiteProfileModule } from './site-profile/site-profile.module.js';
import { BooksModule } from './books/books.module.js';
import { GamesModule } from './games/games.module.js';
import { PhotosModule } from './photos/photos.module.js';
import { SkillsModule } from './skills/skills.module.js';
import { SocialLinksModule } from './social-links/social-links.module.js';
import { CreationsModule } from './creations/creations.module.js';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    ActivityModule,
    AuthModule,
    MediaModule,
    SiteProfileModule,
    HealthModule,
    BooksModule,
    GamesModule,
    PhotosModule,
    SkillsModule,
    SocialLinksModule,
    CreationsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: OriginGuard },
    { provide: APP_FILTER, useClass: PrismaExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: PublicCacheInterceptor },
  ],
})
export class AppModule {}
