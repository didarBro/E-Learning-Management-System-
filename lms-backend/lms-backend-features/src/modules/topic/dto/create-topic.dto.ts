import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsUrl, Min } from 'class-validator';

export class CreateTopicDto {
  @ApiProperty({ example: 'Introduction to HTML' })
  @IsNotEmpty({ message: 'Title is required' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'https://example.com/video.mp4' })
  @IsNotEmpty({ message: 'Video URL is required' })
  @IsUrl({}, { message: 'Invalid video URL' })
  videoUrl: string;

  @ApiProperty({ example: 600 })
  @IsNotEmpty({ message: 'Duration is required' })
  @IsNumber()
  @Min(1, { message: 'Duration must be at least 1 second' })
  durationSeconds: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty({ message: 'Order index is required' })
  @IsNumber()
  @Min(1, { message: 'Order index must be at least 1' })
  orderIndex: number;

  @ApiProperty({ example: 'clxyz123abc456' })
  @IsNotEmpty({ message: 'Section ID is required' })
  @IsString()
  sectionId: string;
}














