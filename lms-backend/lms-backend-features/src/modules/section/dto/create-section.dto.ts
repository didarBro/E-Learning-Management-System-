import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min, IsOptional } from 'class-validator';

export class CreateSectionDto {
  @ApiProperty({ example: 'Introduction to Web Development' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiPropertyOptional({ 
    example: 'This section covers the basics of web development',
    description: 'Optional description for the section'
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ 
    example: 1,
    description: 'Order index for the section. If not provided, it will be auto-generated.'
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  orderIndex?: number;

  @ApiProperty({ example: 'course-id-123' })
  @IsString()
  @IsNotEmpty()
  courseId: string;
}














