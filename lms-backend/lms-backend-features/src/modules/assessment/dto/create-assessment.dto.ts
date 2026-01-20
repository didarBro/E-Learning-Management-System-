import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsString, IsOptional, IsArray, IsNumber, IsBoolean, Min, Max, IsDateString, ValidateIf } from 'class-validator';
import { AssessmentType } from '@prisma/client';

export class QuizQuestionDto {
  @ApiProperty({ description: 'Question text' })
  @IsString()
  question: string;

  @ApiProperty({ description: 'Question type (multiple-choice, true-false, short-answer)' })
  @IsString()
  type: string;

  @ApiProperty({ description: 'Answer options (for multiple-choice)' })
  @IsArray()
  @IsOptional()
  options?: string[];

  @ApiProperty({ description: 'Correct answer' })
  @IsString()
  correctAnswer: string;

  @ApiProperty({ description: 'Points for this question' })
  @IsNumber()
  @Min(0)
  points: number;
}

export class CreateAssessmentDto {
  @ApiProperty({ enum: AssessmentType, description: 'Type of assessment (ASSIGNMENT or QUIZ)' })
  @IsEnum(AssessmentType)
  type: AssessmentType;

  @ApiProperty({ description: 'Assessment title' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ description: 'Assessment description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Instructions for students' })
  @IsOptional()
  @IsString()
  instructions?: string;

  // Quiz-specific fields
  @ApiPropertyOptional({ type: [QuizQuestionDto], description: 'Quiz questions (required for QUIZ type)' })
  @IsOptional()
  @IsArray()
  @ValidateIf((o) => o.type === 'QUIZ')
  questions?: QuizQuestionDto[];

  @ApiPropertyOptional({ description: 'Time limit in minutes (for QUIZ)' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @ValidateIf((o) => o.type === 'QUIZ')
  timeLimit?: number;

  @ApiPropertyOptional({ description: 'Passing score percentage (default: 70)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  passingScore?: number;

  @ApiPropertyOptional({ description: 'Maximum attempts allowed (default: 3)' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  maxAttempts?: number;

  @ApiPropertyOptional({ description: 'Auto-grade quiz (default: false)' })
  @IsOptional()
  @IsBoolean()
  isAutoGraded?: boolean;

  // Assignment-specific fields
  @ApiPropertyOptional({ type: [String], description: 'Assignment file URLs/resources' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ValidateIf((o) => o.type === 'ASSIGNMENT')
  attachments?: string[];

  @ApiPropertyOptional({ description: 'Max file size in MB' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @ValidateIf((o) => o.type === 'ASSIGNMENT')
  maxFileSize?: number;

  @ApiPropertyOptional({ type: [String], description: 'Allowed file types/extensions' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ValidateIf((o) => o.type === 'ASSIGNMENT')
  allowedFileTypes?: string[];

  @ApiPropertyOptional({ description: 'Due date (ISO string)' })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional({ description: 'Total points possible (default: 100)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalPoints?: number;
}