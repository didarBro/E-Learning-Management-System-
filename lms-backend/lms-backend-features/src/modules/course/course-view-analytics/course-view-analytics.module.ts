import { Module } from '@nestjs/common';
import { CourseViewAnalyticsController } from './course-view-analytics.controller';
import { CourseViewAnalyticsService } from './course-view-analytics.service';
import { PrismaService } from '../../../common/services/prisma.service'; // Using the user-specified import path

@Module({
  imports: [],
  controllers: [CourseViewAnalyticsController],
  providers: [CourseViewAnalyticsService, PrismaService],
  exports: [CourseViewAnalyticsService],
})
export class CourseViewAnalyticsModule {}
