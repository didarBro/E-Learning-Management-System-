// progress.controller.ts

import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
  DefaultValuePipe,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { ProgressService } from './progress.service';
import {
  CreateUserProgressDto,
  UpdateUserProgressDto,
  UserProgressResponseDto,
  CourseProgressResponseDto,
  ProgressStatsResponseDto,
  ProgressQueryDto,
  MarkTopicCompletedDto,
  BulkProgressUpdateDto,
  ProgressSyncDto,
  CourseContentWithProgressDto, // Add this import
} from './dto/progress.dto';
import { JwtAuthGuard } from '../modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../modules/auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@ApiTags('Progress')
@ApiBearerAuth()
@Controller('progress')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  // ─────────────────────────────
  // TOPIC PROGRESS ENDPOINTS
  // ─────────────────────────────

  @Post('topics')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create or update topic progress' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Progress record created successfully',
    type: UserProgressResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  async createOrUpdateProgress(
    @Body() createProgressDto: CreateUserProgressDto,
    @Request() req,
  ): Promise<UserProgressResponseDto> {
    return this.progressService.createOrUpdateProgress(
      createProgressDto,
      req.user.id,
    );
  }

  @Get('topics/:topicId')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get progress for a specific topic' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress record retrieved successfully',
    type: UserProgressResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Progress record not found',
  })
  async getTopicProgress(
    @Param('topicId') topicId: string,
    @Request() req,
  ): Promise<UserProgressResponseDto> {
    return this.progressService.getTopicProgress(topicId, req.user.id);
  }

  @Put('topics/:topicId')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update topic progress' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress updated successfully',
    type: UserProgressResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Progress record not found',
  })
  async updateProgress(
    @Param('topicId') topicId: string,
    @Body() updateProgressDto: UpdateUserProgressDto,
    @Request() req,
  ): Promise<UserProgressResponseDto> {
    return this.progressService.updateProgress(
      topicId,
      req.user.id,
      updateProgressDto,
    );
  }

  @Patch('topics/:topicId/completion')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Mark topic as completed or incomplete' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiBody({ type: MarkTopicCompletedDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Completion status updated successfully',
    type: UserProgressResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Progress record not found',
  })
  async markTopicCompleted(
    @Param('topicId') topicId: string,
    @Body() markCompletedDto: MarkTopicCompletedDto,
    @Request() req,
  ): Promise<UserProgressResponseDto> {
    return this.progressService.markTopicCompleted(
      topicId,
      req.user.id,
      markCompletedDto.isCompleted,
    );
  }

  @Post('topics/sync')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Sync video progress for a topic' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress synced successfully',
    type: UserProgressResponseDto,
  })
  async syncProgress(
    @Body() progressSyncDto: ProgressSyncDto,
    @Request() req,
  ): Promise<UserProgressResponseDto> {
    return this.progressService.syncProgress(progressSyncDto, req.user.id);
  }

  @Post('topics/bulk')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Bulk update progress records' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Bulk update completed successfully',
    type: [UserProgressResponseDto],
  })
  async bulkUpdateProgress(
    @Body() bulkUpdateDto: BulkProgressUpdateDto,
    @Request() req,
  ): Promise<UserProgressResponseDto[]> {
    return this.progressService.bulkUpdateProgress(
      bulkUpdateDto,
      req.user.id,
    );
  }

  // ─────────────────────────────
  // COURSE PROGRESS ENDPOINTS
  // ─────────────────────────────

  @Get('courses/:courseId')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get course progress overview' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Course progress retrieved successfully',
    type: CourseProgressResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Course or enrollment not found',
  })
  async getCourseProgress(
    @Param('courseId') courseId: string,
    @Request() req,
  ): Promise<CourseProgressResponseDto> {
    return this.progressService.getCourseProgress(courseId, req.user.id);
  }

  // NEW ENDPOINT: Get complete course content with progress
  @Get('courses/:courseId/content-with-progress')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ 
    summary: 'Get complete course content with progress', 
    description: 'Returns all course sections and topics with user progress data' 
  })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Course content with progress retrieved successfully',
    type: CourseContentWithProgressDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Course not found or user not enrolled',
  })
  async getCourseContentWithProgress(
    @Param('courseId') courseId: string,
    @Request() req,
  ): Promise<CourseContentWithProgressDto> {
    return this.progressService.getCourseContentWithProgress(
      courseId, 
      req.user.id
    );
  }

  @Get('courses/:courseId/sections/:sectionId')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get progress for a specific section' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Section progress retrieved successfully',
    type: [UserProgressResponseDto],
  })
  async getSectionProgress(
    @Param('courseId') courseId: string,
    @Param('sectionId') sectionId: string,
    @Request() req,
  ): Promise<UserProgressResponseDto[]> {
    return this.progressService.getSectionProgress(
      courseId,
      sectionId,
      req.user.id,
    );
  }

  @Post('courses/:courseId/reset')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Reset all progress for a course' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Course progress reset successfully',
  })
  @HttpCode(HttpStatus.OK)
  async resetCourseProgress(
    @Param('courseId') courseId: string,
    @Request() req,
  ): Promise<{ message: string }> {
    await this.progressService.resetCourseProgress(courseId, req.user.id);
    return { message: 'Course progress reset successfully' };
  }

  // ─────────────────────────────
  // USER PROGRESS OVERVIEW ENDPOINTS
  // ─────────────────────────────

  @Get('user/stats')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get user progress statistics' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress statistics retrieved successfully',
    type: ProgressStatsResponseDto,
  })
  async getUserProgressStats(
    @Request() req,
  ): Promise<ProgressStatsResponseDto> {
    return this.progressService.getUserProgressStats(req.user.id);
  }

  @Get('user/courses')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get progress for all enrolled courses' })
  @ApiQuery({ name: 'isCompleted', required: false, type: Boolean })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Courses progress retrieved successfully',
    type: [CourseProgressResponseDto],
  })
  async getUserCoursesProgress(
    @Request() req,
    @Query('isCompleted') isCompleted?: boolean,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page?: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit?: number,
  ): Promise<CourseProgressResponseDto[]> {
    return this.progressService.getUserCoursesProgress(
      req.user.id,
      isCompleted,
      page,
      limit,
    );
  }

  @Get('user/recent-activity')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get recent learning activity' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Recent activity retrieved successfully',
  })
  async getRecentActivity(
    @Request() req,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit?: number,
  ): Promise<any[]> {
    return this.progressService.getRecentActivity(req.user.id, limit);
  }

  @Get('user/continue-learning')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get courses to continue learning' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Continue learning courses retrieved successfully',
    type: [CourseProgressResponseDto],
  })
  async getContinueLearning(
    @Request() req,
    @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit?: number,
  ): Promise<CourseProgressResponseDto[]> {
    return this.progressService.getContinueLearning(req.user.id, limit);
  }

  // ─────────────────────────────
  // ADMIN & INSTRUCTOR ENDPOINTS
  // ─────────────────────────────

  @Get('admin/courses/:courseId/students')
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get progress for all students in a course (Instructor/Admin)' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Students progress retrieved successfully',
  })
  async getCourseStudentsProgress(
    @Param('courseId') courseId: string,
    @Request() req,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page?: number,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit?: number,
  ): Promise<any[]> {
    return this.progressService.getCourseStudentsProgress(
      courseId,
      req.user.id,
      page,
      limit,
    );
  }

  @Get('admin/analytics/overview')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get progress analytics overview (Admin only)' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Analytics retrieved successfully',
  })
  async getProgressAnalytics(): Promise<any> {
    return this.progressService.getProgressAnalytics();
  }

  @Get('instructor/analytics/overview')
  @Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get instructor progress analytics' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Instructor analytics retrieved successfully',
  })
  async getInstructorAnalytics(@Request() req): Promise<any> {
    return this.progressService.getInstructorAnalytics(req.user.id);
  }

  // ─────────────────────────────
  // SEARCH & FILTER ENDPOINTS
  // ─────────────────────────────

  @Get('search')
  @Roles(UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN)
  @ApiOperation({ summary: 'Search and filter progress records' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress records retrieved successfully',
    type: [UserProgressResponseDto],
  })
  async searchProgress(
    @Query() query: ProgressQueryDto,
    @Request() req,
  ): Promise<UserProgressResponseDto[]> {
    return this.progressService.searchProgress(query, req.user.id);
  }

  // ─────────────────────────────
  // BATCH OPERATIONS
  // ─────────────────────────────

  @Post('batch/mark-completed')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Mark multiple topics as completed' })
  @ApiBody({ type: [String] })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Topics marked as completed successfully',
  })
  async batchMarkCompleted(
    @Body() topicIds: string[],
    @Request() req,
  ): Promise<{ message: string; count: number }> {
    const count = await this.progressService.batchMarkCompleted(
      topicIds,
      req.user.id,
    );
    return { message: 'Topics marked as completed successfully', count };
  }

  @Delete('user/data')
  @Roles(UserRole.STUDENT, UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete all progress data for user' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'All progress data deleted successfully',
  })
  async deleteAllUserProgress(
    @Request() req,
  ): Promise<{ message: string }> {
    await this.progressService.deleteAllUserProgress(req.user.id);
    return { message: 'All progress data deleted successfully' };
  }

  // ─────────────────────────────
  // HEALTH CHECK ENDPOINT
  // ─────────────────────────────

  @Get('health')
  @ApiOperation({ summary: 'Progress module health check' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress module is healthy',
  })
  async healthCheck(): Promise<{ status: string; timestamp: Date }> {
    return {
      status: 'OK',
      timestamp: new Date(),
    };
  }
}