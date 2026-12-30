import { CanActivate, ExecutionContext } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
import { AuthService } from './auth.service.js';
export declare class SessionAuthGuard implements CanActivate {
    private readonly authService;
    private readonly config;
    constructor(authService: AuthService, config: AppConfigService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
//# sourceMappingURL=session-auth.guard.d.ts.map