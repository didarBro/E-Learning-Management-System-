import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateAssessmentDto } from './dto';
import { AssessmentType } from '@prisma/client';

@Injectable()
export class AssessmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(sectionId: string, data: CreateAssessmentDto) {
    const {
      questions,
      attachments,
      allowedFileTypes,
      dueDate,
      ...rest
    } = data;

    return this.prisma.assessment.create({
      data: {
        sectionId,
        ...rest,
        questions: questions ? (questions as any) : null,
        attachments: attachments || [],
        allowedFileTypes: allowedFileTypes || [],
        dueDate: dueDate ? new Date(dueDate) : null,
        totalPoints: data.totalPoints || 100,
        passingScore: data.passingScore || 70,
        maxAttempts: data.maxAttempts || 3,
        isAutoGraded: data.isAutoGraded || false,
      },
      include: {
        section: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.assessment.findUnique({
      where: { id },
      include: {
        section: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async findBySectionId(sectionId: string) {
    return this.prisma.assessment.findUnique({
      where: { sectionId },
      include: {
        section: {
          include: {
            course: true,
          },
        },
        submissions: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  async update(id: string, data: Partial<CreateAssessmentDto>) {
    const updateData: any = { ...data };
    
    if (data.questions) {
      updateData.questions = data.questions as any;
    }
    if (data.dueDate) {
      updateData.dueDate = new Date(data.dueDate);
    }

    return this.prisma.assessment.update({
      where: { id },
      data: updateData,
      include: {
        section: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return this.prisma.assessment.delete({
      where: { id },
    });
  }

  // Submission methods
  async createSubmission(data: {
    assessmentId: string;
    userId: string;
    answers?: any;
    submissionFiles?: string[];
    submissionText?: string;
  }) {
    const { assessmentId, userId, answers, submissionFiles, submissionText } = data;

    // Get the latest attempt number
    const latestSubmission = await this.prisma.assessmentSubmission.findFirst({
      where: {
        assessmentId,
        userId,
      },
      orderBy: { attemptNumber: 'desc' },
    });

    const attemptNumber = latestSubmission ? latestSubmission.attemptNumber + 1 : 1;

    // Get assessment for auto-grading
    const assessment = await this.findById(assessmentId);
    let score: number | null = null;
    let autoGraded = false;
    let isPassed: boolean | null = null;

    if (assessment?.type === 'QUIZ' && assessment?.isAutoGraded && answers) {
      // Auto-grade quiz
      score = this.autoGradeQuiz(assessment.questions as any, answers);
      autoGraded = true;
      isPassed = score >= (assessment.passingScore || 70);
    }

    return this.prisma.assessmentSubmission.create({
      data: {
        assessmentId,
        userId,
        attemptNumber,
        answers: answers ? (answers as any) : null,
        submissionFiles: submissionFiles || [],
        submissionText: submissionText || null,
        score,
        autoGraded,
        status: autoGraded && isPassed ? 'PASSED' : autoGraded && !isPassed ? 'FAILED' : 'SUBMITTED',
        isPassed: isPassed,
        submittedAt: new Date(),
      },
      include: {
        assessment: true,
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async findSubmissionById(id: string) {
    return this.prisma.assessmentSubmission.findUnique({
      where: { id },
      include: {
        assessment: {
          include: {
            section: true,
          },
        },
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        evaluator: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async getUserSubmissions(assessmentId: string, userId: string) {
    return this.prisma.assessmentSubmission.findMany({
      where: {
        assessmentId,
        userId,
      },
      orderBy: { attemptNumber: 'desc' },
      include: {
        assessment: true,
      },
    });
  }

  async evaluateSubmission(
    submissionId: string,
    data: {
      evaluatedBy: string;
      grade?: number;
      feedback?: string;
      evaluation?: any;
      isPassed?: boolean;
    },
  ) {
    const { evaluatedBy, grade, feedback, evaluation, isPassed } = data;

    const submission = await this.findSubmissionById(submissionId);
    if (!submission) {
      throw new Error('Submission not found');
    }

    // Determine pass/fail status if not provided
    let finalIsPassed = isPassed;
    if (finalIsPassed === undefined && grade !== undefined && submission.assessment) {
      const passingScore = (submission.assessment.passingScore || 70);
      const scorePercentage = (grade / submission.assessment.totalPoints) * 100;
      finalIsPassed = scorePercentage >= passingScore;
    }

    return this.prisma.assessmentSubmission.update({
      where: { id: submissionId },
      data: {
        evaluatedBy,
        grade,
        feedback,
        evaluation: evaluation ? (evaluation as any) : null,
        isPassed: finalIsPassed,
        status: finalIsPassed ? 'PASSED' : 'FAILED',
        evaluatedAt: new Date(),
      },
      include: {
        assessment: {
          include: {
            section: true,
          },
        },
        user: true,
        evaluator: true,
      },
    });
  }

  // Helper method for auto-grading quizzes
  private autoGradeQuiz(questions: any[], answers: Record<string, any>): number {
    if (!questions || !Array.isArray(questions)) return 0;

    let totalPoints = 0;
    let earnedPoints = 0;

    questions.forEach((question, index) => {
      const questionPoints = question.points || 1;
      totalPoints += questionPoints;

      const userAnswer = answers[`question_${index}`] || answers[question.id] || answers[index];
      const correctAnswer = question.correctAnswer;

      if (userAnswer && String(userAnswer).trim().toLowerCase() === String(correctAnswer).trim().toLowerCase()) {
        earnedPoints += questionPoints;
      }
    });

    return totalPoints > 0 ? (earnedPoints / totalPoints) * 100 : 0;
  }
}

