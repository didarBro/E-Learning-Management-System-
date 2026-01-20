import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type, Transform } from 'class-transformer';
import { 
  IsArray, 
  IsBoolean, 
  IsNumber, 
  IsOptional, 
  IsString, 
  ValidateNested, 
  IsNotEmpty, 
  Min, 
  Max,
  IsUrl,
  ArrayMinSize,
  ArrayNotEmpty
} from 'class-validator';

// Helper transformation functions
const toNumber = (value: any): number => {
  if (value === undefined || value === null || value === '') return 0;
  const num = parseInt(value, 10);
  return isNaN(num) ? 0 : num;
};

const toBoolean = (value: any): boolean => {
  if (value === undefined || value === null) return false;
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    return value.toLowerCase() === 'true' || value === '1';
  }
  return Boolean(value);
};

const toString = (value: any): string => {
  if (value === undefined || value === null) return '';
  return value.toString().trim();
};

const toOptionalNumber = (value: any): number | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  const num = parseInt(value, 10);
  return isNaN(num) ? undefined : num;
};

export class CreateTopicDto {
  @ApiProperty({ description: 'Topic title' })
  @Transform(({ value }) => toString(value))
  @IsString()
  @IsNotEmpty({ message: 'Topic title should not be empty' })
  title: string;

  @ApiPropertyOptional({ description: 'Topic description' })
  @Transform(({ value }) => value?.toString() || '')
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'Video URL for the topic' })
  @Transform(({ value }) => value?.toString() || '')
  @IsString()
  @IsOptional()
  @IsUrl()
  videoUrl?: string;

  @ApiPropertyOptional({ 
    description: 'Duration in seconds', 
    default: 0,
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toNumber(value))
  @IsNumber()
  @Min(0)
  durationSeconds?: number;

  @ApiPropertyOptional({ 
    description: 'Order index within section', 
    default: 0,
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toNumber(value))
  @IsNumber()
  @Min(0)
  orderIndex?: number;

  @ApiPropertyOptional({ 
    description: 'Whether topic is free to access', 
    default: false 
  })
  @IsOptional()
  @Transform(({ value }) => toBoolean(value))
  @IsBoolean()
  isFree?: boolean;

  @ApiPropertyOptional({ 
    description: 'File attachments for topic',
    type: [String] 
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  attachments?: string[];
}

export class CreateSectionDto {
  @ApiProperty({ description: 'Section title' })
  @Transform(({ value }) => toString(value))
  @IsString()
  @IsNotEmpty({ message: 'Section title should not be empty' })
  title: string;

  @ApiPropertyOptional({ description: 'Section description' })
  @Transform(({ value }) => value?.toString() || '')
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ 
    description: 'Order index within course', 
    default: 0,
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toNumber(value))
  @IsNumber()
  @Min(0)
  orderIndex?: number;

  @ApiPropertyOptional({ 
    type: [CreateTopicDto], 
    description: 'Topics in this section' 
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTopicDto)
  @IsOptional()
  topics?: CreateTopicDto[];
}

export class CreateCurriculumDto {
  @ApiProperty({ 
    type: [CreateSectionDto], 
    description: 'Sections with topics' 
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one section is required' })
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => CreateSectionDto)
  @Transform(({ value }) => {
    // Handle both JSON string from form-data and object array
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch (error) {
        // If JSON parsing fails, try to handle as individual fields
        console.warn('Failed to parse sections JSON, using empty array');
        return [];
      }
    }
    return Array.isArray(value) ? value : [];
  })
  sections: CreateSectionDto[];
}

export class UpdateSectionDto {
  @ApiPropertyOptional({ description: 'Section title' })
  @Transform(({ value }) => value?.toString().trim())
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ description: 'Section description' })
  @Transform(({ value }) => value?.toString())
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ 
    description: 'Order index within course',
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @IsNumber()
  @Min(0)
  orderIndex?: number;
}

export class UpdateTopicDto {
  @ApiPropertyOptional({ description: 'Topic title' })
  @Transform(({ value }) => value?.toString().trim())
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ description: 'Topic description' })
  @Transform(({ value }) => value?.toString())
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'Video URL for the topic' })
  @Transform(({ value }) => value?.toString())
  @IsString()
  @IsOptional()
  @IsUrl()
  videoUrl?: string;

  @ApiPropertyOptional({ 
    description: 'Duration in seconds',
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @IsNumber()
  @Min(0)
  durationSeconds?: number;

  @ApiPropertyOptional({ 
    description: 'Order index within section',
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toOptionalNumber(value))
  @IsNumber()
  @Min(0)
  orderIndex?: number;

  @ApiPropertyOptional({ description: 'Whether topic is free to access' })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null) return undefined;
    return toBoolean(value);
  })
  @IsBoolean()
  isFree?: boolean;

  @ApiPropertyOptional({ 
    description: 'File attachments for topic',
    type: [String] 
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  attachments?: string[];
}

export class CreateSectionRequestDto {
  @ApiProperty({ description: 'Section title' })
  @Transform(({ value }) => toString(value))
  @IsString()
  @IsNotEmpty({ message: 'Section title should not be empty' })
  title: string;

  @ApiPropertyOptional({ description: 'Section description' })
  @Transform(({ value }) => value?.toString() || '')
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ 
    description: 'Order index within course', 
    default: 0,
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toNumber(value))
  @IsNumber()
  @Min(0)
  orderIndex?: number;
}

export class CreateTopicRequestDto {
  @ApiProperty({ description: 'Topic title' })
  @Transform(({ value }) => toString(value))
  @IsString()
  @IsNotEmpty({ message: 'Topic title should not be empty' })
  title: string;

  @ApiPropertyOptional({ description: 'Topic description' })
  @Transform(({ value }) => value?.toString() || '')
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ 
    description: 'Order index within section', 
    default: 0,
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toNumber(value))
  @IsNumber()
  @Min(0)
  orderIndex?: number;

  @ApiPropertyOptional({ 
    description: 'Whether topic is free to access', 
    default: false 
  })
  @IsOptional()
  @Transform(({ value }) => toBoolean(value))
  @IsBoolean()
  isFree?: boolean;

  @ApiPropertyOptional({ 
    description: 'Duration in seconds', 
    default: 0,
    minimum: 0 
  })
  @IsOptional()
  @Transform(({ value }) => toNumber(value))
  @IsNumber()
  @Min(0)
  durationSeconds?: number;
}

export class ReorderSectionsDto {
  @ApiProperty({ 
    description: 'Array of section IDs in the desired order',
    type: [String] 
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one section ID is required' })
  @ArrayNotEmpty()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch (error) {
        // Try comma-separated values
        return value.split(',').map((id: string) => id.trim()).filter((id: string) => id.length > 0);
      }
    }
    return Array.isArray(value) ? value : [];
  })
  @IsString({ each: true })
  sectionIds: string[];
}

export class ReorderTopicsDto {
  @ApiProperty({ 
    description: 'Array of topic IDs in the desired order',
    type: [String] 
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one topic ID is required' })
  @ArrayNotEmpty()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch (error) {
        // Try comma-separated values
        return value.split(',').map((id: string) => id.trim()).filter((id: string) => id.length > 0);
      }
    }
    return Array.isArray(value) ? value : [];
  })
  @IsString({ each: true })
  topicIds: string[];
}

export class CurriculumResponseDto {
  @ApiProperty({ description: 'Success message' })
  message: string;

  @ApiProperty({ type: [CreateSectionDto], description: 'Created/updated sections' })
  sections: CreateSectionDto[];
}

export class SectionResponseDto {
  @ApiProperty({ description: 'Success message' })
  message: string;

  @ApiProperty({ type: CreateSectionDto, description: 'Section data' })
  section: CreateSectionDto;
}

export class TopicResponseDto {
  @ApiProperty({ description: 'Success message' })
  message: string;

  @ApiProperty({ type: CreateTopicDto, description: 'Topic data' })
  topic: CreateTopicDto;
}

export class ReorderResponseDto {
  @ApiProperty({ description: 'Success message' })
  message: string;
}

export class DeleteResponseDto {
  @ApiProperty({ description: 'Success message' })
  message: string;
}