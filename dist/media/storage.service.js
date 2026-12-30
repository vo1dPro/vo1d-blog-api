var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
let StorageService = class StorageService {
    client;
    bucket;
    constructor(config) {
        const s3 = config.s3;
        this.bucket = s3.bucket;
        this.client = new S3Client({
            endpoint: s3.endpoint,
            region: s3.region,
            forcePathStyle: s3.forcePathStyle,
            credentials: {
                accessKeyId: s3.accessKeyId,
                secretAccessKey: s3.secretAccessKey,
            },
        });
    }
    async putObject(objectKey, body, contentType) {
        await this.client.send(new PutObjectCommand({
            Bucket: this.bucket,
            Key: objectKey,
            Body: body,
            ContentType: contentType,
            CacheControl: 'public, max-age=31536000, immutable',
        }));
    }
    async deleteObject(objectKey) {
        await this.client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: objectKey }));
    }
    async getObject(objectKey, maxBytes) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 30000);
        try {
            const response = await this.client.send(new GetObjectCommand({ Bucket: this.bucket, Key: objectKey }), { abortSignal: controller.signal });
            if (!response.Body || (response.ContentLength ?? 0) > maxBytes) {
                throw new Error('Stored image is missing or exceeds the database image limit');
            }
            const chunks = [];
            let size = 0;
            for await (const chunk of response.Body) {
                size += chunk.byteLength;
                if (size > maxBytes)
                    throw new Error('Stored image exceeds the database image limit');
                chunks.push(Buffer.from(chunk));
            }
            return Buffer.concat(chunks);
        }
        finally {
            controller.abort();
            clearTimeout(timer);
        }
    }
    onApplicationShutdown() {
        this.client.destroy();
    }
};
StorageService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AppConfigService])
], StorageService);
export { StorageService };
//# sourceMappingURL=storage.service.js.map