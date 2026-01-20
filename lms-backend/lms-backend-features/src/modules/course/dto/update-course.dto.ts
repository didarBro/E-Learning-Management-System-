import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUrl } from 'class-validator';

export class UpdateCourseDto {
  @ApiProperty({ example: 'Full Stack Web Development', required: false })
  @IsOptional()
  @IsString()
  title?: string;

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
}





