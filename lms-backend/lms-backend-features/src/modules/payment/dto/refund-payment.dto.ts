import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsNumber, Min, IsEnum } from 'class-validator';
import { PaymentGateway } from '@prisma/client';

export class RefundPaymentDto {
  @ApiProperty({ example: 'STRIPE', enum: PaymentGateway, description: 'Payment gateway' })
  @IsNotEmpty({ message: 'Gateway is required' })
  @IsEnum(PaymentGateway)
  gateway: PaymentGateway;

  @ApiProperty({ example: 'txn_1234567890', description: 'Original transaction ID' })
  @IsNotEmpty({ message: 'Transaction ID is required' })
  @IsString()
  transactionId: string;

  @ApiProperty({
    example: 50.0,
    description: 'Refund amount (optional, defaults to full refund)',
    required: false,
  })
  @IsOptional()
  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(0.01, { message: 'Amount must be greater than 0' })
  amount?: number;
}
