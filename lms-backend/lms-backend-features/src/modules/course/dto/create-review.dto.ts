import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsOptional, Min, Max } from 'class-validator';

export class CreateReviewDto {
  @ApiProperty({ example: 'clxyz123abc456', description: 'User ID who is submitting the review' })
  @IsNotEmpty({ message: 'User ID is required' })
  @IsString()
  userId: string;

  @ApiProperty({ example: 5, description: 'Rating from 1 to 5' })
  @IsNotEmpty({ message: 'Rating is required' })
  @IsNumber()
  @Min(1, { message: 'Rating must be at least 1' })
  @Max(5, { message: 'Rating must be at most 5' })
  rating: number;

  @ApiProperty({ 
    example: 'Great course! Learned a lot.', 
    required: false,
    description: 'Optional comment/review text'
  })
  @IsOptional()
  @IsString()
  comment?: string;
}

