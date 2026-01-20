import {
  Controller,
  Post,
  Get,
  Put,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
  UseInterceptors,
  UploadedFiles,
  Delete,
  Request,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiConsumes,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { CourseService } from './course.service';
import { CurriculumService } from './curriculum.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  CreateCourseDto,
  UpdateCourseDto,
  CreateCurriculumDto,
  UpdateSectionDto,
  UpdateTopicDto,
  CreateTopicRequestDto,
  ReorderSectionsDto,
  ReorderTopicsDto,
  CurriculumResponseDto,
  SectionResponseDto,
  TopicResponseDto,
  ReorderResponseDto,
  DeleteResponseDto,
  CreateReviewDto,
} from './dto';
import { GetAllCoursesResponseDto } from './dto/course-response.dto';

@ApiTags('Courses')
@Controller('courses')
export class CourseController {
  constructor(
    private readonly courseService: CourseService,
    private readonly curriculumService: CurriculumService,
  ) {}

  /**
   * Create a new course with the provided data and files
   * Requires authentication - instructor ID is extracted from JWT token
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new course (requires authentication)' })
  @ApiResponse({ status: 201, description: 'Course created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'thumbnail', maxCount: 1 },
      { name: 'promoVideo', maxCount: 1 },
      { name: 'attachments', maxCount: 10 },
      { name: 'certificateTemplate', maxCount: 1 },
    ]),
  )
  async create(
    @Body() createCourseDto: CreateCourseDto,
    @Request() req: any,
    @UploadedFiles()
    files?: {
      thumbnail?: Express.Multer.File[];
      promoVideo?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
      certificateTemplate?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ) {
    return this.courseService.create(createCourseDto, files, req.user.id);
  }

  // ========== CURRICULUM ENDPOINTS USING CURRICULUM SERVICE ==========

  /**
   * Create or update course curriculum (sections and topics)
   */
  @Post(':slug/curriculum')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create or update course curriculum (requires authentication)' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({
    status: 201,
    description: 'Curriculum created/updated successfully',
    type: CurriculumResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 400, description: 'Invalid curriculum data' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'topicVideos', maxCount: 20 },
      { name: 'topicAttachments', maxCount: 50 },
    ]),
  )
  async createOrUpdateCurriculum(
    @Param('slug') slug: string,
    @Body() curriculumDto: CreateCurriculumDto,
    @UploadedFiles()
    files?: {
      topicVideos?: Express.Multer.File[];
      topicAttachments?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ): Promise<CurriculumResponseDto> {
    return this.curriculumService.createOrUpdateCurriculum(slug, curriculumDto, files);
  }

  /**
   * Add a new topic to a section
   */
  @Post('sections/:sectionId/topics')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add a new topic to a section (requires authentication)' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({
    status: 201,
    description: 'Topic created successfully',
    type: TopicResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Section not found' })
  @ApiResponse({ status: 400, description: 'Invalid topic data' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'video', maxCount: 1 },
      { name: 'attachments', maxCount: 10 },
    ]),
  )
  async createTopic(
    @Param('sectionId') sectionId: string,
    @Body() topicData: CreateTopicRequestDto,
    @UploadedFiles()
    files?: {
      video?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ): Promise<TopicResponseDto> {
    return this.curriculumService.createTopic(sectionId, topicData, files);
  }

  /**
   * Update an existing section
   */
  @Put('sections/:sectionId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update a section (requires authentication)' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({
    status: 200,
    description: 'Section updated successfully',
    type: SectionResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Section not found' })
  @ApiResponse({ status: 400, description: 'Invalid section data' })
  async updateSection(
    @Param('sectionId') sectionId: string,
    @Body() updateSectionDto: UpdateSectionDto,
  ): Promise<SectionResponseDto> {
    return this.curriculumService.updateSection(sectionId, updateSectionDto);
  }

  /**
   * Update an existing topic
   */
  @Put('topics/:topicId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update a topic (requires authentication)' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiResponse({
    status: 200,
    description: 'Topic updated successfully',
    type: TopicResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Topic not found' })
  @ApiResponse({ status: 400, description: 'Invalid topic data' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'video', maxCount: 1 },
      { name: 'attachments', maxCount: 10 },
    ]),
  )
  async updateTopic(
    @Param('topicId') topicId: string,
    @Body() updateTopicDto: UpdateTopicDto,
    @UploadedFiles()
    files?: {
      video?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ): Promise<TopicResponseDto> {
    return this.curriculumService.updateTopic(topicId, updateTopicDto, files);
  }

  /**
   * Reorder sections in a course
   */
  @Post(':slug/sections/reorder')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reorder sections in a course (requires authentication)' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({
    status: 200,
    description: 'Sections reordered successfully',
    type: ReorderResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 400, description: 'Invalid section order data' })
  async reorderSections(
    @Param('slug') slug: string,
    @Body() reorderData: ReorderSectionsDto,
  ): Promise<ReorderResponseDto> {
    return this.curriculumService.reorderSections(slug, reorderData.sectionIds);
  }

  /**
   * Reorder topics in a section
   */
  @Post('sections/:sectionId/topics/reorder')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reorder topics in a section (requires authentication)' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({
    status: 200,
    description: 'Topics reordered successfully',
    type: ReorderResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Section not found' })
  @ApiResponse({ status: 400, description: 'Invalid topic order data' })
  async reorderTopics(
    @Param('sectionId') sectionId: string,
    @Body() reorderData: ReorderTopicsDto,
  ): Promise<ReorderResponseDto> {
    return this.curriculumService.reorderTopics(sectionId, reorderData.topicIds);
  }

  /**
   * Delete a section (and its topics)
   */
  @Delete('sections/:sectionId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a section and its topics (requires authentication)' })
  @ApiParam({ name: 'sectionId', description: 'Section ID' })
  @ApiResponse({
    status: 200,
    description: 'Section deleted successfully',
    type: DeleteResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Section not found' })
  async deleteSection(@Param('sectionId') sectionId: string): Promise<DeleteResponseDto> {
    return this.curriculumService.deleteSection(sectionId);
  }

  /**
   * Delete a topic
   */
  @Delete('topics/:topicId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a topic (requires authentication)' })
  @ApiParam({ name: 'topicId', description: 'Topic ID' })
  @ApiResponse({
    status: 200,
    description: 'Topic deleted successfully',
    type: DeleteResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Topic not found' })
  async deleteTopic(@Param('topicId') topicId: string): Promise<DeleteResponseDto> {
    return this.curriculumService.deleteTopic(topicId);
  }

  // ========== COURSE ENDPOINTS USING COURSE SERVICE ==========

  /**
   * Update an existing course with the provided data
   */
  @Put(':slug')
  @ApiOperation({ summary: 'Update a course' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 200, description: 'Course updated successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 400, description: 'Invalid course data' })
  async update(@Param('slug') slug: string, @Body() updateCourseDto: UpdateCourseDto) {
    return this.courseService.update(slug, updateCourseDto);
  }

  /**
   * Publish a course by updating its status to PUBLISHED
   */
  @Post(':slug/publish')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Publish a course' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 200, description: 'Course published successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 400, description: 'Course cannot be published' })
  async publish(@Param('slug') slug: string) {
    return this.courseService.publish(slug);
  }

  /**
   * Get all courses with pagination and optional filtering
   */
  @Get()
  @ApiOperation({ summary: 'Get all courses with pagination and filtering' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10, max: 100)',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    type: String,
    description: 'Filter by course status',
  })
  @ApiQuery({
    name: 'instructorId',
    required: false,
    type: String,
    description: 'Filter by instructor ID',
  })
  @ApiQuery({
    name: 'categoryId',
    required: false,
    type: String,
    description: 'Filter by category ID',
  })
  @ApiQuery({
    name: 'level',
    required: false,
    type: String,
    description: 'Filter by course level',
  })
  @ApiResponse({
    status: 200,
    description: 'Courses retrieved successfully',
    type: GetAllCoursesResponseDto,
  })
  async getAllCourses(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('status') status?: string,
    @Query('instructorId') instructorId?: string,
    @Query('categoryId') categoryId?: string,
    @Query('level') level?: string,
  ): Promise<GetAllCoursesResponseDto> {
    const filters: any = {};
    // Only add filters if they have actual values (not empty strings)
    if (status && status.trim() !== '') filters.status = status;
    if (instructorId && instructorId.trim() !== '') filters.instructorId = instructorId;
    if (categoryId && categoryId.trim() !== '') filters.categoryId = categoryId;
    if (level && level.trim() !== '') filters.level = level;

    return this.courseService.getAllCourses(page, limit, filters);
  }

  /**
   * Search courses by category name
   */
  @Get('search/by-category')
  @ApiOperation({ summary: 'Search courses by category name' })
  @ApiQuery({
    name: 'categoryName',
    required: true,
    type: String,
    description: 'Category name to search for (case-insensitive)',
    example: 'Web Development',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10, max: 100)',
  })
  @ApiResponse({
    status: 200,
    description: 'Courses retrieved successfully',
    type: GetAllCoursesResponseDto,
  })
  async searchByCategoryName(
    @Query('categoryName') categoryName: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.courseService.searchByCategoryName(categoryName, page, limit);
  }

  /**
   * Search courses by course name/title
   */
  @Get('search/by-name')
  @ApiOperation({ summary: 'Search courses by course name/title' })
  @ApiQuery({
    name: 'q',
    required: true,
    type: String,
    description: 'Search query to match against course titles (case-insensitive)',
    example: 'React',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10, max: 100)',
  })
  @ApiResponse({
    status: 200,
    description: 'Courses retrieved successfully',
    type: GetAllCoursesResponseDto,
  })
  async searchByCourseName(
    @Query('q') searchQuery: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.courseService.searchByCourseName(searchQuery, page, limit);
  }

  /**
   * Get course curriculum including sections and topics
   * This route must come before the general :slug route to avoid route conflicts
   */
  @Get(':slug/curriculum')
  @ApiOperation({ summary: 'Get course curriculum with sections and topics' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 200, description: 'Course curriculum retrieved' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getCurriculum(@Param('slug') slug: string) {
    return this.courseService.getCurriculum(slug);
  }

  /**
   * Get course information by course slug
   */
  @Get(':slug')
  @ApiOperation({
    summary: 'Get course information by slug',
    description: 'Get complete course information by course slug (e.g., "introduction-to-react"). Returns all course details including instructor, curriculum, reviews, and metadata.',
  })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 200, description: 'Course information retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getCourse(@Param('slug') slug: string) {
    return this.courseService.getCourse(slug);
  }

  /**
   * Get detailed instructor information for a specific course
   */
  @Get(':slug/instructor')
  @ApiOperation({ summary: 'Get detailed instructor information for a course' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 200, description: 'Instructor information retrieved' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getInstructor(@Param('slug') slug: string) {
    return this.courseService.getInstructor(slug);
  }

  /**
   * Get paginated reviews for a specific course
   */
  @Get(':slug/reviews')
  @ApiOperation({ summary: 'Get paginated reviews for a course' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10)',
  })
  @ApiQuery({
    name: 'rating',
    required: false,
    type: Number,
    description: 'Filter by rating (1-5)',
  })
  @ApiResponse({ status: 200, description: 'Reviews retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 400, description: 'Invalid pagination parameters' })
  async getReviews(
    @Param('slug') slug: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('rating') rating?: number,
  ) {
    return this.courseService.getReviews(slug);
  }

  /**
   * Get aggregated course metrics and metadata
   */
  @Get(':slug/meta')
  @ApiOperation({ summary: 'Get aggregated course metrics and metadata' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 200, description: 'Course metadata retrieved' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getMeta(@Param('slug') slug: string) {
    return this.courseService.getMeta(slug);
  }

  /**
   * Get complete course data by slug including all related information with assessments
   */
  @Get(':slug/full')
  @ApiOperation({
    summary: 'Get complete course data by slug with assessments in sections',
    description: 'Retrieves complete course data using course slug. Includes assessments/quizzes in each section for frontend display.',
  })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 200, description: 'Complete course data retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getFullCourse(@Param('slug') slug: string) {
    return this.courseService.getFullCourse(slug);
  }

  /**
   * Get course overview
   */
  @Get(':slug/overview')
  @ApiOperation({
    summary: 'Get comprehensive course overview',
    description: 'Returns a detailed course overview including course details, instructor information, learning objectives, requirements, tags, reviews, ratings, and statistics - similar to Udemy course overview page',
  })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({
    status: 200,
    description: 'Course overview retrieved successfully with all details',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getOverview(@Param('slug') slug: string) {
    return this.courseService.getOverview(slug);
  }

  /**
   * Get course content structure including sections and topics
   */
  @Get(':slug/content')
  @ApiOperation({ summary: 'Get course content structure' })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({
    status: 200,
    description: 'Course content retrieved with sections and topics',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async getContent(@Param('slug') slug: string) {
    return this.courseService.getContent(slug);
  }

  /**
   * Create or update a course review
   */
  @Post(':slug/reviews')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create or update a course review',
    description: 'Submit a rating and optional comment for a course. If user is enrolled, they will be marked as verified buyer. If review exists, it will be updated.',
  })
  @ApiParam({ name: 'slug', description: 'Course slug' })
  @ApiResponse({ status: 201, description: 'Review submitted successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async createReview(@Param('slug') slug: string, @Body() createReviewDto: CreateReviewDto) {
    return this.courseService.createReview(slug, createReviewDto.userId, createReviewDto);
  }
}

@ApiTags('Instructors')
@Controller('instructors')
export class InstructorController {
  constructor(private readonly courseService: CourseService) {}

  /**
   * Get all courses for a specific instructor
   */
  @Get(':id/courses')
  @ApiOperation({ summary: "Get instructor's courses" })
  @ApiParam({ name: 'id', description: 'Instructor ID' })
  @ApiResponse({
    status: 200,
    description: "Instructor's courses retrieved successfully",
  })
  @ApiResponse({ status: 404, description: 'Instructor not found' })
  async getInstructorCourses(@Param('id') instructorId: string) {
    return this.courseService.getInstructorCourses(instructorId);
  }
}