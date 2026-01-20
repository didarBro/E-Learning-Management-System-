import { Module } from '@nestjs/common';
import { AssessmentController } from './assessment.controller';
import { AssessmentService } from './assessment.service';
import { AssessmentRepository } from './assessment.repository';
import { PrismaService } from '../../common/services/prisma.service';

@Module({
  controllers: [AssessmentController],
  providers: [AssessmentService, AssessmentRepository, PrismaService],
  exports: [AssessmentService, AssessmentRepository],
})
export class AssessmentModule {}

// Export for use in other modules
export { AssessmentService } from './assessment.service';
