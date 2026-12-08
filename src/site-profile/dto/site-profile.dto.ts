import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

class SiteProfileFieldsDto {
  @ApiProperty({ maxLength: 120 })
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  @Matches(/\S/, { message: 'displayName must contain at least one non-whitespace character' })
  displayName!: string;

  @ApiProperty({ maxLength: 160 })
  @IsString()
  @MinLength(1)
  @MaxLength(160)
  @Matches(/\S/, { message: 'role must contain at least one non-whitespace character' })
  role!: string;

  @ApiProperty({ maxLength: 160 })
  @IsString()
  @MinLength(1)
  @MaxLength(160)
  @Matches(/\S/, { message: 'heroTitlePrefix must contain at least one non-whitespace character' })
  heroTitlePrefix!: string;

  @ApiProperty({ maxLength: 2000 })
  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  @Matches(/\S/, { message: 'heroDescription must contain at least one non-whitespace character' })
  heroDescription!: string;

  @ApiProperty({ maxLength: 4000 })
  @IsString()
  @MinLength(1)
  @MaxLength(4000)
  @Matches(/\S/, { message: 'learningNote must contain at least one non-whitespace character' })
  learningNote!: string;

  @ApiProperty({ maxLength: 500 })
  @IsString()
  @MinLength(1)
  @MaxLength(500)
  @Matches(/\S/, { message: 'footerMessage must contain at least one non-whitespace character' })
  footerMessage!: string;

  @ApiPropertyOptional({ type: Number, nullable: true, minimum: 1, maximum: 2_147_483_647 })
  @IsOptional()
  @IsInt()
  @Max(2_147_483_647)
  @Min(1)
  avatarMediaId?: number | null;
}

export class UpdateSiteProfileDto extends PartialType(SiteProfileFieldsDto, {
  skipNullProperties: false,
}) {}
