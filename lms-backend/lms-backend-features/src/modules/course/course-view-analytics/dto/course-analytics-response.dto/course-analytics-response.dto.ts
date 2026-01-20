import { ApiProperty } from '@nestjs/swagger'; // Recommended for NestJS projects using Swagger/OpenAPI

/**
 * DTO for the Star Breakdown (Percentage) of course reviews.
 */
export class StarBreakdownDto {
  @ApiProperty({ description: 'Percentage of 5-star reviews', example: 78, type: Number })
  '5': number;

  @ApiProperty({ description: 'Percentage of 4-star reviews', example: 18, type: Number })
  '4': number;

  @ApiProperty({ description: 'Percentage of 3-star reviews', example: 3, type: Number })
  '3': number;

  @ApiProperty({ description: 'Percentage of 2-star reviews', example: 1, type: Number })
  '2': number;

  @ApiProperty({ description: 'Percentage of 1-star reviews', example: 0, type: Number })
  '1': number;
}

/**
 * DTO for the complete review analytics response.
 */
export class CourseAnalyticsResponseDto {
  @ApiProperty({
    description: 'The calculated average course rating.',
    example: 4.8,
    type: Number,
    format: 'float',
  })
  courseRating: number;

  @ApiProperty({ description: 'The total number of reviews for the course.', example: 10556, type: Number })
  totalReviews: number;

  @ApiProperty({
    description: 'The percentage breakdown of reviews by star rating (1-5).',
    type: StarBreakdownDto,
  })
  starBreakdown: StarBreakdownDto;
}