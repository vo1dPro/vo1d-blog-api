import 'reflect-metadata';
import 'dotenv/config';
import { ConfigService } from '@nestjs/config';
import { AppConfigService } from '../src/config/app-config.service.js';
import { validateEnvironment } from '../src/config/environment.js';
import { PrismaService } from '../src/database/prisma.service.js';
import { MediaService } from '../src/media/media.service.js';
import { StorageService } from '../src/media/storage.service.js';

async function main(): Promise<void> {
  const args = process.argv.slice(2).filter((arg) => arg !== '--');
  if (args.length > 1 || args.some((arg) => arg !== '--check')) {
    throw new Error('Usage: pnpm media:palettes [-- --check]');
  }
  const config = new AppConfigService(new ConfigService(validateEnvironment(process.env)));
  const prisma = new PrismaService(config);
  const storage = new StorageService(config);
  const media = new MediaService(prisma, storage, config);
  try {
    const result = await media.backfillPalettes(args.includes('--check'));
    console.log(JSON.stringify({ checkOnly: args.includes('--check'), ...result }));
    if (result.failed.length > 0) process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
    storage.onApplicationShutdown();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Media palette backfill failed');
  process.exitCode = 1;
});
