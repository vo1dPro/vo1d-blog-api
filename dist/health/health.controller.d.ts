import { HealthService } from './health.service.js';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    check(): Promise<{
        status: 'ok';
        database: 'up';
        timestamp: string;
    }>;
}
//# sourceMappingURL=health.controller.d.ts.map