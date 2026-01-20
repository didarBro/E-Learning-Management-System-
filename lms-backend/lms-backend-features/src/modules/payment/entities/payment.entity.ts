import { Payment as PrismaPayment, PaymentStatus, PaymentGateway } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class Payment implements PrismaPayment {
  @ApiProperty()
  id: string;

  @ApiProperty()
  userId: string;

  @ApiProperty({ required: false, nullable: true })
  courseId: string | null;

  @ApiProperty()
  amount: number;

  @ApiProperty()
  currency: string;

  @ApiProperty({ enum: PaymentStatus })
  status: PaymentStatus;

  @ApiProperty({ enum: PaymentGateway })
  gateway: PaymentGateway;

  @ApiProperty()
  transactionId: string;

  @ApiProperty({ required: false, nullable: true })
  metadata: any;

  @ApiProperty({ required: false, nullable: true })
  refundAmount: number | null;

  @ApiProperty({ required: false, nullable: true })
  refundedAt: Date | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
