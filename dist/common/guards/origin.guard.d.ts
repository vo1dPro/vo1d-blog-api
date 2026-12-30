import { CanActivate, ExecutionContext } from '@nestjs/common';
import { AppConfigService } from '../../config/app-config.service.js';
export declare class OriginGuard implements CanActivate {
    private readonly config;
    constructor(config: AppConfigService);
    canActivate(context: ExecutionContext): boolean;
}
//# sourceMappingURL=origin.guard.d.ts.map