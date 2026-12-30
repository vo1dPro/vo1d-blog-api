import type { PaginationQueryDto, PaginatedResponseDto } from '../common/dto/pagination.dto.js';
import type { ReorderDto } from '../common/dto/reorder.dto.js';
import { MediaService } from '../media/media.service.js';
import { PrismaService } from '../database/prisma.service.js';
import type { BookResponseDto } from './dto/book-response.dto.js';
import type { CreateBookDto } from './dto/create-book.dto.js';
import type { UpdateBookDto } from './dto/update-book.dto.js';
export declare class BooksService {
    private readonly prisma;
    private readonly media;
    constructor(prisma: PrismaService, media: MediaService);
    findPublic(query: PaginationQueryDto): Promise<PaginatedResponseDto<BookResponseDto>>;
    findAllAdmin(query: PaginationQueryDto): Promise<PaginatedResponseDto<BookResponseDto>>;
    findOneAdmin(id: number): Promise<BookResponseDto>;
    create(dto: CreateBookDto): Promise<BookResponseDto>;
    update(id: number, dto: UpdateBookDto): Promise<BookResponseDto>;
    remove(id: number): Promise<void>;
    reorder(dto: ReorderDto): Promise<void>;
    private assertCoverMedia;
    private assertUniqueReorder;
    private toNullableDate;
    private mapBook;
    private mapMedia;
}
//# sourceMappingURL=books.service.d.ts.map