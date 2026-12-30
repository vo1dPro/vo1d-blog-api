import { PrismaService } from '../database/prisma.service.js';
import type { PaginationQueryDto } from '../common/dto/pagination.dto.js';
export declare class CreationsService {
    private readonly prisma;
    readonly owner = "vo1dZzz";
    private readonly articles;
    private readonly texts;
    constructor(prisma: PrismaService);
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
    saveLayout(input: unknown): Promise<{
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
    private withFullText;
    private withArticle;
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
    importX(url: string): Promise<{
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
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=creations.service.d.ts.map