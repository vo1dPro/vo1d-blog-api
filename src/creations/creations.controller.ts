import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBody,
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiProperty,
  ApiTags,
} from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination.dto.js';
import { CreationsService } from './creations.service.js';

class ImportCreationDto {
  @ApiProperty({ example: 'https://x.com/vo1dZzz/status/1234567890123456789' })
  @IsString()
  @MaxLength(500)
  url!: string;
}

class CreationLayoutCategoryDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ minLength: 1, maxLength: 30 })
  name!: string;
}

class CreationLayoutEntryDto {
  @ApiProperty({ example: 'x:1234567890123456789' })
  id!: string;

  @ApiProperty({ minimum: 1, maximum: 3 })
  span!: number;

  @ApiProperty({ type: Number, nullable: true, minimum: 180, maximum: 1000 })
  height!: number | null;

  @ApiProperty({ type: [String] })
  categoryIds!: string[];
}

class CreationLayoutDto {
  @ApiProperty({ minimum: 0 })
  revision!: number;

  @ApiProperty({ type: [CreationLayoutCategoryDto] })
  categories!: CreationLayoutCategoryDto[];

  @ApiProperty({ type: [CreationLayoutEntryDto] })
  entries!: CreationLayoutEntryDto[];
}

class CreationStatusDto {
  @ApiProperty({ example: 'vo1dZzz' })
  owner!: string;

  @ApiProperty({ example: 'https://x.com/vo1dZzz' })
  profileUrl!: string;

  @ApiProperty({ example: false })
  automaticSync!: boolean;
}

class CreationPostRowDto {
  @ApiProperty()
  id!: number;

  @ApiProperty({ example: 'x' })
  platform!: string;

  @ApiProperty()
  externalId!: string;

  @ApiProperty()
  sourceUrl!: string;

  @ApiProperty({ format: 'date-time' })
  publishedAt!: string;

  @ApiProperty({ type: 'object', additionalProperties: true })
  payload!: Record<string, unknown>;

  @ApiProperty({ type: String, format: 'date-time', nullable: true })
  deletedAt!: string | null;

  @ApiProperty({ format: 'date-time' })
  createdAt!: string;

  @ApiProperty({ format: 'date-time' })
  updatedAt!: string;
}

class CreationFeedResponseDto {
  @ApiProperty({ example: 1 })
  version!: number;

  @ApiProperty({ example: 'live' })
  mode!: string;

  @ApiProperty({ format: 'date-time' })
  updatedAt!: string;

  @ApiProperty({ type: 'array', items: { type: 'object', additionalProperties: true } })
  items!: Record<string, unknown>[];

  @ApiProperty()
  page!: number;

  @ApiProperty()
  pageSize!: number;

  @ApiProperty()
  total!: number;

  @ApiProperty()
  totalPages!: number;
}

class AdminCreationListResponseDto {
  @ApiProperty({ type: [CreationPostRowDto] })
  items!: CreationPostRowDto[];

  @ApiProperty()
  page!: number;

  @ApiProperty()
  pageSize!: number;

  @ApiProperty()
  total!: number;

  @ApiProperty()
  totalPages!: number;
}

@ApiTags('creations')
@Controller('creations')
export class CreationsController {
  constructor(private readonly service: CreationsService) {}
  @Get('layout')
  @ApiOkResponse({ type: CreationLayoutDto })
  layout() {
    return this.service.layout();
  }
  @Get()
  @ApiOkResponse({ type: CreationFeedResponseDto })
  feed(@Query() query: PaginationQueryDto) {
    return this.service.feed(query);
  }
}

@ApiTags('admin/creations')
@ApiCookieAuth()
@UseGuards(SessionAuthGuard)
@Controller('admin/creations')
export class AdminCreationsController {
  constructor(private readonly service: CreationsService) {}
  @Get('layout')
  @ApiOkResponse({ type: CreationLayoutDto })
  layout() {
    return this.service.layout();
  }
  @Put('layout')
  @ApiBody({ type: CreationLayoutDto })
  @ApiOkResponse({ type: CreationLayoutDto })
  saveLayout(@Body() body: unknown) {
    return this.service.saveLayout(body);
  }
  @Get('status')
  @ApiOkResponse({ type: CreationStatusDto })
  status() {
    return {
      owner: this.service.owner,
      profileUrl: `https://x.com/${this.service.owner}`,
      automaticSync: false,
    };
  }
  @Get()
  @ApiOkResponse({ type: AdminCreationListResponseDto })
  list(@Query() query: PaginationQueryDto) {
    return this.service.list(query);
  }
  @Post('import-x')
  @ApiCreatedResponse({ type: CreationPostRowDto })
  importX(@Body() body: ImportCreationDto) {
    return this.service.importX(body.url);
  }
  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  delete(@Param() params: IdParamDto) {
    return this.service.delete(params.id);
  }
}
