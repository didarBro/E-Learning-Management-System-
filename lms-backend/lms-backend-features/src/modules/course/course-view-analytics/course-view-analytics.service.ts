import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/services/prisma.service'; // Assuming this path is correct

@Injectable()
export class CourseViewAnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Fetches review analytics (rating, total reviews, star breakdown) for a course slug.
   * @param courseSlug The unique slug of the course.
   * @returns An object containing the review analytics.
   */
  async getReviewAnalyticsBySlug(courseSlug: string) {
    // 1. Find the Course by its unique slug to get pre-calculated data (average rating)
    const course = await this.prisma.course.findUnique({
      where: { slug: courseSlug },
      select: {
        id: true,
        // We still fetch ratingCount, but we will calculate the effective total from the groupBy query
        ratingCount: true, 
        averageRating: true,
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${courseSlug}" not found.`);
    }

    const courseId = course.id;
    
    // 2. Aggregate star rating counts using Prisma's groupBy
    const reviewCounts = await this.prisma.review.groupBy({
      by: ['rating'],
      where: { courseId: courseId },
      _count: {
        _all: true,
      },
    });

    // 3. Calculate the true total number of reviews from the aggregated data
    // FIX: Calculate total reviews directly from the groupBy results for consistency.
    let effectiveTotalReviews = 0;
    const breakdownMap: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    
    // Map database results and calculate total
    for (const item of reviewCounts) {
      const count = item._count._all;
      breakdownMap[item.rating] = count;
      effectiveTotalReviews += count;
    }

    // Handle case with no reviews (should be caught by the effectiveTotalReviews check too)
    if (effectiveTotalReviews === 0) {
      return {
        courseRating: 0.0,
        totalReviews: 0,
        starBreakdown: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 },
      };
    }

    // 4. Process and calculate the star breakdown percentages
    const starBreakdown: { [key: string]: number } = {};

    for (const star in breakdownMap) {
      const count = breakdownMap[star];
      // Calculate percentage and round to the nearest whole number (e.g., 33%)
      const percentage = Math.round((count / effectiveTotalReviews) * 100);
      starBreakdown[star] = percentage;
    }
    
    // Optional: Adjust the highest rating to ensure percentages sum to 100% due to rounding
    const totalPercentage = Object.values(starBreakdown).reduce((sum: number, percentage: number) => sum + percentage, 0);
    if (totalPercentage !== 100 && starBreakdown['5'] !== undefined) {
      // Adjust the 5-star rating to absorb the rounding difference
      starBreakdown['5'] = starBreakdown['5'] + (100 - totalPercentage);
      starBreakdown['5'] = Math.max(0, starBreakdown['5']);
    }

    // 5. Return the final structured analytics data
    return {
      courseRating: parseFloat(course.averageRating.toFixed(1)), // Format to one decimal place
      totalReviews: effectiveTotalReviews, // Use the count calculated from the live query
      starBreakdown: {
        '5': starBreakdown['5'] || 0,
        '4': starBreakdown['4'] || 0,
        '3': starBreakdown['3'] || 0,
        '2': starBreakdown['2'] || 0,
        '1': starBreakdown['1'] || 0,
      },
    };
  }
}