var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PrismaExceptionFilter_1;
import { Catch, Logger } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
let PrismaExceptionFilter = PrismaExceptionFilter_1 = class PrismaExceptionFilter {
    logger = new Logger(PrismaExceptionFilter_1.name);
    catch(exception, host) {
        const response = host
            .switchToHttp()
            .getResponse();
        const mapping = {
            P2002: { statusCode: 409, message: 'A record with the same unique value already exists' },
            P2025: { statusCode: 404, message: 'Record not found' },
            P2003: { statusCode: 409, message: 'A referenced record is missing or still in use' },
            P2004: { statusCode: 400, message: 'Database constraint violated' },
        };
        const result = mapping[exception.code] ?? {
            statusCode: 500,
            message: 'Database operation failed',
        };
        if (result.statusCode === 500)
            this.logger.error(`Database error ${exception.code}`);
        response.status(result.statusCode).json(result);
    }
};
PrismaExceptionFilter = PrismaExceptionFilter_1 = __decorate([
    Catch(Prisma.PrismaClientKnownRequestError)
], PrismaExceptionFilter);
export { PrismaExceptionFilter };
//# sourceMappingURL=prisma-exception.filter.js.map