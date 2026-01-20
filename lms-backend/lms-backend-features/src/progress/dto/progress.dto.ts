// progress.dto.ts

import {
  IsString,
  IsBoolean,
  IsNumber,
  IsDate,
  IsOptional,
  IsArray,
  Min,
  Max,
  ValidateNested,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// ─────────────────────────────
// DTOs for Creating Progress
// ─────────────────────────────

export class CreateUserProgressDto {
  @ApiProperty({
    description: 'ID of the topic',
    example: 'cmid2mu7k002aq8iqatm9s6xk',
  })
  @IsString()
  topicId: string;

  @ApiPropertyOptional({
    description: 'Whether the topic is completed',
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;

  @ApiPropertyOptional({
    description: 'Current video position in seconds',
    default: 0,
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  videoPosition?: number;

  @ApiPropertyOptional({
    description: 'Completion percentage (0-100)',
    default: 0,
    minimum: 0,
    maximum: 100,
  })
  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  completionPercentage?: number;
}

export class UpdateUserProgressDto {
  @ApiPropertyOptional({
    description: 'Whether the topic is completed',
  })
  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;

  @ApiPropertyOptional({
    description: 'Current video position in seconds',
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  videoPosition?: number;

  @ApiPropertyOptional({
    description: 'Completion percentage (0-100)',
    minimum: 0,
    maximum: 100,
  })
  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  completionPercentage?: number;

  @ApiPropertyOptional({
    description: 'Last watched timestamp',
  })
  @IsDate()
  @Type(() => Date)
  @IsOptional()
  lastWatchedAt?: Date;
}

export class MarkTopicCompletedDto {
  @ApiProperty({
    description: 'Whether to mark as completed or not',
    default: true,
  })
  @IsBoolean()
  isCompleted: boolean;
}

// ─────────────────────────────
// DTOs for Querying Progress
// ─────────────────────────────

export class ProgressQueryDto {
  @ApiPropertyOptional({
    description: 'Filter by completion status',
  })
  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;

  @ApiPropertyOptional({
    description: 'Filter by user ID',
  })
  @IsString()
  @IsOptional()
  userId?: string;

  @ApiPropertyOptional({
    description: 'Filter by course ID',
  })
  @IsString()
  @IsOptional()
  courseId?: string;

  @ApiPropertyOptional({
    description: 'Filter by topic ID',
  })
  @IsString()
  @IsOptional()
  topicId?: string;

  @ApiPropertyOptional({
    description: 'Page number for pagination',
    default: 1,
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Number of items per page',
    default: 10,
    minimum: 1,
    maximum: 100,
  })
  @IsNumber()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 10;

  @ApiPropertyOptional({
    description: 'Sort field',
    enum: ['lastWatchedAt', 'createdAt', 'updatedAt', 'completionPercentage'],
    default: 'lastWatchedAt',
  })
  @IsString()
  @IsOptional()
  sortBy?: string = 'lastWatchedAt';

  @ApiPropertyOptional({
    description: 'Sort order',
    enum: ['asc', 'desc'],
    default: 'desc',
  })
  @IsString()
  @IsOptional()
  sortOrder?: 'asc' | 'desc' = 'desc';
}

// ─────────────────────────────
// Response DTOs
// ─────────────────────────────

export class UserProgressResponseDto {
  @ApiProperty({
    description: 'Topic ID',
  })
  @IsString()
  topicId: string;

  @ApiProperty({
    description: 'User ID',
  })
  @IsString()
  userId: string;

  @ApiProperty({
    description: 'Whether the topic is completed',
  })
  @IsBoolean()
  isCompleted: boolean;

  @ApiPropertyOptional({
    description: 'When the topic was completed',
  })
  @IsDate()
  @IsOptional()
  completedAt?: Date;

  @ApiProperty({
    description: 'Current video position in seconds',
  })
  @IsNumber()
  videoPosition: number;

  @ApiPropertyOptional({
    description: 'Last watched timestamp',
  })
  @IsDate()
  @IsOptional()
  lastWatchedAt?: Date;

  @ApiProperty({
    description: 'Completion percentage (0-100)',
  })
  @IsNumber()
  completionPercentage: number;

  @ApiProperty({
    description: 'Created at timestamp',
  })
  @IsDate()
  createdAt: Date;

  @ApiProperty({
    description: 'Updated at timestamp',
  })
  @IsDate()
  updatedAt: Date;

  // Topic details
  @ApiProperty({
    description: 'Topic title',
  })
  @IsString()
  topicTitle: string;

  @ApiProperty({
    description: 'Topic video URL',
  })
  @IsString()
  topicVideoUrl: string;

  @ApiProperty({
    description: 'Topic duration in seconds',
  })
  @IsNumber()
  topicDuration: number;

  @ApiProperty({
    description: 'Topic order index',
  })
  @IsNumber()
  topicOrderIndex: number;

  @ApiProperty({
    description: 'Whether topic is free',
  })
  @IsBoolean()
  topicIsFree: boolean;

  // Section details
  @ApiProperty({
    description: 'Section ID',
  })
  @IsString()
  sectionId: string;

  @ApiProperty({
    description: 'Section title',
  })
  @IsString()
  sectionTitle: string;

  @ApiProperty({
    description: 'Section order index',
  })
  @IsNumber()
  sectionOrderIndex: number;

  // Course details
  @ApiProperty({
    description: 'Course ID',
  })
  @IsString()
  courseId: string;

  @ApiProperty({
    description: 'Course title',
  })
  @IsString()
  courseTitle: string;

  @ApiProperty({
    description: 'Course thumbnail URL',
  })
  @IsString()
  courseThumbnailUrl: string;
}

export class CourseProgressResponseDto {
  @ApiProperty({
    description: 'Enrollment ID',
  })
  @IsString()
  enrollmentId: string;

  @ApiProperty({
    description: 'Course ID',
  })
  @IsString()
  courseId: string;

  @ApiProperty({
    description: 'Course title',
  })
  @IsString()
  courseTitle: string;

  @ApiProperty({
    description: 'Course thumbnail URL',
  })
  @IsString()
  courseThumbnailUrl: string;

  @ApiProperty({
    description: 'Overall progress percentage (0-100)',
  })
  @IsNumber()
  progressPercentage: number;

  @ApiProperty({
    description: 'Whether the course is completed',
  })
  @IsBoolean()
  isCompleted: boolean;

  @ApiPropertyOptional({
    description: 'When the course was completed',
  })
  @IsDate()
  @IsOptional()
  completedAt?: Date;

  @ApiProperty({
    description: 'Total number of topics in the course',
  })
  @IsNumber()
  totalTopics: number;

  @ApiProperty({
    description: 'Number of completed topics',
  })
  @IsNumber()
  completedTopics: number;

  @ApiProperty({
    description: 'Total duration of the course in minutes',
  })
  @IsNumber()
  totalDurationMinutes: number;

  @ApiProperty({
    description: 'Total watched duration in minutes',
  })
  @IsNumber()
  watchedDurationMinutes: number;

  @ApiProperty({
    description: 'Last watched topic',
  })
  @IsOptional()
  lastWatched?: {
    topicId: string;
    topicTitle: string;
    videoPosition: number;
    lastWatchedAt: Date;
  };

  @ApiProperty({
    description: 'Progress by sections',
    type: [Object],
  })
  @IsArray()
  sections: Array<{
    sectionId: string;
    sectionTitle: string;
    sectionOrderIndex: number;
    totalTopics: number;
    completedTopics: number;
    progressPercentage: number;
  }>;
}

export class ProgressStatsResponseDto {
  @ApiProperty({
    description: 'Total courses enrolled',
  })
  @IsNumber()
  totalCourses: number;

  @ApiProperty({
    description: 'Completed courses count',
  })
  @IsNumber()
  completedCourses: number;

  @ApiProperty({
    description: 'Courses in progress count',
  })
  @IsNumber()
  inProgressCourses: number;

  @ApiProperty({
    description: 'Total learning time in minutes',
  })
  @IsNumber()
  totalLearningTime: number;

  @ApiProperty({
    description: 'Average completion rate across all courses',
  })
  @IsNumber()
  averageCompletionRate: number;

  @ApiProperty({
    description: 'Recent activity',
    type: [Object],
  })
  @IsArray()
  recentActivity: Array<{
    courseId: string;
    courseTitle: string;
    topicTitle: string;
    action: 'started' | 'completed' | 'progressed';
    timestamp: Date;
    progressPercentage: number;
  }>;
}

export class BulkProgressUpdateItemDto extends UpdateUserProgressDto {
  @ApiProperty({
    description: 'ID of the topic',
    example: 'cmid2mu7k002aq8iqatm9s6xk',
  })
  @IsString()  // ← Changed from @IsUUID() to @IsString()
  topicId: string;
}

export class BulkProgressUpdateDto {
  @ApiProperty({
    description: 'Array of progress updates',
    type: [BulkProgressUpdateItemDto],
  })
  @IsArray()
  updates: BulkProgressUpdateItemDto[];
}

export class ProgressSyncDto {
  @ApiProperty({
    description: 'Topic ID',
  })
  @IsString()
  topicId: string;

  @ApiProperty({
    description: 'Current video position in seconds',
  })
  @IsNumber()
  @Min(0)
  videoPosition: number;

  @ApiProperty({
    description: 'Completion percentage (0-100)',
  })
  @IsNumber()
  @Min(0)
  @Max(100)
  completionPercentage: number;

  @ApiProperty({
    description: 'Whether the topic is completed',
  })
  @IsBoolean()
  isCompleted: boolean;
}

// ─────────────────────────────
// Course Content With Progress DTOs
// ─────────────────────────────

export enum CourseTopicContentType {
  VIDEO = 'VIDEO',
  QUIZ = 'QUIZ',
  ARTICLE = 'ARTICLE',
  RESOURCE = 'RESOURCE',
}

export class TopicProgressStateDto {
  @ApiProperty({
    description: 'Topic ID the progress belongs to',
  })
  @IsString()
  topicId: string;

  @ApiProperty({
    description: 'Whether the topic is completed',
  })
  @IsBoolean()
  isCompleted: boolean;

  @ApiProperty({
    description: 'Completion percentage (0-100)',
  })
  @IsNumber()
  completionPercentage: number;

  @ApiProperty({
    description: 'Current video position in seconds',
  })
  @IsNumber()
  videoPosition: number;

  @ApiProperty({
    description: 'Last time the topic was watched',
  })
  @IsDate()
  lastWatchedAt: Date;

  @ApiPropertyOptional({
    description: 'When the topic was completed',
  })
  @IsDate()
  @IsOptional()
  completedAt?: Date;

  @ApiProperty({
    description: 'Progress last update timestamp',
  })
  @IsDate()
  updatedAt: Date;
}

export class CourseContentTopicDto {
  @ApiProperty({
    description: 'Topic ID',
  })
  @IsString()
  topicId: string;

  @ApiProperty({
    description: 'Topic title',
  })
  @IsString()
  title: string;

  @ApiPropertyOptional({
    description: 'Topic short description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Display order of the topic inside the section',
  })
  @IsNumber()
  orderIndex: number;

  @ApiPropertyOptional({
    description: 'Estimated duration in seconds',
  })
  @IsOptional()
  @IsNumber()
  durationSeconds?: number;

  @ApiPropertyOptional({
    description: 'Primary media URL (video, audio, etc.)',
  })
  @IsOptional()
  @IsString()
  mediaUrl?: string;

  @ApiProperty({
    description: 'Whether the topic can be accessed for free',
  })
  @IsBoolean()
  isFree: boolean;

  @ApiProperty({
    description: 'Whether the topic is currently locked',
  })
  @IsBoolean()
  isLocked: boolean;

  @ApiProperty({
    description: 'Content type of the topic',
    enum: CourseTopicContentType,
  })
  @IsEnum(CourseTopicContentType)
  contentType: CourseTopicContentType;

  @ApiProperty({
    description: 'User progress information for this topic',
    type: () => TopicProgressStateDto,
  })
  @ValidateNested()
  @Type(() => TopicProgressStateDto)
  progress: TopicProgressStateDto;
}

export class CourseContentSectionDto {
  @ApiProperty({
    description: 'Section ID',
  })
  @IsString()
  sectionId: string;

  @ApiProperty({
    description: 'Section title',
  })
  @IsString()
  title: string;

  @ApiPropertyOptional({
    description: 'Section description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Display order of the section in the course',
  })
  @IsNumber()
  orderIndex: number;

  @ApiProperty({
    description: 'Total topics inside this section',
  })
  @IsNumber()
  totalTopics: number;

  @ApiProperty({
    description: 'Completed topics count inside this section',
  })
  @IsNumber()
  completedTopics: number;

  @ApiProperty({
    description: 'Progress percentage for the section (0-100)',
  })
  @IsNumber()
  progressPercentage: number;

  @ApiProperty({
    description: 'Topics contained in this section with progress state',
    type: [CourseContentTopicDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CourseContentTopicDto)
  topics: CourseContentTopicDto[];
}

export class CourseLastWatchedTopicDto {
  @ApiProperty({
    description: 'Topic ID',
  })
  @IsString()
  topicId: string;

  @ApiProperty({
    description: 'Topic title',
  })
  @IsString()
  topicTitle: string;

  @ApiProperty({
    description: 'Last saved playback position in seconds',
  })
  @IsNumber()
  videoPosition: number;

  @ApiProperty({
    description: 'Timestamp of the latest interaction',
  })
  @IsDate()
  lastWatchedAt: Date;
}

export class CourseContentOverviewDto {
  @ApiProperty({
    description: 'Course ID',
  })
  @IsString()
  courseId: string;

  @ApiProperty({
    description: 'Course title',
  })
  @IsString()
  courseTitle: string;

  @ApiPropertyOptional({
    description: 'Course thumbnail URL',
  })
  @IsOptional()
  @IsString()
  courseThumbnailUrl?: string;

  @ApiPropertyOptional({
    description: 'Short course description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Total number of sections in the course',
  })
  @IsNumber()
  totalSections: number;

  @ApiProperty({
    description: 'Total number of topics across all sections',
  })
  @IsNumber()
  totalTopics: number;

  @ApiProperty({
    description: 'Number of topics completed by the user',
  })
  @IsNumber()
  completedTopics: number;

  @ApiProperty({
    description: 'Overall progress percentage (0-100)',
  })
  @IsNumber()
  progressPercentage: number;

  @ApiProperty({
    description: 'Total duration of the course in minutes',
  })
  @IsNumber()
  totalDurationMinutes: number;

  @ApiProperty({
    description: 'Total watched duration by the user in minutes',
  })
  @IsNumber()
  watchedDurationMinutes: number;

  @ApiPropertyOptional({
    description: 'Last watched topic metadata',
    type: () => CourseLastWatchedTopicDto,
  })
  @ValidateNested()
  @Type(() => CourseLastWatchedTopicDto)
  @IsOptional()
  lastWatchedTopic?: CourseLastWatchedTopicDto;
}

export class CourseContentWithProgressDto {
  @ApiProperty({
    description: 'High-level overview for the course and learner progress',
    type: () => CourseContentOverviewDto,
  })
  @ValidateNested()
  @Type(() => CourseContentOverviewDto)
  overview: CourseContentOverviewDto;

  @ApiProperty({
    description: 'Detailed sections with nested topics and progress state',
    type: [CourseContentSectionDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CourseContentSectionDto)
  sections: CourseContentSectionDto[];
}