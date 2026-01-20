import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsArray, IsUrl, IsNumber, Min, Max } from 'class-validator';

export class LearningObjectiveDto {
  @ApiProperty({ example: 'Master React fundamentals and hooks' })
  @IsString()
  text: string;

  @ApiProperty({ example: 0 })
  @IsNumber()
  orderIndex: number;
}

export class RequirementDto {
  @ApiProperty({ example: 'Basic knowledge of JavaScript' })
  @IsString()
  text: string;

  @ApiProperty({ example: 0 })
  @IsNumber()
  orderIndex: number;
}

export class UpdateCourseOverviewDto {
  @ApiProperty({ example: 'Learn to build modern web applications', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'https://example.com/thumb.jpg', required: false })
  @IsOptional()
  @IsUrl({}, { message: 'Invalid thumbnail URL' })
  thumbnailUrl?: string;

  @ApiProperty({ example: 'https://example.com/intro.mp4', required: false })
  @IsOptional()
  @IsUrl({}, { message: 'Invalid intro video URL' })
  introVideoUrl?: string;

  @ApiProperty({ example: 79.99, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Discounted price must be greater than or equal to 0' })
  discountedPrice?: number;

  @ApiProperty({ example: 'clxyz123abc456', required: false })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiProperty({ example: ['tag1', 'tag2'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tagIds?: string[];

  @ApiProperty({ type: [LearningObjectiveDto], required: false })
  @IsOptional()
  @IsArray()
  objectives?: LearningObjectiveDto[];

  @ApiProperty({ type: [RequirementDto], required: false })
  @IsOptional()
  @IsArray()
  requirements?: RequirementDto[];

  @ApiProperty({ example: ['topic1', 'topic2'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  previewTopicIds?: string[];
}

