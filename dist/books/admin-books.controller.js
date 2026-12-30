var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, UseGuards, } from '@nestjs/common';
import { ApiBadRequestResponse, ApiCookieAuth, ApiCreatedResponse, ApiNoContentResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse, } from '@nestjs/swagger';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { ReorderDto } from '../common/dto/reorder.dto.js';
import { BooksService } from './books.service.js';
import { BookPageResponseDto, BookResponseDto } from './dto/book-response.dto.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
let AdminBooksController = class AdminBooksController {
    booksService;
    constructor(booksService) {
        this.booksService = booksService;
    }
    findAll(query) {
        return this.booksService.findAllAdmin(query);
    }
    reorder(body) {
        return this.booksService.reorder(body);
    }
    create(body) {
        return this.booksService.create(body);
    }
    findOne(params) {
        return this.booksService.findOneAdmin(params.id);
    }
    update(params, body) {
        return this.booksService.update(params.id, body);
    }
    remove(params) {
        return this.booksService.remove(params.id);
    }
};
__decorate([
    Get(),
    ApiOperation({ summary: 'List all books, including hidden records' }),
    ApiOkResponse({ type: BookPageResponseDto }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaginationQueryDto]),
    __metadata("design:returntype", Promise)
], AdminBooksController.prototype, "findAll", null);
__decorate([
    Patch('reorder'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Atomically update book display positions' }),
    ApiNoContentResponse({ description: 'Book display positions updated' }),
    ApiBadRequestResponse({ description: 'Duplicate IDs or display positions' }),
    ApiNotFoundResponse({ description: 'At least one book does not exist' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ReorderDto]),
    __metadata("design:returntype", Promise)
], AdminBooksController.prototype, "reorder", null);
__decorate([
    Post(),
    ApiOperation({ summary: 'Create a book' }),
    ApiCreatedResponse({ type: BookResponseDto }),
    ApiBadRequestResponse({ description: 'Input or cover media kind is invalid' }),
    ApiNotFoundResponse({ description: 'Cover media asset not found' }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBookDto]),
    __metadata("design:returntype", Promise)
], AdminBooksController.prototype, "create", null);
__decorate([
    Get(':id'),
    ApiOperation({ summary: 'Get one book for administration' }),
    ApiOkResponse({ type: BookResponseDto }),
    ApiNotFoundResponse({ description: 'Book not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminBooksController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiOperation({ summary: 'Update a book' }),
    ApiOkResponse({ type: BookResponseDto }),
    ApiBadRequestResponse({ description: 'Input or cover media kind is invalid' }),
    ApiNotFoundResponse({ description: 'Book or cover media asset not found' }),
    __param(0, Param()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto, UpdateBookDto]),
    __metadata("design:returntype", Promise)
], AdminBooksController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: 'Delete a book' }),
    ApiNoContentResponse({ description: 'Book deleted' }),
    ApiNotFoundResponse({ description: 'Book not found' }),
    __param(0, Param()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", Promise)
], AdminBooksController.prototype, "remove", null);
AdminBooksController = __decorate([
    ApiTags('admin/books'),
    ApiCookieAuth(),
    ApiUnauthorizedResponse({ description: 'A valid administrator session is required' }),
    UseGuards(SessionAuthGuard),
    Controller({ path: 'admin/books' }),
    __metadata("design:paramtypes", [BooksService])
], AdminBooksController);
export { AdminBooksController };
//# sourceMappingURL=admin-books.controller.js.map