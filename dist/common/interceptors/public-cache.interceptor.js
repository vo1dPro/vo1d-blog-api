var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { createHash } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { map } from 'rxjs';
let PublicCacheInterceptor = class PublicCacheInterceptor {
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const response = context.switchToHttp().getResponse();
        // Binary responses provide their own content hash and cache headers.
        if (/^\/media\/\d+\/content\/?$/.test(request.path))
            return next.handle();
        const isPublicGet = request.method === 'GET' &&
            request.path.startsWith('/') &&
            !request.path.startsWith('/admin') &&
            !request.path.startsWith('/auth');
        if (!isPublicGet || request.path === '/health' || /^\/(?:activity|games\/playing|creations(?:\/layout)?)\/?$/.test(request.path)) {
            response.setHeader('Cache-Control', 'no-store');
            return next.handle();
        }
        return next.handle().pipe(map((body) => {
            const serialized = JSON.stringify(body);
            const etag = `"${createHash('sha256').update(serialized).digest('base64url')}"`;
            response.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
            response.setHeader('ETag', etag);
            if (request.get('if-none-match') === etag) {
                response.status(304);
                return undefined;
            }
            return body;
        }));
    }
};
PublicCacheInterceptor = __decorate([
    Injectable()
], PublicCacheInterceptor);
export { PublicCacheInterceptor };
//# sourceMappingURL=public-cache.interceptor.js.map