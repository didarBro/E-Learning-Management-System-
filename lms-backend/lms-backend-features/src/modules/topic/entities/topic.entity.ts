import { Topic as PrismaTopic } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class Topic implements PrismaTopic {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty({ required: false, nullable: true })
  description: string | null; // Add this missing property

  @ApiProperty({ required: false, nullable: true })
  attachments: any | null; // Change from string[] to any for JsonValue

  @ApiProperty()
  orderIndex: number;

  @ApiProperty({ required: false, nullable: true })
  videoUrl: string | null;

  @ApiProperty({ required: false, nullable: true })
  durationSeconds: number | null;

  @ApiProperty()
  isFree: boolean;

  @ApiProperty()
  sectionId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}