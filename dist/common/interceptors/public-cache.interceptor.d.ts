import { CallHandler, ExecutionContext, type NestInterceptor } from '@nestjs/common';
import { type Observable } from 'rxjs';
export declare class PublicCacheInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<unknown>;
}
//# sourceMappingURL=public-cache.interceptor.d.ts.map