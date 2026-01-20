import { Course as PrismaCourse, CourseStatus, CourseLevel } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class Course implements PrismaCourse {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  description: string;

  @ApiProperty({ required: false, nullable: true })
  thumbnailUrl: string | null;

  @ApiProperty({ required: false, nullable: true })
  introVideoUrl: string | null;

  @ApiProperty({ required: false, nullable: true })
  promoVideoUrl: string | null;

  @ApiProperty({ required: false, nullable: true })
  certificateTemplateUrl: string | null;

  @ApiProperty({ enum: CourseStatus })
  status: CourseStatus;

  @ApiProperty()
  price: number;

  @ApiProperty({ required: false, nullable: true })
  discountedPrice: number | null;

  @ApiProperty({ required: false, nullable: true })
  categoryId: string | null;

  @ApiProperty({ enum: CourseLevel })
  level: CourseLevel;

  @ApiProperty()
  language: string;

  @ApiProperty()
  captionsAvailable: boolean;

  @ApiProperty()
  isFeatured: boolean;

  @ApiProperty({ required: false, nullable: true })
  duration: number | null;

  @ApiProperty({ required: false, nullable: true })
  media: any | null;

  @ApiProperty()
  attachments: string[];

  @ApiProperty()
  requirementsList: string[];

  @ApiProperty()
  learningOutcomesList: string[];

  @ApiProperty()
  targetAudience: string[];

  @ApiProperty()
  totalDurationMinutes: number;

  @ApiProperty()
  totalLectures: number;

  @ApiProperty()
  averageRating: number;

  @ApiProperty()
  ratingCount: number;

  @ApiProperty()
  totalStudents: number;

  @ApiProperty()
  lastUpdated: Date;

  @ApiProperty()
  instructorId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}





