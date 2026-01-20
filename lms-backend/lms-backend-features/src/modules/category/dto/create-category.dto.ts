import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, Matches } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ description: 'Category name', example: 'Web Development' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ 
    description: 'Category slug (URL-friendly, lowercase with hyphens)', 
    example: 'web-development' 
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug must be lowercase alphanumeric with hyphens (e.g., web-development)',
  })
  slug: string;

  @ApiPropertyOptional({ description: 'Category description', example: 'Learn web development technologies and frameworks' })
  @IsString()
  @IsOptional()
  description?: string;
}