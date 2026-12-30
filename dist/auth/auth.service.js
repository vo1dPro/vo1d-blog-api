var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { createHash, createHmac, randomBytes } from 'node:crypto';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as argon2 from 'argon2';
import { AppConfigService } from '../config/app-config.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { LoginRateLimitService } from './login-rate-limit.service.js';
let AuthService = class AuthService {
    prisma;
    config;
    loginRateLimit;
    dummyHash;
    constructor(prisma, config, loginRateLimit) {
        this.prisma = prisma;
        this.config = config;
        this.loginRateLimit = loginRateLimit;
        this.dummyHash = argon2.hash(randomBytes(32), { type: argon2.argon2id });
    }
    normalizeEmail(email) {
        return email.trim().toLocaleLowerCase('en-US');
    }
    hashToken(token) {
        return createHash('sha256').update(token).digest('hex');
    }
    hashIp(ipAddress) {
        return createHmac('sha256', this.config.ipHashSecret).update(ipAddress).digest('hex');
    }
    async login(emailInput, password, request) {
        const email = this.normalizeEmail(emailInput);
        const ipAddress = request.ip ?? request.socket.remoteAddress ?? 'unknown';
        await this.loginRateLimit.consume(email, ipAddress);
        const user = await this.prisma.adminUser.findUnique({ where: { email } });
        const passwordHash = user?.passwordHash ?? (await this.dummyHash);
        const isPasswordValid = await argon2.verify(passwordHash, password);
        if (user === null || !isPasswordValid || !user.isActive) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const token = randomBytes(32).toString('base64url');
        const tokenHash = this.hashToken(token);
        const now = new Date();
        const expiresAt = new Date(now.getTime() + this.config.sessionTtlMs);
        const userAgentHeader = request.get('user-agent');
        await this.prisma.$transaction([
            this.prisma.adminSession.create({
                data: {
                    adminUserId: user.id,
                    tokenHash,
                    expiresAt,
                    lastUsedAt: now,
                    ipHash: this.hashIp(ipAddress),
                    ...(userAgentHeader === undefined ? {} : { userAgent: userAgentHeader.slice(0, 1000) }),
                },
            }),
            this.prisma.adminUser.update({
                where: { id: user.id },
                data: { lastLoginAt: now },
            }),
        ]);
        return { admin: { id: user.id, email: user.email }, token, expiresAt };
    }
    async authenticate(token) {
        if (token === undefined || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
            throw new UnauthorizedException('Authentication required');
        }
        const tokenHash = this.hashToken(token);
        const session = await this.prisma.adminSession.findUnique({
            where: { tokenHash },
            include: { adminUser: true },
        });
        const now = new Date();
        if (session === null ||
            session.expiresAt.getTime() <= now.getTime() ||
            !session.adminUser.isActive) {
            if (session !== null) {
                await this.prisma.adminSession.deleteMany({ where: { id: session.id } });
            }
            throw new UnauthorizedException('Session is invalid or expired');
        }
        if (now.getTime() - session.lastUsedAt.getTime() >= this.config.sessionTouchIntervalMs) {
            await this.prisma.adminSession.update({
                where: { id: session.id },
                data: { lastUsedAt: now },
            });
        }
        return {
            admin: { id: session.adminUser.id, email: session.adminUser.email },
            tokenHash,
        };
    }
    async logout(tokenHash) {
        await this.prisma.adminSession.deleteMany({ where: { tokenHash } });
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        AppConfigService,
        LoginRateLimitService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map