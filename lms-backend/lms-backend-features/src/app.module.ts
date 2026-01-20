import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CourseModule } from './modules/course/course.module';
import { SectionModule } from './modules/section/section.module';
import { TopicModule } from './modules/topic/topic.module';
import { PrismaService } from './common/services/prisma.service';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { AuthModule } from './modules/auth/auth.module';
import { PaymentModule } from './modules/payment/payment.module';
import { EnrollmentModule } from './modules/enrollment/enrollment.module';
import { ProfileModule } from './modules/profile/profile.module';
import { AssessmentModule } from './modules/assessment/assessment.module';
import { CategoryModule } from './modules/category/category.module';
import { ProgressModule } from './progress/progress.module';
import { CourseViewAnalyticsModule } from './modules/course/course-view-analytics/course-view-analytics.module';

@Module({
  imports: [AuthModule, ProgressModule, CourseModule, SectionModule, TopicModule, PaymentModule, EnrollmentModule, ProfileModule, CourseViewAnalyticsModule],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
  ],
})
export class AppModule {}
