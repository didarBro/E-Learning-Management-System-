import {
  Controller,
  Post,
  Get,
  Put,
  Param,
  Body,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { AssessmentService } from './assessment.service';
import { CreateAssessmentDto, SubmitAssessmentDto, EvaluateAssessmentDto, MarkTopicProgressDto } from './dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PrismaService } from '../../common/services/prisma.service';
import { successResponse } from '../../lib/utils';

@ApiTags('Assessments')
@Controller('assessments')
export class AssessmentController {
  constructor(
    private readonly assessmentService: AssessmentService,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Create an assessment (quiz or assignment) for a section
   */
  @Post('sections/:sectionId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create an assessment for a section (instructor only)' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({ status: 201, description: 'Assessment created successfully' })
  @ApiResponse({ status: 404, description: 'Section not found' })
  @ApiResponse({ status: 400, description: 'Section already has an assessment or invalid data' })
  async createAssessment(
    @Param('sectionId') sectionId: string,
    @Body() createAssessmentDto: CreateAssessmentDto,
    @Request() req: any,
  ) {
    return this.assessmentService.createAssessment(sectionId, createAssessmentDto);
  }

  /**
   * Get assessment for a section
   */
  @Get('sections/:sectionId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get assessment for a section' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({ status: 200, description: 'Assessment retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Assessment not found' })
  async getAssessmentBySection(@Param('sectionId') sectionId: string) {
    return this.assessmentService.getAssessmentBySection(sectionId);
  }

  /**
   * Submit an assessment (quiz or assignment)
   */
  @Post(':assessmentId/submit')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit an assessment' })
  @ApiParam({ name: 'assessmentId', description: 'Assessment ID' })
  @ApiResponse({ status: 201, description: 'Assessment submitted successfully' })
  @ApiResponse({ status: 400, description: 'Invalid submission or requirements not met' })
  @ApiResponse({ status: 403, description: 'Not enrolled in course' })
  async submitAssessment(
    @Param('assessmentId') assessmentId: string,
    @Body() submitAssessmentDto: SubmitAssessmentDto,
    @Request() req: any,
  ) {
    return this.assessmentService.submitAssessment(
      assessmentId,
      req.user.id,
      submitAssessmentDto,
    );
  }

  /**
   * Evaluate a submission (instructor only)
   */
  @Put('submissions/:submissionId/evaluate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Evaluate an assessment submission (instructor only)' })
  @ApiParam({ name: 'submissionId', description: 'Submission ID' })
  @ApiResponse({ status: 200, description: 'Submission evaluated successfully' })
  @ApiResponse({ status: 403, description: 'Not authorized to evaluate' })
  async evaluateSubmission(
    @Param('submissionId') submissionId: string,
    @Body() evaluateDto: EvaluateAssessmentDto,
    @Request() req: any,
  ) {
    return this.assessmentService.evaluateSubmission(
      submissionId,
      req.user.id,
      evaluateDto,
    );
  }

  /**
   * Get user's submissions for an assessment
   */
  @Get(':assessmentId/submissions')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Get user's submissions for an assessment" })
  @ApiParam({ name: 'assessmentId', description: 'Assessment ID' })
  @ApiResponse({ status: 200, description: 'Submissions retrieved successfully' })
  async getUserSubmissions(
    @Param('assessmentId') assessmentId: string,
    @Request() req: any,
  ) {
    return this.assessmentService.getUserSubmissions(assessmentId, req.user.id);
  }

  /**
   * Get all submissions for an assessment (instructor only)
   */
  @Get(':assessmentId/submissions/all')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all submissions for an assessment (instructor only)' })
  @ApiParam({ name: 'assessmentId', description: 'Assessment ID' })
  @ApiResponse({ status: 200, description: 'Submissions retrieved successfully' })
  @ApiResponse({ status: 403, description: 'Not authorized' })
  async getAllSubmissions(
    @Param('assessmentId') assessmentId: string,
    @Request() req: any,
  ) {
    return this.assessmentService.getAllSubmissions(assessmentId, req.user.id);
  }

  /**
   * Check if a section is unlocked for the user
   */
  @Get('sections/:sectionId/unlock-status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Check if a section is unlocked for the user' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({ status: 200, description: 'Unlock status retrieved successfully' })
  async checkSectionUnlockStatus(
    @Param('sectionId') sectionId: string,
    @Request() req: any,
  ) {
    const status = await this.assessmentService.checkSectionUnlockStatus(
      sectionId,
      req.user.id,
    );
    return {
      success: true,
      message: 'Unlock status retrieved successfully',
      data: status,
    };
  }

  /**
   * Get section completion status
   */
  @Get('sections/:sectionId/completion-status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get section completion status for the user' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({ status: 200, description: 'Completion status retrieved successfully' })
  async getSectionCompletionStatus(
    @Param('sectionId') sectionId: string,
    @Request() req: any,
  ) {
    return this.assessmentService.getSectionCompletionStatus(sectionId, req.user.id);
  }

  /**
   * Mark topic progress/completion
   */
  @Put('topics/:topicId/progress')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mark topic progress/completion' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiResponse({ status: 200, description: 'Topic progress updated successfully' })
  async markTopicProgress(
    @Param('topicId') topicId: string,
    @Body() progressDto: MarkTopicProgressDto,
    @Request() req: any,
  ) {
    const topic = await this.prisma.topic.findUnique({
      where: { id: topicId },
      include: { section: true },
    });

    if (!topic) {
      return {
        success: false,
        message: 'Topic not found',
      };
    }

    // Update or create user progress
    const progress = await this.prisma.userProgress.upsert({
      where: {
        userId_topicId: {
          userId: req.user.id,
          topicId,
        },
      },
      create: {
        userId: req.user.id,
        topicId,
        isCompleted: progressDto.isCompleted,
        videoPosition: progressDto.videoPosition || 0,
        completionPercentage: progressDto.completionPercentage || (progressDto.isCompleted ? 100 : 0),
        completedAt: progressDto.isCompleted ? new Date() : null,
        lastWatchedAt: new Date(),
      },
      update: {
        isCompleted: progressDto.isCompleted,
        videoPosition: progressDto.videoPosition !== undefined ? progressDto.videoPosition : undefined,
        completionPercentage: progressDto.completionPercentage !== undefined ? progressDto.completionPercentage : undefined,
        completedAt: progressDto.isCompleted ? new Date() : undefined,
        lastWatchedAt: new Date(),
      },
    });

    // Update section completion if topic is completed
    if (progressDto.isCompleted) {
      // Call the private method through a public wrapper
      await (this.assessmentService as any).updateSectionCompletionOnTopicCompleted(
        topic.sectionId,
        req.user.id,
      );
    }

    return successResponse('Topic progress updated successfully', progress);
  }
}
