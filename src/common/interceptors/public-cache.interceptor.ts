import { createHash } from 'node:crypto';
import { CallHandler, ExecutionContext, Injectable, type NestInterceptor } from '@nestjs/common';
import type { Request, Response } from 'express';
import { map, type Observable } from 'rxjs';

function matchesIfNoneMatch(header: string | undefined, etag: string): boolean {
  if (!header) return false;
  const trimmed = header.trim();
  if (trimmed === '*') return true;
  return trimmed
    .split(',')
    .some((candidate) => candidate.trim().replace(/^W\//, '') === etag);
}

@Injectable()
export class PublicCacheInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const path = request.path.toLowerCase();
    // Binary responses provide their own content hash and cache headers.
    if (/^\/media\/\d+\/content\/?$/.test(path)) return next.handle();
    const isPublicGet =
      request.method === 'GET' &&
      path.startsWith('/') &&
      !path.startsWith('/admin') &&
      !path.startsWith('/auth');

    if (!isPublicGet || path === '/health' || /^\/(?:games\/playing|creations(?:\/layout)?)\/?$/.test(path)) {
      response.setHeader('Cache-Control', 'no-store');
      return next.handle();
    }

    return next.handle().pipe(
      map((body: unknown) => {
        const serialized = JSON.stringify(body);
        if (serialized === undefined) return body;
        const etag = `"${createHash('sha256').update(serialized).digest('base64url')}"`;
        response.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
        response.setHeader('ETag', etag);
        if (matchesIfNoneMatch(request.get('if-none-match'), etag)) {
          response.status(304);
          return undefined;
        }
        return body;
      }),
    );
  }
}
