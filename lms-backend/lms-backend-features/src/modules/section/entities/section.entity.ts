import { Section as PrismaSection } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class Section implements PrismaSection {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty({ required: false, nullable: true })
  description: string | null; // Add this missing property

  @ApiProperty()
  orderIndex: number;

  @ApiProperty()
  courseId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
