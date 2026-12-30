import { IdParamDto } from '../common/dto/id-param.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { CreationsService } from './creations.service.js';
declare class ImportCreationDto {
    url: string;
}
export declare class CreationsController {
    private readonly service;
    constructor(service: CreationsService);
    layout(): Promise<{
        revision: number;
        categories: {
            id: string;
            name: string;
        }[];
        entries: {
            id: string;
            span: number;
            height: number | null;
            categoryIds: string[];
        }[];
    }>;
    feed(query: PaginationQueryDto): Promise<{
        version: number;
        mode: string;
        updatedAt: string;
        items: import("@prisma/client/runtime/client").InputJsonObject[];
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
    }>;
}
export declare class AdminCreationsController {
    private readonly service;
    constructor(service: CreationsService);
    layout(): Promise<{
        revision: number;
        categories: {
            id: string;
            name: string;
        }[];
        entries: {
            id: string;
            span: number;
            height: number | null;
            categoryIds: string[];
        }[];
    }>;
    saveLayout(body: unknown): Promise<{
        revision: number;
        categories: {
            id: string;
            name: string;
        }[];
        entries: {
            id: string;
            span: number;
            height: number | null;
            categoryIds: string[];
        }[];
    }>;
    status(): {
        owner: string;
        profileUrl: string;
        automaticSync: boolean;
    };
    list(query: PaginationQueryDto): Promise<{
        items: {
            id: number;
            platform: string;
            externalId: string;
            sourceUrl: string;
            publishedAt: Date;
            payload: import("@prisma/client/runtime/client").JsonValue;
            deletedAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
    }>;
    importX(body: ImportCreationDto): Promise<{
        id: number;
        platform: string;
        externalId: string;
        sourceUrl: string;
        publishedAt: Date;
        payload: import("@prisma/client/runtime/client").JsonValue;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(params: IdParamDto): Promise<void>;
}
export {};
//# sourceMappingURL=creations.controller.d.ts.map