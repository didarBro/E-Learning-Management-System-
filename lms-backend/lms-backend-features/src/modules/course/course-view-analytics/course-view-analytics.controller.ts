import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CourseViewAnalyticsService } from './course-view-analytics.service';

// Controller prefix is 'courses' which, when combined with your global '/api' prefix, 
// correctly creates the base route: /api/courses
@Controller('courses')
export class CourseViewAnalyticsController {
  constructor(
    // Injecting the service that holds the analytics calculation logic
    private readonly analyticsService: CourseViewAnalyticsService,
  ) {}

  /**
   * Calculates and returns the review analytics for a course, identified by its slug.
   * * FINAL ROUTE: GET /api/courses/:slug/reviews/analytics
   */
  @Get(':slug/reviews/analytics')
  @ApiOperation({ summary: 'Get summary analytics (rating, breakdown) for a course' })
  @ApiParam({ name: 'slug', description: 'The unique slug of the course' })
  @ApiResponse({ status: 200, description: 'Analytics retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getReviewAnalyticsBySlug(@Param('slug') slug: string) {
    // Delegates the entire data fetching and processing logic to the service.
    return this.analyticsService.getReviewAnalyticsBySlug(slug);
  }

  // The less specific route (GET /api/courses/:slug/reviews) has been removed from 
  // this controller to eliminate the route conflict with the primary CourseController. 
}