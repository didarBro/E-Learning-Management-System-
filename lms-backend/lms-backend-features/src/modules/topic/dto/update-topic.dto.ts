import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsUrl, Min, IsOptional } from 'class-validator';

export class UpdateTopicDto {
  @ApiProperty({ example: 'Introduction to HTML', required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ example: 'https://example.com/video.mp4', required: false })
  @IsOptional()
  @IsUrl({}, { message: 'Invalid video URL' })
  videoUrl?: string;

  @ApiProperty({ example: 600, required: false })
  @IsOptional()
  @IsNumber()
  @Min(1, { message: 'Duration must be at least 1 second' })
  durationSeconds?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  @Min(1, { message: 'Order index must be at least 1' })
  orderIndex?: number;
}














