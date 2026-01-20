import { ApiProperty } from '@nestjs/swagger';

// ─── Course Meta DTO ─────────────────────────────────────────────────
export class CourseMetaResponseDto {
  @ApiProperty({ description: 'Total number of students enrolled' })
  totalStudents: number;

  @ApiProperty({ description: 'Total number of lectures in the course' })
  totalLectures: number;

  @ApiProperty({ description: 'Average rating of the course' })
  averageRating: number;

  @ApiProperty({ description: 'Total number of ratings/reviews' })
  ratingCount: number;
}

// ─── Instructor Basic DTO ───────────────────────────────────────────
export class InstructorBasicResponseDto {
  @ApiProperty({ description: 'Instructor ID' })
  id: string;

  @ApiProperty({ description: 'Instructor first name' })
  firstName: string;

  @ApiProperty({ description: 'Instructor last name' })
  lastName: string;

  @ApiProperty({ description: 'Instructor avatar URL', required: false })
  avatarUrl?: string;
}

// ─── Category Basic DTO ─────────────────────────────────────────────
export class CategoryBasicResponseDto {
  @ApiProperty({ description: 'Category ID' })
  id: string;

  @ApiProperty({ description: 'Category name' })
  name: string;
}

// ─── Tag Basic DTO ──────────────────────────────────────────────────
export class TagBasicResponseDto {
  @ApiProperty({ description: 'Tag ID' })
  id: string;

  @ApiProperty({ description: 'Tag name' })
  name: string;
}

// ─── Single Course Response DTO ─────────────────────────────────────
export class CourseResponseDto {
  @ApiProperty({ description: 'Course ID' })
  id: string;

  @ApiProperty({ description: 'Course title' })
  title: string;

  @ApiProperty({ description: 'Course description' })
  description: string;

  @ApiProperty({ description: 'Course thumbnail URL', required: false })
  thumbnailUrl?: string;

  @ApiProperty({ description: 'Course status', enum: ['DRAFT', 'PUBLISHED'] })
  status: string;

  @ApiProperty({ description: 'Original price of the course' })
  price: number;

  @ApiProperty({ description: 'Discounted price of the course', required: false })
  discountedPrice?: number;

  @ApiProperty({ description: 'Course level', enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'ALL_LEVELS'] })
  level: string;

  @ApiProperty({ description: 'Course language' })
  language: string;

  @ApiProperty({ description: 'Course creation date' })
  createdAt: Date;

  @ApiProperty({ description: 'Course last update date' })
  updatedAt: Date;

  @ApiProperty({ type: InstructorBasicResponseDto, description: 'Course instructor' })
  instructor: InstructorBasicResponseDto;

  @ApiProperty({ type: CategoryBasicResponseDto, description: 'Course category', required: false })
  category?: CategoryBasicResponseDto;

  @ApiProperty({ type: [TagBasicResponseDto], description: 'Course tags' })
  tags: TagBasicResponseDto[];

  @ApiProperty({ type: CourseMetaResponseDto, description: 'Course metadata and metrics' })
  meta: CourseMetaResponseDto;
}

// ─── Pagination Metadata DTO ────────────────────────────────────────
export class PaginationMetaDto {
  @ApiProperty({ description: 'Current page number' })
  page: number;

  @ApiProperty({ description: 'Number of items per page' })
  limit: number;

  @ApiProperty({ description: 'Total number of items' })
  total: number;

  @ApiProperty({ description: 'Total number of pages' })
  pages: number;
}

// ─── Get All Courses Response DTO ───────────────────────────────────
export class GetAllCoursesResponseDto {
  @ApiProperty({ 
    type: [CourseResponseDto], 
    description: 'List of courses' 
  })
  courses: CourseResponseDto[];

  @ApiProperty({ 
    type: PaginationMetaDto, 
    description: 'Pagination metadata' 
  })
  pagination: PaginationMetaDto;
}