import { ApiProperty } from '@nestjs/swagger';

export enum PaymentStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
  CANCELLED = 'CANCELLED',
}

export class PaymentResponseDto {
  @ApiProperty({ description: 'Whether the payment operation was successful' })
  success: boolean;

  @ApiProperty({ description: 'Payment status' })
  status: PaymentStatus;

  @ApiProperty({ description: 'Transaction ID from the payment gateway' })
  transactionId: string;

  @ApiProperty({ description: 'Payment amount', required: false })
  amount?: number;

  @ApiProperty({ description: 'Currency code', required: false })
  currency?: string;

  @ApiProperty({ description: 'Response message', required: false })
  message?: string;

  @ApiProperty({ description: 'Gateway-specific response data', required: false })
  gatewayData?: Record<string, any>;

  @ApiProperty({ description: 'Payment URL for redirect (if applicable)', required: false })
  paymentUrl?: string;

  @ApiProperty({ description: 'Error details (if any)', required: false })
  error?: string;
}
