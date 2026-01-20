import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { EnrollmentService } from './enrollment.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Enrollments')
@Controller('enrollments')
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Post('course/:courseId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Enroll user in a course' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({ status: 201, description: 'User enrolled successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 409, description: 'User already enrolled' })
  async enrollUser(@Param('courseId') courseId: string, @Request() req: any) {
    return this.enrollmentService.enrollUser(req.user.id, courseId);
  }

  @Get('my-courses')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all courses enrolled by the current user' })
  @ApiResponse({ status: 200, description: 'User enrollments retrieved successfully' })
  async getMyCourses(@Request() req: any) {
    return this.enrollmentService.getUserEnrollments(req.user.id);
  }

  @Get('user/:userId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all courses enrolled by a user' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse({ status: 200, description: 'User enrollments retrieved successfully' })
  async getUserEnrollments(@Param('userId') userId: string) {
    return this.enrollmentService.getUserEnrollments(userId);
  }

  @Get('course/:courseId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all users enrolled in a course' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({ status: 200, description: 'Course enrollments retrieved successfully' })
  async getCourseEnrollments(@Param('courseId') courseId: string) {
    return this.enrollmentService.getCourseEnrollments(courseId);
  }

  @Get('instructor/:instructorId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all enrollments for instructor courses' })
  @ApiParam({ name: 'instructorId', description: 'Instructor ID' })
  @ApiResponse({ status: 200, description: 'Instructor enrollments retrieved successfully' })
  async getInstructorEnrollments(@Param('instructorId') instructorId: string) {
    return this.enrollmentService.getInstructorEnrollments(instructorId);
  }

  @Get('check/:courseId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Check if user is enrolled in a course' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({ status: 200, description: 'Enrollment status retrieved' })
  async checkEnrollment(@Param('courseId') courseId: string, @Request() req: any) {
    return this.enrollmentService.checkEnrollment(req.user.id, courseId);
  }

  @Delete('course/:courseId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Unenroll user from a course' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({ status: 200, description: 'User unenrolled successfully' })
  @ApiResponse({ status: 404, description: 'Enrollment not found' })
  async unenrollUser(@Param('courseId') courseId: string, @Request() req: any) {
    return this.enrollmentService.unenrollUser(req.user.id, courseId);
  }
}









