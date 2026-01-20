import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsNumber, IsBoolean, Min, Max, IsObject } from 'class-validator';

export class EvaluateSubmissionDto {
  @ApiProperty({ description: 'Submission ID' })
  @IsString()
  @IsNotEmpty()
  submissionId: string;

  @ApiPropertyOptional({ description: 'Grade/Score (out of total points)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  grade?: number;

  @ApiPropertyOptional({ description: 'Feedback for the student' })
  @IsOptional()
  @IsString()
  feedback?: string;

  @ApiPropertyOptional({ description: 'Evaluation details (rubric scores, comments, etc.)' })
  @IsOptional()
  @IsObject()
  evaluation?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Whether the submission passed (for auto-determination)' })
  @IsOptional()
  @IsBoolean()
  isPassed?: boolean;
}

