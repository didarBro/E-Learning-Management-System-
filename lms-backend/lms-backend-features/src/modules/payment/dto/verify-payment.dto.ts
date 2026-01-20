import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEnum } from 'class-validator';
import { PaymentGateway } from '@prisma/client';

export class VerifyPaymentDto {
  @ApiProperty({ example: 'STRIPE', enum: PaymentGateway, description: 'Payment gateway' })
  @IsNotEmpty({ message: 'Gateway is required' })
  @IsEnum(PaymentGateway)
  gateway: PaymentGateway;

  @ApiProperty({ example: 'txn_1234567890', description: 'Transaction ID from payment gateway' })
  @IsNotEmpty({ message: 'Transaction ID is required' })
  @IsString()
  transactionId: string;
}
