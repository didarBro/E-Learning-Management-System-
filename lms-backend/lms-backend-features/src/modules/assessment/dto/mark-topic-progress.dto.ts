import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsNumber, Min, Max } from 'class-validator';

export class MarkTopicProgressDto {
  @ApiProperty({ description: 'Whether the topic is completed' })
  @IsBoolean()
  isCompleted: boolean;

  @ApiPropertyOptional({ description: 'Video position in seconds' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  videoPosition?: number;

  @ApiPropertyOptional({ description: 'Completion percentage (0-100)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  completionPercentage?: number;
}



