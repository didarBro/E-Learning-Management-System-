import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { AssessmentRepository } from './assessment.repository';
import { CreateAssessmentDto, SubmitAssessmentDto, EvaluateAssessmentDto } from './dto';
import { successResponse } from '../../lib/utils';

@Injectable()
export class AssessmentService {
  constructor(
    private readonly assessmentRepository: AssessmentRepository,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Creates an assessment (quiz or assignment) for a section
   */
  async createAssessment(sectionId: string, createAssessmentDto: CreateAssessmentDto) {
    // Verify section exists
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: { assessment: true },
    });

    if (!section) {
      throw new NotFoundException(`Section with ID ${sectionId} not found`);
    }

    // Check if assessment already exists for this section
    if (section.assessment) {
      throw new BadRequestException('This section already has an assessment');
    }

    // Validate quiz-specific fields
    if (createAssessmentDto.type === 'QUIZ' && !createAssessmentDto.questions?.length) {
      throw new BadRequestException('Quiz must have at least one question');
    }

    const assessment = await this.assessmentRepository.create(sectionId, createAssessmentDto);

    return successResponse('Assessment created successfully', assessment);
  }

  /**
   * Gets assessment for a section
   */
  async getAssessmentBySection(sectionId: string) {
    const assessment = await this.assessmentRepository.findBySectionId(sectionId);
    if (!assessment) {
      throw new NotFoundException(`Assessment not found for section ${sectionId}`);
    }

    return successResponse('Assessment retrieved successfully', assessment);
  }

  /**
   * Submits an assessment (quiz or assignment)
   */
  async submitAssessment(
    assessmentId: string,
    userId: string,
    submitAssessmentDto: SubmitAssessmentDto,
  ) {
    const assessment = await this.assessmentRepository.findById(assessmentId);
    if (!assessment) {
      throw new NotFoundException(`Assessment with ID ${assessmentId} not found`);
    }

    // Check if user is enrolled in the course
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: assessment.section.courseId,
        },
      },
    });

    if (!enrollment) {
      throw new ForbiddenException('You must be enrolled in this course to submit assessments');
    }

    // Check if section topics are completed
    const sectionCompletion = await this.checkSectionTopicsCompleted(
      assessment.sectionId,
      userId,
    );

    if (!sectionCompletion.isTopicsCompleted) {
      throw new BadRequestException(
        'You must complete all topics in this section before submitting the assessment',
      );
    }

    // Check maximum attempts
    const existingSubmissions = await this.assessmentRepository.getUserSubmissions(
      assessmentId,
      userId,
    );

    const passedSubmissions = existingSubmissions.filter((s) => s.status === 'PASSED');
    if (passedSubmissions.length > 0) {
      throw new BadRequestException('You have already passed this assessment');
    }

    if (existingSubmissions.length >= (assessment.maxAttempts || 3)) {
      throw new BadRequestException(
        `Maximum attempts (${assessment.maxAttempts || 3}) reached for this assessment`,
      );
    }

    // Validate submission data
    if (assessment.type === 'QUIZ' && !submitAssessmentDto.answers?.length) {
      throw new BadRequestException('Quiz answers are required');
    }

    if (assessment.type === 'ASSIGNMENT') {
      if (!submitAssessmentDto.submissionFiles?.length && !submitAssessmentDto.submissionText) {
        throw new BadRequestException('Assignment submission requires files or text');
      }
    }

    // Create submission
    const submission = await this.assessmentRepository.createSubmission({
      assessmentId,
      userId,
      answers: submitAssessmentDto.answers,
      submissionFiles: submitAssessmentDto.submissionFiles,
      submissionText: submitAssessmentDto.submissionText,
    });

    // If auto-graded and passed, unlock next section
    if (submission.status === 'PASSED' && submission.isPassed) {
      await this.handleAssessmentPassed(assessment.sectionId, userId);
    }

    return successResponse('Assessment submitted successfully', submission);
  }

  /**
   * Evaluates an assignment submission (instructor only)
   */
  async evaluateSubmission(
    submissionId: string,
    instructorId: string,
    evaluateDto: EvaluateAssessmentDto,
  ) {
    const submission = await this.assessmentRepository.findSubmissionById(submissionId);
    if (!submission) {
      throw new NotFoundException(`Submission with ID ${submissionId} not found`);
    }

    // Verify instructor has access to this course
    const course = await this.prisma.course.findUnique({
      where: { id: submission.assessment.section.courseId },
    });

    if (course?.instructorId !== instructorId) {
      throw new ForbiddenException('You are not authorized to evaluate this submission');
    }

    // Evaluate submission
    const evaluatedSubmission = await this.assessmentRepository.evaluateSubmission(
      submissionId,
      {
        evaluatedBy: instructorId,
        grade: evaluateDto.grade,
        feedback: evaluateDto.feedback,
        evaluation: evaluateDto.evaluation,
        isPassed: evaluateDto.isPassed,
      },
    );

    // If passed, unlock next section
    if (evaluateDto.isPassed) {
      await this.handleAssessmentPassed(submission.assessment.sectionId, submission.userId);
    }

    return successResponse('Submission evaluated successfully', evaluatedSubmission);
  }

  /**
   * Gets user's submissions for an assessment
   */
  async getUserSubmissions(assessmentId: string, userId: string) {
    const assessment = await this.assessmentRepository.findById(assessmentId);
    if (!assessment) {
      throw new NotFoundException(`Assessment with ID ${assessmentId} not found`);
    }

    const submissions = await this.assessmentRepository.getUserSubmissions(assessmentId, userId);
    return successResponse('Submissions retrieved successfully', submissions);
  }

  /**
   * Gets all submissions for an assessment (instructor only)
   */
  async getAllSubmissions(assessmentId: string, instructorId: string) {
    const assessment = await this.assessmentRepository.findById(assessmentId);
    if (!assessment) {
      throw new NotFoundException(`Assessment with ID ${assessmentId} not found`);
    }

    // Verify instructor has access
    const course = await this.prisma.course.findUnique({
      where: { id: assessment.section.courseId },
    });

    if (course?.instructorId !== instructorId) {
      throw new ForbiddenException('You are not authorized to view these submissions');
    }

    const assessmentWithSubmissions = await this.assessmentRepository.findBySectionId(
      assessment.sectionId,
    );

    return successResponse(
      'Submissions retrieved successfully',
      assessmentWithSubmissions?.submissions || [],
    );
  }

  /**
   * Checks if all topics in a section are completed by the user
   */
  private async checkSectionTopicsCompleted(
    sectionId: string,
    userId: string,
  ): Promise<{ isTopicsCompleted: boolean; topicsCompleted: number; totalTopics: number }> {
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: {
        topics: {
          include: {
            progress: {
              where: { userId, isCompleted: true },
            },
          },
        },
      },
    });

    if (!section) {
      throw new NotFoundException(`Section with ID ${sectionId} not found`);
    }

    const totalTopics = section.topics.length;
    const topicsCompleted = section.topics.filter((topic) => topic.progress.length > 0).length;

    return {
      isTopicsCompleted: totalTopics > 0 && topicsCompleted === totalTopics,
      topicsCompleted,
      totalTopics,
    };
  }

  /**
   * Handles what happens when an assessment is passed - unlocks next section
   */
  private async handleAssessmentPassed(sectionId: string, userId: string) {
    // Update section completion
    await this.prisma.sectionCompletion.upsert({
      where: {
        userId_sectionId: {
          userId,
          sectionId,
        },
      },
      create: {
        userId,
        sectionId,
        topicsCompleted: 0,
        totalTopics: 0,
        isTopicsCompleted: true,
        assessmentPassed: true,
        nextSectionUnlocked: true,
        completedAt: new Date(),
      },
      update: {
        assessmentPassed: true,
        nextSectionUnlocked: true,
        completedAt: new Date(),
      },
    });

    // Get current section to find next section
    const currentSection = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: {
        course: {
          include: {
            sections: {
              orderBy: { orderIndex: 'asc' },
            },
          },
        },
      },
    });

    if (!currentSection) return;

    // Find next section
    const nextSection = currentSection.course.sections.find(
      (s) => s.orderIndex > currentSection.orderIndex,
    );

    if (nextSection) {
      // Unlock next section by creating a completion record (but not marking as completed)
      await this.prisma.sectionCompletion.upsert({
        where: {
          userId_sectionId: {
            userId,
            sectionId: nextSection.id,
          },
        },
        create: {
          userId,
          sectionId: nextSection.id,
          topicsCompleted: 0,
          totalTopics: 0,
          isTopicsCompleted: false,
          assessmentPassed: false,
          nextSectionUnlocked: true,
        },
        update: {
          nextSectionUnlocked: true,
        },
      });
    }

    // Update section completion with topic counts
    const topicCompletion = await this.checkSectionTopicsCompleted(sectionId, userId);
    await this.prisma.sectionCompletion.update({
      where: {
        userId_sectionId: {
          userId,
          sectionId,
        },
      },
      data: {
        topicsCompleted: topicCompletion.topicsCompleted,
        totalTopics: topicCompletion.totalTopics,
        isTopicsCompleted: topicCompletion.isTopicsCompleted,
      },
    });
  }

  /**
   * Checks if a section is unlocked for a user
   */
  async checkSectionUnlockStatus(sectionId: string, userId: string) {
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: {
        course: {
          include: {
            sections: {
              orderBy: { orderIndex: 'asc' },
            },
          },
        },
      },
    });

    if (!section) {
      throw new NotFoundException(`Section with ID ${sectionId} not found`);
    }

    // First section is always unlocked
    if (section.orderIndex === 0) {
      return {
        isUnlocked: true,
        reason: 'First section is always unlocked',
      };
    }

    // Find previous section
    const previousSection = section.course.sections.find(
      (s) => s.orderIndex === section.orderIndex - 1,
    );

    if (!previousSection) {
      return {
        isUnlocked: true,
        reason: 'No previous section found',
      };
    }

    // Check previous section completion
    const prevSectionCompletion = await this.prisma.sectionCompletion.findUnique({
      where: {
        userId_sectionId: {
          userId,
          sectionId: previousSection.id,
        },
      },
    });

    // Check if previous section has assessment
    const prevAssessment = await this.prisma.assessment.findUnique({
      where: { sectionId: previousSection.id },
    });

    if (prevAssessment) {
      // Need to pass assessment to unlock
      if (!prevSectionCompletion?.assessmentPassed) {
        return {
          isUnlocked: false,
          reason: 'You must pass the previous section assessment',
          previousSectionId: previousSection.id,
        };
      }
    } else {
      // Just need to complete topics
      if (!prevSectionCompletion?.isTopicsCompleted) {
        return {
          isUnlocked: false,
          reason: 'You must complete all topics in the previous section',
          previousSectionId: previousSection.id,
        };
      }
    }

    return {
      isUnlocked: true,
      reason: 'Previous section completed',
    };
  }

  /**
   * Gets section completion status for a user
   */
  async getSectionCompletionStatus(sectionId: string, userId: string) {
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: {
        topics: {
          include: {
            progress: {
              where: { userId },
            },
          },
        },
        assessment: {
          include: {
            submissions: {
              where: { userId },
              orderBy: { createdAt: 'desc' },
            },
          },
        },
      },
    });

    if (!section) {
      throw new NotFoundException(`Section with ID ${sectionId} not found`);
    }

    const completion = await this.prisma.sectionCompletion.findUnique({
      where: {
        userId_sectionId: {
          userId,
          sectionId,
        },
      },
    });

    const topicsCompleted = section.topics.filter(
      (t) => t.progress.length > 0 && t.progress[0].isCompleted,
    ).length;
    const totalTopics = section.topics.length;

    const latestSubmission = section.assessment?.submissions?.[0];
    const assessmentStatus = section.assessment
      ? {
          exists: true,
          passed: completion?.assessmentPassed || false,
          latestSubmission: latestSubmission
            ? {
                id: latestSubmission.id,
                status: latestSubmission.status,
                score: latestSubmission.score,
                grade: latestSubmission.grade,
                submittedAt: latestSubmission.submittedAt,
              }
            : null,
        }
      : { exists: false };

    return successResponse('Section completion status retrieved', {
      sectionId,
      topicsCompleted,
      totalTopics,
      isTopicsCompleted: topicsCompleted === totalTopics && totalTopics > 0,
      assessment: assessmentStatus,
      isSectionCompleted: completion?.assessmentPassed || (completion?.isTopicsCompleted && !section.assessment),
      nextSectionUnlocked: completion?.nextSectionUnlocked || false,
      completedAt: completion?.completedAt,
    });
  }

  /**
   * Updates section completion when a topic is completed
   * This should be called whenever a topic progress is marked as completed
   * Made public so it can be called from the controller
   */
  async updateSectionCompletionOnTopicCompleted(sectionId: string, userId: string) {
    const topicCompletion = await this.checkSectionTopicsCompleted(sectionId, userId);

    // Update or create section completion
    await this.prisma.sectionCompletion.upsert({
      where: {
        userId_sectionId: {
          userId,
          sectionId,
        },
      },
      create: {
        userId,
        sectionId,
        topicsCompleted: topicCompletion.topicsCompleted,
        totalTopics: topicCompletion.totalTopics,
        isTopicsCompleted: topicCompletion.isTopicsCompleted,
        assessmentPassed: false,
        nextSectionUnlocked: false,
      },
      update: {
        topicsCompleted: topicCompletion.topicsCompleted,
        totalTopics: topicCompletion.totalTopics,
        isTopicsCompleted: topicCompletion.isTopicsCompleted,
      },
    });

    // If all topics are completed and there's no assessment, unlock next section
    if (topicCompletion.isTopicsCompleted) {
      const section = await this.prisma.section.findUnique({
        where: { id: sectionId },
        include: {
          assessment: true,
          course: {
            include: {
              sections: {
                orderBy: { orderIndex: 'asc' },
              },
            },
          },
        },
      });

      // If no assessment, unlock next section immediately
      if (section && !section.assessment) {
        const nextSection = section.course.sections.find(
          (s) => s.orderIndex > section.orderIndex,
        );

        if (nextSection) {
          await this.prisma.sectionCompletion.upsert({
            where: {
              userId_sectionId: {
                userId,
                sectionId: nextSection.id,
              },
            },
            create: {
              userId,
              sectionId: nextSection.id,
              topicsCompleted: 0,
              totalTopics: 0,
              isTopicsCompleted: false,
              assessmentPassed: false,
              nextSectionUnlocked: true,
            },
            update: {
              nextSectionUnlocked: true,
            },
          });
        }
      }
    }
  }
}