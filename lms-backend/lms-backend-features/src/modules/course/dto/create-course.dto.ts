// create-course.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsPositive,
} from 'class-validator';
import { CourseLevel } from '@prisma/client';

export class CreateCourseDto {
  @ApiProperty({ description: 'Course title' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'Course description' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiPropertyOptional({ description: 'Thumbnail URL for the course' })
  @IsString()
  @IsOptional()
  thumbnailUrl?: string;

  @ApiPropertyOptional({ description: 'Intro video URL for the course' })
  @IsString()
  @IsOptional()
  introVideoUrl?: string;

  @ApiProperty({ description: 'Category ID (required)' })
  @IsString()
  @IsNotEmpty()
  categoryId: string;

  @ApiProperty({ description: 'Course price' })
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiPropertyOptional({ description: 'Discounted price' })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  discountedPrice?: number;

  @ApiPropertyOptional({
    description: 'Course level',
    enum: CourseLevel,
    default: CourseLevel.ALL_LEVELS,
  })
  @IsEnum(CourseLevel)
  @IsOptional()
  level?: CourseLevel;

  @ApiPropertyOptional({ description: 'Course language', default: 'English' })
  @IsString()
  @IsOptional()
  language?: string;

  @ApiPropertyOptional({ description: 'Whether captions are available', default: false })
  @IsBoolean()
  @IsOptional()
  captionsAvailable?: boolean;

  @ApiPropertyOptional({ description: 'Whether course is featured', default: false })
  @IsBoolean()
  @IsOptional()
  isFeatured?: boolean;

  @ApiPropertyOptional({ description: 'Course duration in hours' })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  duration?: number;

  @ApiPropertyOptional({ description: 'Course requirements' })
  @IsString()
  @IsOptional()
  requirements?: string;

  @ApiPropertyOptional({ description: 'Learning outcomes' })
  @IsString()
  @IsOptional()
  learningOutcomes?: string;

  @ApiPropertyOptional({ description: 'Target audience' })
  @IsString()
  @IsOptional()
  targetAudience?: string;

  @ApiPropertyOptional({
    description: 'Course tags',
    type: [String],
    example: ['JavaScript', 'Web Development'],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];
}
