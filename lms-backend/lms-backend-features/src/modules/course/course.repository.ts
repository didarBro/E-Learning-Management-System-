import { Injectable,NotFoundException,BadRequestException  } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateCourseDto, UpdateCourseDto } from './dto';

// Define CourseMedia interface to fix TypeScript errors
interface CourseMedia {
  thumbnail?: any;
  promoVideo?: any;
  attachments?: any[];
  certificateTemplate?: any;
  [key: string]: any;
}

@Injectable()
export class CourseRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ────────────── FIND INSTRUCTOR BY ID ──────────────
  /**
   * Finds an instructor by ID and validates they have the INSTRUCTOR role
   */
  async findInstructorById(instructorId: string) {
    return this.prisma.user.findFirst({
      where: {
        id: instructorId,
        role: 'INSTRUCTOR',
        isDeleted: false,
      },
    });
  }

  // ────────────── CREATE COURSE ──────────────
  /**
   * Creates a new course with the provided data including file information
   */
  async create(data: any) {
    const {
      instructorId,
      categoryId,
      title,
      description,
      price,
      discountedPrice,
      thumbnailUrl,
      introVideoUrl,
      promoVideoUrl,
      certificateTemplateUrl,
      attachments,
      media,
      level,
      language,
      captionsAvailable,
      tags,
      isFeatured,
      duration,
      requirements,
      learningOutcomes,
      targetAudience,
    } = data;

    // Prepare course data - handle form-data string conversions
    const courseData: any = {
      title,
      description,
      price: this.parseFloatSafe(price),
      discountedPrice: this.parseFloatSafe(discountedPrice),
      thumbnailUrl: thumbnailUrl || null,
      introVideoUrl: introVideoUrl || null,
      promoVideoUrl: promoVideoUrl || null,
      certificateTemplateUrl: certificateTemplateUrl || null,
      media: media || null,
      level: level || 'ALL_LEVELS',
      language: language || 'English',
      captionsAvailable: this.parseBooleanSafe(captionsAvailable),
      isFeatured: this.parseBooleanSafe(isFeatured),
      duration: this.parseIntSafe(duration),
      status: 'DRAFT',
    };

    // Handle attachments - form-data might send as string or array
    courseData.attachments = this.parseArraySafe(attachments);

    // Handle JSON array fields from form-data
    courseData.requirementsList = this.parseArraySafe(requirements);
    courseData.learningOutcomesList = this.parseArraySafe(learningOutcomes);
    courseData.targetAudience = this.parseArraySafe(targetAudience);

    // Only connect instructor if provided
    if (instructorId) {
      courseData.instructor = { connect: { id: instructorId } };
    }

    // Only connect category if provided
    if (categoryId) {
      courseData.category = { connect: { id: categoryId } };
    }

    // Handle tags if provided - form-data might send as JSON string or array
    const parsedTags = this.parseArraySafe(tags);
    if (parsedTags && parsedTags.length > 0) {
      courseData.tags = {
        create: parsedTags.map((tagName: string) => ({
          tag: {
            connectOrCreate: {
              where: { name: tagName },
              create: { name: tagName },
            },
          },
        })),
      };
    }

    return this.prisma.course.create({
      data: courseData,
      include: {
        instructor: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profile: { select: { avatarUrl: true } },
          },
        },
        category: true,
        tags: { include: { tag: true } },
      },
    });
  }

  // ────────────── FIND COURSE BY ID ──────────────
  /**
   * Finds a course by its ID
   */
  async findById(id: string) {
    return this.prisma.course.findUnique({
      where: { id },
      include: {
        sections: {
          include: {
            topics: true,
          },
        },
      },
    }) as any; // Type assertion to handle all fields
  }

  // ────────────── FIND COURSE BY SLUG ──────────────
  /**
   * Finds a course by its slug
   */
  async findBySlug(slug: string) {
    return this.prisma.course.findUnique({
      where: { slug },
      include: {
        instructor: {
          include: {
            profile: { select: { avatarUrl: true, bio: true } },
            instructorProfile: {
              include: { achievements: true, skills: { include: { skill: true } } },
            },
          },
        },
        category: true,
        tags: { include: { tag: true } },
        sections: {
          include: {
            topics: true,
          },
          orderBy: { orderIndex: 'asc' },
        },
        reviews: true,
        enrollments: true,
      },
    }) as any; // Type assertion to handle all fields
  }

  // ────────────── UPDATE COURSE BY SLUG ──────────────
  /**
   * Updates a course by slug with the provided data
   */
  async updateBySlug(slug: string, data: any) {
    const { tags, ...updateData } = data;

    // Handle form-data conversions for update
    if (updateData.price !== undefined) updateData.price = this.parseFloatSafe(updateData.price);
    if (updateData.discountedPrice !== undefined)
      updateData.discountedPrice = this.parseFloatSafe(updateData.discountedPrice);
    if (updateData.duration !== undefined)
      updateData.duration = this.parseIntSafe(updateData.duration);
    if (updateData.captionsAvailable !== undefined)
      updateData.captionsAvailable = this.parseBooleanSafe(updateData.captionsAvailable);
    if (updateData.isFeatured !== undefined)
      updateData.isFeatured = this.parseBooleanSafe(updateData.isFeatured);

    // Handle array fields from form-data
    updateData.attachments = this.parseArraySafe(updateData.attachments);
    updateData.requirementsList = this.parseArraySafe(updateData.requirements);
    updateData.learningOutcomesList = this.parseArraySafe(updateData.learningOutcomes);
    updateData.targetAudience = this.parseArraySafe(updateData.targetAudience);

    // Handle tags update if provided
    const parsedTags = this.parseArraySafe(tags);
    if (parsedTags) {
      // First, remove existing tags
      await this.prisma.courseTag.deleteMany({
        where: { course: { slug } },
      });

      // Then add new tags
      updateData.tags = {
        create: parsedTags.map((tagName: string) => ({
          tag: {
            connectOrCreate: {
              where: { name: tagName },
              create: { name: tagName },
            },
          },
        })),
      };
    }

    return this.prisma.course.update({
      where: { slug },
      data: updateData,
      include: {
        instructor: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profile: { select: { avatarUrl: true } },
          },
        },
        category: true,
        tags: { include: { tag: true } },
      },
    });
  }

  // ────────────── UPDATE STATUS BY SLUG ──────────────
  /**
   * Updates the status of a course by slug
   */
  async updateStatusBySlug(slug: string, status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED') {
    return this.prisma.course.update({
      where: { slug },
      data: { status },
    });
  }

  // ────────────── FIND COURSES BY INSTRUCTOR ──────────────
  /**
   * Finds all courses for a specific instructor
   */
  async findByInstructorId(instructorId: string) {
    return this.prisma.course.findMany({
      where: { instructorId },
      orderBy: { createdAt: 'desc' },
      include: {
        category: true,
        tags: { include: { tag: true } },
        sections: {
          select: {
            _count: {
              select: { topics: true },
            },
          },
        },
        reviews: {
          select: {
            rating: true,
          },
        },
        enrollments: {
          select: {
            id: true,
          },
        },
      },
    });
  }

  // ────────────── GET ALL COURSES ──────────────
  /**
   * Retrieves all courses with pagination and optional filtering
   */
  async findAllCourses(page: number, limit: number, filters?: any) {
    // Validate and ensure page and limit are numbers
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(Number(limit) || 10, 100));

    const skip = (currentPage - 1) * pageSize;

    // Build where clause based on filters
    const where: any = {};

    if (filters?.status) where.status = filters.status;
    // Only filter by instructorId if it's provided and not empty
    if (filters?.instructorId && String(filters.instructorId).trim() !== '') {
      where.instructorId = filters.instructorId;
    }
    if (filters?.categoryId) where.categoryId = filters.categoryId;
    if (filters?.level) where.level = filters.level;

    // Execute queries in parallel for better performance
    const [courses, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        include: {
          instructor: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profile: { select: { avatarUrl: true } },
            },
          },
          category: { select: { id: true, name: true } },
          tags: { include: { tag: true } },
          sections: {
            select: {
              id: true,
              _count: {
                select: { topics: true },
              },
            },
          },
          reviews: { select: { rating: true } },
          enrollments: { select: { id: true } },
        },
      }),
      this.prisma.course.count({ where }),
    ]);

    // Transform the courses to include calculated fields
    const transformedCourses = courses.map((course) => {
      const totalLectures = course.sections.reduce(
        (sum, section) => sum + section._count.topics,
        0,
      );
      const averageRating =
        course.reviews.length > 0
          ? course.reviews.reduce((sum, review) => sum + review.rating, 0) / course.reviews.length
          : 0;

      // Format instructor name
      const instructorName = course.instructor
        ? `${course.instructor.firstName} ${course.instructor.lastName}`.trim()
        : null;

      return {
        id: course.id,
        title: course.title,
        instructorName: instructorName,
        rating: parseFloat(averageRating.toFixed(1)),
        price: course.price,
        // Additional fields for backward compatibility
        description: course.description,
        thumbnailUrl: course.thumbnailUrl,
        status: course.status,
        discountedPrice: course.discountedPrice,
        level: course.level,
        language: course.language,
        createdAt: course.createdAt,
        updatedAt: course.updatedAt,
        instructor: course.instructor,
        category: course.category,
        tags: course.tags.map((courseTag) => courseTag.tag),
        meta: {
          totalStudents: course.enrollments.length,
          totalLectures,
          averageRating: parseFloat(averageRating.toFixed(1)),
          ratingCount: course.reviews.length,
        },
      };
    });

    return {
      courses: transformedCourses,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        pages: Math.ceil(total / pageSize),
      },
    };
  }

  // ────────────── SEARCH COURSES BY CATEGORY NAME ──────────────
  /**
   * Searches courses by category name (case-insensitive, partial match)
   */
  async searchByCategoryName(categoryName: string, page: number, limit: number) {
    // Validate and ensure page and limit are numbers
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(Number(limit) || 10, 100));
    const skip = (currentPage - 1) * pageSize;

    // First, find categories that match the name (case-insensitive, partial match)
    const matchingCategories = await this.prisma.category.findMany({
      where: {
        name: {
          contains: categoryName,
          mode: 'insensitive',
        },
      },
      select: {
        id: true,
      },
    });

    // Extract category IDs
    const categoryIds = matchingCategories.map((cat) => cat.id);

    // If no categories found, return empty result
    if (categoryIds.length === 0) {
      return {
        courses: [],
        pagination: {
          page: currentPage,
          limit: pageSize,
          total: 0,
          pages: 0,
        },
      };
    }

    // Build where clause to filter courses by category IDs
    const where: any = {
      categoryId: {
        in: categoryIds,
      },
    };

    // Execute queries in parallel
    const [courses, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        include: {
          instructor: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profile: { select: { avatarUrl: true } },
            },
          },
          category: { select: { id: true, name: true, slug: true } },
          tags: { include: { tag: true } },
          sections: {
            select: {
              id: true,
              _count: {
                select: { topics: true },
              },
            },
          },
          reviews: { select: { rating: true } },
          enrollments: { select: { id: true } },
        },
      }),
      this.prisma.course.count({ where }),
    ]);

    // Transform the courses to include calculated fields
    const transformedCourses = courses.map((course) => {
      const totalLectures = course.sections.reduce(
        (sum, section) => sum + section._count.topics,
        0,
      );
      const averageRating =
        course.reviews.length > 0
          ? course.reviews.reduce((sum, review) => sum + review.rating, 0) / course.reviews.length
          : 0;

      return {
        id: course.id,
        title: course.title,
        description: course.description,
        thumbnailUrl: course.thumbnailUrl,
        status: course.status,
        price: course.price,
        discountedPrice: course.discountedPrice,
        level: course.level,
        language: course.language,
        createdAt: course.createdAt,
        updatedAt: course.updatedAt,
        instructor: course.instructor,
        category: course.category,
        tags: course.tags.map((courseTag) => courseTag.tag),
        meta: {
          totalStudents: course.enrollments.length,
          totalLectures,
          averageRating: parseFloat(averageRating.toFixed(1)),
          ratingCount: course.reviews.length,
        },
      };
    });

    return {
      courses: transformedCourses,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        pages: Math.ceil(total / pageSize),
      },
    };
  }

  // ────────────── SEARCH COURSES BY COURSE NAME ──────────────
  /**
   * Searches courses by course title/name (case-insensitive, partial match)
   */
  async searchByCourseName(searchQuery: string, page: number, limit: number) {
    // Validate and ensure page and limit are numbers
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(Number(limit) || 10, 100));
    const skip = (currentPage - 1) * pageSize;

    // Build where clause with case-insensitive search on title
    const where: any = {
      title: {
        contains: searchQuery,
        mode: 'insensitive',
      },
    };

    // Execute queries in parallel
    const [courses, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        include: {
          instructor: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profile: { select: { avatarUrl: true } },
            },
          },
          category: { select: { id: true, name: true, slug: true } },
          tags: { include: { tag: true } },
          sections: {
            select: {
              id: true,
              _count: {
                select: { topics: true },
              },
            },
          },
          reviews: { select: { rating: true } },
          enrollments: { select: { id: true } },
        },
      }),
      this.prisma.course.count({ where }),
    ]);

    // Transform the courses to include calculated fields
    const transformedCourses = courses.map((course) => {
      const totalLectures = course.sections.reduce(
        (sum, section) => sum + section._count.topics,
        0,
      );
      const averageRating =
        course.reviews.length > 0
          ? course.reviews.reduce((sum, review) => sum + review.rating, 0) / course.reviews.length
          : 0;

      return {
        id: course.id,
        title: course.title,
        description: course.description,
        thumbnailUrl: course.thumbnailUrl,
        status: course.status,
        price: course.price,
        discountedPrice: course.discountedPrice,
        level: course.level,
        language: course.language,
        createdAt: course.createdAt,
        updatedAt: course.updatedAt,
        instructor: course.instructor,
        category: course.category,
        tags: course.tags.map((courseTag) => courseTag.tag),
        meta: {
          totalStudents: course.enrollments.length,
          totalLectures,
          averageRating: parseFloat(averageRating.toFixed(1)),
          ratingCount: course.reviews.length,
        },
      };
    });

    return {
      courses: transformedCourses,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        pages: Math.ceil(total / pageSize),
      },
    };
  }

  // ────────────── UPDATE COURSE ──────────────
  /**
   * Updates a course with the provided data including file information
   */
  async update(id: string, data: any) {
    const { tags, ...updateData } = data;

    // Handle form-data conversions for update
    if (updateData.price !== undefined) updateData.price = this.parseFloatSafe(updateData.price);
    if (updateData.discountedPrice !== undefined)
      updateData.discountedPrice = this.parseFloatSafe(updateData.discountedPrice);
    if (updateData.duration !== undefined)
      updateData.duration = this.parseIntSafe(updateData.duration);
    if (updateData.captionsAvailable !== undefined)
      updateData.captionsAvailable = this.parseBooleanSafe(updateData.captionsAvailable);
    if (updateData.isFeatured !== undefined)
      updateData.isFeatured = this.parseBooleanSafe(updateData.isFeatured);

    // Handle array fields from form-data
    updateData.attachments = this.parseArraySafe(updateData.attachments);
    updateData.requirementsList = this.parseArraySafe(updateData.requirements);
    updateData.learningOutcomesList = this.parseArraySafe(updateData.learningOutcomes);
    updateData.targetAudience = this.parseArraySafe(updateData.targetAudience);

    // Handle tags update if provided
    const parsedTags = this.parseArraySafe(tags);
    if (parsedTags) {
      // First, remove existing tags
      await this.prisma.courseTag.deleteMany({
        where: { courseId: id },
      });

      // Then add new tags
      updateData.tags = {
        create: parsedTags.map((tagName: string) => ({
          tag: {
            connectOrCreate: {
              where: { name: tagName },
              create: { name: tagName },
            },
          },
        })),
      };
    }

    return this.prisma.course.update({
      where: { id },
      data: updateData,
      include: {
        instructor: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profile: { select: { avatarUrl: true } },
          },
        },
        category: true,
        tags: { include: { tag: true } },
      },
    });
  }

  /**
   * Updates the status of a course
   */
  async updateStatus(id: string, status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED') {
    return this.prisma.course.update({
      where: { id },
      data: { status },
    });
  }

  // ────────────── GET COURSE WITH DETAILS ──────────────
  /**
   * Retrieves detailed course information including instructor, category, tags, sections, reviews, and enrollments
   */
  async getCourseWithDetails(courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        instructor: {
          include: {
            profile: { select: { avatarUrl: true, bio: true } },
            instructorProfile: {
              include: { achievements: true, skills: { include: { skill: true } } },
            },
          },
        },
        category: true,
        tags: { include: { tag: true } },
        sections: {
          include: {
            topics: true,
          },
          orderBy: { orderIndex: 'asc' },
        },
        reviews: true,
        enrollments: true,
      },
    });

    if (!course) return null;

    // Transform tags and include media information
    return {
      ...course,
      tags: course.tags.map((ct) => ct.tag),
      // Ensure media object exists
      media: (course as any).media || {},
    };
  }

  // ────────────── FIND COURSE BY NAME/SLUG ──────────────
  /**
   * Finds a course by its name/slug (title) - case-insensitive search
   */
  async findBySlugOrName(slugOrName: string) {
    // First try to find by ID (if it looks like an ID)
    const courseById = await this.prisma.course.findUnique({
      where: { id: slugOrName },
      include: {
        instructor: {
          include: {
            profile: { select: { avatarUrl: true, bio: true } },
            instructorProfile: {
              include: { achievements: true, skills: { include: { skill: true } } },
            },
          },
        },
        category: true,
        tags: { include: { tag: true } },
        sections: {
          include: {
            topics: true,
          },
          orderBy: { orderIndex: 'asc' },
        },
        reviews: true,
        enrollments: true,
      },
    });

    if (courseById) {
      return {
        ...courseById,
        tags: courseById.tags.map((ct) => ct.tag),
        media: (courseById as any).media || {},
        sections: courseById.sections.map((section: any) => ({
          ...section,
          topics: section.topics.map((topic: any) => {
            const topicCopy = { ...topic };
            delete topicCopy.videoUrl;
            return topicCopy;
          }),
        })),
      };
    }

    // If not found by ID, try to find by slug
    const courseBySlug = await this.prisma.course.findUnique({
      where: { slug: slugOrName },
      include: {
        instructor: {
          include: {
            profile: { select: { avatarUrl: true, bio: true } },
            instructorProfile: {
              include: { achievements: true, skills: { include: { skill: true } } },
            },
          },
        },
        category: true,
        tags: { include: { tag: true } },
        sections: {
          include: {
            topics: true,
          },
          orderBy: { orderIndex: 'asc' },
        },
        reviews: true,
        enrollments: true,
      },
    });

    if (courseBySlug) {
      return {
        ...courseBySlug,
        tags: courseBySlug.tags.map((ct) => ct.tag),
        media: (courseBySlug as any).media || {},
        sections: courseBySlug.sections.map((section: any) => ({
          ...section,
          topics: section.topics.map((topic: any) => {
            const topicCopy = { ...topic };
            delete topicCopy.videoUrl;
            return topicCopy;
          }),
        })),
      };
    }

    // If not found by slug, try to find by title (case-insensitive, partial match)
    const courseByTitle = await this.prisma.course.findFirst({
      where: {
        title: {
          contains: slugOrName,
          mode: 'insensitive',
        },
      },
      include: {
        instructor: {
          include: {
            profile: { select: { avatarUrl: true, bio: true } },
            instructorProfile: {
              include: { achievements: true, skills: { include: { skill: true } } },
            },
          },
        },
        category: true,
        tags: { include: { tag: true } },
        sections: {
          include: {
            topics: true,
          },
          orderBy: { orderIndex: 'asc' },
        },
        reviews: true,
        enrollments: true,
      },
    });

    if (!courseByTitle) return null;

    return {
      ...courseByTitle,
      tags: courseByTitle.tags.map((ct) => ct.tag),
      media: (courseByTitle as any).media || {},
      sections: courseByTitle.sections.map((section: any) => ({
        ...section,
        topics: section.topics.map((topic: any) => {
          const topicCopy = { ...topic };
          delete topicCopy.videoUrl;
          return topicCopy;
        }),
      })),
    };
  }

  // ────────────── GET COURSE CURRICULUM ──────────────
  /**
   * Retrieves the course curriculum with sections and topics in proper order by slug
   */
  async getCourseCurriculum(slug: string) {
    return this.prisma.course.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true, // <-- Add slug to the select statement
        title: true,
        description: true,
        sections: {
          orderBy: { orderIndex: 'asc' },
          select: {
            id: true,
            title: true,
            description: true,
            orderIndex: true,
            topics: {
              orderBy: { orderIndex: 'asc' },
              select: {
                id: true,
                title: true,
                description: true,
                videoUrl: true,
                durationSeconds: true,
                orderIndex: true,
                isFree: true,
                attachments: true,
              } as any,
            },
          } as any,
        },
      },
    }) as any;
  }

  /**
   * Retrieves the course curriculum with sections, topics, and assessments in proper order
   */
  async getCourseCurriculumWithAssessments(courseId: string) {
    const course = (await this.prisma.course.findUnique({
      where: { id: courseId },
      select: {
        id: true,
        title: true,
        description: true,
        sections: {
          orderBy: { orderIndex: 'asc' },
          select: {
            id: true,
            title: true,
            description: true,
            orderIndex: true,
            topics: {
              orderBy: { orderIndex: 'asc' },
              select: {
                id: true,
                title: true,
                description: true,
                videoUrl: true,
                durationSeconds: true,
                orderIndex: true,
                isFree: true,
                attachments: true,
              } as any,
            },
            assessment: {
              select: {
                id: true,
                type: true,
                title: true,
                description: true,
                instructions: true,
                questions: true,
                timeLimit: true,
                passingScore: true,
                maxAttempts: true,
                isAutoGraded: true,
                attachments: true,
                maxFileSize: true,
                allowedFileTypes: true,
                dueDate: true,
                totalPoints: true,
                createdAt: true,
                updatedAt: true,
              } as any,
            },
          } as any,
        },
      },
    })) as any;

    return course;
  }

  // ────────────── GET COURSE INSTRUCTOR ──────────────
  /**
   * Retrieves detailed instructor information for a specific course
   */
  async getCourseInstructor(courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: {
        instructor: {
          include: {
            instructorProfile: {
              include: {
                achievements: {
                  orderBy: { orderIndex: 'asc' },
                  select: { description: true, orderIndex: true },
                },
                skills: { include: { skill: { select: { id: true, name: true } } } },
              },
            },
            profile: { select: { avatarUrl: true, bio: true } },
          },
        },
      },
    });

    if (!course?.instructor) return null;

    const transformedInstructor = {
      id: course.instructor.id,
      firstName: course.instructor.firstName,
      lastName: course.instructor.lastName,
      email: course.instructor.email,
      profile: course.instructor.profile,
      instructorProfile: course.instructor.instructorProfile
        ? {
            headline: course.instructor.instructorProfile.headline,
            bio: course.instructor.instructorProfile.bio,
            totalStudents: course.instructor.instructorProfile.totalStudents,
            totalCoursesCreated: course.instructor.instructorProfile.totalCoursesCreated,
            averageRating: course.instructor.instructorProfile.averageRating,
            ratingCount: course.instructor.instructorProfile.ratingCount,
          }
        : null,
      achievements: course.instructor.instructorProfile?.achievements || [],
      skills: course.instructor.instructorProfile?.skills.map((s) => s.skill) || [],
    };

    return transformedInstructor;
  }

  /**
   * Retrieves detailed instructor information for a specific course by slug
   */
  async getCourseInstructorBySlug(slug: string) {
    const course = await this.prisma.course.findUnique({
      where: { slug },
      select: {
        instructor: {
          include: {
            instructorProfile: {
              include: {
                achievements: {
                  orderBy: { orderIndex: 'asc' },
                  select: { description: true, orderIndex: true },
                },
                skills: { include: { skill: { select: { id: true, name: true } } } },
              },
            },
            profile: { select: { avatarUrl: true, bio: true } },
          },
        },
      },
    });

    if (!course?.instructor) return null;

    const transformedInstructor = {
      id: course.instructor.id,
      firstName: course.instructor.firstName,
      lastName: course.instructor.lastName,
      email: course.instructor.email,
      profile: course.instructor.profile,
      instructorProfile: course.instructor.instructorProfile
        ? {
            headline: course.instructor.instructorProfile.headline,
            bio: course.instructor.instructorProfile.bio,
            totalStudents: course.instructor.instructorProfile.totalStudents,
            totalCoursesCreated: course.instructor.instructorProfile.totalCoursesCreated,
            averageRating: course.instructor.instructorProfile.averageRating,
            ratingCount: course.instructor.instructorProfile.ratingCount,
          }
        : null,
      achievements: course.instructor.instructorProfile?.achievements || [],
      skills: course.instructor.instructorProfile?.skills.map((s) => s.skill) || [],
    };

    return transformedInstructor;
  }

  // ────────────── GET COURSE REVIEWS ──────────────
  /**
   * Retrieves paginated reviews for a course with user information
   */
  async getCourseReviews(courseId: string, page: number, limit: number, rating?: number) {
    // Ensure page and limit are valid numbers
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(Number(limit) || 10, 100));

    const skip = (currentPage - 1) * pageSize;

    const where: any = { courseId };
    if (rating !== undefined) {
      where.rating = rating;
    }

    const [reviews, total] = await Promise.all([
      this.prisma.review.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          rating: true,
          comment: true,
          isVerifiedBuyer: true,
          helpfulCount: true,
          createdAt: true,
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profile: { select: { avatarUrl: true } },
            },
          },
        },
      }),
      this.prisma.review.count({ where }),
    ]);

    return {
      reviews,
      pagination: { page: currentPage, limit: pageSize, total, pages: Math.ceil(total / pageSize) },
    };
  }

  /**
   * Retrieves paginated reviews for a course by slug with user information
   */
  async getCourseReviewsBySlug(
    slug: string,
    page: number = 1,
    limit: number = 10,
    rating?: number,
  ) {
    const course = await this.prisma.course.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    const skip = (page - 1) * limit;

    // Build the where clause conditionally
    const whereCondition: any = {
      courseId: course.id,
    };

    // Only add rating filter if it's provided and is a valid number (1-5)
    if (rating !== undefined && rating !== null) {
      const numericRating = Number(rating);
      if (numericRating >= 1 && numericRating <= 5) {
        whereCondition.rating = numericRating;
      }
    }

    // Get reviews with pagination
    const [reviews, total] = await Promise.all([
      this.prisma.review.findMany({
        where: whereCondition,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              profile: { select: { avatarUrl: true } },
            },
          },
          course: {
            select: {
              slug: true,
              title: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.review.count({
        where: whereCondition, // Use the same condition for count
      }),
    ]);

    const totalPages = Math.ceil(total / limit);
    const hasNext = page < totalPages;
    const hasPrev = page > 1;

    return {
      reviews,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        hasNext,
        hasPrev,
      },
    };
  }
  // ────────────── GET COURSE META ──────────────
  /**
   * Retrieves aggregated course metrics and metadata
   */
  async getCourseMeta(courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        sections: { include: { topics: { select: { durationSeconds: true } } } },
        reviews: { select: { rating: true } },
        enrollments: true,
      },
    });

    if (!course) return null;

    const totalDurationMinutes = Math.round(
      course.sections.reduce(
        (sectionSum, section) =>
          sectionSum +
          section.topics.reduce((topicSum, topic) => topicSum + (topic.durationSeconds || 0), 0),
        0,
      ) / 60,
    );

    const averageRating =
      course.reviews.length > 0
        ? course.reviews.reduce((sum, r) => sum + r.rating, 0) / course.reviews.length
        : 0;

    const totalLectures = course.sections.reduce((sum, section) => sum + section.topics.length, 0);

    return {
      totalStudents: course.enrollments.length,
      totalLectures,
      totalDurationMinutes,
      averageRating: parseFloat(averageRating.toFixed(1)),
      ratingCount: course.reviews.length,
      level: course.level,
      price: course.price,
      discountedPrice: course.discountedPrice,
      isFeatured: (course as any).isFeatured ?? false,
      duration: (course as any).duration ?? null,
    };
  }

  /**
   * Retrieves aggregated course metrics and metadata by slug
   */
  async getCourseMetaBySlug(slug: string) {
    const course = await this.prisma.course.findUnique({
      where: { slug },
      include: {
        sections: { include: { topics: { select: { durationSeconds: true } } } },
        reviews: { select: { rating: true } },
        enrollments: true,
      },
    });

    if (!course) return null;

    const totalDurationMinutes = Math.round(
      course.sections.reduce(
        (sectionSum, section) =>
          sectionSum +
          section.topics.reduce((topicSum, topic) => topicSum + (topic.durationSeconds || 0), 0),
        0,
      ) / 60,
    );

    const averageRating =
      course.reviews.length > 0
        ? course.reviews.reduce((sum, r) => sum + r.rating, 0) / course.reviews.length
        : 0;

    const totalLectures = course.sections.reduce((sum, section) => sum + section.topics.length, 0);

    return {
      totalStudents: course.enrollments.length,
      totalLectures,
      totalDurationMinutes,
      averageRating: parseFloat(averageRating.toFixed(1)),
      ratingCount: course.reviews.length,
      level: course.level,
      price: course.price,
      discountedPrice: course.discountedPrice,
      isFeatured: (course as any).isFeatured ?? false,
      duration: (course as any).duration ?? null,
    };
  }

  // ────────────── GET FULL COURSE DATA ──────────────
  /**
   * Retrieves complete course data including all related information
   */
  async getFullCourseData(courseId: string) {
    // First get the course to extract its slug
    const courseForSlug = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { slug: true },
    });

    if (!courseForSlug) return null;

    const slug = courseForSlug.slug;
    if (!slug) return null;

    const [course, curriculum, instructor, reviews, meta] = await Promise.all([
      this.getCourseWithDetails(courseId),
      this.getCourseCurriculum(slug),
      this.getCourseInstructor(courseId),
      this.getCourseReviews(courseId, 1, 10),
      this.getCourseMeta(courseId),
    ]);

    if (!course) return null;

    return {
      course: this.transformCourseWithDetails(course),
      curriculum,
      instructor,
      reviews,
      meta,
    };
  }

  /**
   * Retrieves full course data by slug
   */
  async getFullCourseDataBySlug(slug: string) {
    const course = await this.findBySlug(slug);
    if (!course) return null;

    const courseId = course.id;

    const [courseWithDetails, curriculum, instructor, reviews, meta] = await Promise.all([
      this.getCourseWithDetails(courseId),
      this.getCourseCurriculum(slug),
      this.getCourseInstructor(courseId),
      this.getCourseReviews(courseId, 1, 10),
      this.getCourseMeta(courseId),
    ]);

    return {
      course: this.transformCourseWithDetails(courseWithDetails),
      curriculum,
      instructor,
      reviews,
      meta,
    };
  }

  /**
   * Retrieves full course data by slug or name with assessments in sections
   */
  async getFullCourseDataBySlugOrName(slugOrName: string) {
    const course = await this.findBySlugOrName(slugOrName);
    if (!course) return null;

    const courseId = course.id;

    const [courseWithDetails, curriculum, instructor, reviews, meta] = await Promise.all([
      this.getCourseWithDetails(courseId),
      this.getCourseCurriculumWithAssessments(courseId),
      this.getCourseInstructor(courseId),
      this.getCourseReviews(courseId, 1, 10),
      this.getCourseMeta(courseId),
    ]);

    return {
      course: this.transformCourseWithDetails(courseWithDetails),
      curriculum: {
        id: curriculum.id,
        title: curriculum.title,
        description: curriculum.description,
        sections: curriculum.sections.map((section: any) => ({
          id: section.id,
          title: section.title,
          description: section.description,
          orderIndex: section.orderIndex,
          topics: section.topics,
          assessment: section.assessment || null,
        })),
      },
      instructor,
      reviews,
      meta,
    };
  }

  // ────────────── GET OVERVIEW BY SLUG ──────────────
  /**
   * Retrieves course overview information by slug
   */
  async getOverviewBySlug(slug: string) {
    return this.prisma.course.findUnique({
      where: { slug },
      include: {
        instructor: { select: { id: true, firstName: true, lastName: true, email: true } },
        sections: { select: { id: true } },
        tags: { include: { tag: true } },
        reviews: {
          include: {
            user: {
              include: {
                profile: { select: { avatarUrl: true } },
              },
            },
            _count: { select: { helpfulness: true } },
          },
        },
        objectives: { orderBy: { orderIndex: 'asc' } },
        requirements: { orderBy: { orderIndex: 'asc' } } as any,
        previews: true,
        _count: {
          select: {
            sections: true,
            reviews: true,
            enrollments: true,
          },
        },
      },
    }) as Promise<any>; // Type assertion to fix TypeScript inference issues
  }

  // ────────────── GET CONTENT BY SLUG ──────────────
  /**
   * Retrieves course content structure with sections and topics by slug
   */
  async getContentBySlug(slug: string) {
    return this.prisma.course.findUnique({
      where: { slug },
      include: {
        sections: {
          include: { topics: true },
          orderBy: { orderIndex: 'asc' },
        },
        tags: { include: { tag: true } },
      },
    });
  }

  // ────────────── HELPER: TRANSFORM COURSE ──────────────
  /**
   * Transforms course data to include calculated fields and formatted information
   */
  private transformCourseWithDetails(course: any) {
    const totalDurationMinutes = Math.round(
      course.sections.reduce(
        (sectionSum: number, section: any) =>
          sectionSum +
          section.topics.reduce(
            (topicSum: number, topic: any) => topicSum + (topic.durationSeconds || 0),
            0,
          ),
        0,
      ) / 60,
    );
    const totalLectures = course.sections.reduce(
      (sum: number, section: any) => sum + section.topics.length,
      0,
    );
    const averageRating =
      course.reviews?.length > 0
        ? course.reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / course.reviews.length
        : 0;

    return {
      id: course.id,
      title: course.title,
      description: course.description,
      introVideoUrl: course.introVideoUrl,
      promoVideoUrl: course.promoVideoUrl,
      thumbnailUrl: course.thumbnailUrl,
      certificateTemplateUrl: course.certificateTemplateUrl,
      attachments: course.attachments || [],
      media: course.media || {},
      status: course.status,
      price: course.price,
      discountedPrice: course.discountedPrice,
      level: course.level,
      language: course.language,
      captionsAvailable: course.captionsAvailable,
      isFeatured: course.isFeatured,
      duration: course.duration,
      requirements: (course as any).requirementsList || [],
      learningOutcomes: (course as any).learningOutcomesList || [],
      targetAudience: (course as any).targetAudience || [],
      totalDurationMinutes,
      totalLectures,
      averageRating: parseFloat(averageRating.toFixed(1)),
      ratingCount: course.reviews?.length || 0,
      totalStudents: course.enrollments?.length || 0,
      lastUpdated: course.updatedAt,
      instructor: course.instructor,
      category: course.category,
      tags: course.tags,
    };
  }

  // ────────────── EXISTING METHODS ──────────────
  /**
   * Retrieves course overview information (legacy method)
   */
  async getOverview(id: string) {
    return this.prisma.course.findUnique({
      where: { id },
      include: {
        instructor: { select: { id: true, firstName: true, lastName: true, email: true } },
        sections: { select: { id: true } },
        tags: { include: { tag: true } },
        reviews: {
          include: {
            user: {
              include: {
                profile: { select: { avatarUrl: true } },
              },
            },
            _count: { select: { helpfulness: true } },
          },
        },
        objectives: { orderBy: { orderIndex: 'asc' } },
        requirements: { orderBy: { orderIndex: 'asc' } } as any,
        previews: true,
        _count: {
          select: {
            sections: true,
            reviews: true,
            enrollments: true,
          },
        },
      },
    }) as Promise<any>; // Type assertion to fix TypeScript inference issues
  }

  /**
   * Retrieves course content structure with sections and topics
   */
  async getContent(id: string) {
    return this.prisma.course.findUnique({
      where: { id },
      include: {
        sections: {
          include: { topics: true },
          orderBy: { orderIndex: 'asc' },
        },
        tags: { include: { tag: true } },
      },
    });
  }

  /**
   * Updates course media information
   */
  async updateMediaInfo(courseId: string, mediaUpdates: any) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { media: true } as any, // Type assertion until Prisma client is regenerated
    });

    if (!course) {
      throw new Error('Course not found');
    }

    // Fix the spread operator error by using type casting
    const currentMedia = ((course as any).media as CourseMedia) || {};
    const updatedMedia = {
      ...currentMedia,
      ...mediaUpdates,
    };

    return this.prisma.course.update({
      where: { id: courseId },
      data: { media: updatedMedia } as any, // Type assertion until Prisma client is regenerated
    });
  }

  // ────────────── HELPER METHODS FOR FORM-DATA PARSING ──────────────

  /**
   * Safely parse float values from form-data strings
   */
  private parseFloatSafe(value: any): number | null {
    if (value === undefined || value === null || value === '') return null;
    const parsed = parseFloat(value);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * Safely parse integer values from form-data strings
   */
  private parseIntSafe(value: any): number | null {
    if (value === undefined || value === null || value === '') return null;
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * Safely parse boolean values from form-data strings
   */
  private parseBooleanSafe(value: any): boolean {
    if (value === undefined || value === null) return false;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      return value.toLowerCase() === 'true' || value === '1';
    }
    return Boolean(value);
  }

  /**
   * Safely parse array values from form-data (handles JSON strings and arrays)
   */
  private parseArraySafe(value: any): string[] {
    if (value === undefined || value === null) return [];

    // If it's already an array, return it
    if (Array.isArray(value)) return value;

    // If it's a string, try to parse as JSON
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch (error) {
        // If JSON parsing fails, treat as single item array
        return [value];
      }
    }

    // For other types, wrap in array
    return [value];
  }
}
