import type { Request } from 'express';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { LoginRateLimitService } from './login-rate-limit.service.js';
import type { AuthenticatedAdmin, SessionAuthentication } from './auth.types.js';
export declare class AuthService {
    private readonly prisma;
    private readonly config;
    private readonly loginRateLimit;
    private readonly dummyHash;
    constructor(prisma: PrismaService, config: AppConfigService, loginRateLimit: LoginRateLimitService);
    normalizeEmail(email: string): string;
    hashToken(token: string): string;
    hashIp(ipAddress: string): string;
    login(emailInput: string, password: string, request: Request): Promise<{
        admin: AuthenticatedAdmin;
        token: string;
        expiresAt: Date;
    }>;
    authenticate(token: string | undefined): Promise<SessionAuthentication>;
    logout(tokenHash: string): Promise<void>;
}
//# sourceMappingURL=auth.service.d.ts.map