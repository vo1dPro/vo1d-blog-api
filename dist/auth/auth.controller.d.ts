import type { Request, Response } from 'express';
import { AppConfigService } from '../config/app-config.service.js';
import { AuthService } from './auth.service.js';
import type { AuthenticatedAdmin } from './auth.types.js';
import { LoginDto } from './dto/login.dto.js';
export declare class AuthController {
    private readonly authService;
    private readonly config;
    constructor(authService: AuthService, config: AppConfigService);
    login(body: LoginDto, request: Request, response: Response): Promise<{
        admin: AuthenticatedAdmin;
        expiresAt: string;
    }>;
    logout(request: Request, response: Response): Promise<void>;
    me(admin: AuthenticatedAdmin): AuthenticatedAdmin;
}
//# sourceMappingURL=auth.controller.d.ts.map