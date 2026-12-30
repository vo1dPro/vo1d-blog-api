var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UseGuards, } from '@nestjs/common';
import { ApiCookieAuth, ApiNoContentResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse, } from '@nestjs/swagger';
import { CurrentAdmin } from '../common/decorators/current-admin.decorator.js';
import { AppConfigService } from '../config/app-config.service.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { SessionAuthGuard } from './session-auth.guard.js';
import { AdminIdentityDto, LoginResponseDto } from '../common/dto/api-response.dto.js';
let AuthController = class AuthController {
    authService;
    config;
    constructor(authService, config) {
        this.authService = authService;
        this.config = config;
    }
    async login(body, request, response) {
        const result = await this.authService.login(body.email, body.password, request);
        response.cookie(this.config.sessionCookieName, result.token, {
            httpOnly: true,
            secure: this.config.isProduction,
            sameSite: 'lax',
            path: '/',
            maxAge: this.config.sessionTtlMs,
        });
        response.setHeader('Cache-Control', 'no-store');
        return { admin: result.admin, expiresAt: result.expiresAt.toISOString() };
    }
    async logout(request, response) {
        if (request.sessionTokenHash === undefined) {
            throw new Error('SessionAuthGuard did not attach a session token hash');
        }
        await this.authService.logout(request.sessionTokenHash);
        response.clearCookie(this.config.sessionCookieName, {
            httpOnly: true,
            secure: this.config.isProduction,
            sameSite: 'lax',
            path: '/',
        });
        response.setHeader('Cache-Control', 'no-store');
    }
    me(admin) {
        return admin;
    }
};
__decorate([
    Post('login'),
    HttpCode(HttpStatus.OK),
    ApiOperation({ summary: 'Create an administrator database session' }),
    ApiOkResponse({ type: LoginResponseDto, description: 'HttpOnly cookie set' }),
    ApiUnauthorizedResponse({ description: 'Credentials are invalid' }),
    __param(0, Body()),
    __param(1, Req()),
    __param(2, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    Post('logout'),
    UseGuards(SessionAuthGuard),
    ApiCookieAuth(),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiNoContentResponse({ description: 'Session deleted and cookie cleared' }),
    __param(0, Req()),
    __param(1, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    Get('me'),
    UseGuards(SessionAuthGuard),
    ApiCookieAuth(),
    ApiOkResponse({ type: AdminIdentityDto }),
    __param(0, CurrentAdmin()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], AuthController.prototype, "me", null);
AuthController = __decorate([
    ApiTags('auth'),
    Controller({ path: 'auth' }),
    __metadata("design:paramtypes", [AuthService,
        AppConfigService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map