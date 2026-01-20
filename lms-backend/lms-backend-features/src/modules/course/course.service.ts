import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CourseRepository } from './course.repository';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateCourseDto, UpdateCourseDto, CreateReviewDto } from './dto';
import { successResponse } from '../../lib/utils';
import { CategoryService } from '../category/category.service';
import { GetAllCoursesResponseDto } from './dto/course-response.dto';

// Define CourseMedia interface to fix TypeScript errors
export interface CourseMedia {
  thumbnail?: any;
  promoVideo?: any;
  attachments?: any[];
  certificateTemplate?: any;
  [key: string]: any;
}

// Define a type for course with slug
export interface CourseWithSlug {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  status: string;
  price: number;
  discountedPrice: number;
  level: string;
  language: string;
  [key: string]: any;
}

// Interface for instructor response
export interface InstructorResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profile?: {
    bio?: string;
    avatarUrl?: string;
  };
  instructorProfile?: {
    headline?: string;
    bio?: string;
    totalStudents?: number;
    totalCoursesCreated?: number;
    averageRating?: number;
    ratingCount?: number;
  };
  achievements?: any[];
  skills?: any[];
  courses?: CourseWithSlug[]; // Make courses optional
}

@Injectable()
export class CourseService {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly prisma: PrismaService,
    private readonly categoryService: CategoryService,
  ) {}
  /**
   * Helper method to ensure course has slug field and guarantee order (id then slug)
   */
  private ensureCourseHasSlug(course: any): any {
    if (!course) return course;

    // Get the slug value
    const slug = course.slug;

    // Check if slug is undefined, null, empty string, or the string "undefined"
    if (slug === undefined || slug === null || slug === '' || slug === 'undefined') {
      console.warn(`Course ${course.id} has no valid slug value! Current value: "${slug}"`);

      // Create a new object with id and slug first
      const result: any = {
        id: course.id,
        slug: this.generateSlugFromTitle(course.title) || course.id, // Generate proper slug
      };

      // Add all other properties
      Object.keys(course).forEach((key) => {
        if (key !== 'id' && key !== 'slug') {
          result[key] = course[key];
        }
      });

      return result;
    }

    // If slug is valid, just ensure it's in the right position
    const result: any = {
      id: course.id,
      slug: slug,
    };

    // Add all other properties
    Object.keys(course).forEach((key) => {
      if (key !== 'id' && key !== 'slug') {
        result[key] = course[key];
      }
    });

    return result;
  }

  private generateSlugFromTitle(title: string): string {
    if (!title) return '';
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single
      .trim()
      .substring(0, 100); // Limit length
  }
  /**
   * Helper method to ensure array of courses have slug field
   */
  private ensureCoursesHaveSlug(courses: any[]): any[] {
    if (!courses || !Array.isArray(courses)) return courses;

    return courses.map((course) => this.ensureCourseHasSlug(course));
  }

  /**
   * Creates a new course with the provided data and files
   * Requires authenticated instructor - instructor ID is extracted from JWT token
   */
  async create(
    createCourseDto: CreateCourseDto,
    files?: {
      thumbnail?: Express.Multer.File[];
      promoVideo?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
      certificateTemplate?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
    instructorId?: string,
  ) {
    try {
      // Validate instructor ID is provided (from authenticated user)
      if (!instructorId) {
        throw new BadRequestException(
          'Instructor ID is required. Please ensure you are authenticated.',
        );
      }

      // Validate that the user is an instructor
      const instructor = await this.courseRepository.findInstructorById(instructorId);
      if (!instructor) {
        throw new BadRequestException(
          'User is not authorized to create courses. Only instructors can create courses.',
        );
      }

      // Validate category exists (categoryId is now required)
      const categoryExists = await this.categoryService.validateCategoryExists(
        createCourseDto.categoryId,
      );
      if (!categoryExists) {
        throw new BadRequestException(`Category with ID ${createCourseDto.categoryId} not found`);
      }

      // Process uploaded files
      const fileData = this.processFiles(files);

      // Merge course data with file data and instructor ID
      const courseData = {
        ...createCourseDto,
        instructorId,
        ...fileData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const course = await this.courseRepository.create(courseData);

      // Ensure course has slug
      const courseWithSlug = this.ensureCourseHasSlug(course);

      return successResponse('Course created successfully', courseWithSlug);
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(error.message || 'Failed to create course');
    }
  }

  /**
   * Updates an existing course with the provided data and files
   */
  async update(
    slug: string,
    updateCourseDto: UpdateCourseDto,
    files?: {
      thumbnail?: Express.Multer.File[];
      promoVideo?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
      certificateTemplate?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ) {
    const course = await this.courseRepository.findBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Process uploaded files if any
    if (files && this.hasFiles(files)) {
      const fileData = this.processFiles(files);
      Object.assign(updateCourseDto, fileData);
    }

    // Add updated timestamp
    const updateData = {
      ...updateCourseDto,
      updatedAt: new Date(),
    };

    const updated = await this.courseRepository.updateBySlug(slug, updateData);

    // Ensure updated course has slug
    const updatedWithSlug = this.ensureCourseHasSlug(updated);

    return successResponse('Course updated successfully', updatedWithSlug);
  }

  /**
   * Processes uploaded files and returns file metadata
   */
  private processFiles(
    files?: {
      thumbnail?: Express.Multer.File[];
      promoVideo?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
      certificateTemplate?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ): any {
    if (!files || !this.hasFiles(files)) {
      return {};
    }

    const fileData: any = {
      media: {},
    };

    // Process thumbnail
    if (files.thumbnail && files.thumbnail.length > 0) {
      const file = files.thumbnail[0];
      const fileUrl = `/uploads/courses/${file.filename}`;
      fileData.thumbnailUrl = fileUrl;
      fileData.media.thumbnail = {
        url: fileUrl,
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype,
      };
    }

    // Process promo video
    if (files.promoVideo && files.promoVideo.length > 0) {
      const file = files.promoVideo[0];
      const fileUrl = `/uploads/courses/${file.filename}`;
      fileData.promoVideoUrl = fileUrl;
      fileData.media.promoVideo = {
        url: fileUrl,
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype,
        duration: null, // You can extract duration later if needed
      };
    }

    // Process certificate template
    if (files.certificateTemplate && files.certificateTemplate.length > 0) {
      const file = files.certificateTemplate[0];
      const fileUrl = `/uploads/courses/${file.filename}`;
      fileData.certificateTemplateUrl = fileUrl;
      fileData.media.certificateTemplate = {
        url: fileUrl,
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype,
      };
    }

    // Process attachments
    if (files.attachments && files.attachments.length > 0) {
      fileData.attachments = [];
      fileData.media.attachments = [];

      files.attachments.forEach((file) => {
        const fileUrl = `/uploads/courses/${file.filename}`;
        fileData.attachments.push(fileUrl);
        fileData.media.attachments.push({
          url: fileUrl,
          filename: file.filename,
          originalName: file.originalname,
          size: file.size,
          mimetype: file.mimetype,
        });
      });
    }

    return fileData;
  }

  /**
   * Helper method to check if files object has any files
   */
  private hasFiles(
    files: {
      thumbnail?: Express.Multer.File[];
      promoVideo?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
      certificateTemplate?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ): boolean {
    return !!(
      files.thumbnail?.length ||
      files.promoVideo?.length ||
      files.attachments?.length ||
      files.certificateTemplate?.length
    );
  }

  /**
   * Publishes a course by updating its status to 'PUBLISHED'
   */
  async publish(slug: string) {
    const course = await this.courseRepository.findBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Check if course has required fields for publishing
    const validationError = this.validateCourseForPublishing(course);
    if (validationError) {
      throw new BadRequestException(validationError);
    }

    const updated = await this.courseRepository.updateStatusBySlug(slug, 'PUBLISHED');

    // Ensure updated course has slug
    const updatedWithSlug = this.ensureCourseHasSlug(updated);

    return successResponse('Course published successfully', updatedWithSlug);
  }

  /**
   * Validates if a course has all required fields for publishing
   */
  private validateCourseForPublishing(course: any): string | null {
    const requiredFields = [
      'title',
      'description',
      'instructorId',
      'category',
      'price',
      'thumbnailUrl',
    ];

    const missingFields = requiredFields.filter((field) => !course[field]);

    if (missingFields.length > 0) {
      return `Course cannot be published. Missing required fields: ${missingFields.join(', ')}`;
    }

    // Check if course has at least one section and topic
    if (!course.sections || course.sections.length === 0) {
      return 'Course must have at least one section with topics before publishing';
    }

    const hasTopics = course.sections.some(
      (section) => section.topics && section.topics.length > 0,
    );

    if (!hasTopics) {
      return 'Course must have at least one topic before publishing';
    }

    return null;
  }

  /**
   * Retrieves detailed information for a specific course by slug
   */
  async getCourse(slug: string) {
    const course = await this.courseRepository.findBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Calculate average rating from reviews
    let averageRatings = 0;
    if (course.reviews && course.reviews.length > 0) {
      const totalRating = course.reviews.reduce(
        (sum: number, review: any) => sum + review.rating,
        0,
      );
      averageRatings = parseFloat((totalRating / course.reviews.length).toFixed(2));
    }

    // Ensure course has slug
    const courseWithSlug = this.ensureCourseHasSlug(course);

    // Return response with averageRatings field after message
    return {
      success: true,
      message: 'Course information retrieved successfully',
      averageRatings,
      data: courseWithSlug,
    };
  }

  /**
   * Retrieves the curriculum for a specific course by slug
   */
  async getCurriculum(slug: string) {
    const curriculum = await this.courseRepository.getCourseCurriculum(slug);
    if (!curriculum) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Ensure curriculum has slug
    const curriculumWithSlug = this.ensureCourseHasSlug(curriculum);

    return successResponse('Course curriculum retrieved successfully', curriculumWithSlug);
  }

  /**
   * Retrieves instructor information for a specific course by slug
   */
  async getInstructor(slug: string) {
    const instructor = await this.courseRepository.getCourseInstructorBySlug(slug);
    if (!instructor) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Type assertion to handle the instructor data
    const instructorData = instructor as InstructorResponse;

    // Process courses if they exist to ensure each includes slug
    if (instructorData.courses && Array.isArray(instructorData.courses)) {
      instructorData.courses = this.ensureCoursesHaveSlug(instructorData.courses);
    }

    return successResponse('Instructor information retrieved successfully', instructorData);
  }

  /**
   * Retrieves paginated reviews for a specific course by slug
   */
/**
 * Retrieves ALL reviews for a specific course by slug (pagination and filtering removed)
 */
async getReviews(slug: string) {
  // 1. Get the course to ensure it exists and to fetch its reviews
  const course = await this.courseRepository.findBySlug(slug);
  if (!course) {
    throw new NotFoundException(`Course with slug "${slug}" not found`);
  }

  // 2. Assuming the repository method now fetches ALL reviews without pagination/filtering
  // You may need to adjust your CourseRepository method to return all reviews associated with the course.
  // For this example, we'll assume we get the reviews directly from the course object if the repository fetched them.
  // If your repository has a specific getCourseReviewsBySlug method, you must update it too.

  const reviewsData: any = await this.courseRepository.getCourseReviewsBySlug(slug);

  if (!reviewsData || !reviewsData.reviews) {
    throw new NotFoundException(`No reviews found for course with slug "${slug}"`);
  }

  // Add course slug to each review response
  const reviewsWithSlug = reviewsData.reviews.map((review) => ({
    ...review,
    courseSlug: slug,
  }));

  // Return only the list of reviews
  return {
    success: true,
    message: 'Course reviews retrieved successfully',
    reviews: reviewsWithSlug,
  };
}
  /**
   * Retrieves metadata for a specific course by slug
   */
  async getMeta(slug: string) {
    const meta = await this.courseRepository.getCourseMetaBySlug(slug);
    if (!meta) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Ensure meta has slug
    const metaWithSlug = this.ensureCourseHasSlug(meta);

    return successResponse('Course metadata retrieved successfully', metaWithSlug);
  }

  /**
   * Retrieves complete course data including all related information by slug
   */
  async getFullCourse(slug: string) {
    const fullCourse = await this.courseRepository.getFullCourseDataBySlug(slug);
    if (!fullCourse) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Ensure full course has slug
    const fullCourseWithSlug = this.ensureCourseHasSlug(fullCourse);

    return successResponse('Complete course data retrieved successfully', fullCourseWithSlug);
  }

  /**
   * Retrieves full course data by slug with assessments included in sections
   */
  async getFullCourseBySlugOrName(slugOrName: string) {
    const fullCourse = await this.courseRepository.getFullCourseDataBySlugOrName(slugOrName);
    if (!fullCourse) {
      throw new NotFoundException(`Course with name/slug "${slugOrName}" not found`);
    }

    // Remove duplicate instructor info from course object (it's already in the instructor section)
    const { instructor: courseInstructor, ...courseData } = fullCourse.course;

    // Ensure course data has slug
    const courseDataWithSlug = this.ensureCourseHasSlug(courseData);

    return successResponse('Complete course data retrieved successfully', {
      ...fullCourse,
      course: courseDataWithSlug,
    });
  }

  /**
   * Retrieves course information by slug or name
   * Tries to find by ID first, then by title (case-insensitive)
   */
  async getCourseBySlugOrName(slugOrName: string) {
    const course = await this.courseRepository.findBySlugOrName(slugOrName);
    if (!course) {
      throw new NotFoundException(`Course with name/slug "${slugOrName}" not found`);
    }

    // Ensure course has slug
    const courseWithSlug = this.ensureCourseHasSlug(course);

    return successResponse('Course information retrieved successfully', courseWithSlug);
  }

  /**
   * Retrieves all courses with optional pagination and filtering
   * Note: category filtering still uses category ID
   */
  async getAllCourses(
    page: number = 1,
    limit: number = 10,
    filters?: any,
  ): Promise<GetAllCoursesResponseDto> {
    // Validate pagination parameters
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(Number(limit) || 10, 100));

    const result = await this.courseRepository.findAllCourses(currentPage, pageSize, filters);

    // Ensure each course in the result includes slug (already doing this)
    if (result.courses && Array.isArray(result.courses)) {
      result.courses = this.ensureCoursesHaveSlug(result.courses);
    }

    return result;
  }

  /**
   * Search courses by category name
   */
  async searchByCategoryName(
    categoryName: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<GetAllCoursesResponseDto> {
    if (!categoryName || categoryName.trim().length === 0) {
      throw new BadRequestException('Category name is required');
    }

    // Validate pagination parameters
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(Number(limit) || 10, 100));

    const result = await this.courseRepository.searchByCategoryName(
      categoryName.trim(),
      currentPage,
      pageSize,
    );

    // Ensure each course in the result includes slug (already doing this)
    if (result.courses && Array.isArray(result.courses)) {
      result.courses = this.ensureCoursesHaveSlug(result.courses);
    }

    return result;
  }

  /**
   * Search courses by course name/title
   */
  async searchByCourseName(
    searchQuery: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<GetAllCoursesResponseDto> {
    if (!searchQuery || searchQuery.trim().length === 0) {
      throw new BadRequestException('Search query is required');
    }

    // Validate pagination parameters
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(Number(limit) || 10, 100));

    const result = await this.courseRepository.searchByCourseName(
      searchQuery.trim(),
      currentPage,
      pageSize,
    );

    // Ensure each course in the result includes slug (already doing this)
    if (result.courses && Array.isArray(result.courses)) {
      result.courses = this.ensureCoursesHaveSlug(result.courses);
    }

    return result;
  }

  /**
   * Retrieves overview information for a specific course by slug
   */
  /**
/**
 * Retrieves overview information for a specific course by slug, limited to specific fields.
 */
  async getOverview(slug: string) {
    const course: any = await this.courseRepository.getOverviewBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Calculate total duration from all topics
    let totalDurationSeconds = 0;
    if (course.sections) {
      course.sections.forEach((section) => {
        if (section.topics) {
          section.topics.forEach((topic) => {
            totalDurationSeconds += topic.durationSeconds || 0;
          });
        }
      });
    }

    // Calculate total lectures count
    const totalLectures =
      course.sections?.reduce((sum, section) => sum + (section._count?.topics || 0), 0) || 0;

    // Format tags to include only id and name
    const tags =
      course.tags?.map((courseTag) => ({
        id: courseTag.tag.id,
        name: courseTag.tag.name,
      })) || [];

    // Construct the stripped-down overview response
    const overview = {
      // Required fields: ID and Slug
      id: course.id,
      slug: course.slug || slug, // Use course.slug if available, otherwise use the provided slug

      // Requested fields: Description, Course Outcome, Requirements
      description: course.description,
      // Using the dedicated String[] field for course outcomes
      learningOutcomesList: course.learningOutcomesList || [],
      requirements: (course as any).requirementsList || [], // Requirements (using the dedicated String[] field)

      // Requested fields: Course Tags (id and name only)
      tags,

      // Requested fields: Course Statistics
      totalDurationMinutes: course.totalDurationMinutes || Math.round(totalDurationSeconds / 60),
      totalLectures: course.totalLectures || totalLectures,
      totalSections: course._count?.sections || 0,
      averageRating: course.averageRating,
      ratingCount: course.ratingCount || course._count?.reviews || 0,
      totalStudents: course.totalStudents || course._count?.enrollments || 0,
    };

    return successResponse('Course overview retrieved successfully', overview);
  }
  /**
   * Retrieves all courses for a specific instructor
   */
  async getInstructorCourses(instructorId: string) {
    const courses = await this.courseRepository.findByInstructorId(instructorId);

    // Ensure each course includes its slug (already doing this)
    const coursesWithSlug = this.ensureCoursesHaveSlug(courses);

    return successResponse('Instructor courses retrieved successfully', coursesWithSlug);
  }

  /**
   * Retrieves content for a specific course by slug
   */
  async getContent(slug: string) {
    const course = await this.courseRepository.getContentBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Ensure course has slug
    const courseWithSlug = this.ensureCourseHasSlug(course);

    return successResponse('Course content retrieved successfully', courseWithSlug);
  }

  /**
   * Deletes a course file (thumbnail, video, attachment, etc.) by slug
   */
  async deleteFile(slug: string, fileType: string, filename: string) {
    const course = await this.courseRepository.findBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Remove file reference from course data
    const updateData: any = { updatedAt: new Date() };

    // Cast course.media to CourseMedia interface to fix TypeScript errors
    const courseMedia = (course as any).media as CourseMedia;
    const courseAttachments = (course as any).attachments || [];

    switch (fileType) {
      case 'thumbnail':
        updateData.thumbnailUrl = null;
        if (courseMedia?.thumbnail) {
          updateData.media = { ...courseMedia, thumbnail: null };
        }
        break;

      case 'promoVideo':
        updateData.promoVideoUrl = null;
        if (courseMedia?.promoVideo) {
          updateData.media = { ...courseMedia, promoVideo: null };
        }
        break;

      case 'attachment':
        if (courseAttachments && Array.isArray(courseAttachments)) {
          updateData.attachments = courseAttachments.filter(
            (attachment: string) => !attachment.includes(filename),
          );
        }
        if (courseMedia?.attachments) {
          updateData.media = {
            ...courseMedia,
            attachments: courseMedia.attachments.filter(
              (att: any) => !att.filename.includes(filename),
            ),
          };
        }
        break;

      default:
        throw new BadRequestException(`Invalid file type: ${fileType}`);
    }

    const updated = await this.courseRepository.updateBySlug(slug, updateData);

    // Ensure updated course has slug
    const updatedWithSlug = this.ensureCourseHasSlug(updated);

    return successResponse('File deleted successfully', updatedWithSlug);
  }

  /**
   * Updates course media information (like video duration, etc.) by slug
   */
  async updateMediaInfo(slug: string, mediaUpdates: any) {
    const course = await this.courseRepository.findBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    // Cast course.media to CourseMedia interface to fix TypeScript errors
    const courseMedia = ((course as any).media as CourseMedia) || {};

    const updateData = {
      media: { ...courseMedia, ...mediaUpdates },
      updatedAt: new Date(),
    };

    const updated = await this.courseRepository.updateBySlug(slug, updateData);

    // Ensure updated course has slug
    const updatedWithSlug = this.ensureCourseHasSlug(updated);

    return successResponse('Media information updated successfully', updatedWithSlug);
  }

  /**
   * Helper method to safely access course media
   */
  private getCourseMedia(media: any): CourseMedia {
    return (media as CourseMedia) || {};
  }

  /**
   * Creates or updates a course review by slug
   */
  async createReview(slug: string, userId: string, createReviewDto: CreateReviewDto) {
    // Get course by slug to find course ID
    const course = await this.courseRepository.findBySlug(slug);
    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    const courseId = course.id;

    // Check if user is enrolled (for verified buyer status)
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    // Upsert review (create or update if exists)
    const review = await this.prisma.review.upsert({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
      update: {
        rating: createReviewDto.rating,
        comment: createReviewDto.comment || null,
        isVerifiedBuyer: !!enrollment,
      },
      create: {
        userId,
        courseId,
        rating: createReviewDto.rating,
        comment: createReviewDto.comment || null,
        isVerifiedBuyer: !!enrollment,
      },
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
    });

    // Format the response to include course slug instead of course ID (already doing this)
    const response = {
      id: review.id,
      rating: review.rating,
      comment: review.comment,
      isVerifiedBuyer: review.isVerifiedBuyer,
      helpfulCount: review.helpfulCount,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt,
      courseSlug: review.course.slug,
      courseTitle: review.course.title,
      user: review.user,
    };

    return successResponse('Review submitted successfully', response);
  }
}
