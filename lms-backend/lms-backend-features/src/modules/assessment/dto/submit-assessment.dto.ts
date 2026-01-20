import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsArray, IsString, IsObject } from 'class-validator';

export class QuizAnswerDto {
  @ApiProperty({ description: 'Question ID or index' })
  @IsString()
  questionId: string;

  @ApiProperty({ description: 'User answer' })
  @IsString()
  answer: string;
}

export class SubmitAssessmentDto {
  // For Quiz
  @ApiPropertyOptional({ type: [QuizAnswerDto], description: 'Quiz answers (required for QUIZ)' })
  @IsOptional()
  @IsArray()
  answers?: QuizAnswerDto[];

  // For Assignment
  @ApiPropertyOptional({ type: [String], description: 'Submitted file URLs (required for ASSIGNMENT)' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  submissionFiles?: string[];

  @ApiPropertyOptional({ description: 'Text submission (for ASSIGNMENT)' })
  @IsOptional()
  @IsString()
  submissionText?: string;
}