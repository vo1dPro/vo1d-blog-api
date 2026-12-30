import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { BooksService } from './books.service.js';
import { BookPageResponseDto } from './dto/book-response.dto.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: PaginationQueryDto): Promise<BookPageResponseDto>;
}
//# sourceMappingURL=books.controller.d.ts.map