import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { EnrollmentRepository } from './enrollment.repository';
import { PrismaService } from '../../common/services/prisma.service';
import { successResponse } from '../../lib/utils';

@Injectable()
export class EnrollmentService {
  constructor(
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly prisma: PrismaService,
  ) {}

  async enrollUser(userId: string, courseId: string) {
    // Check if course exists
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, instructorId: true },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    // Check if user is already enrolled
    const existingEnrollment = await this.enrollmentRepository.findByUserIdAndCourseId(
      userId,
      courseId,
    );

    if (existingEnrollment) {
      throw new ConflictException('User is already enrolled in this course');
    }

    // Create enrollment
    const enrollment = await this.enrollmentRepository.create({
      userId,
      courseId,
    });

    return successResponse('User enrolled successfully', enrollment);
  }

  async getUserEnrollments(userId: string) {
    const enrollments = await this.enrollmentRepository.findByUserId(userId);
    return successResponse('User enrollments retrieved successfully', enrollments);
  }

  async getCourseEnrollments(courseId: string) {
    const enrollments = await this.enrollmentRepository.findByCourseId(courseId);
    return successResponse('Course enrollments retrieved successfully', enrollments);
  }

  async getInstructorEnrollments(instructorId: string) {
    const enrollments = await this.enrollmentRepository.findByInstructorId(instructorId);
    return successResponse('Instructor enrollments retrieved successfully', enrollments);
  }

  async unenrollUser(userId: string, courseId: string) {
    const enrollment = await this.enrollmentRepository.findByUserIdAndCourseId(userId, courseId);

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    await this.enrollmentRepository.delete(userId, courseId);
    return successResponse('User unenrolled successfully', null);
  }

  async checkEnrollment(userId: string, courseId: string) {
    const enrollment = await this.enrollmentRepository.findByUserIdAndCourseId(userId, courseId);
    return successResponse('Enrollment status retrieved', {
      isEnrolled: !!enrollment,
      enrollment: enrollment || null,
    });
  }
}



