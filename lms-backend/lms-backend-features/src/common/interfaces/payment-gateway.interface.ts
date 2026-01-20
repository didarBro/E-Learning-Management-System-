import { PaymentResponseDto } from '../dto/payment-response.dto';

/**
 * Common interface for all payment gateways
 * This allows for easy switching between different payment providers
 */
export interface IPaymentGateway {
  /**
   * Create a payment intent/transaction
   * @param amount - Payment amount in smallest currency unit (e.g., cents for USD)
   * @param currency - Currency code (e.g., 'USD', 'BDT')
   * @param metadata - Additional metadata for the payment
   * @returns Payment response with transaction details
   */
  createPayment(
    amount: number,
    currency: string,
    metadata?: Record<string, any>,
  ): Promise<PaymentResponseDto>;

  /**
   * Verify a payment transaction
   * @param transactionId - Transaction ID from the gateway
   * @returns Payment verification response
   */
  verifyPayment(transactionId: string): Promise<PaymentResponseDto>;

  /**
   * Process a refund for a transaction
   * @param transactionId - Original transaction ID
   * @param amount - Refund amount (optional, defaults to full refund)
   * @returns Refund response
   */
  refundPayment(transactionId: string, amount?: number): Promise<PaymentResponseDto>;
}
