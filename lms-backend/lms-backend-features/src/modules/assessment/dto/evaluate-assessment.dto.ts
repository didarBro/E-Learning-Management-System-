import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, IsBoolean, Min, Max, IsObject } from 'class-validator';

export class EvaluateAssessmentDto {
  @ApiProperty({ description: 'Grade/Score (out of totalPoints)' })
  @IsNumber()
  @Min(0)
  grade: number;

  @ApiPropertyOptional({ description: 'Feedback for the student' })
  @IsOptional()
  @IsString()
  feedback?: string;

  @ApiProperty({ description: 'Whether the student passed the assessment' })
  @IsBoolean()
  isPassed: boolean;

  @ApiPropertyOptional({ description: 'Detailed evaluation (rubric scores, comments, etc.)' })
  @IsOptional()
  @IsObject()
  evaluation?: any;
}



