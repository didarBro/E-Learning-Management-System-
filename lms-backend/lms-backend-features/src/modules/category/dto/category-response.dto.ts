import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CategoryResponseDto {
  @ApiProperty({ description: 'Category ID', example: 'clcategory001' })
  id: string;

  @ApiProperty({ description: 'Category name', example: 'Web Development' })
  name: string;

  @ApiProperty({ description: 'Category slug', example: 'web-development' })
  slug: string;

  @ApiPropertyOptional({
    description: 'Category description',
    example: 'Learn web development technologies and frameworks',
  })
  description?: string;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}

export class CategoryWithCoursesResponseDto extends CategoryResponseDto {
  @ApiProperty({ description: 'Number of courses in this category' })
  courseCount: number;
}

export class GetAllCategoriesResponseDto {
  @ApiProperty({ description: 'Success status' })
  success: boolean;

  @ApiProperty({ description: 'Response message' })
  message: string;

  @ApiProperty({ type: [CategoryResponseDto], description: 'List of categories' })
  data: CategoryResponseDto[];
}

export class GetCategoryResponseDto {
  @ApiProperty({ description: 'Success status' })
  success: boolean;

  @ApiProperty({ description: 'Response message' })
  message: string;

  @ApiProperty({ type: CategoryResponseDto, description: 'Category data' })
  data: CategoryResponseDto;
}

