var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service.js';
import { AuthService } from './auth.service.js';
function getCookie(header, name) {
    if (header === undefined) {
        return undefined;
    }
    for (const part of header.split(';')) {
        const separator = part.indexOf('=');
        if (separator === -1) {
            continue;
        }
        const cookieName = part.slice(0, separator).trim();
        if (cookieName === name) {
            try {
                return decodeURIComponent(part.slice(separator + 1).trim());
            }
            catch {
                return undefined;
            }
        }
    }
    return undefined;
}
let SessionAuthGuard = class SessionAuthGuard {
    authService;
    config;
    constructor(authService, config) {
        this.authService = authService;
        this.config = config;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = getCookie(request.get('cookie'), this.config.sessionCookieName);
        const authentication = await this.authService.authenticate(token);
        request.admin = authentication.admin;
        request.sessionTokenHash = authentication.tokenHash;
        return true;
    }
};
SessionAuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AuthService,
        AppConfigService])
], SessionAuthGuard);
export { SessionAuthGuard };
//# sourceMappingURL=session-auth.guard.js.map