import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { BooksService } from './books.service.js';
import { BookPageResponseDto, BookResponseDto } from './dto/book-response.dto.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
export declare class AdminBooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: PaginationQueryDto): Promise<BookPageResponseDto>;
    reorder(body: ReorderDto): Promise<void>;
    create(body: CreateBookDto): Promise<BookResponseDto>;
    findOne(params: IdParamDto): Promise<BookResponseDto>;
    update(params: IdParamDto, body: UpdateBookDto): Promise<BookResponseDto>;
    remove(params: IdParamDto): Promise<void>;
}
//# sourceMappingURL=admin-books.controller.d.ts.map