// progress.service.ts

import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';
import {
  CreateUserProgressDto,
  UpdateUserProgressDto,
  UserProgressResponseDto,
  CourseProgressResponseDto,
  ProgressStatsResponseDto,
  ProgressQueryDto,
  BulkProgressUpdateDto,
  ProgressSyncDto,
} from './dto/progress.dto';
import { UserRole, Prisma } from '@prisma/client';

type CourseContentWithRelations = Prisma.CourseGetPayload<{
  include: {
    sections: {
      include: {
        topics: {
          include: {
            progress: true;
          };
        };
      };
    };
    instructor: {
      select: {
        id: true;
        firstName: true;
        lastName: true;
        email: true;
      };
    };
    category: {
      select: {
        id: true;
        name: true;
        slug: true;
      };
    };
  };
}>;

@Injectable()
export class ProgressService {
  constructor(private readonly prisma: PrismaService) {}

  // ─────────────────────────────
  // TOPIC PROGRESS METHODS
  // ─────────────────────────────

  async createOrUpdateProgress(
    createProgressDto: CreateUserProgressDto,
    userId: string,
  ): Promise<UserProgressResponseDto> {
    try {
      // Verify topic exists and user is enrolled in the course
      await this.verifyTopicAccess(createProgressDto.topicId, userId);

      const now = new Date();

      const progress = await this.prisma.userProgress.upsert({
        where: {
          userId_topicId: {
            userId,
            topicId: createProgressDto.topicId,
          },
        },
        update: {
          isCompleted: createProgressDto.isCompleted ?? false,
          videoPosition: createProgressDto.videoPosition ?? 0,
          completionPercentage: createProgressDto.completionPercentage ?? 0,
          lastWatchedAt: now,
          completedAt: createProgressDto.isCompleted ? now : null,
          updatedAt: now,
        },
        create: {
          userId,
          topicId: createProgressDto.topicId,
          isCompleted: createProgressDto.isCompleted ?? false,
          videoPosition: createProgressDto.videoPosition ?? 0,
          completionPercentage: createProgressDto.completionPercentage ?? 0,
          lastWatchedAt: now,
          completedAt: createProgressDto.isCompleted ? now : null,
        },
        include: {
          topic: {
            include: {
              section: {
                include: {
                  course: true,
                },
              },
            },
          },
        },
      });

      // Update course progress
      await this.updateCourseProgress(progress.topic.section.courseId, userId);

      return this.mapToUserProgressResponse(progress);
    } catch (error) {
      if (error instanceof ForbiddenException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to create or update progress');
    }
  }

  async getTopicProgress(topicId: string, userId: string): Promise<UserProgressResponseDto> {
    const progress = await this.prisma.userProgress.findUnique({
      where: {
        userId_topicId: {
          userId,
          topicId,
        },
      },
      include: {
        topic: {
          include: {
            section: {
              include: {
                course: true,
              },
            },
          },
        },
      },
    });

    if (!progress) {
      throw new NotFoundException('Progress record not found');
    }

    return this.mapToUserProgressResponse(progress);
  }

  async updateProgress(
    topicId: string,
    userId: string,
    updateProgressDto: UpdateUserProgressDto,
  ): Promise<UserProgressResponseDto> {
    try {
      // Verify the progress record exists and belongs to user
      const existingProgress = await this.prisma.userProgress.findUnique({
        where: {
          userId_topicId: {
            userId,
            topicId,
          },
        },
        include: {
          topic: {
            include: {
              section: {
                include: {
                  course: true,
                },
              },
            },
          },
        },
      });

      if (!existingProgress) {
        throw new NotFoundException('Progress record not found');
      }

      const now = new Date();
      const updateData: any = {
        lastWatchedAt: now,
        updatedAt: now,
      };

      if (updateProgressDto.isCompleted !== undefined) {
        updateData.isCompleted = updateProgressDto.isCompleted;
        updateData.completedAt = updateProgressDto.isCompleted ? now : null;
      }

      if (updateProgressDto.videoPosition !== undefined) {
        updateData.videoPosition = updateProgressDto.videoPosition;
      }

      if (updateProgressDto.completionPercentage !== undefined) {
        updateData.completionPercentage = updateProgressDto.completionPercentage;
      }

      const progress = await this.prisma.userProgress.update({
        where: {
          userId_topicId: {
            userId,
            topicId,
          },
        },
        data: updateData,
        include: {
          topic: {
            include: {
              section: {
                include: {
                  course: true,
                },
              },
            },
          },
        },
      });

      // Update course progress
      await this.updateCourseProgress(progress.topic.section.courseId, userId);

      return this.mapToUserProgressResponse(progress);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update progress');
    }
  }

  async markTopicCompleted(
    topicId: string,
    userId: string,
    isCompleted: boolean,
  ): Promise<UserProgressResponseDto> {
    const now = new Date();

    const progress = await this.prisma.userProgress.update({
      where: {
        userId_topicId: {
          userId,
          topicId,
        },
      },
      data: {
        isCompleted,
        completedAt: isCompleted ? now : null,
        completionPercentage: isCompleted ? 100 : 0,
        lastWatchedAt: now,
        updatedAt: now,
      },
      include: {
        topic: {
          include: {
            section: {
              include: {
                course: true,
              },
            },
          },
        },
      },
    });

    // Update course progress
    await this.updateCourseProgress(progress.topic.section.courseId, userId);

    return this.mapToUserProgressResponse(progress);
  }

  async syncProgress(
    progressSyncDto: ProgressSyncDto,
    userId: string,
  ): Promise<UserProgressResponseDto> {
    await this.verifyTopicAccess(progressSyncDto.topicId, userId);

    const now = new Date();

    const progress = await this.prisma.userProgress.upsert({
      where: {
        userId_topicId: {
          userId,
          topicId: progressSyncDto.topicId,
        },
      },
      update: {
        videoPosition: progressSyncDto.videoPosition,
        completionPercentage: progressSyncDto.completionPercentage,
        isCompleted: progressSyncDto.isCompleted,
        lastWatchedAt: now,
        completedAt: progressSyncDto.isCompleted ? now : null,
        updatedAt: now,
      },
      create: {
        userId,
        topicId: progressSyncDto.topicId,
        videoPosition: progressSyncDto.videoPosition,
        completionPercentage: progressSyncDto.completionPercentage,
        isCompleted: progressSyncDto.isCompleted,
        lastWatchedAt: now,
        completedAt: progressSyncDto.isCompleted ? now : null,
      },
      include: {
        topic: {
          include: {
            section: {
              include: {
                course: true,
              },
            },
          },
        },
      },
    });

    await this.updateCourseProgress(progress.topic.section.courseId, userId);

    return this.mapToUserProgressResponse(progress);
  }

  async bulkUpdateProgress(
    bulkUpdateDto: BulkProgressUpdateDto,
    userId: string,
  ): Promise<UserProgressResponseDto[]> {
    const results: UserProgressResponseDto[] = [];

    for (const update of bulkUpdateDto.updates) {
      try {
        const progress = await this.createOrUpdateProgress(
          {
            topicId: update.topicId,
            // Remove userId from here - it's passed as separate parameter
            isCompleted: update.isCompleted,
            videoPosition: update.videoPosition,
            completionPercentage: update.completionPercentage,
          },
          userId, // ✅ userId passed as second parameter
        );
        results.push(progress);
      } catch (error) {
        // Continue with other updates even if one fails
        console.error(`Failed to update progress for topic ${update.topicId}:`, error);
      }
    }

    return results;
  }

  // ─────────────────────────────
  // COURSE PROGRESS METHODS
  // ─────────────────────────────

  async getCourseProgress(courseId: string, userId: string): Promise<CourseProgressResponseDto> {
    // Verify enrollment
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
      include: {
        course: true,
      },
    });

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found for this course');
    }

    // Get all topics for the course with progress
    const courseWithProgress = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        sections: {
          include: {
            topics: {
              include: {
                progress: {
                  where: { userId },
                },
              },
              orderBy: { orderIndex: 'asc' },
            },
          },
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    if (!courseWithProgress) {
      throw new NotFoundException('Course not found');
    }

    let totalTopics = 0;
    let completedTopics = 0;
    let totalWatchedDuration = 0;
    let lastWatchedTopic: any = null;

    const sectionsProgress = courseWithProgress.sections.map((section) => {
      const sectionTopics = section.topics.length;
      const sectionCompleted = section.topics.filter(
        (topic) => topic.progress[0]?.isCompleted,
      ).length;

      totalTopics += sectionTopics;
      completedTopics += sectionCompleted;

      // Calculate watched duration for this section
      section.topics.forEach((topic) => {
        const progress = topic.progress[0];
        if (progress && progress.lastWatchedAt) {
          totalWatchedDuration += progress.videoPosition;

          // Track last watched topic
          if (!lastWatchedTopic || progress.lastWatchedAt > lastWatchedTopic.lastWatchedAt) {
            lastWatchedTopic = {
              topicId: topic.id,
              topicTitle: topic.title,
              videoPosition: progress.videoPosition,
              lastWatchedAt: progress.lastWatchedAt,
            };
          }
        }
      });

      return {
        sectionId: section.id,
        sectionTitle: section.title,
        sectionOrderIndex: section.orderIndex,
        totalTopics: sectionTopics,
        completedTopics: sectionCompleted,
        progressPercentage: sectionTopics > 0 ? (sectionCompleted / sectionTopics) * 100 : 0,
      };
    });

    const progressPercentage = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;

    return {
      enrollmentId: enrollment.id,
      courseId: courseWithProgress.id,
      courseTitle: courseWithProgress.title,
      courseThumbnailUrl: courseWithProgress.thumbnailUrl,
      progressPercentage,
      isCompleted: enrollment.isCompleted,
      completedAt: enrollment.completedAt,
      totalTopics,
      completedTopics,
      totalDurationMinutes: courseWithProgress.totalDurationMinutes,
      watchedDurationMinutes: Math.floor(totalWatchedDuration / 60),
      lastWatched: lastWatchedTopic,
      sections: sectionsProgress,
    };
  }

  async getSectionProgress(
    courseId: string,
    sectionId: string,
    userId: string,
  ): Promise<UserProgressResponseDto[]> {
    // Verify enrollment
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (!enrollment) {
      throw new ForbiddenException('Not enrolled in this course');
    }

    const progressRecords = await this.prisma.userProgress.findMany({
      where: {
        userId,
        topic: {
          sectionId,
        },
      },
      include: {
        topic: {
          include: {
            section: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: {
        topic: {
          orderIndex: 'asc',
        },
      },
    });

    return progressRecords.map((progress) => this.mapToUserProgressResponse(progress));
  }

  async resetCourseProgress(courseId: string, userId: string): Promise<void> {
    // Verify enrollment
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    // Reset all progress for topics in this course
    await this.prisma.userProgress.updateMany({
      where: {
        userId,
        topic: {
          section: {
            courseId,
          },
        },
      },
      data: {
        isCompleted: false,
        completedAt: null,
        videoPosition: 0,
        completionPercentage: 0,
        lastWatchedAt: null,
        updatedAt: new Date(),
      },
    });

    // Reset enrollment progress
    await this.prisma.enrollment.update({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
      data: {
        progressPercentage: 0,
        isCompleted: false,
        completedAt: null,
        updatedAt: new Date(),
      },
    });
  }

  /**
   * Get complete course content with user progress
   * Returns all course sections and topics with progress data
   */
  async getCourseContentWithProgress(courseId: string, userId: string): Promise<any> {
    try {
      // Verify enrollment
      const enrollment = await this.prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId,
            courseId,
          },
        },
        include: {
          course: true,
        },
      });

      if (!enrollment) {
        throw new NotFoundException('Not enrolled in this course');
      }

      // Get course with all sections and topics, including user progress
      const courseWithContent = (await this.prisma.course.findUnique({
        where: { id: courseId },
        include: {
          sections: {
            include: {
              topics: {
                include: {
                  progress: {
                    where: { userId },
                  },
                },
                orderBy: { orderIndex: 'asc' },
              },
            },
            orderBy: { orderIndex: 'asc' },
          },
          instructor: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      })) as CourseContentWithRelations | null;

      if (!courseWithContent) {
        throw new NotFoundException('Course not found');
      }

      // Calculate overall progress statistics
      let totalTopics = 0;
      let completedTopics = 0;
      let totalDurationSeconds = 0;
      let watchedDurationSeconds = 0;
      let lastWatchedAt: Date | null = null;

      // Process sections and topics with progress
      const sectionsWithProgress = courseWithContent.sections.map((section) => {
        const sectionTopics = section.topics.length;
        const sectionCompleted = section.topics.filter(
          (topic) => topic.progress[0]?.isCompleted,
        ).length;

        totalTopics += sectionTopics;
        completedTopics += sectionCompleted;

        // Process topics with progress data
        const topicsWithProgress = section.topics.map((topic) => {
          const progress = topic.progress[0];
          const topicDuration = topic.durationSeconds || 0;

          totalDurationSeconds += topicDuration;

          // Calculate watched duration for this topic
          let topicWatchedDuration = 0;
          if (progress) {
            // Use videoPosition as seconds watched, or estimate based on completion percentage
            topicWatchedDuration =
              progress.videoPosition > 0
                ? Math.min(progress.videoPosition, topicDuration)
                : (progress.completionPercentage / 100) * topicDuration;

            watchedDurationSeconds += topicWatchedDuration;

            // Track last watched timestamp
            if (
              progress.lastWatchedAt &&
              (!lastWatchedAt || progress.lastWatchedAt > lastWatchedAt)
            ) {
              lastWatchedAt = progress.lastWatchedAt;
            }
          }

          return {
            id: topic.id,
            title: topic.title,
            description: topic.description,
            videoUrl: topic.videoUrl,
            durationSeconds: topicDuration,
            durationFormatted: this.formatDuration(topicDuration),
            orderIndex: topic.orderIndex,
            isFree: topic.isFree,
            createdAt: topic.createdAt,
            updatedAt: topic.updatedAt,
            progress: progress
              ? {
                  isCompleted: progress.isCompleted,
                  completedAt: progress.completedAt,
                  videoPosition: progress.videoPosition,
                  lastWatchedAt: progress.lastWatchedAt,
                  completionPercentage: progress.completionPercentage,
                  createdAt: progress.createdAt,
                  updatedAt: progress.updatedAt,
                }
              : null,
            watchedDurationSeconds: topicWatchedDuration,
            watchedDurationFormatted: this.formatDuration(topicWatchedDuration),
          };
        });

        const sectionProgressPercentage =
          sectionTopics > 0 ? (sectionCompleted / sectionTopics) * 100 : 0;

        return {
          id: section.id,
          title: section.title,
          description: section.description,
          orderIndex: section.orderIndex,
          totalTopics: sectionTopics,
          completedTopics: sectionCompleted,
          progressPercentage: sectionProgressPercentage,
          createdAt: section.createdAt,
          updatedAt: section.updatedAt,
          topics: topicsWithProgress,
        };
      });

      // Calculate overall course progress
      const overallProgressPercentage = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;

      // Calculate estimated total duration
      const totalDurationMinutes = Math.ceil(totalDurationSeconds / 60);
      const watchedDurationMinutes = Math.ceil(watchedDurationSeconds / 60);

      // Find current/next topic to continue learning
      const nextTopic = this.findNextTopicToContinue(sectionsWithProgress);

      return {
        course: {
          id: courseWithContent.id,
          title: courseWithContent.title,
          description: courseWithContent.description,
          thumbnailUrl: courseWithContent.thumbnailUrl,
          level: courseWithContent.level,
          category: courseWithContent.category,
          totalDurationMinutes,
          totalDurationFormatted: this.formatDuration(totalDurationSeconds),
          totalTopics,
          createdAt: courseWithContent.createdAt,
          updatedAt: courseWithContent.updatedAt,
          instructor: courseWithContent.instructor,
        },
        enrollment: {
          id: enrollment.id,
          progressPercentage: enrollment.progressPercentage,
          isCompleted: enrollment.isCompleted,
          completedAt: enrollment.completedAt,
          enrolledAt: enrollment.createdAt,
          lastActivityAt: enrollment.updatedAt,
        },
        progress: {
          overallProgressPercentage,
          completedTopics,
          totalTopics,
          watchedDurationMinutes,
          totalDurationMinutes,
          watchedDurationFormatted: this.formatDuration(watchedDurationSeconds),
          lastWatchedAt,
          isCompleted: enrollment.isCompleted,
        },
        sections: sectionsWithProgress,
        nextTopic: nextTopic
          ? {
              topicId: nextTopic.id,
              topicTitle: nextTopic.title,
              sectionId: nextTopic.sectionId,
              sectionTitle: nextTopic.sectionTitle,
              orderIndex: nextTopic.orderIndex,
            }
          : null,
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      console.error('Error fetching course content with progress:', error);
      throw new InternalServerErrorException('Failed to fetch course content with progress');
    }
  }

  // ─────────────────────────────
  // USER PROGRESS OVERVIEW METHODS
  // ─────────────────────────────

  async getUserProgressStats(userId: string): Promise<ProgressStatsResponseDto> {
    const enrollments = await this.prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: true,
      },
    });

    const totalCourses = enrollments.length;
    const completedCourses = enrollments.filter((e) => e.isCompleted).length;
    const inProgressCourses = totalCourses - completedCourses;

    // Calculate total learning time
    const progressRecords = await this.prisma.userProgress.findMany({
      where: { userId },
      select: {
        videoPosition: true,
        lastWatchedAt: true,
      },
    });

    const totalLearningTime =
      progressRecords.reduce((total, record) => total + record.videoPosition, 0) / 60; // Convert to minutes

    // Calculate average completion rate
    const averageCompletionRate =
      totalCourses > 0
        ? enrollments.reduce((sum, e) => sum + e.progressPercentage, 0) / totalCourses
        : 0;

    // Get recent activity
    const recentActivity = await this.prisma.userProgress.findMany({
      where: { userId },
      include: {
        topic: {
          include: {
            section: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: { lastWatchedAt: 'desc' },
      take: 10,
    });

    const activity: Array<{
      courseId: string;
      courseTitle: string;
      topicTitle: string;
      action: 'started' | 'completed' | 'progressed';
      timestamp: Date;
      progressPercentage: number;
    }> = recentActivity.map((progress) => ({
      courseId: progress.topic.section.courseId,
      courseTitle: progress.topic.section.course.title,
      topicTitle: progress.topic.title,
      action: (progress.isCompleted
        ? 'completed'
        : progress.videoPosition > 0
          ? 'progressed'
          : 'started') as 'started' | 'completed' | 'progressed',
      timestamp: progress.lastWatchedAt || progress.createdAt,
      progressPercentage: progress.completionPercentage,
    }));

    return {
      totalCourses,
      completedCourses,
      inProgressCourses,
      totalLearningTime: Math.round(totalLearningTime),
      averageCompletionRate,
      recentActivity: activity,
    };
  }

  async getUserCoursesProgress(
    userId: string,
    isCompleted?: boolean,
    page: number = 1,
    limit: number = 10,
  ): Promise<CourseProgressResponseDto[]> {
    const skip = (page - 1) * limit;

    const enrollments = await this.prisma.enrollment.findMany({
      where: {
        userId,
        ...(isCompleted !== undefined && { isCompleted }),
      },
      include: {
        course: true,
      },
      skip,
      take: limit,
      orderBy: { updatedAt: 'desc' },
    });

    const coursesProgress: CourseProgressResponseDto[] = [];

    for (const enrollment of enrollments) {
      const courseProgress = await this.getCourseProgress(enrollment.courseId, userId);
      coursesProgress.push(courseProgress);
    }

    return coursesProgress;
  }

  async getRecentActivity(userId: string, limit: number = 10): Promise<any[]> {
    const progressRecords = await this.prisma.userProgress.findMany({
      where: { userId },
      include: {
        topic: {
          include: {
            section: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: { lastWatchedAt: 'desc' },
      take: limit,
    });

    return progressRecords.map((record) => ({
      id: record.topicId,
      type: 'topic',
      action: record.isCompleted ? 'completed' : 'watched',
      topicTitle: record.topic.title,
      courseTitle: record.topic.section.course.title,
      courseId: record.topic.section.courseId,
      timestamp: record.lastWatchedAt,
      progress: record.completionPercentage,
    }));
  }

  async getContinueLearning(
    userId: string,
    limit: number = 5,
  ): Promise<CourseProgressResponseDto[]> {
    // Get courses with recent activity but not completed
    const enrollments = await this.prisma.enrollment.findMany({
      where: {
        userId,
        isCompleted: false,
        progressPercentage: { lt: 100 },
      },
      include: {
        course: true,
      },
      orderBy: { updatedAt: 'desc' },
      take: limit,
    });

    const coursesProgress: CourseProgressResponseDto[] = [];

    for (const enrollment of enrollments) {
      const courseProgress = await this.getCourseProgress(enrollment.courseId, userId);
      coursesProgress.push(courseProgress);
    }

    return coursesProgress;
  }

  // ─────────────────────────────
  // ADMIN & INSTRUCTOR METHODS
  // ─────────────────────────────

  async getCourseStudentsProgress(
    courseId: string,
    instructorId: string,
    page: number = 1,
    limit: number = 20,
  ): Promise<any[]> {
    // Verify the instructor owns the course
    const course = await this.prisma.course.findFirst({
      where: {
        id: courseId,
        instructorId,
      },
    });

    if (!course) {
      throw new ForbiddenException('Not authorized to access this course');
    }

    const skip = (page - 1) * limit;

    const enrollments = await this.prisma.enrollment.findMany({
      where: { courseId },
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
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    });

    return enrollments.map((enrollment) => ({
      userId: enrollment.userId,
      userName: `${enrollment.user.firstName} ${enrollment.user.lastName}`,
      userEmail: enrollment.user.email,
      progressPercentage: enrollment.progressPercentage,
      isCompleted: enrollment.isCompleted,
      enrolledAt: enrollment.createdAt,
      lastActivity: enrollment.updatedAt,
    }));
  }

  async getProgressAnalytics(): Promise<any> {
    // Overall platform progress analytics
    const totalEnrollments = await this.prisma.enrollment.count();
    const completedEnrollments = await this.prisma.enrollment.count({
      where: { isCompleted: true },
    });
    const totalProgressRecords = await this.prisma.userProgress.count();

    // Average completion rate
    const avgCompletion = await this.prisma.enrollment.aggregate({
      _avg: {
        progressPercentage: true,
      },
    });

    // Course completion statistics
    const courseStats = await this.prisma.course.findMany({
      select: {
        id: true,
        title: true,
        enrollments: {
          select: {
            progressPercentage: true,
            isCompleted: true,
          },
        },
      },
    });

    const courseAnalytics = courseStats.map((course) => ({
      courseId: course.id,
      courseTitle: course.title,
      totalStudents: course.enrollments.length,
      averageProgress:
        course.enrollments.length > 0
          ? course.enrollments.reduce((sum, e) => sum + e.progressPercentage, 0) /
            course.enrollments.length
          : 0,
      completionRate:
        course.enrollments.length > 0
          ? (course.enrollments.filter((e) => e.isCompleted).length / course.enrollments.length) *
            100
          : 0,
    }));

    return {
      platformOverview: {
        totalEnrollments,
        completedEnrollments,
        completionRate: totalEnrollments > 0 ? (completedEnrollments / totalEnrollments) * 100 : 0,
        totalProgressRecords,
        averageCompletionRate: avgCompletion._avg.progressPercentage || 0,
      },
      courseAnalytics,
    };
  }

  async getInstructorAnalytics(instructorId: string): Promise<any> {
    const courses = await this.prisma.course.findMany({
      where: { instructorId },
      include: {
        enrollments: {
          select: {
            progressPercentage: true,
            isCompleted: true,
            createdAt: true,
          },
        },
      },
    });

    const totalStudents = courses.reduce((sum, course) => sum + course.enrollments.length, 0);
    const totalCourses = courses.length;

    const courseAnalytics = courses.map((course) => ({
      courseId: course.id,
      courseTitle: course.title,
      totalStudents: course.enrollments.length,
      averageProgress:
        course.enrollments.length > 0
          ? course.enrollments.reduce((sum, e) => sum + e.progressPercentage, 0) /
            course.enrollments.length
          : 0,
      completionRate:
        course.enrollments.length > 0
          ? (course.enrollments.filter((e) => e.isCompleted).length / course.enrollments.length) *
            100
          : 0,
      totalRevenue: 0, // You might want to calculate this from payments
    }));

    return {
      instructorOverview: {
        totalCourses,
        totalStudents,
        averageRating: 0, // Calculate from reviews
        totalRevenue: 0,
      },
      courseAnalytics,
    };
  }

  // ─────────────────────────────
  // SEARCH & FILTER METHODS
  // ─────────────────────────────

  async searchProgress(
    query: ProgressQueryDto,
    userId: string,
  ): Promise<UserProgressResponseDto[]> {
    const {
      isCompleted,
      courseId,
      topicId,
      page = 1,
      limit = 10,
      sortBy = 'lastWatchedAt',
      sortOrder = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    const where: any = { userId };

    if (isCompleted !== undefined) {
      where.isCompleted = isCompleted;
    }

    if (topicId) {
      where.topicId = topicId;
    }

    if (courseId) {
      where.topic = {
        section: {
          courseId,
        },
      };
    }

    const progressRecords = await this.prisma.userProgress.findMany({
      where,
      include: {
        topic: {
          include: {
            section: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      skip,
      take: limit,
      orderBy: {
        [sortBy]: sortOrder,
      },
    });

    return progressRecords.map((progress) => this.mapToUserProgressResponse(progress));
  }

  // ─────────────────────────────
  // BATCH OPERATIONS
  // ─────────────────────────────

  async batchMarkCompleted(topicIds: string[], userId: string): Promise<number> {
    const now = new Date();

    const result = await this.prisma.userProgress.updateMany({
      where: {
        userId,
        topicId: { in: topicIds },
      },
      data: {
        isCompleted: true,
        completedAt: now,
        completionPercentage: 100,
        lastWatchedAt: now,
        updatedAt: now,
      },
    });

    // Update course progress for affected courses
    const affectedProgress = await this.prisma.userProgress.findMany({
      where: {
        userId,
        topicId: { in: topicIds },
      },
      include: {
        topic: {
          include: {
            section: {
              select: { courseId: true },
            },
          },
        },
      },
    });

    const courseIds = [...new Set(affectedProgress.map((p) => p.topic.section.courseId))];

    for (const courseId of courseIds) {
      await this.updateCourseProgress(courseId, userId);
    }

    return result.count;
  }

  async deleteAllUserProgress(userId: string): Promise<void> {
    await this.prisma.userProgress.deleteMany({
      where: { userId },
    });

    // Reset all enrollments progress
    await this.prisma.enrollment.updateMany({
      where: { userId },
      data: {
        progressPercentage: 0,
        isCompleted: false,
        completedAt: null,
        updatedAt: new Date(),
      },
    });
  }

  // ─────────────────────────────
  // HELPER METHODS
  // ─────────────────────────────

  private async verifyTopicAccess(topicId: string, userId: string): Promise<void> {
    const topic = await this.prisma.topic.findUnique({
      where: { id: topicId },
      include: {
        section: {
          include: {
            course: {
              include: {
                enrollments: {
                  where: { userId },
                },
              },
            },
          },
        },
      },
    });

    if (!topic) {
      throw new NotFoundException('Topic not found');
    }

    // Check if user is enrolled in the course
    if (topic.section.course.enrollments.length === 0) {
      throw new ForbiddenException('Not enrolled in this course');
    }
  }

  private async updateCourseProgress(courseId: string, userId: string): Promise<void> {
    // Calculate overall course progress
    const courseProgress = await this.prisma.userProgress.aggregate({
      where: {
        userId,
        topic: {
          section: {
            courseId,
          },
        },
      },
      _avg: {
        completionPercentage: true,
      },
      _count: {
        topicId: true,
      },
    });

    const progressPercentage = courseProgress._avg.completionPercentage || 0;

    // Check if course is completed (all topics completed)
    const totalTopics = await this.prisma.topic.count({
      where: {
        section: {
          courseId,
        },
      },
    });

    const completedTopics = await this.prisma.userProgress.count({
      where: {
        userId,
        topic: {
          section: {
            courseId,
          },
        },
        isCompleted: true,
      },
    });

    const isCompleted = totalTopics > 0 && completedTopics === totalTopics;

    // Update enrollment
    await this.prisma.enrollment.update({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
      data: {
        progressPercentage,
        isCompleted,
        completedAt: isCompleted ? new Date() : null,
        updatedAt: new Date(),
      },
    });
  }

  private mapToUserProgressResponse(progress: any): UserProgressResponseDto {
    return {
      topicId: progress.topicId,
      userId: progress.userId,
      isCompleted: progress.isCompleted,
      completedAt: progress.completedAt,
      videoPosition: progress.videoPosition,
      lastWatchedAt: progress.lastWatchedAt,
      completionPercentage: progress.completionPercentage,
      createdAt: progress.createdAt,
      updatedAt: progress.updatedAt,
      topicTitle: progress.topic.title,
      topicVideoUrl: progress.topic.videoUrl,
      topicDuration: progress.topic.durationSeconds,
      topicOrderIndex: progress.topic.orderIndex,
      topicIsFree: progress.topic.isFree,
      sectionId: progress.topic.sectionId,
      sectionTitle: progress.topic.section.title,
      sectionOrderIndex: progress.topic.section.orderIndex,
      courseId: progress.topic.section.courseId,
      courseTitle: progress.topic.section.course.title,
      courseThumbnailUrl: progress.topic.section.course.thumbnailUrl,
    };
  }
  private findNextTopicToContinue(sections: any[]): any {
    let nextTopic = null;
  
    // First, try to find the first incomplete topic
    for (const section of sections) {
      for (const topic of section.topics) {
        if (!topic.progress?.isCompleted) {
          return {
            ...topic,
            sectionId: section.id,
            sectionTitle: section.title,
          };
        }
      }
    }
  
    // If all topics are completed, return the last topic
    if (sections.length > 0 && sections[sections.length - 1].topics.length > 0) {
      const lastSection = sections[sections.length - 1];
      const lastTopic = lastSection.topics[lastSection.topics.length - 1];
      return {
        ...lastTopic,
        sectionId: lastSection.id,
        sectionTitle: lastSection.title,
      };
    }
  
    return null;
  }
  
  /**
   * Helper method to format duration in seconds to HH:MM:SS format
   */
  private formatDuration(seconds: number): string {
    if (!seconds || seconds <= 0) return '00:00';
  
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60);
  
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    } else {
      return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
  }
}
