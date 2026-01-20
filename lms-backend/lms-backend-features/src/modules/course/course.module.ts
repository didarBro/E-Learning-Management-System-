import { Module } from '@nestjs/common';
import { CourseController, InstructorController } from './course.controller';
import { CourseService } from './course.service';
import { CourseRepository } from './course.repository';
import { CurriculumService } from './curriculum.service';
import { PrismaService } from '../../common/services/prisma.service';
import { FileUploadService } from '../../common/services/file-upload.service';
import { CategoryModule } from '../category/category.module';
import { CourseViewAnalyticsModule } from './course-view-analytics/course-view-analytics.module';

@Module({
  imports: [CategoryModule, CourseViewAnalyticsModule],
  controllers: [CourseController, InstructorController],
  providers: [CourseService, CourseRepository, CurriculumService, PrismaService, FileUploadService],
  exports: [CourseService],
})
export class CourseModule {}





