import { ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
export declare class PrismaExceptionFilter implements ExceptionFilter {
    private readonly logger;
    catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost): void;
}
//# sourceMappingURL=prisma-exception.filter.d.ts.map