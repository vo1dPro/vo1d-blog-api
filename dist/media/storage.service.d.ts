import { type OnApplicationShutdown } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
export declare class StorageService implements OnApplicationShutdown {
    private readonly client;
    private readonly bucket;
    constructor(config: AppConfigService);
    putObject(objectKey: string, body: Buffer, contentType: string): Promise<void>;
    deleteObject(objectKey: string): Promise<void>;
    getObject(objectKey: string, maxBytes: number): Promise<Buffer>;
    onApplicationShutdown(): void;
}
//# sourceMappingURL=storage.service.d.ts.map