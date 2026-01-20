import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsOptional, IsEnum, Min } from 'class-validator';

export enum PaymentGatewayEnum {
  STRIPE = 'STRIPE',
  SSLECOMMERCE = 'SSLECOMMERCE',
}
console.log(' done');
export class CreatePaymentDto {
  @ApiProperty({ example: 99.99, description: 'Payment amount' })
  @IsNotEmpty({ message: 'Amount is required' })
  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(0.01, { message: 'Amount must be greater than 0' })
  amount: number;

  @ApiProperty({ example: 'USD', description: 'Currency code', default: 'USD' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiProperty({
    example: 'clxyz123abc456',
    description:
      'User ID making the payment (optional - will be extracted from JWT token if not provided)',
    required: false,
  })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiProperty({ example: 'clabc123xyz789', description: 'Course ID (optional)', required: false })
  @IsOptional()
  @IsString()
  courseId?: string;

  @ApiProperty({
    example: 'STRIPE',
    enum: PaymentGatewayEnum,
    description: 'Payment gateway to use',
    default: PaymentGatewayEnum.STRIPE,
  })
  @IsOptional()
  @IsEnum(PaymentGatewayEnum)
  gateway?: PaymentGatewayEnum;

  @ApiProperty({ description: 'Additional metadata', required: false })
  @IsOptional()
  metadata?: Record<string, any>;
}
