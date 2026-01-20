import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, Matches } from 'class-validator';

export class UpdateCategoryDto {
  @ApiPropertyOptional({ description: 'Category name', example: 'Web Development' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    description: 'Category slug (URL-friendly, lowercase with hyphens)',
    example: 'web-development',
  })
  @IsString()
  @IsOptional()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug must be lowercase alphanumeric with hyphens (e.g., web-development)',
  })
  slug?: string;

  @ApiPropertyOptional({
    description: 'Category description',
    example: 'Learn web development technologies and frameworks',
  })
  @IsString()
  @IsOptional()
  description?: string;
}

